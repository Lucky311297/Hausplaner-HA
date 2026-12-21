"""WebSocket API (CONTRACT §4)."""

from __future__ import annotations

from datetime import date
from functools import wraps
from typing import Any, Callable

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import (
    AREAS,
    ASSIGNEE_MODES,
    DOMAIN,
    FREQS,
    IDEA_STATUSES,
    PRIORITIES,
    PROJECT_COVERS,
    PROJECT_STATUSES,
    RECURRENCE_MODES,
    SEASONS,
    SIGNAL_UPDATED,
    TASK_SOURCES,
    DATA_STORE,
)
from .seed import build_demo
from .store import HaushaltError, HaushaltsStore

PREFIX = f"{DOMAIN}/"


# ----------------------------------------------------------------- validators
def _date(value: Any) -> str:
    try:
        return date.fromisoformat(str(value)).isoformat()
    except ValueError as err:
        raise vol.Invalid("expected YYYY-MM-DD") from err


def _text(max_len: int, min_len: int = 0) -> vol.All:
    return vol.All(str, vol.Length(min=min_len, max=max_len))


def _opt(validator: Any) -> vol.Any:
    return vol.Any(None, validator)


TITLE = vol.All(str, vol.Strip, vol.Length(min=1, max=200))
LONG = _text(5000)
SHORT_OPT = _opt(_text(200))
DATE = _date


def _date_or_none(value: Any) -> str | None:
    """Optional date; None and empty string both mean "no date"."""
    if value is None or value == "":
        return None
    return _date(value)


DATE_OPT = _date_or_none
TAGS = vol.All([_text(40, 1)], vol.Length(max=20))
AREA = vol.In(AREAS)
PRIORITY = vol.In(PRIORITIES)
ID = _text(64, 1)
URL = _text(2000, 1)

ASSIGNEE = vol.Schema(
    {
        vol.Optional("mode", default="none"): vol.In(ASSIGNEE_MODES),
        vol.Optional("primary", default=None): _opt(ID),
        vol.Optional("deputy", default=None): _opt(ID),
    },
    extra=vol.PREVENT_EXTRA,
)
ROTATION = vol.Schema(
    {
        vol.Required("users"): vol.All([ID], vol.Length(min=1, max=20)),
        vol.Optional("index", default=0): vol.All(int, vol.Range(min=0)),
    },
    extra=vol.PREVENT_EXTRA,
)
RECURRENCE = vol.Schema(
    {
        vol.Required("freq"): vol.In(FREQS),
        vol.Optional("interval", default=1): vol.All(int, vol.Range(min=1, max=365)),
        vol.Optional("weekdays", default=None): _opt(
            vol.All(
                [vol.All(int, vol.Range(min=0, max=6))],
                vol.Length(min=1, max=7),
            )
        ),
        vol.Optional("mode", default="fixed"): vol.In(RECURRENCE_MODES),
    },
    extra=vol.PREVENT_EXTRA,
)
BUDGET = vol.Schema(
    {
        vol.Required("estimated"): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("spent", default=0.0): vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Optional("currency", default="EUR"): _text(8, 1),
    },
    extra=vol.PREVENT_EXTRA,
)
MATERIAL = vol.Schema(
    {
        vol.Optional("id"): ID,
        vol.Required("text"): _text(200, 1),
        vol.Optional("qty", default=None): _opt(_text(50)),
        vol.Optional("cost", default=None): _opt(vol.All(vol.Coerce(float), vol.Range(min=0))),
        vol.Optional("done", default=False): bool,
    },
    extra=vol.PREVENT_EXTRA,
)
IDEA_ITEM = vol.Schema(
    {
        vol.Optional("id"): ID,
        vol.Required("text"): _text(200, 1),
        vol.Optional("done", default=False): bool,
    },
    extra=vol.PREVENT_EXTRA,
)
CONTRACTOR = vol.Schema(
    {
        vol.Optional("name", default=None): SHORT_OPT,
        vol.Optional("phone", default=None): SHORT_OPT,
        vol.Optional("email", default=None): SHORT_OPT,
        vol.Optional("note", default=None): _opt(_text(1000)),
    },
    extra=vol.PREVENT_EXTRA,
)

