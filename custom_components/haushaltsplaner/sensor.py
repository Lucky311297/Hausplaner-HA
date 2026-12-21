"""Collective sensors (CONTRACT §5)."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.sensor import (
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import PERCENTAGE
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DATA_STORE, DOMAIN, SIGNAL_REFRESH, SIGNAL_UPDATED
from .stats import (
    due_today_tasks,
    overdue_tasks,
    parse_date,
    open_tasks,
    week_progress,
)
from .store import HaushaltsStore

PRIORITY_ORDER = {"hoch": 0, "normal": 1, "niedrig": 2}


def _task_list(tasks: list[dict[str, Any]]) -> dict[str, Any]:
    ordered = sorted(tasks, key=lambda t: (t.get("due") or "", t["title"]))
    return {
        "tasks": [
            {"id": t["id"], "title": t["title"], "assignee": t["assignee"]}
            for t in ordered[:10]
        ]
    }


def _heute(store: HaushaltsStore) -> tuple[Any, dict[str, Any]]:
    tasks = due_today_tasks(store.data, store.today())
    return len(tasks), _task_list(tasks)


def _ueberfaellig(store: HaushaltsStore) -> tuple[Any, dict[str, Any]]:
    tasks = overdue_tasks(store.data, store.today())
    return len(tasks), _task_list(tasks)


def _woche(store: HaushaltsStore) -> tuple[Any, dict[str, Any]]:
    prog = week_progress(store.data, store.today())
    return prog["pct"], {"done": prog["done"], "open": prog["open"]}


def _ideen(store: HaushaltsStore) -> tuple[Any, dict[str, Any]]:
    return sum(1 for i in store.data["ideas"].values() if i["status"] != "archiv"), {}


def _projekte(store: HaushaltsStore) -> tuple[Any, dict[str, Any]]:
    return sum(1 for p in store.data["projects"].values() if p["status"] == "aktiv"), {}


def _naechste(store: HaushaltsStore) -> tuple[Any, dict[str, Any]]:
    dated = [t for t in open_tasks(store.data) if parse_date(t.get("due"))]
    if not dated:
        return None, {"task_id": None, "due": None, "assignee": None}
    task = min(
        dated,
        key=lambda t: (t["due"], PRIORITY_ORDER.get(t["priority"], 1), t["title"]),
    )
    return task["title"], {
        "task_id": task["id"],
        "due": task["due"],
        "assignee": task["assignee"],
    }


@dataclass(frozen=True, kw_only=True)
class HpSensorDescription(SensorEntityDescription):
    """Sensor description with value function."""

    value_fn: Callable[[HaushaltsStore], tuple[Any, dict[str, Any]]]


SENSORS: tuple[HpSensorDescription, ...] = (
    HpSensorDescription(
        key="heute_offen",
        translation_key="heute_offen",
        icon="mdi:calendar-today",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_heute,
    ),
    HpSensorDescription(
        key="ueberfaellig",
        translation_key="ueberfaellig",
        icon="mdi:calendar-alert",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_ueberfaellig,
    ),
    HpSensorDescription(
        key="wochenfortschritt",
        translation_key="wochenfortschritt",
        icon="mdi:progress-check",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_woche,
    ),
    HpSensorDescription(
        key="ideen_offen",
        translation_key="ideen_offen",
        icon="mdi:lightbulb-outline",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_ideen,
    ),
    HpSensorDescription(
        key="projekte_aktiv",
        translation_key="projekte_aktiv",
        icon="mdi:hammer-wrench",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_projekte,
    ),
    HpSensorDescription(
        key="naechste_aufgabe",
        translation_key="naechste_aufgabe",
        icon="mdi:calendar-arrow-right",
        value_fn=_naechste,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up sensors."""
    store: HaushaltsStore = hass.data[DOMAIN][DATA_STORE]
    async_add_entities(HpSensor(store, entry, desc) for desc in SENSORS)


class HpSensor(SensorEntity):
    """A Haushaltsplaner sensor."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    entity_description: HpSensorDescription

    def __init__(
        self, store: HaushaltsStore, entry: ConfigEntry, desc: HpSensorDescription
    ) -> None:
        self._store = store
        self.entity_description = desc
        self._attr_unique_id = f"{entry.entry_id}_{desc.key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name="Haushaltsplaner",
            manufacturer="Haushaltsplaner",
            entry_type=DeviceEntryType.SERVICE,
        )
        self._refresh()

    @callback
    def _refresh(self) -> None:
        value, attrs = self.entity_description.value_fn(self._store)
        self._attr_native_value = value
        self._attr_extra_state_attributes = attrs

    async def async_added_to_hass(self) -> None:
        """Subscribe to store updates."""

        @callback
        def _updated(*_: Any) -> None:
            self._refresh()
            self.async_write_ha_state()

        for signal in (SIGNAL_UPDATED, SIGNAL_REFRESH):
            self.async_on_remove(
                async_dispatcher_connect(self.hass, signal, _updated)
            )
