---
sidebar_label: onBeforeWBSOperation
title: onBeforeWBSOperation event
description: "срабатывает перед операцией, изменяющей сохранённые WBS-коды"
---

# onBeforeWBSOperation

### Description

@short: Срабатывает перед операцией, изменяющей сохранённые WBS-коды

@signature: onBeforeWBSOperation: (plan: WBSOperationPlan) =\> boolean | void

### Parameters

- `plan` - (обязательный) *WBSOperationPlan* - ID операции, причина, источник и предлагаемые изменения кодов

### Example

~~~js
gantt.attachEvent("onBeforeWBSOperation", (plan) => {
    return plan.codeChanges.length <= 100;
});
~~~

### Details

Верните `false`, чтобы отменить операцию и связанное с ней структурное изменение, если оно есть. Событие не срабатывает при пробном запуске (dry run) или для операции без изменений кодов. Любые последующие WBS-операции или структурные операции запускайте после завершения обработчика события.

### Related API

- [onAfterWBSOperation](api/event/onafterwbsoperation.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md#wbs-events)