TASK_FIELDS: dict[str, Any] = {
    "title": TITLE,
    "notes": LONG,
    "area": AREA,
    "room": SHORT_OPT,
    "tags": TAGS,
    "priority": PRIORITY,
    "due": DATE_OPT,
    "duration_min": _opt(vol.All(int, vol.Range(min=1, max=100000))),
    "season": _opt(vol.In(SEASONS)),
    "assignee": ASSIGNEE,
    "rotation": _opt(ROTATION),
    "recurrence": _opt(RECURRENCE),
    "project_id": _opt(ID),
    "device_id": _opt(ID),
}
PROJECT_FIELDS: dict[str, Any] = {
    "title": TITLE,
    "description": LONG,
    "area": AREA,
    "status": vol.In(PROJECT_STATUSES),
    "start": DATE_OPT,
    "due": DATE_OPT,
    "cover": _opt(vol.In(PROJECT_COVERS)),
    "room": SHORT_OPT,
    "tags": TAGS,
    "priority": PRIORITY,
    "budget": _opt(BUDGET),
    "materials": vol.All([MATERIAL], vol.Length(max=200)),
}
IDEA_FIELDS: dict[str, Any] = {
    "title": TITLE,
    "body": LONG,
    "items": vol.All([IDEA_ITEM], vol.Length(max=200)),
    "links": vol.All([URL], vol.Length(max=50)),
    "area": _opt(AREA),
    "room": SHORT_OPT,
    "tags": TAGS,
    "priority": PRIORITY,
    "status": vol.In(IDEA_STATUSES),
}
DEVICE_FIELDS: dict[str, Any] = {
    "name": TITLE,
    "category": SHORT_OPT,
    "location": SHORT_OPT,
    "model": SHORT_OPT,
    "serial": SHORT_OPT,
    "purchase_date": DATE_OPT,
    "warranty_until": DATE_OPT,
    "warranty_remind_days": _opt(vol.All(int, vol.Range(min=1, max=365))),
    "last_service": DATE_OPT,
    "service_interval_months": _opt(vol.All(int, vol.Range(min=1, max=600))),
    "notes": LONG,
    "contractor": CONTRACTOR,
}
FIELDS = {
    "task": TASK_FIELDS,
    "project": PROJECT_FIELDS,
    "idea": IDEA_FIELDS,
    "device": DEVICE_FIELDS,
}
REQUIRED = {"task": "title", "project": "title", "idea": "title", "device": "name"}


def _create_schema(kind: str) -> dict[Any, Any]:
    schema: dict[Any, Any] = {}
    for key, validator in FIELDS[kind].items():
        marker = vol.Required if key == REQUIRED[kind] else vol.Optional
        schema[marker(key)] = validator
    if kind == "task":
        schema[vol.Optional("source")] = vol.In(TASK_SOURCES)
    schema[vol.Optional("expected_revision")] = int  # tolerated, ignored on create
    return schema


TITLE_KEYS = REQUIRED


def item_fields_schema(kind: str) -> vol.Schema:
    """Schema for the item_create service (same rules as the panel)."""
    schema = _create_schema(kind)
    schema.pop(vol.Optional("expected_revision"), None)
    return vol.Schema(schema, extra=vol.PREVENT_EXTRA)


def item_changes_schema(kind: str) -> vol.Schema:
    """Schema for the item_update service changes."""
    return vol.All(
        vol.Schema(
            {vol.Optional(k): v for k, v in FIELDS[kind].items()},
            extra=vol.PREVENT_EXTRA,
        ),
        vol.Length(min=1),
    )


def _update_schema(kind: str) -> dict[Any, Any]:
    return {
        vol.Required("item_id"): ID,
        vol.Required("changes"): vol.All(
            vol.Schema(
                {vol.Optional(k): v for k, v in FIELDS[kind].items()},
                extra=vol.PREVENT_EXTRA,
            ),
            vol.Length(min=1),
        ),
        vol.Optional("expected_revision"): int,
    }


# --------------------------------------------------------------------- helpers
def _store(hass: HomeAssistant) -> HaushaltsStore:
    store = (hass.data.get(DOMAIN) or {}).get(DATA_STORE)
    if store is None:
        raise HaushaltError("not_found", "Haushaltsplaner ist nicht geladen")
    return store


def _handle(
    func: Callable[[HomeAssistant, websocket_api.ActiveConnection, dict, HaushaltsStore], Any],
    *,
    admin: bool = False,
) -> Callable[..., None]:
    """Wrap a handler: store lookup, admin check, error mapping."""

    @wraps(func)
    @callback
    def wrapper(
        hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
    ) -> None:
        try:
            if admin and not connection.user.is_admin:
                raise HaushaltError("unauthorized", "Administratorrechte erforderlich")
            result = func(hass, connection, msg, _store(hass))
        except HaushaltError as err:
            connection.send_error(msg["id"], err.code, err.message)
            return
        connection.send_result(msg["id"], result)

    return wrapper


def _cmd(name: str, schema: dict | None = None, *, admin: bool = False):
    """Register-ready decorator combining websocket_command and _handle."""

    def decorator(func):
        full = {vol.Required("type"): PREFIX + name, **(schema or {})}
        return websocket_api.websocket_command(full)(_handle(func, admin=admin))

    return decorator


