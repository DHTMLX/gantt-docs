---
sidebar_label: getRowNumber
title: getRowNumber 方法
description: "返回任务的行号"
---

# getRowNumber

### Description

@short: 返回任务的行号

@signature: getRowNumber: (task: Task) =\> number

### Parameters

- `task` - (必填) *Task* - 任务对象

### Returns

从 1 开始的行号；如果任务没有行号，则返回 `0`。

### Example

~~~js
const number = gantt.getRowNumber(gantt.getTask(taskId));
~~~

### Details

行号按先父任务、后子任务的顺序依次计数。对表格进行排序、过滤和折叠不会改变行号。结构性编辑可能会重新编号任务。启用分组时，编号遵循分组后的层级结构，并跳过自动生成的分组行。

此方法在付费版本中提供。

### Related API

- [getTaskByRowNumber](api/method/gettaskbyrownumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
