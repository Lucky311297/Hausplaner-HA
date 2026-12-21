"""Realistic German demo data."""

from __future__ import annotations

from datetime import date, datetime, time, timedelta
from typing import Any
from uuid import uuid4

from homeassistant.util import dt as dt_util


def _id() -> str:
    return uuid4().hex


def build_demo(today: date, user_ids: list[str]) -> dict[str, Any]:
    """Create demo data relative to `today`."""
    now_iso = dt_util.utcnow().isoformat()
    u1 = user_ids[0] if user_ids else None
    u2 = user_ids[1] if len(user_ids) > 1 else u1

    def d(offset: int | None) -> str | None:
        return None if offset is None else (today + timedelta(days=offset)).isoformat()

    def meta() -> dict[str, Any]:
        return {
            "id": _id(),
            "created_at": now_iso,
            "created_by": u1,
            "updated_at": now_iso,
            "updated_by": u1,
            "revision": 1,
        }

    def assignee(mode: str = "none", primary: str | None = None) -> dict[str, Any]:
        return {"mode": mode, "primary": primary, "deputy": None}

    projects: dict[str, Any] = {}
    devices: dict[str, Any] = {}
    ideas: dict[str, Any] = {}
    tasks: dict[str, Any] = {}

    # --- Projekte
    def add_project(**kw: Any) -> str:
        p = {
            **meta(),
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
        p.update(kw)
        projects[p["id"]] = p
        return p["id"]

    def mat(text: str, qty: str | None, cost: float | None, done: bool = False):
        return {"id": _id(), "text": text, "qty": qty, "cost": cost, "done": done}

    terrasse = add_project(
        title="Terrasse bauen",
        description="Alte Holzdielen entfernen, Unterkonstruktion prüfen und neue Lärchendielen verlegen.",
        area="garten",
        status="aktiv",
        cover="terrasse",
        room="Garten",
        tags=["holz", "außen"],
        priority="hoch",
        start=d(-10),
        due=d(45),
        budget={"estimated": 1800.0, "spent": 640.0, "currency": "EUR"},
        materials=[
            mat("Lärchendielen 27x145 mm", "40 lfm", 520.0, True),
            mat("Edelstahlschrauben 5x60", "2 Pakete", 38.0, True),
            mat("Unterbaubalken", "12 Stück", 180.0),
            mat("Holzöl", "5 l", 95.0),
        ],
    )
    bad = add_project(
        title="Bad renovieren",
        description="Neue Fliesen, Armaturen und Beleuchtung im Bad.",
        area="haus",
        status="geplant",
        cover="bad",
        room="Bad",
        tags=["fliesen", "sanitär"],
        start=d(30),
        due=d(90),
        budget={"estimated": 3200.0, "spent": 0.0, "currency": "EUR"},
        materials=[
            mat("Wandfliesen 30x60", "6 qm", 210.0),
            mat("Fliesenkleber", "2 Sack", 36.0),
            mat("Waschtisch-Armatur", "1", 129.0),
        ],
    )
    pv = add_project(
        title="Photovoltaik nachrüsten",
        description="PV-Anlage auf dem Süddach inkl. Wechselrichter und Speicher.",
        area="technik",
        status="geplant",
        cover="energie",
        room="Dach",
        tags=["strom", "förderung"],
        priority="hoch",
        start=d(14),
        due=d(120),
        budget={"estimated": 12500.0, "spent": 0.0, "currency": "EUR"},
        materials=[
            mat("PV-Module 430 Wp", "16 Stück", 4800.0),
            mat("Hybrid-Wechselrichter", "1", 1900.0),
            mat("Batteriespeicher 10 kWh", "1", 4200.0),
            mat("Montagesystem Schrägdach", "1 Set", 900.0),
        ],
    )

    # --- Geräte
    def add_device(**kw: Any) -> str:
        dv = {
            **meta(),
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
        dv.update(kw)
        devices[dv["id"]] = dv
        return dv["id"]

    heizung = add_device(
        name="Gasheizung Viessmann Vitodens 200",
        category="Heizung",
        location="Keller",
        model="Vitodens 200-W",
        serial="7561234500123456",
        purchase_date=d(-900),
        warranty_until=d(200),
        warranty_remind_days=30,
        last_service=d(-300),
        service_interval_months=12,
        notes="Jährliche Wartung im Herbst.",
        contractor={
            "name": "Heizungsbau Meier GmbH",
            "phone": "+49 30 1234567",
            "email": "service@heizung-meier.example",
            "note": "Wartungsvertrag Nr. 4711",
        },
    )
    waschmaschine = add_device(
        name="Waschmaschine Bosch Serie 6",
        category="Haushaltsgerät",
        location="Hauswirtschaftsraum",
        model="WGG244A0",
        purchase_date=d(-500),
        warranty_until=d(230),
        warranty_remind_days=14,
        notes="Flusensieb alle 4 Wochen reinigen.",
        contractor={
            "name": "Bosch Kundendienst",
            "phone": "+49 180 5671671",
            "email": None,
            "note": None,
        },
    )
    add_device(
        name="Rasenmäher-Roboter",
        category="Garten",
        location="Garage",
        model="Automower 305",
        purchase_date=d(-120),
        warranty_until=d(610),
        warranty_remind_days=60,
        last_service=d(-120),
        service_interval_months=12,
        contractor={
            "name": "Gartentechnik Schulz",
            "phone": "+49 40 987654",
            "email": "info@gartentechnik-schulz.example",
            "note": "Winterservice anbieten lassen",
        },
    )

    # --- Aufgaben
    def add_task(**kw: Any) -> str:
        t = {
            **meta(),
            "title": "",
            "notes": "",
            "area": "haushalt",
            "room": None,
            "tags": [],
            "priority": "normal",
            "due": None,
            "duration_min": None,
            "season": None,
            "assignee": assignee(),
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
        t.update(kw)
        tasks[t["id"]] = t
        return t["id"]

    def rec(freq: str, interval: int = 1, mode: str = "fixed", weekdays=None):
        return {
            "freq": freq,
            "interval": interval,
            "weekdays": weekdays,
            "mode": mode,
        }

    rota_users = [u for u in (u1, u2) if u]
    rotation = {"users": rota_users, "index": 0} if rota_users else None

    add_task(
        title="Müll rausbringen (Restmüll)",
        area="haushalt",
        room="Küche",
        due=d(0),
        duration_min=10,
        recurrence=rec("week", 1, "fixed", [1]),
        rotation=rotation,
        assignee=assignee("user", rota_users[0]) if rota_users else assignee(),
        tags=["müll"],
    )
    add_task(
        title="Bad putzen",
        area="haushalt",
        room="Bad",
        due=d(-2),
        duration_min=45,
        recurrence=rec("week", 1, "from_completion"),
        assignee=assignee("all"),
        priority="hoch",
        tags=["putzen"],
    )
    add_task(
        title="Rauchmelder testen",
        area="haus",
        due=d(12),
        duration_min=20,
        recurrence=rec("month", 6),
        priority="hoch",
        tags=["sicherheit"],
    )
    add_task(
        title="Heizungswartung beauftragen",
        area="haus",
        room="Keller",
        due=d(-5),
        device_id=heizung,
        priority="hoch",
        notes="Termin mit Heizungsbau Meier vereinbaren.",
        season="herbst",
        assignee=assignee("user", u1) if u1 else assignee(),
    )
    add_task(
        title="Rasen mähen",
        area="garten",
        due=d(1),
        duration_min=60,
        recurrence=rec("week", 1),
        season="sommer",
        assignee=assignee("user", u2) if u2 else assignee(),
        tags=["rasen"],
    )
    add_task(
        title="Hecke schneiden",
        area="garten",
        due=d(20),
        duration_min=120,
        season="sommer",
        tags=["hecke"],
    )
    add_task(
        title="Gartenmöbel einwintern",
        area="garten",
        due=d(60),
        season="herbst",
        duration_min=45,
    )
    add_task(
        title="Dachrinne reinigen",
        area="haus",
        due=d(-1),
        season="herbst",
        duration_min=90,
        priority="hoch",
        recurrence=rec("year"),
    )
    add_task(
        title="Fenster putzen",
        area="haushalt",
        due=d(5),
        duration_min=120,
        recurrence=rec("month", 3, "from_completion"),
        assignee=assignee("all"),
    )
    add_task(
        title="Kühlschrank abtauen und reinigen",
        area="haushalt",
        room="Küche",
        due=d(9),
        recurrence=rec("month", 6),
        duration_min=60,
    )
    add_task(
        title="WLAN-Router Firmware aktualisieren",
        area="technik",
        due=d(3),
        duration_min=15,
        recurrence=rec("month", 3),
        tags=["netzwerk"],
    )
    add_task(
        title="Backup der Smart-Home-Konfiguration prüfen",
        area="technik",
        due=d(0),
        duration_min=15,
        recurrence=rec("week", 2),
        tags=["backup"],
    )
    add_task(
        title="Flusensieb der Waschmaschine reinigen",
        area="technik",
        room="Hauswirtschaftsraum",
        due=d(2),
        device_id=waschmaschine,
        recurrence=rec("week", 4, "from_completion"),
        duration_min=10,
    )
    add_task(
        title="Terrasse: Alte Dielen entfernen",
        area="garten",
        due=d(-3),
        project_id=terrasse,
        status="done",
        completed_at=now_iso,
        completed_by=u1,
    )
    add_task(
        title="Terrasse: Unterbau ausmessen",
        area="garten",
        due=d(7),
        project_id=terrasse,
    )
    add_task(
        title="Terrasse: Dielen bestellen",
        area="garten",
        due=d(14),
        project_id=terrasse,
    )
    add_task(
        title="Terrasse: Unterkonstruktion verlegen",
        area="garten",
        due=d(24),
        project_id=terrasse,
    )
    add_task(
        title="Terrasse: Dielen verschrauben",
        area="garten",
        due=d(34),
        project_id=terrasse,
    )
    add_task(
        title="Terrasse: Terrasse ölen",
        area="garten",
        due=d(44),
        project_id=terrasse,
    )
    add_task(
        title="Bad: Angebote einholen",
        area="haus",
        due=d(21),
        project_id=bad,
    )
    add_task(
        title="Bad: Fliesen auswählen",
        area="haus",
        due=d(28),
        project_id=bad,
    )
    add_task(
        title="Bad: Alte Fliesen entfernen",
        area="haus",
        due=d(40),
        project_id=bad,
    )
    add_task(
        title="Bad: Fliesen verlegen",
        area="haus",
        due=d(60),
        project_id=bad,
    )
    add_task(
        title="Bad: Armaturen montieren",
        area="haus",
        due=d(75),
        project_id=bad,
    )
    add_task(
        title="PV: Dachstatik prüfen lassen",
        area="technik",
        due=d(10),
        project_id=pv,
    )
    add_task(
        title="PV: Angebote vergleichen",
        area="technik",
        due=d(20),
        project_id=pv,
    )
    add_task(
        title="PV: Förderung beantragen",
        area="technik",
        due=d(30),
        project_id=pv,
    )
    add_task(
        title="PV: Module montieren",
        area="technik",
        due=d(80),
        project_id=pv,
    )
    add_task(
        title="PV: Netzanmeldung durchführen",
        area="technik",
        due=d(100),
        project_id=pv,
    )
    add_task(
        title="Heizung entlüften",
        area="haus",
        room="Wohnzimmer",
        due=d(4),
        duration_min=30,
        season="herbst",
        recurrence=rec("year"),
        tags=["heizung"],
    )
    done_id = add_task(
        title="Wasserhahn in der Küche abdichten",
        area="haus",
        room="Küche",
        due=d(-6),
        status="done",
        completed_at=now_iso,
        completed_by=u1,
    )

    # --- Ideen
    def add_idea(**kw: Any) -> None:
        i = {
            **meta(),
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
        i.update(kw)
        ideas[i["id"]] = i

    def comment(user: str | None, text: str) -> dict[str, Any]:
        return {"id": _id(), "user_id": user or "", "text": text, "at": now_iso}

    voters = [u for u in (u1, u2) if u]
    add_idea(
        title="Hochbeet im Garten anlegen",
        body="Zwei Hochbeete für Kräuter und Gemüse an der Südseite.",
        items=[
            {"id": _id(), "text": "Lärchenholz besorgen", "done": False},
            {"id": _id(), "text": "Erde und Kompost bestellen", "done": False},
        ],
        area="garten",
        tags=["gemüse", "diy"],
        votes=voters,
        comments=[comment(u1, "Südseite passt perfekt, da ist den ganzen Tag Sonne.")]
        if u1
        else [],
        status="geplant",
    )
    add_idea(
        title="Smarte Heizkörperthermostate",
        body="Thermostate mit Zeitplänen und Fenster-offen-Erkennung nachrüsten.",
        links=["https://www.home-assistant.io/integrations/zha/"],
        area="technik",
        tags=["smart-home", "energie"],
        votes=voters[:1],
        comments=[comment(u2, "Lieber Zigbee statt WLAN, das ist zuverlässiger.")]
        if u2
        else [],
    )
    add_idea(
        title="Dachboden dämmen",
        body="Oberste Geschossdecke dämmen, um Heizkosten zu sparen. Förderung prüfen.",
        area="haus",
        room="Dachboden",
        tags=["energie", "förderung"],
        priority="hoch",
        votes=voters,
    )
    add_idea(
        title="Regentonne mit Pumpe",
        body="Regenwasser für die Gartenbewässerung sammeln.",
        items=[
            {"id": _id(), "text": "Fallrohrsammler kaufen", "done": True},
            {"id": _id(), "text": "Tauchpumpe vergleichen", "done": False},
        ],
        area="garten",
        tags=["wasser"],
        status="in_arbeit",
        comments=[comment(u1, "Tonne mit 500 l wäre ideal.")] if u1 else [],
    )
    add_idea(
        title="Pantry-Regal in der Küche",
        body="Offenes Regal neben dem Kühlschrank für Vorräte.",
        area="haushalt",
        room="Küche",
        tags=["ordnung"],
        priority="niedrig",
    )

    # --- Erledigungen (für Fortschritt/Streak)
    completions: list[dict[str, Any]] = []
    samples = [
        ("Bad putzen", "haushalt", "hoch"),
        ("Müll rausbringen (Restmüll)", "haushalt", "normal"),
        ("Rasen mähen", "garten", "normal"),
        ("Fenster putzen", "haushalt", "normal"),
        ("WLAN-Router Firmware aktualisieren", "technik", "niedrig"),
    ]
    for back in range(0, 8):
        title, area, prio = samples[back % len(samples)]
        local = datetime.combine(today - timedelta(days=back), time(18, 30))
        at = dt_util.as_utc(local.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE))
        completions.append(
            {
                "task_id": done_id,
                "title": title,
                "area": area,
                "by": u1 if back % 2 == 0 else u2,
                "at": at.isoformat(),
                "due": (today - timedelta(days=back)).isoformat(),
                "priority": prio,
            }
        )

    return {
        "tasks": tasks,
        "projects": projects,
        "ideas": ideas,
        "devices": devices,
        "completions": completions,
    }
