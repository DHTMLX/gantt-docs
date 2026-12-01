---
sidebar_label: onAfterWBSOperation
title: onAfterWBSOperation 事件
description: "在某个操作更改了已存储的 WBS 编码后触发"
---

# onAfterWBSOperation

### Description

@short: 在某个操作更改了已存储的 WBS 编码后触发

@signature: onAfterWBSOperation: (result: WBSOperationPlan) =\> void

### Parameters

- `result` - (required) *WBSOperationPlan* - 操作 ID、原因、来源以及编码更改

### Example

~~~js
gantt.attachEvent("onAfterWBSOperation", (result) => {
    console.log(result.reason, result.codeChanges);
});
~~~

### Details

对于包含编码更改且已完成的操作，该事件只触发一次。它会报告所有已更改的编码，包括可见表格之外的任务的更改。此事件报告的是本地操作。服务器确认（如果使用）会通过数据处理器单独返回。

### Related API

- [onBeforeWBSOperation](api/event/onbeforewbsoperation.md)

### Related Guides

- [WBS 编码与任务编号](guides/wbs-and-task-numbering.md#wbs-events)
