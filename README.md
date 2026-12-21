# Haushaltsplaner für Home Assistant

Eigene Integration (`haushaltsplaner`) mit Vollbild-Panel in der Seitenleiste für **alle** HA-Benutzer:
Aufgaben (einmalig/wiederkehrend, Rotation, Haupt- + Vertretung), Projekte mit Material & Budget,
Ideen-Hub mit Votes/Kommentaren, Wartungsbuch mit Garantie-Erinnerungen, Saison-Radar –
in Echtzeit synchron zwischen Handy und Wandtablet. Komplett lokal, keine Cloud.


## Bereiche der App
| Tab | Inhalt |
|---|---|
| **Heute** | Tageszeit-Begrüßung, Tages-/Wochenring, Wochen-Diagramm, Überfällig & Heute, *Projekte im Fokus* |
| **Aufgaben** | Nur Routine & Einzelaufgaben (z. B. „Heizung entlüften“) – getrennt in *Wiederkehrend* und *Einmalig* |
| **Projekte** | Größere Vorhaben (Terrasse, Bad, PV …) mit Titelbild, Zeitraum, Budget, Material und eigenen Unteraufgaben |
| **Ideen** | Ideen-Pipeline mit Votes, Kommentaren, Filtern und 1-Tipp-Umwandlung |
| **Haus** | Saison-Jahresrad, Wartungsbuch mit Garantie & Handwerkern, Team, Import/Export |

Projekt-Unteraufgaben tauchen nie in den Routine-Listen auf, sondern nur im Projekt und im Block „Projekte im Fokus“.

## Installation
1. Ordner `custom_components/haushaltsplaner` nach `/config/custom_components/haushaltsplaner` kopieren
   (das gebaute Frontend liegt bereits in `custom_components/haushaltsplaner/frontend/`).
   Alternativ per HACS, siehe unten.
2. Home Assistant neu starten.
3. **Einstellungen → Geräte & Dienste → Integration hinzufügen → „Haushaltsplaner“**.
4. In der Seitenleiste erscheint **„Haushalt“** (Titel/Icon in den Integrations-Optionen änderbar).
5. Optional (Admin): im Tab *Haus & Team* → **Demo-Daten laden** zum Ausprobieren.

### Dashboard-Karte
Die Karte wird automatisch geladen. Im Dashboard → *Karte hinzufügen* → Manuell:
```yaml
type: custom:haushaltsplaner-summary-card
title: Heute      # optional
max_items: 3      # optional
```

## Entitäten
Sammel-Sensoren (ein Gerät „Haushaltsplaner“): *Heute offen*, *Überfällig*, *Wochenfortschritt* (%),
*Offene Ideen*, *Aktive Projekte*, *Nächste Aufgabe* (mit `task_id`, `due`, `assignee`).
Die genauen Entity-IDs (`sensor.haushaltsplaner_…`) unter *Einstellungen → Entitäten* nachsehen.

Events für Automationen: `haushaltsplaner_task_completed` (`task_id, title, area, user_id, next_due`)
und `haushaltsplaner_updated` (`kind, action, id, user_id`).

## Services
| Service | Wichtige Felder | Response |
|---|---|---|
| `haushaltsplaner.task_create` | `title`, `area`, `due`, `priority`, `assignee` (User-ID oder `person.*`), `tags`, `recurrence_*`, `dedupe` | `task_id`, `created` |
| `haushaltsplaner.task_complete` | `task_id` oder `title` | `task_id`, `next_due` |
| `haushaltsplaner.bulk_reschedule` | `days`, `area`, `include_overdue` | `count` |
| `haushaltsplaner.idea_create` | `title`, `body`, `tags` | `idea_id` |
| `haushaltsplaner.item_create` | `kind` (task/project/idea/device), `data` (alle Felder wie im Panel, z. B. `materials`, `budget`, `project_id`, `device_id`), `dedupe` | `id`, `created` |
| `haushaltsplaner.item_update` | `kind`, `item_id`, `changes` | `id`, `changed` |

### Beispiel: Batterie unter 20 % → Aufgabe
```yaml
triggers:
  - trigger: numeric_state
    entity_id: sensor.rauchmelder_flur_batterie
    below: 20
actions:
  - action: haushaltsplaner.task_create
    data:
      title: "Batterie wechseln: {{ state_attr(trigger.entity_id, 'friendly_name') }}"
      area: technik
      priority: hoch
      dedupe: true
```
Weitere kopierfertige Beispiele in [`beispiel-automationen/`](beispiel-automationen/): Push mit „Erledigt“-Button,
Betriebsstunden/Steckdose (Filter, Waschmaschine), wetterabhängiges Gießen.

## Bedienung – Schnelleingabe (+)
`Hecke schneiden morgen @Garten #hecke !hoch ~2h` → Fälligkeit, Bereich, Tag, Priorität, Dauer werden live erkannt.
Weitere Kürzel: `heute`, `übermorgen`, `montag…sonntag`, `in 3 tagen`, `@Raum`, `!niedrig`,
`täglich | wöchentlich | monatlich | alle 2 wochen`.

## Berechtigungen
Alle Benutzer dürfen lesen und bearbeiten. Nur Admins: Einstellungen (Punkte/Streaks), JSON-Import,
Demo-Daten, fremde Kommentare löschen. Export (JSON-Backup) für alle. Daten liegen in
`/config/.storage/haushaltsplaner.data` und sind im HA-Backup enthalten.

## Installation per HACS
HACS → ⋮ → Benutzerdefinierte Repositories → `https://github.com/Lucky311297/Hausplaner-HA` (Typ *Integration*) → „Haushaltsplaner“ herunterladen → HA neu starten → Integration hinzufügen.
