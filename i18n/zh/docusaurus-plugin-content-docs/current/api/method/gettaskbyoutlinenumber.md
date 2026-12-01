---
sidebar_label: getTaskByOutlineNumber
title: getTaskByOutlineNumber 方法
description: "按大纲编号查找任务"
---

# getTaskByOutlineNumber

### Description

@short: 按大纲编号查找任务

@signature: getTaskByOutlineNumber: (code: string) =\> Task | null

### Parameters

- `code` - (必填) *string* - 点分隔的大纲编号，例如 `"2.1"`

### Returns

匹配的已加载任务；如果编号无效或没有匹配项，则返回 `null`。

### Example

~~~js
const task = gantt.getTaskByOutlineNumber("2.1");
~~~

### Details

大纲编号的每一部分都必须是不带前导零的正整数。可以传入 [getOutlineNumber](api/method/getoutlinenumber.md) 返回的值来查找任务。

此方法在付费版本中提供。

### Related API

- [getOutlineNumber](api/method/getoutlinenumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
