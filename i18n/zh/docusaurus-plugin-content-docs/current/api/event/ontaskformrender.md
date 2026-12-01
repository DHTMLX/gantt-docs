---
sidebar_label: onTaskFormRender
title: onTaskFormRender event
description: "当高级任务表单打开或重新构建时触发"
---

# onTaskFormRender

### Description

@short: 当高级任务表单打开或重新构建时触发

@signature: onTaskFormRender: (taskId: string | number, api: TaskFormExt) =\> void

### Parameters

- `taskId` - 正在编辑的任务的 ID
- `api` - 高级任务表单的 API，即 `gantt.ext.taskForm`

### Example

~~~js
gantt.attachEvent("onTaskFormRender", function (taskId, api) {
    console.log(taskId, api.getActiveTab());
});
~~~

### Details

需要[高级任务表单](guides/advanced-task-form.md)。事件触发时，表单已打开并已填充数据。已打开的表单被重新构建后也会触发该事件，例如用户更改任务类型时。
