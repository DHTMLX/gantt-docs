---
sidebar_label: onAfterAutoScheduleConflictResolve
title: onAfterAutoScheduleConflictResolve event
description: "Meldet das Ergebnis einer Konfliktlösung bei Constraints."
---

# onAfterAutoScheduleConflictResolve

:::info
Dieses Event erfordert das Gantt PRO Plugin `auto_scheduling` und den [Modus "prompt" oder "adjust"](api/config/auto_scheduling.md#resolve_constraint_conflicts).
:::

### Description

@short: Wird ausgelöst, nachdem Gantt eine interaktive oder automatische Konfliktlösung bei Constraints abgeschlossen hat

@signature: onAfterAutoScheduleConflictResolve: (choice: AutoScheduleConflictChoice, conflicts: AutoScheduleConflict[], changedTaskIds: Id[], changedLinkIds: Id[]) =\> void;

### Parameters

- `choice` - ist `"adjust"`, `"deactivate"`, `"remove"`, `"keep"` oder `"cancel"`.
- `conflicts` - beschreibt die Constraint-Konflikte, die zur Lösung geführt haben.
- `changedTaskIds` - listet die Aufgaben auf, deren Constraints angepasst oder entfernt wurden.
- `changedLinkIds` - listet die Links auf, die deaktiviert wurden.

### Details

Die beiden ID-Arrays beschreiben die Änderungen, die durch die gewählte Maßnahme vorgenommen wurden. Beide Arrays sind bei `"cancel"` leer.

### Related API

- [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md)
- [Resolving constraint conflicts](guides/auto-scheduling.md#resolving-constraint-conflicts)
- [ext.autoScheduling](api/other/autoscheduling-ext.md)

### Change log

- Hinzugefügt in v10.1.
