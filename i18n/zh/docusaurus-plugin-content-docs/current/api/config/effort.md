---
sidebar_label: effort
title: effort 配置
description: "配置任务工作量、工作单位和默认排程模式。"
---

# effort

### Description

@short: 配置由工作量驱动的任务计算

@signature: effort: EffortConfig

### Details

请在初始化图表之前设置该配置。

| 属性 | 默认值 | 含义 |
| --- | --- | --- |
| `enabled: boolean` | `false` | 启用工作量计算。 |
| `mode: "fixed_duration" \| "fixed_units" \| "fixed_work"` | `"fixed_duration"` | 未指定排程模式的任务所使用的默认排程模式。 |
| `effort_driven: boolean` | `false` | 未指定该标志的任务所使用的默认工作量驱动标志。它影响任务在添加或移除分配时的响应方式。 |
| `work_unit: "minute" \| "hour" \| "day" \| "week" \| "month" \| "year"` | `"hour"` | 任务工作量的单位。 |
| `hours_per_day: number` | `8` | 表示一个完整工作日分配量的分配值。请使其与工作单位和分配值保持一致。 |

### Example

~~~js
gantt.config.effort = {
    enabled: true,
    mode: "fixed_duration",
    effort_driven: false,
    work_unit: "hour",
    hours_per_day: 8
};
~~~

### Related API

- [getTaskWork](api/method/gettaskwork.md)
- [task_work](api/template/task_work.md)

### Related guides

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- 已在 v10.1 中新增。