def _uid(connection: websocket_api.ActiveConnection) -> str:
    return connection.user.id


# ------------------------------------------------------------------- commands
@_cmd("get_data")
def ws_get_data(hass, connection, msg, store):
    """Return all data."""
    return {
        "data": store.get_data(),
        "server_date": store.today().isoformat(),
        "user_id": _uid(connection),
    }


@websocket_api.websocket_command({vol.Required("type"): PREFIX + "subscribe"})
@callback
def ws_subscribe(hass, connection, msg):
    """Subscribe to changes."""
    msg_id = msg["id"]

    @callback
    def forward(payload: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg_id, payload))

    connection.subscriptions[msg_id] = async_dispatcher_connect(
        hass, SIGNAL_UPDATED, forward
    )
    connection.send_result(msg_id)


@websocket_api.websocket_command({vol.Required("type"): PREFIX + "users"})
@websocket_api.async_response
async def ws_users(hass, connection, msg):
    """List active users."""
    pictures: dict[str, str] = {}
    for state in hass.states.async_all("person"):
        uid = state.attributes.get("user_id")
        pic = state.attributes.get("entity_picture")
        if uid and pic:
            pictures[uid] = pic
    users = await hass.auth.async_get_users()
    result = [
        {
            "id": u.id,
            "name": u.name or "",
            "is_admin": u.is_admin,
            "picture": pictures.get(u.id),
        }
        for u in users
        if u.is_active and not u.system_generated
    ]
    connection.send_result(msg["id"], result)


def _register_crud(kind: str):
    create_schema = _create_schema(kind)
    update_schema = _update_schema(kind)

    @_cmd(f"{kind}/create", create_schema)
    def create(hass, connection, msg, store):
        fields = {
            k: v for k, v in msg.items() if k not in ("id", "type", "expected_revision")
        }
        return store.create(kind, fields, _uid(connection), connection.context(msg))

    @_cmd(f"{kind}/update", update_schema)
    def update(hass, connection, msg, store):
        return store.update(
            kind,
            msg["item_id"],
            msg["changes"],
            _uid(connection),
            msg.get("expected_revision"),
            connection.context(msg),
        )

    delete_schema: dict[Any, Any] = {
        vol.Required("item_id"): ID,
        vol.Optional("expected_revision"): int,
    }
    if kind == "project":
        delete_schema[vol.Optional("delete_tasks", default=False)] = bool

    @_cmd(f"{kind}/delete", delete_schema)
    def delete(hass, connection, msg, store):
        return store.delete(
            kind,
            msg["item_id"],
            _uid(connection),
            msg.get("expected_revision"),
            connection.context(msg),
            delete_tasks=msg.get("delete_tasks", False),
        )

    return create, update, delete


(
    ws_task_create,
    ws_task_update,
    ws_task_delete,
) = _register_crud("task")
(
    ws_project_create,
    ws_project_update,
    ws_project_delete,
) = _register_crud("project")
(
    ws_idea_create,
    ws_idea_update,
    ws_idea_delete,
) = _register_crud("idea")
(
    ws_device_create,
    ws_device_update,
    ws_device_delete,
) = _register_crud("device")


@websocket_api.websocket_command(
    {vol.Required("type"): PREFIX + "task/complete", vol.Required("item_id"): ID}
)
@websocket_api.async_response
async def ws_task_complete(hass, connection, msg):
    """Complete a task."""
    try:
        store = _store(hass)
        active = await store.async_active_user_ids()
        result = store.complete_task(
            msg["item_id"], _uid(connection), connection.context(msg), active
        )
    except HaushaltError as err:
        connection.send_error(msg["id"], err.code, err.message)
        return
    connection.send_result(msg["id"], result)


@_cmd("task/undo", {vol.Required("undo_token"): _text(128, 1)})
def ws_task_undo(hass, connection, msg, store):
    """Undo a completion."""
    return store.undo_task(msg["undo_token"], _uid(connection), connection.context(msg))


@_cmd("task/reopen", {vol.Required("item_id"): ID})
def ws_task_reopen(hass, connection, msg, store):
    """Reopen a done task."""
    return store.reopen_task(msg["item_id"], _uid(connection), connection.context(msg))


@_cmd(
    "task/bulk_reschedule",
    {
        vol.Required("days"): vol.All(int, vol.Range(min=-365, max=365)),
        vol.Optional("area"): AREA,
        vol.Optional("include_overdue", default=True): bool,
        vol.Optional("only_mine", default=False): bool,
    },
)
def ws_bulk_reschedule(hass, connection, msg, store):
    """Shift due dates."""
    count = store.bulk_reschedule(
        msg["days"],
        _uid(connection),
        msg.get("area"),
        msg["include_overdue"],
        msg["only_mine"],
        connection.context(msg),
    )
    return {"count": count}


