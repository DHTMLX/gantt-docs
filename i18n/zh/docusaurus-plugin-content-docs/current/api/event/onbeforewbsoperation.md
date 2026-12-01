---
sidebar_label: onBeforeWBSOperation
title: onBeforeWBSOperation 事件
description: "在更改已存储 WBS 编码的操作之前触发"
---

# onBeforeWBSOperation

### Description

@short: 在更改已存储 WBS 编码的操作之前触发

@signature: onBeforeWBSOperation: (plan: WBSOperationPlan) =\> boolean | void

### Parameters

- `plan` - (required) *WBSOperationPlan* - 操作 ID、原因、来源以及拟更改的编码

### Example

~~~js
gantt.attachEvent("onBeforeWBSOperation", (plan) => {
    return plan.codeChanges.length <= 100;
});
~~~

### Details

返回 `false` 可取消该操作及其关联的结构编辑（如果有）。对于试运行或没有编码更改的操作，该事件不会触发。请在事件处理函数完成之后再运行任何后续的 WBS 或结构操作。

### Related API

- [onAfterWBSOperation](api/event/onafterwbsoperation.md)

### Related Guides

- [WBS 编码与任务编号](guides/wbs-and-task-numbering.md#wbs-events)
