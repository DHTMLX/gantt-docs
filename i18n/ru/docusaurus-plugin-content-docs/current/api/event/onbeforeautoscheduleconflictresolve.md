---
sidebar_label: onBeforeAutoScheduleConflictResolve
title: onBeforeAutoScheduleConflictResolve event
description: "Позволяет приложению заменить диалог разрешения конфликта ограничений."
---

# onBeforeAutoScheduleConflictResolve

:::info
Для этого события требуется плагин `auto_scheduling` из Gantt PRO и [режим prompt](api/config/auto_scheduling.md#resolve_constraint_conflicts).
:::

### Description

@short: Срабатывает до того, как Gantt предложит варианты решения для нового конфликта ограничений, возникшего из-за правки пользователя

@signature: onBeforeAutoScheduleConflictResolve: (conflicts: AutoScheduleConflict[], resolve: (choice: AutoScheduleConflictChoice) =\> void, resolutions: AutoScheduleConflictResolution[]) =\> boolean;

### Parameters

- `conflicts` - описывает затронутые задачи, ограничения, требуемые и фактические даты, а также ID определяющих зависимостей, если они доступны. Каждый конфликт в этом событии имеет `kind: "constraint-violation"`.
- `resolve` - принимает один из предложенных вариантов или `"cancel"`.
- `resolutions` - содержит предложенные варианты. Каждый элемент имеет `choice` и локализованный `text`, а также может включать ID задач или связей, затрагиваемых этим вариантом.

### Returns

Верните `false`, чтобы заменить встроенный диалог. Вызовите `resolve` с вариантом из вашего диалога или с `"cancel"`, чтобы отменить правку. Любое другое возвращаемое значение позволяет Gantt показать собственный диалог.

### Details

Колбэк может быть вызван позже, после того как пользователь сделает выбор. Недоступный вариант приводит к ошибке. Если Gantt больше не может деактивировать предложенные связи, например из-за того, что обновление связи отклонено, он может предложить обновлённый набор вариантов. Для обработки окончательного решения используйте [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md).

### Related guides

- [Resolving constraint conflicts](guides/auto-scheduling.md#resolving-constraint-conflicts)
- [ext.autoScheduling](api/other/autoscheduling-ext.md)

### Change log

- добавлено в версии 10.1
