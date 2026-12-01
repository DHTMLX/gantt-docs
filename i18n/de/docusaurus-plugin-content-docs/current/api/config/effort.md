---
sidebar_label: effort
title: effort Konfiguration
description: "Konfiguriert den Aufwand von Aufgaben, Arbeitseinheiten und den Standard-Scheduling-Modus."
---

# effort

### Description

@short: Konfiguriert aufwandsgesteuerte Aufgabenberechnungen

@signature: effort: EffortConfig

### Details

Legen Sie die Konfiguration vor der Initialisierung des Diagramms fest.

| Property | Standardwert | Bedeutung |
| --- | --- | --- |
| `enabled: boolean` | `false` | Aktiviert Aufwandsberechnungen. |
| `mode: "fixed_duration" \| "fixed_units" \| "fixed_work"` | `"fixed_duration"` | Standard-Scheduling-Modus für Aufgaben, die keinen angeben. |
| `effort_driven: boolean` | `false` | Standardwert des Flags "aufwandsgesteuert" für Aufgaben, die keinen angeben. Er beeinflusst, wie die Aufgabe auf das Hinzufügen oder Entfernen von Zuweisungen reagiert. |
| `work_unit: "minute" \| "hour" \| "day" \| "week" \| "month" \| "year"` | `"hour"` | Einheit für die Arbeit einer Aufgabe. |
| `hours_per_day: number` | `8` | Zuweisungswert, der eine volle Auslastung eines Arbeitstages darstellt. Legen Sie ihn passend zur Arbeitseinheit und zu den Zuweisungswerten fest. |

### Example

~~~js
gantt.config.effort = {
    enabled: true,
    mode: "fixed_duration",
    effort_driven: false,
    work_unit: "hour",
    hours_per_day: 8
};
~~~

### Related API

- [getTaskWork](api/method/gettaskwork.md)
- [task_work](api/template/task_work.md)

### Related guides

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- Hinzugefügt in v10.1.
