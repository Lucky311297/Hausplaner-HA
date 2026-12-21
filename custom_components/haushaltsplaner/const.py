"""Constants for the Haushaltsplaner integration."""

from __future__ import annotations

DOMAIN = "haushaltsplaner"
VERSION = "0.3.1"

STORAGE_KEY = "haushaltsplaner.data"
STORAGE_VERSION = 1
STORAGE_MINOR_VERSION = 2
SAVE_DELAY = 1.0

STATIC_URL = "/haushaltsplaner_static"
PANEL_URL_PATH = "haushaltsplaner"
PANEL_WEBCOMPONENT = "haushaltsplaner-panel"
PANEL_JS = "haushaltsplaner-panel.js"
CARD_JS = "haushaltsplaner-card.js"

CONF_SIDEBAR_TITLE = "sidebar_title"
CONF_SIDEBAR_ICON = "sidebar_icon"
DEFAULT_SIDEBAR_TITLE = "Haushalt"
DEFAULT_SIDEBAR_ICON = "mdi:home-heart"

AREAS = ("haus", "garten", "haushalt", "technik")
PRIORITIES = ("niedrig", "normal", "hoch")
SEASONS = ("fruehling", "sommer", "herbst", "winter")
FREQS = ("day", "week", "month", "year")
RECURRENCE_MODES = ("fixed", "from_completion")
TASK_SOURCES = ("manual", "idea", "service", "warranty", "automation")
PROJECT_STATUSES = ("geplant", "aktiv", "pausiert", "fertig")
PROJECT_COVERS = (
    "terrasse", "renovierung", "garten", "dach", "bad",
    "kueche", "technik", "energie", "moebel", "allgemein",
)
IDEA_STATUSES = ("idee", "geplant", "in_arbeit", "archiv")
ASSIGNEE_MODES = ("none", "all", "user")

MAX_ACTIVITY = 300
COMPLETION_DAYS = 120
UNDO_TTL_SECONDS = 60

SIGNAL_UPDATED = f"{DOMAIN}_updated"
SIGNAL_REFRESH = f"{DOMAIN}_refresh"
EVENT_UPDATED = f"{DOMAIN}_updated"
EVENT_TASK_COMPLETED = f"{DOMAIN}_task_completed"

DATA_STORE = "store"
DATA_STATIC_REGISTERED = f"{DOMAIN}_static_registered"
DATA_WS_REGISTERED = f"{DOMAIN}_ws_registered"
