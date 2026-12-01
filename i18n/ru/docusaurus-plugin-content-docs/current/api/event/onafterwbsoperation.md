---
sidebar_label: onAfterWBSOperation
title: onAfterWBSOperation event
description: "срабатывает после операции, изменившей сохранённые WBS-коды"
---

# onAfterWBSOperation

### Description

@short: Срабатывает после операции, изменившей сохранённые WBS-коды

@signature: onAfterWBSOperation: (result: WBSOperationPlan) =\> void

### Parameters

- `result` - (обязательный) *WBSOperationPlan* - ID операции, причина, источник и изменения кодов

### Example

~~~js
gantt.attachEvent("onAfterWBSOperation", (result) => {
    console.log(result.reason, result.codeChanges);
});
~~~

### Details

Событие срабатывает один раз для завершённой операции с изменениями кодов. Оно сообщает о каждом изменённом коде, включая изменения задач за пределами видимой части грида. Это событие сообщает о локальной операции. Подтверждение от сервера, если оно используется, приходит отдельно через data processor.

### Related API

- [onBeforeWBSOperation](api/event/onbeforewbsoperation.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md#wbs-events)
