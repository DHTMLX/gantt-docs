---
sidebar_label: isTaskActive
title: isTaskActive 方法
description: "检查任务是否实际处于激活状态"
---

# isTaskActive

### Description

@short: 检查任务是否实际处于激活状态

@signature: isTaskActive: (task: Task | string | number) =\> boolean

### Parameters

- `task` - (必填) *Task | string | number* - 任务对象或其 ID

### Returns

如果该任务及其所有祖先任务都没有设置 `active: false`，则返回 `true`。传入未知 ID 时，该方法返回 `false`。

### Example

~~~js
const active = gantt.isTaskActive(taskId);
~~~

### Related Guides

- [Inactive Tasks and Links](guides/inactive-tasks-links.md)

### Change log

- 在 v10.1 中新增
