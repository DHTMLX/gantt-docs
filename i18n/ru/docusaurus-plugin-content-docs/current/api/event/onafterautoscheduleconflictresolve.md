---
sidebar_label: onAfterAutoScheduleConflictResolve
title: onAfterAutoScheduleConflictResolve event
description: "Сообщает о результате разрешения конфликта ограничений."
---

# onAfterAutoScheduleConflictResolve

:::info
Для этого события требуется плагин `auto_scheduling` из Gantt PRO и [режим prompt или adjust](api/config/auto_scheduling.md#resolve_constraint_conflicts).
:::

### Description

@short: Срабатывает после того, как Gantt завершает интерактивное или автоматическое разрешение конфликта ограничений

@signature: onAfterAutoScheduleConflictResolve: (choice: AutoScheduleConflictChoice, conflicts: AutoScheduleConflict[], changedTaskIds: Id[], changedLinkIds: Id[]) =\> void;

### Parameters

- `choice` - одно из значений: `"adjust"`, `"deactivate"`, `"remove"`, `"keep"` или `"cancel"`.
- `conflicts` - описывает конфликты ограничений, которые привели к разрешению.
- `changedTaskIds` - список задач, ограничения которых были скорректированы или удалены.
- `changedLinkIds` - список связей, которые были деактивированы.

### Details

Два массива ID описывают изменения, выполненные выбранным способом разрешения. Для `"cancel"` оба массива пусты.

### Related API

- [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md)
- [Resolving constraint conflicts](guides/auto-scheduling.md#resolving-constraint-conflicts)
- [ext.autoScheduling](api/other/autoscheduling-ext.md)

### Change log

- добавлено в версии 10.1
