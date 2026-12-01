---
sidebar_label: getOutlineNumber
title: getOutlineNumber 方法
description: "返回任务的大纲编号"
---

# getOutlineNumber

### Description

@short: 返回任务的大纲编号

@signature: getOutlineNumber: (task: Task) =\> string

### Parameters

- `task` - (必填) *Task* - 任务对象

### Returns

点分隔的大纲编号，例如 `"2.1"`；如果任务没有大纲编号，则返回空字符串。

### Example

~~~js
const number = gantt.getOutlineNumber(gantt.getTask(taskId));
~~~

### Details

Gantt 根据任务在层级结构中的位置生成大纲编号。对表格进行排序、过滤和折叠不会改变该编号。启用分组时，编号遵循分组后的层级结构。

此方法在付费版本中提供。

### Related API

- [getTaskByOutlineNumber](api/method/gettaskbyoutlinenumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
