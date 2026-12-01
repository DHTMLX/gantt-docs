---
sidebar_label: getWBSCode
title: getWBSCode 方法
description: "返回任务的 WBS 代码（大纲号）"
---

# getWBSCode

### Description

@short: 返回任务的 WBS 代码（大纲号）

@signature: getWBSCode: (task: Task) =\> string

### Parameters

- `task` - (必填) *Task* - 任务对象

### Returns
- `wbs_code` - (string) - 甘特图中任务的 WBS 代码

### Example

~~~jsx
gantt.init("gantt_here");

gantt.parse({
 "data":[
  {"id":1, "text":"Project #1", "start_date":"28-03-2013", "duration":"11", 
      "parent":"0", "open": true},
  {"id":2, "text":"Task #1", "start_date":"01-04-2013", "duration":"18", "parent":"1"},
  {"id":3, "text":"Task #2", "start_date":"02-04-2013", "duration":"8", "parent":"1"}
 ],
 "links":[]
});

const wbs_code = gantt.getWBSCode(gantt.getTask(3)) // -> returns "1.2"
~~~

### Related samples
- [显示任务的 WBS 代码（轮廓编号）](https://docs.dhtmlx.com/gantt/samples/07_grid/09_wbs_column.html)

### Details

这是一个旧版方法，其结果遵循显示顺序。对网格排序可能会改变返回的编号。如需基于任务层级和同级顺序的编号，请使用 [getOutlineNumber](api/method/getoutlinenumber.md)。

在版本4.2中新增

### Related API
- [getTaskByWBSCode](api/method/gettaskbywbscode.md)

### Related Guides
- [指定列](guides/specifying-columns.md#wbscode)
- [WBS 代码与任务编号](guides/wbs-and-task-numbering.md)