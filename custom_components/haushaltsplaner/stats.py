"""Progress, points and streak calculation (CONTRACT §6)."""

from __future__ import annotations

from datetime import date, timedelta
from typing import Any

from homeassistant.util import dt as dt_util


def parse_date(value: str | None) -> date | None:
    """Parse YYYY-MM-DD."""
    if not value:
        return None
    try:
        return date.fromisoformat(value)
    except ValueError:
        return None


def local_date(iso: str) -> date | None:
    """Convert an ISO timestamp to a date in the HA time zone."""
    parsed = dt_util.parse_datetime(iso)
    if parsed is None:
        return None
    return dt_util.as_local(parsed).date()


def is_mine(task: dict[str, Any], user_id: str | None) -> bool:
    """Task is assigned to everyone, or user is primary/deputy."""
    a = task.get("assignee") or {}
    if a.get("mode") == "all":
        return True
    return user_id is not None and user_id in (a.get("primary"), a.get("deputy"))


def open_tasks(data: dict[str, Any]) -> list[dict[str, Any]]:
    """All open tasks."""
    return [t for t in data["tasks"].values() if t.get("status") == "open"]


def overdue_tasks(data: dict[str, Any], today: date) -> list[dict[str, Any]]:
    """Open tasks with due < today."""
    return [
        t
        for t in open_tasks(data)
        if (d := parse_date(t.get("due"))) is not None and d < today
    ]


def due_today_tasks(data: dict[str, Any], today: date) -> list[dict[str, Any]]:
    """Open tasks with due == today."""
    return [t for t in open_tasks(data) if t.get("due") == today.isoformat()]


def _pct(done: int, open_: int) -> int:
    total = done + open_
    if total == 0:
        return 100
    return round(100 * done / total)


def day_progress(data: dict[str, Any], today: date) -> dict[str, int]:
    """Progress of today."""
    done = sum(1 for c in data["completions"] if local_date(c["at"]) == today)
    open_ = sum(
        1
        for t in open_tasks(data)
        if (d := parse_date(t.get("due"))) is not None and d <= today
    )
    return {"done": done, "open": open_, "pct": _pct(done, open_)}


def week_bounds(today: date) -> tuple[date, date]:
    """Monday and Sunday of the week containing today."""
    monday = today - timedelta(days=today.weekday())
    return monday, monday + timedelta(days=6)


def week_progress(data: dict[str, Any], today: date) -> dict[str, int]:
    """Progress of the current week (Mon-Sun)."""
    monday, sunday = week_bounds(today)
    done = sum(
        1
        for c in data["completions"]
        if (d := local_date(c["at"])) is not None and monday <= d <= sunday
    )
    open_ = sum(
        1
        for t in open_tasks(data)
        if (d := parse_date(t.get("due"))) is not None and d <= sunday
    )
    return {"done": done, "open": open_, "pct": _pct(done, open_)}


def points(data: dict[str, Any], user_id: str | None = None) -> int:
    """1 point per completion, +1 for high priority."""
    total = 0
    for c in data["completions"]:
        if user_id is not None and c.get("by") != user_id:
            continue
        total += 1 + (1 if c.get("priority") == "hoch" else 0)
    return total


def streak(data: dict[str, Any], today: date, user_id: str | None = None) -> int:
    """Consecutive days (ending today or yesterday) with >= 1 completion."""
    days = {
        d
        for c in data["completions"]
        if (user_id is None or c.get("by") == user_id)
        and (d := local_date(c["at"])) is not None
    }
    cur = today if today in days else today - timedelta(days=1)
    count = 0
    while cur in days:
        count += 1
        cur -= timedelta(days=1)
    return count
