"""Recurrence calculation (CONTRACT §6)."""

from __future__ import annotations

import calendar
from datetime import date, timedelta
from typing import Any


def add_months(d: date, months: int) -> date:
    """Add months, clamping the day to the end of the target month."""
    index = d.year * 12 + (d.month - 1) + months
    year, month = divmod(index, 12)
    month += 1
    day = min(d.day, calendar.monthrange(year, month)[1])
    return date(year, month, day)


def _monday(d: date) -> date:
    return d - timedelta(days=d.weekday())


def _step(base: date, recurrence: dict[str, Any]) -> date:
    """Return the first occurrence strictly after `base`."""
    freq = recurrence["freq"]
    interval = int(recurrence.get("interval") or 1)
    if freq == "day":
        return base + timedelta(days=interval)
    if freq == "week":
        weekdays = recurrence.get("weekdays")
        if not weekdays:
            return base + timedelta(weeks=interval)
        wanted = set(weekdays)
        anchor = _monday(base)
        # Scan forward; the pattern repeats at the latest after interval weeks.
        for offset in range(1, 7 * interval + 8):
            cand = base + timedelta(days=offset)
            if cand.weekday() not in wanted:
                continue
            if ((_monday(cand) - anchor).days // 7) % interval == 0:
                return cand
        return base + timedelta(weeks=interval)  # pragma: no cover
    if freq == "month":
        return add_months(base, interval)
    if freq == "year":
        return add_months(base, 12 * interval)
    raise ValueError(f"unknown freq {freq}")


def next_due(
    due: date | None,
    recurrence: dict[str, Any],
    today: date,
    completed_on: date | None = None,
) -> date:
    """Compute the next due date after completing a recurring task."""
    if recurrence.get("mode") == "from_completion":
        return _step(completed_on or today, recurrence)
    base = due or today
    nxt = _step(base, recurrence)
    guard = 0
    while nxt <= today and guard < 10000:
        nxt = _step(nxt, recurrence)
        guard += 1
    return nxt
