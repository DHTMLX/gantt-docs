---
sidebar_label: getTaskByRowNumber
title: getTaskByRowNumber 方法
description: "按行号查找任务"
---

# getTaskByRowNumber

### Description

@short: 按行号查找任务

@signature: getTaskByRowNumber: (rowNumber: number) =\> Task | null

### Parameters

- `rowNumber` - (必填) *number* - 正整数

### Returns

匹配的已加载任务；如果编号无效或没有匹配项，则返回 `null`。

### Example

~~~js
const task = gantt.getTaskByRowNumber(5);
~~~

### Details

可以传入 [getRowNumber](api/method/getrownumber.md) 返回的编号来查找任务。

此方法在付费版本中提供。

### Related API

- [getRowNumber](api/method/getrownumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
