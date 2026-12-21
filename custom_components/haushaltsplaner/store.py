"""Data model, storage and mutations for Haushaltsplaner."""

from __future__ import annotations

import asyncio
import copy
import time
from datetime import date, timedelta
from typing import Any
from uuid import uuid4

import voluptuous as vol

from homeassistant.core import Context, HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    COMPLETION_DAYS,
    EVENT_TASK_COMPLETED,
    EVENT_UPDATED,
    MAX_ACTIVITY,
    SAVE_DELAY,
    SIGNAL_UPDATED,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
    UNDO_TTL_SECONDS,
)
from .recurrence import next_due
from .stats import is_mine, parse_date

COLLECTIONS = ("tasks", "projects", "ideas", "devices")
KIND_TO_COLLECTION = {
    "task": "tasks",
    "project": "projects",
    "idea": "ideas",
    "device": "devices",
}


def _settings_schema() -> vol.Schema:
    return vol.Schema(
        {
            vol.Optional("gamification"): bool,
            vol.Optional("vacation"): vol.Schema(
                {
                    vol.Optional("active"): bool,
                    vol.Optional("until"): vol.Any(None, str),
                },
                extra=vol.PREVENT_EXTRA,
            ),
        },
        extra=vol.PREVENT_EXTRA,
    )


