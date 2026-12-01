---
sidebar_label: onTaskFormTabChange
title: onTaskFormTabChange event
description: "当高级任务表单中的活动选项卡更改时触发"
---

# onTaskFormTabChange

### Description

@short: 当高级任务表单中的活动选项卡更改时触发

@signature: onTaskFormTabChange: (tabId: string, prevTabId: string) =\> void

### Parameters

- `tabId` - 新的活动选项卡的 ID
- `prevTabId` - 之前的活动选项卡的 ID

### Example

~~~js
gantt.attachEvent("onTaskFormTabChange", function (tabId, prevTabId) {
    console.log(prevTabId, tabId);
});
~~~

### Details

需要[高级任务表单](guides/advanced-task-form.md)。如需读取或更改活动选项卡，请参阅其[表单 API](guides/advanced-task-form.md#api)。
