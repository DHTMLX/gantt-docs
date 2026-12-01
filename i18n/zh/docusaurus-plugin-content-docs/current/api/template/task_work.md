---
sidebar_label: task_work
title: task_work 模板
description: "格式化已存储的任务工作量以供显示。"
---

# task_work

### Description

@short: 格式化任务已存储的工作量以供显示

@signature: task_work: (task: Task) =\> string | number | void;

### Parameters

- `task` - 要显示的任务。

### Returns

默认情况下，如果存在值，模板返回 `task.work`，否则返回空字符串。需要读取计算后的工作量时，请使用 [getTaskWork](api/method/gettaskwork.md)。

### Example

~~~js
gantt.config.columns = [
    { name: "text", tree: true, width: "*" },
    {
        name: "work",
        label: gantt.locale.labels.column_work,
        template: task => gantt.templates.task_work(task)
    }
];
~~~

### Related guides

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- 在 v10.1 中新增。
