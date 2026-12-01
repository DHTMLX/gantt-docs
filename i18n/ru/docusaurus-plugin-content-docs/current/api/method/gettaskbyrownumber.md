---
sidebar_label: getTaskByRowNumber
title: getTaskByRowNumber method
description: "находит задачу по номеру строки"
---

# getTaskByRowNumber

### Description

@short: Находит задачу по номеру строки

@signature: getTaskByRowNumber: (rowNumber: number) =\> Task | null

### Parameters

- `rowNumber` - (required) *number* - положительное целое число

### Returns

Подходящая загруженная задача или `null`, если номер некорректен или совпадений нет.

### Example

~~~js
const task = gantt.getTaskByRowNumber(5);
~~~

### Details

Чтобы найти задачу, передайте число, возвращённое методом [getRowNumber](api/method/getrownumber.md).

Этот метод доступен в платных редакциях.

### Related API

- [getRowNumber](api/method/getrownumber.md)

### Related Guides

- [WBS-коды и нумерация задач](guides/wbs-and-task-numbering.md)
