---
sidebar_label: getTaskByOutlineNumber
title: getTaskByOutlineNumber method
description: "находит задачу по номеру структуры"
---

# getTaskByOutlineNumber

### Description

@short: Находит задачу по номеру структуры

@signature: getTaskByOutlineNumber: (code: string) =\> Task | null

### Parameters

- `code` - (required) *string* - номер структуры через точку, например `"2.1"`

### Returns

Подходящая загруженная задача или `null`, если номер некорректен или совпадений нет.

### Example

~~~js
const task = gantt.getTaskByOutlineNumber("2.1");
~~~

### Details

Каждая часть номера структуры должна быть положительным целым числом без ведущих нулей. Чтобы найти задачу, передайте значение, возвращённое методом [getOutlineNumber](api/method/getoutlinenumber.md).

Этот метод доступен в платных редакциях.

### Related API

- [getOutlineNumber](api/method/getoutlinenumber.md)

### Related Guides

- [WBS-коды и нумерация задач](guides/wbs-and-task-numbering.md)
