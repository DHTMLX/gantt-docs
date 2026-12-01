---
sidebar_label: getTaskByWBSCode
title: метод getTaskByWBSCode
description: "возвращает задачу по её WBS-коду"
---

# getTaskByWBSCode

### Description

@short: Возвращает задачу по её WBS-коду

@signature: getTaskByWBSCode: (code: string) =\> Task

### Parameters

- `code` - (required) *string* - WBS-код задачи

### Returns
- `task` - (Task) - объект задачи

### Example

~~~jsx
const task = gantt.getTaskByWBSCode("1.2");
// => {id:"t1", text:"Task #1, unscheduled: true, duration: 1, …}
~~~ 

### Related samples
- [Показать WBS-коды задач (Outline Numbers)](https://docs.dhtmlx.com/gantt/samples/07_grid/09_wbs_column.html)

### Details

Этот устаревший метод ищет задачу по номеру порядка отображения из [getWBSCode](api/method/getwbscode.md). Для канонического номера структуры используйте [getTaskByOutlineNumber](api/method/gettaskbyoutlinenumber.md).

### Related API
- [getWBSCode](api/method/getwbscode.md)

### Related Guides
- [Указание колонок](guides/specifying-columns.md#wbscode)
- [WBS-коды и нумерация задач](guides/wbs-and-task-numbering.md)