class HaushaltError(Exception):
    """Error with a WebSocket error code (CONTRACT §4)."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code
        self.message = message


class _HpStore(Store[dict[str, Any]]):
    """Store with migration hook."""

    async def _async_migrate_func(
        self, old_major_version: int, old_minor_version: int, old_data: dict[str, Any]
    ) -> dict[str, Any]:
        if old_major_version > STORAGE_VERSION:
            raise NotImplementedError(
                f"Unsupported storage version {old_major_version}"
            )
        if old_minor_version < 2 and isinstance(old_data, dict):
            _migrate_projects(old_data)
        return old_data


def _migrate_projects(data: dict[str, Any]) -> None:
    """Fill new project fields (minor_version 2) with defaults."""
    projects = data.get("projects")
    if not isinstance(projects, dict):
        return
    defaults = project_defaults()
    for proj in projects.values():
        if isinstance(proj, dict):
            for key, value in defaults.items():
                if key not in proj:
                    proj[key] = copy.deepcopy(value)


def default_settings() -> dict[str, Any]:
    """Default settings."""
    return {"gamification": False, "vacation": {"active": False, "until": None}}


def empty_root() -> dict[str, Any]:
    """Empty data root."""
    return {
        "settings": default_settings(),
        "tasks": {},
        "projects": {},
        "ideas": {},
        "devices": {},
        "completions": [],
        "activity": [],
        "revision": 0,
    }


def _now_iso() -> str:
    return dt_util.utcnow().isoformat()


def new_id() -> str:
    """Create a new id."""
    return uuid4().hex


def task_defaults() -> dict[str, Any]:
    """Default task fields."""
    return {
        "title": "",
        "notes": "",
        "area": "haushalt",
        "room": None,
        "tags": [],
        "priority": "normal",
        "due": None,
        "duration_min": None,
        "season": None,
        "assignee": {"mode": "none", "primary": None, "deputy": None},
        "rotation": None,
        "recurrence": None,
        "project_id": None,
        "device_id": None,
        "source": "manual",
        "status": "open",
        "completed_at": None,
        "completed_by": None,
        "last_done": None,
    }


def project_defaults() -> dict[str, Any]:
    """Default project fields."""
    return {
        "title": "",
        "description": "",
        "area": "haus",
        "status": "geplant",
        "start": None,
        "due": None,
        "cover": None,
        "room": None,
        "tags": [],
        "priority": "normal",
        "budget": None,
        "materials": [],
    }


def idea_defaults() -> dict[str, Any]:
    """Default idea fields."""
    return {
        "title": "",
        "body": "",
        "items": [],
        "links": [],
        "area": None,
        "room": None,
        "tags": [],
        "priority": "normal",
        "status": "idee",
        "votes": [],
        "comments": [],
        "converted": None,
    }


def device_defaults() -> dict[str, Any]:
    """Default device fields."""
    return {
        "name": "",
        "category": None,
        "location": None,
        "model": None,
        "serial": None,
        "purchase_date": None,
        "warranty_until": None,
        "warranty_remind_days": None,
        "warranty_task_id": None,
        "last_service": None,
        "service_interval_months": None,
        "notes": "",
        "contractor": {"name": None, "phone": None, "email": None, "note": None},
    }


DEFAULTS = {
    "task": task_defaults,
    "project": project_defaults,
    "idea": idea_defaults,
    "device": device_defaults,
}
TITLE_FIELD = {"task": "title", "project": "title", "idea": "title", "device": "name"}
KIND_LABEL = {
    "task": "Aufgabe",
    "project": "Projekt",
    "idea": "Idee",
    "device": "Gerät",
}


class HaushaltsStore:
    """Holds all data and implements all mutations."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store = _HpStore(
            hass, STORAGE_VERSION, STORAGE_KEY, minor_version=STORAGE_MINOR_VERSION
        )
        self.data: dict[str, Any] = empty_root()
        self._undo: dict[str, dict[str, Any]] = {}
        self.seed_lock = asyncio.Lock()

    # ------------------------------------------------------------------ io
    async def async_load(self) -> None:
        """Load data from disk."""
        stored = await self._store.async_load()
        root = empty_root()
        if isinstance(stored, dict):
            for key in root:
                if key in stored:
                    root[key] = stored[key]
            root["settings"] = {**default_settings(), **(stored.get("settings") or {})}
            _migrate_projects(root)
        self.data = root

    async def async_flush(self) -> None:
        """Write to disk immediately."""
        await self._store.async_save(self.data)

    @callback
    def _schedule_save(self) -> None:
        self._store.async_delay_save(lambda: self.data, SAVE_DELAY)

    # --------------------------------------------------------------- helpers
    def today(self) -> date:
        """Today in the HA time zone."""
        return dt_util.now().date()

    @property
    def revision(self) -> int:
        """Global revision."""
        return self.data["revision"]

    def is_empty(self) -> bool:
        """No items at all."""
        return not any(self.data[c] for c in COLLECTIONS)

    def counts(self) -> dict[str, int]:
        """Item counts."""
        return {c: len(self.data[c]) for c in COLLECTIONS}

    def get_data(self) -> dict[str, Any]:
        """Deep copy of all data."""
        return copy.deepcopy(self.data)

    def _item(self, kind: str, item_id: str) -> dict[str, Any]:
        item = self.data[KIND_TO_COLLECTION[kind]].get(item_id)
        if item is None:
            raise HaushaltError("not_found", f"{KIND_LABEL[kind]} nicht gefunden")
        return item

    def get_item(self, kind: str, item_id: str) -> dict[str, Any]:
        """Return a copy of an item."""
        return copy.deepcopy(self._item(kind, item_id))

    @staticmethod
    def _check_revision(item: dict[str, Any], expected: int | None) -> None:
        if expected is not None and expected != item["revision"]:
            raise HaushaltError("conflict", "Der Eintrag wurde zwischenzeitlich geändert")

    @staticmethod
    def _touch(item: dict[str, Any], user_id: str | None) -> None:
        item["updated_at"] = _now_iso()
        item["updated_by"] = user_id
        item["revision"] += 1

    def _log(
        self,
        user_id: str | None,
        kind: str,
        item_id: str,
        action: str,
        summary: str,
    ) -> None:
        self.data["activity"].insert(
            0,
            {
                "id": new_id(),
                "at": _now_iso(),
                "user_id": user_id,
                "kind": kind,
                "item_id": item_id,
                "action": action,
                "summary": summary,
            },
        )
        del self.data["activity"][MAX_ACTIVITY:]

    def _trim_completions(self) -> None:
        cutoff = self.today() - timedelta(days=COMPLETION_DAYS)
        cutoff_iso = dt_util.as_utc(
            dt_util.start_of_local_day(cutoff)
        ).isoformat()
        self.data["completions"] = [
            c for c in self.data["completions"] if c["at"] >= cutoff_iso
        ]

    @callback
    def _notify(
        self,
        kind: str,
        action: str,
        item_id: str | None,
        item: dict[str, Any] | None,
        user_id: str | None,
        context: Context | None = None,
    ) -> None:
        """Bump the global revision, persist and broadcast."""
        self.data["revision"] += 1
        self._schedule_save()
        if kind == "all":
            payload = {
                "revision": self.revision,
                "kind": "all",
                "action": "reload",
            }
        else:
            payload = {
                "revision": self.revision,
                "kind": kind,
                "action": action,
                "id": item_id,
                "item": copy.deepcopy(item),
                "user_id": user_id,
            }
        async_dispatcher_send(self.hass, SIGNAL_UPDATED, payload)
        self.hass.bus.async_fire(
            EVENT_UPDATED,
            {"kind": kind, "action": action, "id": item_id, "user_id": user_id},
            context=context,
        )

    def _reload(self, user_id: str | None, context: Context | None) -> None:
        self._notify("all", "reload", None, None, user_id, context)

    # ----------------------------------------------------------- validation
    def _validate_task(self, task: dict[str, Any]) -> None:
        rec = task.get("recurrence")
        if rec is not None:
            if rec.get("weekdays") and rec["freq"] != "week":
                raise HaushaltError(
                    "invalid_format", "weekdays ist nur bei freq=week erlaubt"
                )
        elif task.get("rotation") is not None:
            raise HaushaltError("invalid_format", "rotation benötigt recurrence")
        rot = task.get("rotation")
        if rot is not None:
            self._rotation_assignee(rot)
        a = task["assignee"]
        if a["mode"] == "user" and not a.get("primary"):
            raise HaushaltError("invalid_format", "assignee.primary fehlt")
        if task.get("project_id") and task["project_id"] not in self.data["projects"]:
            raise HaushaltError("invalid_format", "project_id unbekannt")
        if task.get("device_id") and task["device_id"] not in self.data["devices"]:
            raise HaushaltError("invalid_format", "device_id unbekannt")

    @staticmethod
    def _rotation_assignee(rot: dict[str, Any]) -> dict[str, Any]:
        """Assignee for a rotation; invalid_format if index/users are broken."""
        users = rot.get("users")
        idx = rot.get("index", 0)
        if (
            not isinstance(users, list)
            or not users
            or not isinstance(idx, int)
            or isinstance(idx, bool)
            or not 0 <= idx < len(users)
        ):
            raise HaushaltError("invalid_format", "rotation.index ungültig")
        return {"mode": "user", "primary": users[idx], "deputy": None}

    def _validate(self, kind: str, item: dict[str, Any]) -> None:
        if kind == "task":
            self._validate_task(item)

    # ------------------------------------------------------------- generic
    def _build(
        self, kind: str, fields: dict[str, Any], user_id: str | None
    ) -> dict[str, Any]:
        item = DEFAULTS[kind]()
        item.update(copy.deepcopy(fields))
        now = _now_iso()
        item.update(
            {
                "id": new_id(),
                "created_at": now,
                "created_by": user_id,
                "updated_at": now,
                "updated_by": user_id,
                "revision": 1,
            }
        )
        if kind == "task":
            rot = item.get("rotation")
            if rot is not None and "assignee" not in fields:
                item["assignee"] = self._rotation_assignee(rot)
        if kind == "project":
            for m in item["materials"]:
                m.setdefault("id", new_id())
        if kind == "idea":
            for i in item["items"]:
                i.setdefault("id", new_id())
        return item

    def create(
        self,
        kind: str,
        fields: dict[str, Any],
        user_id: str | None,
        context: Context | None = None,
        *,
        notify: bool = True,
    ) -> dict[str, Any]:
        """Create an item."""
        item = self._build(kind, fields, user_id)
        self._validate(kind, item)
        self.data[KIND_TO_COLLECTION[kind]][item["id"]] = item
        self._log(
            user_id,
            kind,
            item["id"],
            "created",
            f"{KIND_LABEL[kind]} „{item[TITLE_FIELD[kind]]}“ angelegt",
        )
        if notify:
            self._notify(kind, "created", item["id"], item, user_id, context)
        return copy.deepcopy(item)

    def update(
        self,
        kind: str,
        item_id: str,
        changes: dict[str, Any],
        user_id: str | None,
        expected_revision: int | None = None,
        context: Context | None = None,
    ) -> dict[str, Any]:
        """Update an item."""
        item = self._item(kind, item_id)
        self._check_revision(item, expected_revision)
        candidate = copy.deepcopy(item)
        changes = copy.deepcopy(changes)
        if kind == "task":
            if "recurrence" in changes and changes["recurrence"] is None:
                changes.setdefault("rotation", None)
            if changes.get("rotation") and "assignee" not in changes:
                changes["assignee"] = self._rotation_assignee(changes["rotation"])
        candidate.update(changes)
        if kind == "project":
            for m in candidate["materials"]:
                m.setdefault("id", new_id())
        if kind == "idea":
            for i in candidate["items"]:
                i.setdefault("id", new_id())
        self._validate(kind, candidate)
        rescheduled = kind == "task" and candidate["due"] != item["due"]
        item.clear()
        item.update(candidate)
        self._touch(item, user_id)
        action = "rescheduled" if rescheduled else "updated"
        self._log(
            user_id,
            kind,
            item_id,
            action,
            f"{KIND_LABEL[kind]} „{item[TITLE_FIELD[kind]]}“ "
            + ("verschoben" if rescheduled else "geändert"),
        )
        self._notify(kind, action, item_id, item, user_id, context)
        return copy.deepcopy(item)

    def delete(
        self,
        kind: str,
        item_id: str,
        user_id: str | None,
        expected_revision: int | None = None,
        context: Context | None = None,
        delete_tasks: bool = False,
    ) -> dict[str, str]:
        """Delete an item (cascading references)."""
        item = self._item(kind, item_id)
        self._check_revision(item, expected_revision)
        affected = False
        if kind == "project":
            for tid, task in list(self.data["tasks"].items()):
                if task.get("project_id") != item_id:
                    continue
                affected = True
                if delete_tasks:
                    del self.data["tasks"][tid]
                else:
                    task["project_id"] = None
                    self._touch(task, user_id)
        elif kind == "device":
            for task in self.data["tasks"].values():
                if task.get("device_id") == item_id:
                    affected = True
                    task["device_id"] = None
                    self._touch(task, user_id)
        title = item[TITLE_FIELD[kind]]
        del self.data[KIND_TO_COLLECTION[kind]][item_id]
        self._log(
            user_id, kind, item_id, "deleted", f"{KIND_LABEL[kind]} „{title}“ gelöscht"
        )
        if affected:
            self._reload(user_id, context)
        else:
            self._notify(kind, "deleted", item_id, None, user_id, context)
        return {"id": item_id}

    # ---------------------------------------------------------------- tasks
    def _purge_undo(self) -> None:
        now = time.monotonic()
        for token in [t for t, e in self._undo.items() if e["expires"] <= now]:
            del self._undo[token]

    async def async_active_user_ids(self) -> set[str]:
        """Ids of existing, active, non-system users."""
        return {
            u.id
            for u in await self.hass.auth.async_get_users()
            if u.is_active and not u.system_generated
        }

    def complete_task(
        self,
        task_id: str,
        user_id: str | None,
        context: Context | None = None,
        active_users: set[str] | None = None,
    ) -> dict[str, Any]:
        """Complete a task; returns {task, undo_token, next_due}.

        active_users: ids of existing active users; rotation skips all others.
        """
        task = self._item("task", task_id)
        if task["status"] != "open":
            raise HaushaltError("invalid_format", "Aufgabe ist bereits erledigt")
        snapshot = copy.deepcopy(task)
        today = self.today()
        now_iso = _now_iso()
        completion = {
            "task_id": task_id,
            "title": task["title"],
            "area": task["area"],
            "by": user_id,
            "at": now_iso,
            "due": task["due"],
            "priority": task["priority"],
        }
        self.data["completions"].append(completion)
        self._trim_completions()
        task["last_done"] = {"at": now_iso, "by": user_id}
        nxt: date | None = None
        rec = task.get("recurrence")
        if rec:
            nxt = next_due(parse_date(task["due"]), rec, today, today)
            task["due"] = nxt.isoformat()
            rot = task.get("rotation")
            if rot and rot["users"]:
                users = rot["users"]
                n = len(users)
                start = rot["index"] % n
                chosen = None
                for step in range(1, n + 1):
                    cand = (start + step) % n
                    if active_users is None or users[cand] in active_users:
                        chosen = cand
                        break
                if chosen is None:
                    rot["index"] = (start + 1) % n
                    task["assignee"] = {"mode": "all", "primary": None, "deputy": None}
                else:
                    rot["index"] = chosen
                    task["assignee"] = {
                        "mode": "user",
                        "primary": users[chosen],
                        "deputy": None,
                    }
        else:
            task["status"] = "done"
            task["completed_at"] = now_iso
            task["completed_by"] = user_id
        self._touch(task, user_id)
        self._log(
            user_id,
            "task",
            task_id,
            "completed",
            f"Aufgabe „{task['title']}“ erledigt",
        )
        self._purge_undo()
        token = new_id()
        self._undo[token] = {
            "task_id": task_id,
            "snapshot": snapshot,
            "post_revision": task["revision"],
            "completion": completion,
            "expires": time.monotonic() + UNDO_TTL_SECONDS,
        }
        next_iso = nxt.isoformat() if nxt else None
        self._notify("task", "completed", task_id, task, user_id, context)
        self.hass.bus.async_fire(
            EVENT_TASK_COMPLETED,
            {
                "task_id": task_id,
                "title": task["title"],
                "area": task["area"],
                "user_id": user_id,
                "next_due": next_iso,
            },
            context=context,
        )
        return {
            "task": copy.deepcopy(task),
            "undo_token": token,
            "next_due": next_iso,
        }

    def undo_task(
        self, token: str, user_id: str | None, context: Context | None = None
    ) -> dict[str, Any]:
        """Undo a completion."""
        self._purge_undo()
        entry = self._undo.get(token)
        if entry is None:
            raise HaushaltError("undo_expired", "Rückgängig nicht mehr möglich")
        task = self.data["tasks"].get(entry["task_id"])
        if task is None:
            del self._undo[token]
            raise HaushaltError("not_found", "Aufgabe nicht gefunden")
        if task["revision"] != entry["post_revision"]:
            del self._undo[token]
            raise HaushaltError("conflict", "Aufgabe wurde zwischenzeitlich geändert")
        del self._undo[token]
        restored = copy.deepcopy(entry["snapshot"])
        restored["revision"] = task["revision"]
        task.clear()
        task.update(restored)
        self._touch(task, user_id)
        completions = self.data["completions"]
        for i, comp in enumerate(completions):
            if comp is entry["completion"]:
                del completions[i]
                break
        self._log(
            user_id,
            "task",
            task["id"],
            "undone",
            f"Erledigung von „{task['title']}“ rückgängig gemacht",
        )
        self._notify("task", "undone", task["id"], task, user_id, context)
        return copy.deepcopy(task)

    def reopen_task(
        self, task_id: str, user_id: str | None, context: Context | None = None
    ) -> dict[str, Any]:
        """Reopen a done task."""
        task = self._item("task", task_id)
        if task["status"] != "done":
            raise HaushaltError("invalid_format", "Aufgabe ist nicht erledigt")
        task["status"] = "open"
        task["completed_at"] = None
        task["completed_by"] = None
        self._touch(task, user_id)
        self._log(
            user_id,
            "task",
            task_id,
            "updated",
            f"Aufgabe „{task['title']}“ wieder geöffnet",
        )
        self._notify("task", "updated", task_id, task, user_id, context)
        return copy.deepcopy(task)

    def bulk_reschedule(
        self,
        days: int,
        user_id: str | None,
        area: str | None = None,
        include_overdue: bool = True,
        only_mine: bool = False,
        context: Context | None = None,
        *,
        notify: bool = True,
    ) -> int:
        """Shift due dates of open tasks."""
        today = self.today()
        count = 0
        for task in self.data["tasks"].values():
            due = parse_date(task.get("due"))
            if task["status"] != "open" or due is None:
                continue
            if area and task["area"] != area:
                continue
            if not include_overdue and due < today:
                continue
            if only_mine and not is_mine(task, user_id):
                continue
            task["due"] = (due + timedelta(days=days)).isoformat()
            self._touch(task, user_id)
            count += 1
        if count or notify:
            self._log(
                user_id,
                "task",
                "",
                "rescheduled",
                f"{count} Aufgaben um {days} Tage verschoben",
            )
        if notify:
            self._reload(user_id, context)
        return count

    # ---------------------------------------------------------------- ideas
    def vote_idea(
        self, idea_id: str, user_id: str, context: Context | None = None
    ) -> dict[str, Any]:
        """Toggle vote."""
        idea = self._item("idea", idea_id)
        if user_id in idea["votes"]:
            idea["votes"].remove(user_id)
        else:
            idea["votes"].append(user_id)
        self._touch(idea, user_id)
        self._log(
            user_id, "idea", idea_id, "voted", f"Abstimmung für „{idea['title']}“"
        )
        self._notify("idea", "voted", idea_id, idea, user_id, context)
        return copy.deepcopy(idea)

    def comment_idea(
        self, idea_id: str, text: str, user_id: str, context: Context | None = None
    ) -> dict[str, Any]:
        """Add a comment."""
        idea = self._item("idea", idea_id)
        idea["comments"].append(
            {"id": new_id(), "user_id": user_id, "text": text, "at": _now_iso()}
        )
        self._touch(idea, user_id)
        self._log(
            user_id,
            "idea",
            idea_id,
            "commented",
            f"Kommentar zu „{idea['title']}“",
        )
        self._notify("idea", "commented", idea_id, idea, user_id, context)
        return copy.deepcopy(idea)

    def delete_comment(
        self,
        idea_id: str,
        comment_id: str,
        user_id: str,
        is_admin: bool,
        context: Context | None = None,
    ) -> dict[str, Any]:
        """Delete a comment (own or admin)."""
        idea = self._item("idea", idea_id)
        comment = next((c for c in idea["comments"] if c["id"] == comment_id), None)
        if comment is None:
            raise HaushaltError("not_found", "Kommentar nicht gefunden")
        if comment["user_id"] != user_id and not is_admin:
            raise HaushaltError("unauthorized", "Nur eigene Kommentare löschbar")
        idea["comments"].remove(comment)
        self._touch(idea, user_id)
        self._log(
            user_id,
            "idea",
            idea_id,
            "updated",
            f"Kommentar bei „{idea['title']}“ entfernt",
        )
        self._notify("idea", "updated", idea_id, idea, user_id, context)
        return copy.deepcopy(idea)

    def convert_idea(
        self,
        idea_id: str,
        kind: str,
        user_id: str | None,
        context: Context | None = None,
    ) -> dict[str, Any]:
        """Convert an idea into a task or project."""
        idea = self._item("idea", idea_id)
        if idea.get("converted"):
            raise HaushaltError("invalid_format", "Idee wurde bereits umgewandelt")
        if kind == "task":
            fields: dict[str, Any] = {
                "title": idea["title"],
                "notes": idea["body"],
                "room": idea["room"],
                "tags": list(idea["tags"]),
                "priority": idea["priority"],
                "source": "idea",
            }
            if idea["area"]:
                fields["area"] = idea["area"]
        else:
            fields = {
                "title": idea["title"],
                "description": idea["body"],
                "room": idea["room"],
                "tags": list(idea["tags"]),
                "priority": idea["priority"],
                "cover": {"garten": "garten", "technik": "technik"}.get(
                    idea["area"], "allgemein"
                ),
                "materials": [
                    {
                        "id": new_id(),
                        "text": i["text"],
                        "qty": None,
                        "cost": None,
                        "done": bool(i.get("done")),
                    }
                    for i in idea["items"]
                ],
            }
            if idea["area"]:
                fields["area"] = idea["area"]
        item = self.create(kind, fields, user_id, notify=False)
        idea["status"] = "geplant"
        idea["converted"] = {"kind": kind, "id": item["id"]}
        self._touch(idea, user_id)
        self._log(
            user_id,
            "idea",
            idea_id,
            "converted",
            f"Idee „{idea['title']}“ in {KIND_LABEL[kind]} umgewandelt",
        )
        self._reload(user_id, context)
        return {"idea": copy.deepcopy(idea), "item": item}

    # -------------------------------------------------------------- devices
    def device_service_done(
        self,
        device_id: str,
        on: str | None,
        user_id: str | None,
        context: Context | None = None,
    ) -> dict[str, Any]:
        """Record a service date."""
        device = self._item("device", device_id)
        device["last_service"] = on or self.today().isoformat()
        self._touch(device, user_id)
        self._log(
            user_id,
            "device",
            device_id,
            "updated",
            f"Wartung für „{device['name']}“ eingetragen",
        )
        self._notify("device", "updated", device_id, device, user_id, context)
        return copy.deepcopy(device)

    def warranty_check(self, context: Context | None = None) -> int:
        """Create reminder tasks for warranties (daily job)."""
        today = self.today()
        created = 0
        for device in self.data["devices"].values():
            until = parse_date(device.get("warranty_until"))
            days = device.get("warranty_remind_days")
            if until is None or not days or until < today:
                continue
            tid = device.get("warranty_task_id")
            if tid and tid in self.data["tasks"]:
                continue
            due = until - timedelta(days=days)
            task = self.create(
                "task",
                {
                    "title": f"Garantie läuft ab: {device['name']}",
                    "area": "technik",
                    "due": due.isoformat(),
                    "priority": "normal",
                    "device_id": device["id"],
                    "source": "warranty",
                    "notes": f"Garantie endet am {until.isoformat()}.",
                },
                None,
                notify=False,
            )
            device["warranty_task_id"] = task["id"]
            self._touch(device, None)
            created += 1
        if created:
            self._reload(None, context)
        return created

    # ------------------------------------------------------------- settings
    def update_settings(
        self,
        changes: dict[str, Any],
        user_id: str | None,
        context: Context | None = None,
    ) -> dict[str, Any]:
        """Update settings."""
        settings = self.data["settings"]
        settings.update(changes)
        self._log(user_id, "settings", "settings", "updated", "Einstellungen geändert")
        self._notify("settings", "updated", "settings", settings, user_id, context)
        return copy.deepcopy(settings)

    def set_vacation(
        self,
        active: bool,
        days: int | None,
        user_id: str | None,
        context: Context | None = None,
    ) -> dict[str, Any]:
        """Enable/disable vacation mode."""
        count = 0
        if active:
            if not days:
                raise HaushaltError("invalid_format", "days ist erforderlich")
            count = self.bulk_reschedule(
                days, user_id, include_overdue=True, notify=False
            )
            self.data["settings"]["vacation"] = {
                "active": True,
                "until": (self.today() + timedelta(days=days)).isoformat(),
            }
        else:
            self.data["settings"]["vacation"] = {"active": False, "until": None}
        self._log(
            user_id,
            "settings",
            "settings",
            "updated",
            "Urlaubsmodus " + ("aktiviert" if active else "beendet"),
        )
        self._reload(user_id, context)
        return {"settings": copy.deepcopy(self.data["settings"]), "count": count}

    # -------------------------------------------------------- export/import
    def export(self) -> dict[str, Any]:
        """Export all data."""
        return {"version": 1, "exported_at": _now_iso(), "data": self.get_data()}

    def _clean_import_item(
        self, kind: str, key: str, raw: dict[str, Any]
    ) -> dict[str, Any]:
        """Validate one imported item like create; raise invalid_format."""
        from . import websocket as ws  # lazy: avoid circular import

        meta = (
            "id", "created_at", "created_by", "updated_at", "updated_by", "revision",
        )
        extra_allowed = {
            "task": (
                "source", "status", "completed_at", "completed_by", "last_done",
            ),
            "project": (),
            "idea": ("votes", "comments", "converted"),
            "device": ("warranty_task_id",),
        }[kind]
        where = f"{KIND_LABEL[kind]} {key}"
        user_fields = {
            k: v for k, v in raw.items() if k not in meta and k not in extra_allowed
        }
        schema = vol.Schema(
            {
                vol.Required(ws.REQUIRED[kind]): ws.FIELDS[kind][ws.REQUIRED[kind]],
                **{
                    vol.Optional(k): v
                    for k, v in ws.FIELDS[kind].items()
                    if k != ws.REQUIRED[kind]
                },
            },
            extra=vol.PREVENT_EXTRA,
        )
        rot_raw = user_fields.get("rotation")
        if isinstance(rot_raw, dict) and rot_raw.get("users") == []:
            user_fields["rotation"] = None
        try:
            valid = schema(user_fields)
        except vol.Invalid as err:
            raise HaushaltError("invalid_format", f"Import: {where}: {err}") from err
        item = DEFAULTS[kind]()
        item.update(copy.deepcopy(valid))
        # extra (system) fields with basic checks
        try:
            if kind == "task":
                item["source"] = vol.In(ws.TASK_SOURCES)(raw.get("source", "manual"))
                item["status"] = vol.In(("open", "done"))(raw.get("status", "open"))
                for f in ("completed_at", "completed_by"):
                    item[f] = vol.Any(None, str)(raw.get(f))
                ld = raw.get("last_done")
                item["last_done"] = vol.Any(
                    None,
                    vol.Schema(
                        {
                            vol.Required("at"): str,
                            vol.Optional("by", default=None): vol.Any(None, str),
                        },
                        extra=vol.PREVENT_EXTRA,
                    ),
                )(ld)
            elif kind == "idea":
                item["votes"] = vol.All([str])(raw.get("votes", []))
                item["comments"] = [
                    vol.Schema(
                        {
                            vol.Required("id"): str,
                            vol.Required("user_id"): vol.Any(None, str),
                            vol.Required("text"): vol.All(str, vol.Length(1, 1000)),
                            vol.Required("at"): str,
                        },
                        extra=vol.PREVENT_EXTRA,
                    )(c)
                    for c in raw.get("comments", [])
                ]
                item["converted"] = vol.Any(
                    None,
                    vol.Schema(
                        {
                            vol.Required("kind"): vol.In(("task", "project")),
                            vol.Required("id"): str,
                        },
                        extra=vol.PREVENT_EXTRA,
                    ),
                )(raw.get("converted"))
            elif kind == "device":
                item["warranty_task_id"] = vol.Any(None, str)(
                    raw.get("warranty_task_id")
                )
            for f in ("created_by", "updated_by"):
                item[f] = vol.Any(None, str)(raw.get(f))
            now = _now_iso()
            item["created_at"] = str(raw.get("created_at") or now)
            item["updated_at"] = str(raw.get("updated_at") or now)
            rev = raw.get("revision", 1)
            if isinstance(rev, bool) or not isinstance(rev, int) or rev < 1:
                raise vol.Invalid("revision ungültig")
            item["revision"] = rev
        except (vol.Invalid, TypeError) as err:
            raise HaushaltError("invalid_format", f"Import: {where}: {err}") from err
        item["id"] = key
        for m in item.get("materials", []):
            m.setdefault("id", new_id())
        for i in item.get("items", []):
            i.setdefault("id", new_id())
        if kind == "task":
            rec = item.get("recurrence")
            rot = item.get("rotation")
            if rec is None:
                item["rotation"] = None
            elif rot is not None:
                if not rot["users"]:
                    item["rotation"] = None
                else:
                    rot["index"] = rot["index"] % len(rot["users"])
            if rec and rec.get("weekdays") and rec["freq"] != "week":
                raise HaushaltError(
                    "invalid_format", f"Import: {where}: weekdays nur bei freq=week"
                )
            a = item["assignee"]
            if a["mode"] == "user" and not a.get("primary"):
                raise HaushaltError(
                    "invalid_format", f"Import: {where}: assignee.primary fehlt"
                )
        return item

    def import_data(
        self,
        payload: dict[str, Any],
        mode: str,
        user_id: str | None,
        context: Context | None = None,
    ) -> dict[str, int]:
        """Import data (replace or merge)."""
        if payload.get("version") != 1 or not isinstance(payload.get("data"), dict):
            raise HaushaltError("invalid_format", "Ungültiges Exportformat")
        src = payload["data"]
        cleaned: dict[str, dict[str, Any]] = {}
        for kind, coll in KIND_TO_COLLECTION.items():
            items = src.get(coll) or {}
            if not isinstance(items, dict):
                raise HaushaltError("invalid_format", f"{coll} muss ein Objekt sein")
            cleaned[coll] = {}
            for key, raw in items.items():
                if not isinstance(raw, dict):
                    raise HaushaltError(
                        "invalid_format", f"Ungültiger Eintrag in {coll}: {key}"
                    )
                cleaned[coll][str(key)] = self._clean_import_item(kind, str(key), raw)
        # dangling references -> null
        project_ids = set(cleaned["projects"]) | (
            set(self.data["projects"]) if mode == "merge" else set()
        )
        device_ids = set(cleaned["devices"]) | (
            set(self.data["devices"]) if mode == "merge" else set()
        )
        for task in cleaned["tasks"].values():
            if task.get("project_id") and task["project_id"] not in project_ids:
                task["project_id"] = None
            if task.get("device_id") and task["device_id"] not in device_ids:
                task["device_id"] = None
        for dev in cleaned["devices"].values():
            if dev.get("warranty_task_id") and dev["warranty_task_id"] not in (
                set(cleaned["tasks"]) | set(self.data["tasks"])
            ):
                dev["warranty_task_id"] = None
        if isinstance(src.get("settings"), dict):
            try:
                _settings_schema()(src["settings"])
            except vol.Invalid as err:
                raise HaushaltError("invalid_format", f"settings: {err}") from err
        counts: dict[str, int] = {}
        if mode == "replace":
            for coll, items in cleaned.items():
                self.data[coll] = items
                counts[coll] = len(items)
            if isinstance(src.get("settings"), dict):
                self.data["settings"] = {**default_settings(), **src["settings"]}
            if isinstance(src.get("completions"), list):
                self.data["completions"] = [
                    c for c in src["completions"] if isinstance(c, dict) and "at" in c
                ]
                self._trim_completions()
        else:
            for coll, items in cleaned.items():
                added = 0
                for key, item in items.items():
                    if key not in self.data[coll]:
                        self.data[coll][key] = item
                        added += 1
                counts[coll] = added
        self._log(
            user_id,
            "settings",
            "import",
            "imported",
            f"Daten importiert ({mode})",
        )
        self._reload(user_id, context)
        return counts

    def seed(
        self,
        demo: dict[str, Any],
        user_id: str | None,
        context: Context | None = None,
    ) -> dict[str, int]:
        """Replace content with demo data."""
        for coll in COLLECTIONS:
            self.data[coll] = demo[coll]
        self.data["completions"] = demo["completions"]
        self.data["activity"] = []
        self._log(user_id, "settings", "seed", "imported", "Demo-Daten geladen")
        self._reload(user_id, context)
        return self.counts()
