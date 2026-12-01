---
sidebar_label: getTaskWork
title: getTaskWork 方法
description: "返回任务的工作量。"
---

# getTaskWork

### Description

@short: 以已配置的工作量单位返回任务的工作量

@signature: getTaskWork: (taskId: string | number) =\> number;

### Parameters

- `taskId` - 现有任务的 ID。

### Returns

以[已配置的工作量单位](api/config/effort.md)表示的工作量。启用工作量计算时，摘要任务返回其所有子任务的工作量总和。对于其他任务，如果存在已存储的工作量，则返回该值。如果没有已存储的值，则在启用工作量计算时，Gantt 根据任务日期和分配情况推算工作量；未启用时返回 `0`。

### Example

~~~js
const work = gantt.getTaskWork(1);
~~~

### Related API

- [effort](api/config/effort.md)
- [task_work](api/template/task_work.md)

### Related guides

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- 在 v10.1 中新增。
