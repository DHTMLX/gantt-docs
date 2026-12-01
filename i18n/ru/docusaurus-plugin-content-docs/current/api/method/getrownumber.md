---
sidebar_label: getRowNumber
title: getRowNumber method
description: "возвращает номер строки задачи"
---

# getRowNumber

### Description

@short: Возвращает номер строки задачи

@signature: getRowNumber: (task: Task) =\> number

### Parameters

- `task` - (required) *Task* - объект задачи

### Returns

Номер строки, начиная с единицы, или `0` для задачи без номера строки.

### Example

~~~js
const number = gantt.getRowNumber(gantt.getTask(taskId));
~~~

### Details

Номера строк считаются так, что каждая задача нумеруется раньше своих дочерних задач. Сортировка, фильтрация и сворачивание грида на них не влияют. Структурные изменения могут привести к перенумерации задач. Если включена группировка, нумерация следует сгруппированной иерархии и пропускает автоматически созданные строки групп.

Этот метод доступен в платных редакциях.

### Related API

- [getTaskByRowNumber](api/method/gettaskbyrownumber.md)

### Related Guides

- [WBS-коды и нумерация задач](guides/wbs-and-task-numbering.md)
