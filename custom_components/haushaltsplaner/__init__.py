"""Haushaltsplaner – Haus, Garten & Haushalt für Home Assistant."""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.typing import ConfigType

from .const import (
    CARD_JS,
    CONF_SIDEBAR_ICON,
    CONF_SIDEBAR_TITLE,
    DATA_STATIC_REGISTERED,
    DATA_STORE,
    DATA_WS_REGISTERED,
    DEFAULT_SIDEBAR_ICON,
    DEFAULT_SIDEBAR_TITLE,
    DOMAIN,
    PANEL_JS,
    PANEL_URL_PATH,
    PANEL_WEBCOMPONENT,
    SIGNAL_REFRESH,
    STATIC_URL,
    VERSION,
)
from .services import async_register_services, async_unregister_services
from .store import HaushaltsStore
from .websocket import async_register_commands

_LOGGER = logging.getLogger(__name__)

PLATFORMS = [Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

FRONTEND_PATH = Path(__file__).parent / "frontend"
DATA_CARD_URL = "card_url"
DATA_UNSUB_DAILY = "unsub_daily"


def _ensure_frontend_dir() -> None:
    FRONTEND_PATH.mkdir(parents=True, exist_ok=True)
    for name in (PANEL_JS, CARD_JS):
        if not (FRONTEND_PATH / name).is_file():
            _LOGGER.warning(
                "Frontend-Bundle %s fehlt in %s – das Panel bleibt leer, bis es gebaut wurde",
                name,
                FRONTEND_PATH,
            )


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register WebSocket commands once per HA run."""
    hass.data.setdefault(DOMAIN, {})
    if not hass.data.get(DATA_WS_REGISTERED):
        async_register_commands(hass)
        hass.data[DATA_WS_REGISTERED] = True
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up from a config entry."""
    domain_data = hass.data.setdefault(DOMAIN, {})

    store = HaushaltsStore(hass)
    await store.async_load()
    domain_data[DATA_STORE] = store

    # Static path (once per HA run; aiohttp routes cannot be removed)
    if not hass.data.get(DATA_STATIC_REGISTERED):
        await hass.async_add_executor_job(_ensure_frontend_dir)
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND_PATH), cache_headers=False)]
        )
        hass.data[DATA_STATIC_REGISTERED] = True

    # Panel
    if PANEL_URL_PATH in hass.data.get(frontend.DATA_PANELS, {}):
        frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_WEBCOMPONENT,
        sidebar_title=entry.options.get(CONF_SIDEBAR_TITLE, DEFAULT_SIDEBAR_TITLE),
        sidebar_icon=entry.options.get(CONF_SIDEBAR_ICON, DEFAULT_SIDEBAR_ICON),
        module_url=f"{STATIC_URL}/{PANEL_JS}?v={VERSION}",
        embed_iframe=False,
        require_admin=False,
        config={},
    )

    # Lovelace card
    card_url = f"{STATIC_URL}/{CARD_JS}?v={VERSION}"
    frontend.add_extra_js_url(hass, card_url)
    domain_data[DATA_CARD_URL] = card_url

    async_register_services(hass)

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    # Daily job 00:05 local time
    async def _daily(_now) -> None:
        store.warranty_check()
        async_dispatcher_send(hass, SIGNAL_REFRESH)

    domain_data[DATA_UNSUB_DAILY] = async_track_time_change(
        hass, _daily, hour=0, minute=5, second=0
    )
    store.warranty_check()

    entry.async_on_unload(entry.add_update_listener(_async_options_updated))
    return True


async def _async_options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload to apply sidebar changes."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if not unload_ok:
        return False
    domain_data = hass.data.get(DOMAIN, {})
    if unsub := domain_data.pop(DATA_UNSUB_DAILY, None):
        unsub()
    frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
    if card_url := domain_data.pop(DATA_CARD_URL, None):
        try:
            frontend.remove_extra_js_url(hass, card_url)
        except KeyError:
            pass
    async_unregister_services(hass)
    if store := domain_data.pop(DATA_STORE, None):
        await store.async_flush()
    return True
