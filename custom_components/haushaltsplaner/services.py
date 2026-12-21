"""Services (CONTRACT §5)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv

from .const import (
    AREAS,
    DATA_STORE,
    DOMAIN,
    FREQS,
    PRIORITIES,
    RECURRENCE_MODES,
)
from .store import KIND_TO_COLLECTION, HaushaltError, HaushaltsStore

SERVICE_TASK_CREATE = "task_create"
SERVICE_TASK_COMPLETE = "task_complete"
SERVICE_BULK_RESCHEDULE = "bulk_reschedule"
SERVICE_IDEA_CREATE = "idea_create"
SERVICE_ITEM_CREATE = "item_create"
SERVICE_ITEM_UPDATE = "item_update"

ITEM_KINDS = ("task", "project", "idea", "device")

TASK_CREATE_SCHEMA = vol.Schema(
    {
        vol.Required("title"): vol.All(cv.string, vol.Strip, vol.Length(min=1, max=200)),
        vol.Optional("area"): vol.In(AREAS),
        vol.Optional("due"): cv.date,
        vol.Optional("priority"): vol.In(PRIORITIES),
        vol.Optional("tags"): vol.All(cv.ensure_list, [vol.All(cv.string, vol.Length(min=1, max=40))], vol.Length(max=20)),
        vol.Optional("notes"): vol.All(cv.string, vol.Length(max=5000)),
        vol.Optional("assignee"): cv.string,
        vol.Optional("duration_min"): vol.All(vol.Coerce(int), vol.Range(min=1, max=100000)),
        vol.Optional("recurrence_freq"): vol.In(FREQS),
        vol.Optional("recurrence_interval"): vol.All(vol.Coerce(int), vol.Range(min=1, max=365)),
        vol.Optional("recurrence_mode"): vol.In(RECURRENCE_MODES),
        vol.Optional("dedupe", default=True): cv.boolean,
    }
)
TASK_COMPLETE_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Optional("task_id"): cv.string,
            vol.Optional("title"): cv.string,
            vol.Optional("missing_ok", default=False): cv.boolean,
        }
    ),
    cv.has_at_least_one_key("task_id", "title"),
)
BULK_RESCHEDULE_SCHEMA = vol.Schema(
    {
        vol.Required("days"): vol.All(vol.Coerce(int), vol.Range(min=-365, max=365)),
        vol.Optional("area"): vol.In(AREAS),
        vol.Optional("include_overdue", default=True): cv.boolean,
    }
)
IDEA_CREATE_SCHEMA = vol.Schema(
    {
        vol.Required("title"): vol.All(cv.string, vol.Strip, vol.Length(min=1, max=200)),
        vol.Optional("body"): vol.All(cv.string, vol.Length(max=5000)),
        vol.Optional("tags"): vol.All(cv.ensure_list, [vol.All(cv.string, vol.Length(min=1, max=40))], vol.Length(max=20)),
    }
)


ITEM_CREATE_SCHEMA = vol.Schema(
    {
        vol.Required("kind"): vol.In(ITEM_KINDS),
        vol.Required("data"): dict,
        vol.Optional("dedupe", default=True): cv.boolean,
    }
)


ITEM_UPDATE_SCHEMA = vol.Schema(
    {
        vol.Required("kind"): vol.In(ITEM_KINDS),
        vol.Required("item_id"): cv.string,
        vol.Required("changes"): dict,
    }
)


def _store(hass: HomeAssistant) -> HaushaltsStore:
    store = (hass.data.get(DOMAIN) or {}).get(DATA_STORE)
    if store is None:
        raise ServiceValidationError("Haushaltsplaner ist nicht geladen")
    return store


def _resolve_assignee(hass: HomeAssistant, value: str) -> str:
    """user_id or person.* entity -> user_id."""
    if value.startswith("person."):
        state = hass.states.get(value)
        user_id = state.attributes.get("user_id") if state else None
        if not user_id:
            raise ServiceValidationError(
                f"Person {value} nicht gefunden oder ohne Benutzerkonto"
            )
        return user_id
    return value


async def _async_resolve_user(hass: HomeAssistant, value: str) -> str:
    user_id = _resolve_assignee(hass, value)
    if await hass.auth.async_get_user(user_id) is None:
        raise ServiceValidationError(f"Benutzer {value} unbekannt")
    return user_id


def _norm(title: str) -> str:
    return " ".join(title.casefold().split())


def _find_open(store: HaushaltsStore, title: str) -> dict[str, Any] | None:
    wanted = _norm(title)
    for task in store.data["tasks"].values():
        if task["status"] == "open" and _norm(task["title"]) == wanted:
            return task
    return None


@callback
def async_register_services(hass: HomeAssistant) -> None:
    """Register services."""

    async def task_create(call: ServiceCall) -> ServiceResponse:
        store = _store(hass)
        data = dict(call.data)
        user_id = call.context.user_id
        dedupe = data.pop("dedupe")
        if dedupe and (existing := _find_open(store, data["title"])):
            return {"task_id": existing["id"], "created": False}
        fields: dict[str, Any] = {
            k: data[k]
            for k in ("title", "area", "priority", "tags", "notes", "duration_min")
            if k in data
        }
        if "due" in data:
            fields["due"] = data["due"].isoformat()
        if "assignee" in data:
            assignee = await _async_resolve_user(hass, data["assignee"])
            fields["assignee"] = {"mode": "user", "primary": assignee, "deputy": None}
        if "recurrence_freq" in data:
            fields["recurrence"] = {
                "freq": data["recurrence_freq"],
                "interval": data.get("recurrence_interval", 1),
                "weekdays": None,
                "mode": data.get("recurrence_mode", "fixed"),
            }
        elif "recurrence_interval" in data or "recurrence_mode" in data:
            raise ServiceValidationError("recurrence_freq fehlt")
        fields["source"] = "automation" if user_id is None else "service"
        try:
            task = store.create("task", fields, user_id, call.context)
        except HaushaltError as err:
            raise ServiceValidationError(err.message) from err
        return {"task_id": task["id"], "created": True}

    async def task_complete(call: ServiceCall) -> ServiceResponse:
        store = _store(hass)
        task_id = call.data.get("task_id")
        if not task_id:
            task = _find_open(store, call.data["title"])
            if task is None and call.data.get("missing_ok"):
                return {"task_id": None, "next_due": None}
            if task is None:
                raise ServiceValidationError(
                    f"Keine offene Aufgabe „{call.data['title']}“ gefunden"
                )
            task_id = task["id"]
        try:
            result = store.complete_task(
                task_id,
                call.context.user_id,
                call.context,
                await store.async_active_user_ids(),
            )
        except HaushaltError as err:
            raise ServiceValidationError(err.message) from err
        return {"task_id": task_id, "next_due": result["next_due"]}

    async def bulk_reschedule(call: ServiceCall) -> ServiceResponse:
        store = _store(hass)
        count = store.bulk_reschedule(
            call.data["days"],
            call.context.user_id,
            call.data.get("area"),
            call.data["include_overdue"],
            False,
            call.context,
        )
        return {"count": count}

    async def idea_create(call: ServiceCall) -> ServiceResponse:
        store = _store(hass)
        fields = {k: call.data[k] for k in ("title", "body", "tags") if k in call.data}
        idea = store.create("idea", fields, call.context.user_id, call.context)
        return {"idea_id": idea["id"]}

    async def item_create(call: ServiceCall) -> ServiceResponse:
        """Create any item (task, project, idea, device) with all fields."""
        from .websocket import TITLE_KEYS, item_fields_schema  # noqa: PLC0415

        store = _store(hass)
        kind = call.data["kind"]
        try:
            fields = item_fields_schema(kind)(dict(call.data["data"]))
        except vol.Invalid as err:
            raise ServiceValidationError(f"Ungültige Daten: {err}") from err
        if kind == "task":
            fields.setdefault(
                "source", "automation" if call.context.user_id is None else "service"
            )
        if call.data["dedupe"]:
            key = TITLE_KEYS[kind]
            wanted = _norm(fields[key])
            collection = store.data[KIND_TO_COLLECTION[kind]]
            for existing in collection.values():
                if _norm(existing.get(key, "")) == wanted and existing.get(
                    "status", "open"
                ) not in ("done", "fertig", "archiv"):
                    return {"kind": kind, "id": existing["id"], "created": False}
        try:
            item = store.create(kind, fields, call.context.user_id, call.context)
        except HaushaltError as err:
            raise ServiceValidationError(err.message) from err
        return {"kind": kind, "id": item["id"], "created": True}

    async def item_update(call: ServiceCall) -> ServiceResponse:
        """Change fields of an item; does nothing if nothing really changes."""
        from .websocket import item_changes_schema  # noqa: PLC0415

        store = _store(hass)
        kind = call.data["kind"]
        try:
            changes = item_changes_schema(kind)(dict(call.data["changes"]))
            current = store.get_item(kind, call.data["item_id"])
        except vol.Invalid as err:
            raise ServiceValidationError(f"Ungültige Daten: {err}") from err
        except HaushaltError as err:
            raise ServiceValidationError(err.message) from err
        changes = {k: v for k, v in changes.items() if current.get(k) != v}
        if not changes:
            return {"kind": kind, "id": call.data["item_id"], "changed": False}
        try:
            store.update(
                kind, call.data["item_id"], changes, call.context.user_id, None, call.context
            )
        except HaushaltError as err:
            raise ServiceValidationError(err.message) from err
        return {"kind": kind, "id": call.data["item_id"], "changed": True}

    for name, handler, schema in (
        (SERVICE_TASK_CREATE, task_create, TASK_CREATE_SCHEMA),
        (SERVICE_TASK_COMPLETE, task_complete, TASK_COMPLETE_SCHEMA),
        (SERVICE_BULK_RESCHEDULE, bulk_reschedule, BULK_RESCHEDULE_SCHEMA),
        (SERVICE_IDEA_CREATE, idea_create, IDEA_CREATE_SCHEMA),
        (SERVICE_ITEM_CREATE, item_create, ITEM_CREATE_SCHEMA),
        (SERVICE_ITEM_UPDATE, item_update, ITEM_UPDATE_SCHEMA),
    ):
        hass.services.async_register(
            DOMAIN,
            name,
            handler,
            schema=schema,
            supports_response=SupportsResponse.OPTIONAL,
        )


@callback
def async_unregister_services(hass: HomeAssistant) -> None:
    """Remove services."""
    for name in (
        SERVICE_TASK_CREATE,
        SERVICE_TASK_COMPLETE,
        SERVICE_BULK_RESCHEDULE,
        SERVICE_IDEA_CREATE,
        SERVICE_ITEM_CREATE,
        SERVICE_ITEM_UPDATE,
    ):
        hass.services.async_remove(DOMAIN, name)
