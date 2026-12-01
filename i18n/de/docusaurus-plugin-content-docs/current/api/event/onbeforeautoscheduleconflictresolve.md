---
sidebar_label: onBeforeAutoScheduleConflictResolve
title: onBeforeAutoScheduleConflictResolve event
description: "Ermöglicht es einer Anwendung, den Dialog zur Konfliktlösung bei Constraints zu ersetzen."
---

# onBeforeAutoScheduleConflictResolve

:::info
Dieses Event erfordert das Gantt PRO Plugin `auto_scheduling` und den [Modus "prompt"](api/config/auto_scheduling.md#resolve_constraint_conflicts).
:::

### Description

@short: Wird ausgelöst, bevor Gantt Auswahlmöglichkeiten für einen neuen Constraint-Konflikt anzeigt, der durch eine Benutzeränderung entstanden ist

@signature: onBeforeAutoScheduleConflictResolve: (conflicts: AutoScheduleConflict[], resolve: (choice: AutoScheduleConflictChoice) =\> void, resolutions: AutoScheduleConflictResolution[]) =\> boolean;

### Parameters

- `conflicts` - beschreibt die betroffenen Aufgaben, Constraints, erforderlichen und tatsächlichen Termine sowie, falls verfügbar, die IDs der steuernden Abhängigkeiten. Jeder Konflikt in diesem Event hat `kind: "constraint-violation"`.
- `resolve` - akzeptiert eine der angebotenen Optionen oder `"cancel"`.
- `resolutions` - enthält die angebotenen Optionen. Jeder Eintrag hat `choice` und einen lokalisierten `text` und kann die IDs der Aufgaben oder Links enthalten, die von der Option betroffen sind.

### Returns

Geben Sie `false` zurück, um den integrierten Dialog zu ersetzen. Rufen Sie `resolve` mit der Auswahl aus Ihrem Dialog auf, oder mit `"cancel"`, um die Änderung rückgängig zu machen. Bei jedem anderen Rückgabewert zeigt Gantt seinen Dialog an.

### Details

Der Callback kann später aufgerufen werden, nachdem der Benutzer eine Auswahl getroffen hat. Eine nicht verfügbare Option löst einen Fehler aus. Wenn Gantt die vorgeschlagenen Links nicht mehr deaktivieren kann, etwa weil eine Link-Aktualisierung abgelehnt wird, kann es einen aktualisierten Satz von Optionen anbieten. Verwenden Sie [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md), um die endgültige Entscheidung zu verarbeiten.

### Related guides

- [Resolving constraint conflicts](guides/auto-scheduling.md#resolving-constraint-conflicts)
- [ext.autoScheduling](api/other/autoscheduling-ext.md)

### Change log

- Hinzugefügt in v10.1.