@_cmd("idea/vote", {vol.Required("item_id"): ID})
def ws_idea_vote(hass, connection, msg, store):
    """Toggle vote."""
    return store.vote_idea(msg["item_id"], _uid(connection), connection.context(msg))


@_cmd("idea/comment", {vol.Required("item_id"): ID, vol.Required("text"): _text(1000, 1)})
def ws_idea_comment(hass, connection, msg, store):
    """Add comment."""
    return store.comment_idea(
        msg["item_id"], msg["text"], _uid(connection), connection.context(msg)
    )


@_cmd("idea/comment_delete", {vol.Required("item_id"): ID, vol.Required("comment_id"): ID})
def ws_idea_comment_delete(hass, connection, msg, store):
    """Delete a comment."""
    return store.delete_comment(
        msg["item_id"],
        msg["comment_id"],
        _uid(connection),
        connection.user.is_admin,
        connection.context(msg),
    )


@_cmd(
    "idea/convert",
    {vol.Required("item_id"): ID, vol.Required("kind"): vol.In(("task", "project"))},
)
def ws_idea_convert(hass, connection, msg, store):
    """Convert an idea."""
    return store.convert_idea(
        msg["item_id"], msg["kind"], _uid(connection), connection.context(msg)
    )


@_cmd("device/service_done", {vol.Required("item_id"): ID, vol.Optional("date"): DATE})
def ws_device_service_done(hass, connection, msg, store):
    """Record service."""
    return store.device_service_done(
        msg["item_id"], msg.get("date"), _uid(connection), connection.context(msg)
    )


@_cmd("settings/update", {vol.Optional("gamification"): bool}, admin=True)
def ws_settings_update(hass, connection, msg, store):
    """Update settings."""
    changes = {k: v for k, v in msg.items() if k not in ("id", "type")}
    return store.update_settings(changes, _uid(connection), connection.context(msg))


@_cmd(
    "vacation/set",
    {
        vol.Required("active"): bool,
        vol.Optional("days"): vol.All(int, vol.Range(min=1, max=365)),
    },
)
def ws_vacation_set(hass, connection, msg, store):
    """Vacation mode."""
    return store.set_vacation(
        msg["active"], msg.get("days"), _uid(connection), connection.context(msg)
    )


@_cmd("export")
def ws_export(hass, connection, msg, store):
    """Export all data."""
    return store.export()


@_cmd(
    "import",
    {
        vol.Required("payload"): dict,
        vol.Required("mode"): vol.In(("replace", "merge")),
    },
    admin=True,
)
def ws_import(hass, connection, msg, store):
    """Import data."""
    counts = store.import_data(
        msg["payload"], msg["mode"], _uid(connection), connection.context(msg)
    )
    return {"counts": counts}


@websocket_api.websocket_command(
    {
        vol.Required("type"): PREFIX + "seed_demo",
        vol.Optional("force", default=False): bool,
    }
)
@websocket_api.async_response
async def ws_seed_demo(hass, connection, msg):
    """Load demo data."""
    try:
        if not connection.user.is_admin:
            raise HaushaltError("unauthorized", "Administratorrechte erforderlich")
        store = _store(hass)
        uid = _uid(connection)
        async with store.seed_lock:
            if not store.is_empty() and not msg["force"]:
                connection.send_result(msg["id"], {"counts": store.counts()})
                return
            users = [
                u.id
                for u in await hass.auth.async_get_users()
                if u.is_active and not u.system_generated and u.id != uid
            ]
            demo = build_demo(store.today(), [uid, *users])
            counts = store.seed(demo, uid, connection.context(msg))
    except HaushaltError as err:
        connection.send_error(msg["id"], err.code, err.message)
        return
    connection.send_result(msg["id"], {"counts": counts})


COMMANDS = (
    ws_get_data,
    ws_subscribe,
    ws_users,
    ws_task_create,
    ws_task_update,
    ws_task_delete,
    ws_task_complete,
    ws_task_undo,
    ws_task_reopen,
    ws_bulk_reschedule,
    ws_project_create,
    ws_project_update,
    ws_project_delete,
    ws_idea_create,
    ws_idea_update,
    ws_idea_delete,
    ws_idea_vote,
    ws_idea_comment,
    ws_idea_comment_delete,
    ws_idea_convert,
    ws_device_create,
    ws_device_update,
    ws_device_delete,
    ws_device_service_done,
    ws_settings_update,
    ws_vacation_set,
    ws_export,
    ws_import,
    ws_seed_demo,
)


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    """Register all commands."""
    for command in COMMANDS:
        websocket_api.async_register_command(hass, command)
