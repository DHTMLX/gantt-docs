---
sidebar_label: ext.autoScheduling
title: ext.autoScheduling object
description: "Zeigt Vorschauen an, analysiert und wendet Änderungen an der Terminplanung an."
---

# ext.autoScheduling

### Description

@short: Zeigt Vorschauen an, analysiert und wendet Änderungen an der Terminplanung an

:::info
Diese API erfordert Gantt PRO und das Plugin `auto_scheduling`.
:::

~~~js
gantt.plugins({ auto_scheduling: true });
~~~

## Methods

| Method | Returns | Effect |
| --- | --- | --- |
| `solve(options?: AutoScheduleSolveOptions)` | `AutoScheduleResult \| null` | Berechnet den Terminplan neu und schreibt ihn über denselben Event-Ablauf wie [autoSchedule](api/method/autoschedule.md). |
| `preview(changes?: SchedulingChanges \| null, options?: AutoSchedulePreviewOptions)` | `AutoSchedulePreviewResult` | Modelliert eine Änderung und liefert deren Auswirkungen auf die Terminplanung, ohne Daten zu schreiben oder Events auszulösen. |
| `analyze(options?: AutoScheduleAnalyzeOptions)` | `AutoScheduleAnalysis` | Liest Pufferzeiten, kritischen Pfad und Zyklen des Diagramms aus, ohne Daten zu schreiben oder Events auszulösen. |
| `apply(changes: SchedulingChanges, options?: AutoScheduleApplyOptions)` | `AutoScheduleApplyResult` | Schreibt einen Änderungssatz über die Task- und Link-APIs von Gantt, optional mit Terminplanung. |
| `asUserEdit(id: Id, write: () => void)` | `AutoScheduleUserEditResult` | Führt eine synchrone Bearbeitung einer vorhandenen Aufgabe über den Ablauf der [Auflösung von Constraint-Konflikten](guides/auto-scheduling.md#resolving-constraint-conflicts) aus. |
| `level(options?: AutoScheduleLevelOptions)` | `AutoScheduleLevelResult \| null` | Schreibt einen ausgeglichenen Terminplan. Erfordert einen Provider mit Ressourcenplanung. |
| `evaluate(candidates: AutoScheduleCandidate[], options?: AutoScheduleEvaluateOptions)` | `AutoScheduleEvaluation` | Bewertet alternative Änderungssätze unabhängig voneinander, ohne sie zu schreiben. Erfordert Unterstützung für die Bewertung von Kandidaten. |
| `slots(pool: AutoScheduleSkillPool, requirements: AutoScheduleRequirement[])` | `AutoScheduleSlot[]` | Ordnet den Besetzungsanforderungen der Aufgaben geeignete Ressourcen und vorhandene Zuweisungen zu. Erfordert Unterstützung für Besetzung. |
| `suggestAssignments(slots: AutoScheduleSlot[], options?: AutoScheduleSuggestOptions)` | `AutoScheduleSuggestion` | Schlägt einen Änderungssatz für Besetzungs-Slots vor, ohne ihn zu schreiben. Erfordert Unterstützung für Besetzung. |

`Id` ist ein String oder eine Zahl. Informationen zu den Optionen der Ressourcenplanung und den Anforderungen an Provider finden Sie unter [PlanningEngine](guides/planning-engine.md).

## Scheduling changes {#scheduling-changes}

Ein Änderungssatz hat die optionalen Abschnitte `tasks`, `links` und `assignments`. Jeder Abschnitt hat die optionalen Arrays `add`, `update` und `remove`.

| Section | Add and update | Remove |
| --- | --- | --- |
| `tasks` | Ein Datensatz mit `id` und den Task-Feldern, die geschrieben werden sollen. Für eine Ergänzung geben Sie `start_date` und entweder `duration` oder `end_date` an. Aktualisierungen können Datumswerte, Dauer, Constraints, die automatische Terminplanung der Aufgabe und Felder des Ressourcenausgleichs ändern. Der Task-`text` kann mit `apply()` geschrieben werden. | Task-IDs. Das Entfernen einer Sammelaufgabe entfernt ihren Teilbaum und die betroffenen Verknüpfungen. |
| `links` | Eine neue Verknüpfung benötigt `source` und `target`. Sie kann `id`, `type` und `lag` enthalten. Eine Aktualisierung benötigt `id` und kann die Endpunkte, den Typ oder `lag` ändern. Ein fehlender Typ beim Hinzufügen ist standardmäßig Ende-Anfang. | Link-IDs. |
| `assignments` | Eine Ergänzung erfordert `task_id` und `resource_id`. Eine Aktualisierung erfordert `id`. Siehe die [Optionen der Ressourcenplanung](guides/planning-engine.md#resource-scheduling). | Zuweisungs-IDs. |

Eine hinzugefügte Aufgabe kann `parent`, `type`, `calendar_id` und `progress` angeben. Aktualisierungen von Aufgaben können `parent` oder `unscheduled` nicht ändern. Verwenden Sie für jede neue Aufgabe eine eindeutige ID. Gantt generiert IDs für hinzugefügte Verknüpfungen und Zuweisungen, die keine ID angeben. IDs in der Vorschau sind temporär. Verwenden Sie die von `apply()` zurückgegebenen IDs, um die gespeicherten Datensätze zu identifizieren.

## Options

- `solve()` akzeptiert `subtree: { task, inclusive? }`. Lassen Sie `inclusive` weg, um die genannte Aufgabe selbst einzubeziehen.
- `preview()` akzeptiert dieselbe Teilbaum-Auswahl und kann `interactive: true` enthalten, um eine Benutzerbearbeitung zu modellieren, oder `analytics: { slack?, criticalPath? }`, um Analysen für den vorgeschlagenen Terminplan zu berechnen. Lassen Sie den Änderungssatz weg oder übergeben Sie `null`, um eine Vorschau der Terminplanung des aktuellen Diagramms zu erhalten.
- `analyze()` akzeptiert dieselbe Option `analytics`. Standardmäßig berechnet die Methode sowohl die Pufferzeiten als auch den kritischen Pfad für das akzeptierte Diagramm.
- `apply()` akzeptiert `solve: true` oder ein Objekt mit Solve-Optionen, um nach dem Schreiben den Terminplan zu berechnen. Verwenden Sie `level: true` oder ein Objekt mit Leveling-Optionen, um nach dem Schreiben auszugleichen. Wählen Sie entweder `solve` oder `level`. Wenn keines von beiden angegeben ist, wird der Änderungssatz geschrieben, ohne den Scheduler auszuführen.
- `apply(changes, { interactive: true })` akzeptiert nur Aktualisierungen von Aufgaben und plant sie als Benutzerbearbeitung ein. Die Option kann nicht mit `solve` oder `level` kombiniert werden. Verwenden Sie [asUserEdit](guides/auto-scheduling.md#saving-a-custom-form) für ein benutzerdefiniertes Formular, das `updateTask()` selbst aufruft.

Mit einem Provider, der Ressourcen unterstützt, können `solve()`, `preview()` und `analyze()` `overallocations` melden. `preview()` akzeptiert außerdem `level` und `profile`. Eine Vorschau des Ressourcenausgleichs gilt für das gesamte Diagramm und kann nicht mit `subtree` kombiniert werden. Siehe [PlanningEngine](guides/planning-engine.md#resource-scheduling).

## Results

`AutoScheduleResult` enthält `updates` in Planungsreihenfolge, `conflicts`, `cycles` und `converged`. Ein Zyklus nennt die betroffenen Task- und Link-IDs in `tasks` und `links`. Der Scheduler schreibt keine Datumswerte, solange der Plan einen Zyklus enthält. `solve()` und `level()` liefern `null`, wenn `onBeforeAutoSchedule` den Vorgang abbricht oder bereits ein Scheduling-Lauf aktiv ist.

Jede Aktualisierung hat `id`, `kind` (`"task"`, `"summary"` oder `"milestone"`), `start_date`, `end_date`, `constraint` und `reason`. Das `kind` des Grundes kann `"asap"`, `"alap"`, `"constraint"`, `"preferred"`, `"summary-translation"` oder `"leveling"` sein. Es nennt gegebenenfalls die bestimmende Verknüpfung oder Sammelaufgabe. Die Datumswerte einer Sammelaufgabe beschreiben den Zeitraum, den Gantt aus den Unteraufgaben ableitet. Aktualisierungen durch den Ressourcenausgleich können zusätzlich `leveling_delay` und `pauses` enthalten.

Ein Konflikt hat entweder `kind: "constraint-violation"` mit `task`, `constraint`, `violation`, `required`, `actual` und optional `links` oder `kind: "calendar-non-working"` mit `task`, `proposed` und `snapped`. Die Kalender-Variante kann mit [strict_calendar](api/config/auto_scheduling.md#strict_calendar) auftreten. Konflikte können für einen Terminplan gemeldet werden, den Gantt schreibt.

`AutoSchedulePreviewResult` ergänzt:

- Ein Flag `isNew` für jeden Konflikt und Zyklus. Es kennzeichnet Befunde, die im Basisplan des aktuellen Diagramms nicht vorhanden sind.
- `summary.tasksAffected`, die Anzahl der Aktualisierungen von Aufgaben und Meilensteinen, sowie `summary.finishBefore` und `summary.finishAfter`, das späteste Task-Ende vor und nach der Vorschau. Ein Diagramm ohne Aufgaben hat ein Ende mit dem Wert `null`.
- `analytics`, `profile` und `rounds`, wenn die entsprechenden Vorschau-Optionen angefordert wurden.

`AutoScheduleAnalysis` enthält `cycles` und `analytics`. Analytics kann `criticalPath: { tasks, links? }` und `slack: [{ task, total, free }]` enthalten. Die Pufferzeit verwendet [duration_unit](api/config/duration_unit.md). Provider können die IDs kritischer Verknüpfungen auslassen. Verhindern Zyklen eine Analyse, ist `analytics.status` gleich `"invalid"`, und die Felder für Pfad und Pufferzeit fehlen.

`AutoScheduleApplyResult` meldet, was nach der Validierung des Änderungssatzes durch Gantt geschehen ist:

- `status: "applied"` bedeutet, dass alle Schreibvorgänge erfolgreich waren. Falls angefordert, enthält `scheduled` das Ergebnis des anschließenden Scheduling- oder Leveling-Laufs.
- `status: "stopped"` bedeutet, dass ein Task- oder Link-Event einen Schreibvorgang abgebrochen hat. `stoppedAt` nennt `section`, `action` und `id`. Frühere Schreibvorgänge bleiben bestehen, und Gantt überspringt spätere Schreibvorgänge und die Terminplanung.
- `applied` verzeichnet die geschriebenen Änderungen, einschließlich generierter IDs. Eine interaktive Bearbeitung kann außerdem `resolution` zurückgeben, also die endgültige Auswahl oder `"pending"`, solange auf eine Entscheidung des Benutzers gewartet wird.

`asUserEdit()` liefert ein Objekt mit demselben optionalen `resolution`. Warten Sie auf [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md), wenn eine Bearbeitung `"pending"` liefert.

Ein `asUserEdit()`-Aufruf, der nur `leveling_delay` ändert, plant die Aufgabe genauso neu wie das Speichern im Task-Formular und behält das gespeicherte Constraint der Aufgabe bei. Ein einfacher Aufruf von [updateTask()](api/method/updatetask.md), der `leveling_delay` ändert, plant die Aufgabe nicht neu. Siehe [Edit the delay in the task form](guides/resource-leveling.md#edit-delay-in-task-form).

## Invalid changes and timing

`preview()` lehnt fehlerhafte Änderungen ab, zum Beispiel Aktualisierungen unbekannter IDs oder eine neue Aufgabe ohne Datumswerte. Ein vorgeschlagener Abhängigkeitszyklus wird im Ergebnis gemeldet. `apply()` validiert den Änderungssatz vor dem Schreiben und lehnt einen neuen Zyklus ab. Außerdem lehnt es das Löschen von Aufgaben ab, wenn [deleteAfterConfirmation](api/other/dataprocessor.md) aktiviert ist.

Rufen Sie `apply()` oder `asUserEdit()` nicht während eines aktiven Drag-Vorgangs, eines Batch-Updates, eines Scheduling-Laufs oder einer anderen Bearbeitung der Terminplanung auf. Eine interaktive Bearbeitung setzt außerdem voraus, dass eine ausstehende Konfliktentscheidung zuvor abgeschlossen ist. Wirft ein Handler beim Schreiben einen Fehler, wird dieser weitergereicht, und frühere Schreibvorgänge können bestehen bleiben. Ist das Undo-Plugin aktiviert, werden die angewendeten Änderungen und die angeforderte Terminplanung zu einem [Undo](guides/undo-ext.md)-Schritt zusammengefasst.

## Related guides

- [Auto Scheduling](guides/auto-scheduling.md#scheduling-api)
- [PlanningEngine](guides/planning-engine.md)
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md)

### Change log

- Hinzugefügt in v10.1.
