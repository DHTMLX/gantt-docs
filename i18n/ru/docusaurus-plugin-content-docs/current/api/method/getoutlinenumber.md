---
sidebar_label: getOutlineNumber
title: getOutlineNumber method
description: "возвращает номер структуры задачи"
---

# getOutlineNumber

### Description

@short: Возвращает номер структуры задачи

@signature: getOutlineNumber: (task: Task) =\> string

### Parameters

- `task` - (required) *Task* - объект задачи

### Returns

Номер структуры через точку, например `"2.1"`, или пустая строка для задачи без номера структуры.

### Example

~~~js
const number = gantt.getOutlineNumber(gantt.getTask(taskId));
~~~

### Details

Gantt вычисляет номер структуры по положению задачи в иерархии. Сортировка, фильтрация и сворачивание грида на него не влияют. Если включена группировка, номер соответствует сгруппированной иерархии.

Этот метод доступен в платных редакциях.

### Related API

- [getTaskByOutlineNumber](api/method/gettaskbyoutlinenumber.md)

### Related Guides

- [WBS-коды и нумерация задач](guides/wbs-and-task-numbering.md)
