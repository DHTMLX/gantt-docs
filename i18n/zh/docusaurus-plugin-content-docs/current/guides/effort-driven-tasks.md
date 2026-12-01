---
sidebar_label: "工作量驱动任务"
title: "工作量驱动任务"
description: "控制在编辑进度计划时，任务的工作量、工期和资源分配如何变化。"
---

# 工作量驱动任务

使用工作量驱动调度，可以控制在您编辑任务的工作量、工作工期或资源分配之一时，Gantt 如何调整其余的值。以下工作流使用 Gantt PRO 的[资源分配](guides/resource-management.md#assigningresources)。

## 启用工作量计算

请在初始化 Gantt 之前设置 [effort.enabled](api/config/effort.md)，并提供任务的分配值。每个分配的 `value` 是以配置的工作单位表示的每个完整工作日的分配量。使用默认值时，8 表示完全分配，4 表示一半。

Gantt 将工作量计算为：任务的工作跨度乘以分配值总和，再除以 `hours_per_day`。工作跨度和工作量均以 `effort.work_unit` 为单位。任务的 `duration` 仍保持其自身的[工期单位](api/config/duration_unit.md)。

~~~js
gantt.config.work_time = true;
gantt.config.effort = {
    enabled: true,
    mode: "fixed_work",
    effort_driven: false,
    work_unit: "hour",
    hours_per_day: 8
};

gantt.init("gantt_here");
gantt.parse({
    resources: [{ id: 2, text: "Maya" }, { id: 3, text: "Noah" }],
    tasks: [{
        id: 1,
        text: "Prepare design",
        start_date: new Date(2027, 3, 5),
        duration: 5,
        owner_id: [{ resource_id: 2, value: 8 }]
    }]
});

const task = gantt.getTask(1);
task.owner_id = [
    { resource_id: 2, value: 8 },
    { resource_id: 3, value: 8 }
];
gantt.updateTask(1);
const work = gantt.getTaskWork(1);
~~~

使用默认工作日历时，添加第二个完整分配会使跨度从 40 个工作小时变为 20 个工作小时，工作量保持为 40 小时。如果您设置了其他 [resource_property](api/config/resource_property.md)，请使用该属性代替 `owner_id`。

## 选择调度模式

使用 `task.scheduling_mode` 或配置的默认模式。在“固定工期”（Fixed duration）模式下，分配量的变化会重新计算工作量。在“固定单位”（Fixed units）或“固定工作量”（Fixed work）模式下，则会重新计算工期。当分配的数量发生变化时，任务的 `effort_driven` 标志也会起作用。

| 编辑操作 | 固定工期 | 固定单位 | 固定工作量 |
| --- | --- | --- | --- |
| 工期变化 | 重新计算工作量 | 重新计算工作量 | 重新分配分配量 |
| 工作量变化 | 重新分配分配量 | 重新计算工期 | 重新计算工期 |
| 现有分配量变化 | 重新计算工作量 | 重新计算工期 | 重新计算工期 |
| 添加或移除分配，`effort_driven: false` | 重新计算工作量 | 重新计算工作量 | 重新计算工期 |
| 添加或移除分配，`effort_driven: true` | 重新分配分配量 | 重新计算工期 | 重新计算工期 |

分配量按比例重新分配；如果当前所有分配值均为零，则平均分配。推导新工期时，Gantt 保持开始日期不变。舍入和最小工期可能会影响最终的工作量。当总分配量为零时，Gantt 无法根据工作量推导出工期。

对于省略了 `scheduling_mode` 或 `effort_driven` 的任务，Gantt 使用配置的默认值。叶子任务提供的 `work` 在加载时会被保留。如果未提供工作量，Gantt 会根据任务的工作跨度和分配推导得出。摘要任务的工作量由其子任务的工作量计算得出。可使用 [getTaskWork](api/method/gettaskwork.md) 读取。

工作量计算同样适用于通过高级任务表单提交的分配编辑，以及 [batchUpdate](api/method/batchupdate.md) 中的任务更新。它们不支持[暂停的任务](guides/resource-leveling.md)。

## 编辑工作量字段 {#editing-effort-fields}

使用 [task_work](api/template/task_work.md) 添加“工作量”列。对普通任务使用数字编辑器，并在摘要行上显示汇总的工作量。若要编辑任务的模式，请将 select 编辑器映射到 `scheduling_mode`，并将模式值作为选项提供。在经典 Lightbox 中，请使用映射到 `work` 的字段、映射到 `scheduling_mode` 的下拉选择框，以及映射到 `effort_driven` 的复选框。

~~~js
const labels = gantt.locale.labels;
const modes = [
    { key: "fixed_duration", label: labels.fixed_duration },
    { key: "fixed_units", label: labels.fixed_units },
    { key: "fixed_work", label: labels.fixed_work }
];

gantt.config.columns = [
    { name: "text", tree: true, width: "*" },
    {
        name: "work",
        label: labels.column_work,
        template: task => gantt.templates.task_work(task),
        editor: { type: "number", map_to: "work" }
    },
    {
        name: "scheduling_mode",
        label: labels.section_scheduling_mode,
        template: task => task.scheduling_mode ? labels[task.scheduling_mode] : "",
        editor: { type: "select", map_to: "scheduling_mode", options: modes }
    }
];

gantt.ext.inlineEditors.attachEvent("onBeforeEditStart", ({ id, columnName }) => {
    return columnName !== "work" || !gantt.isSummaryTask(gantt.getTask(id));
});
~~~

对于自定义语言环境，请设置 `column_work`、`section_work`、`section_scheduling_mode`、`fixed_duration`、`fixed_units` 和 `fixed_work`。自定义工作量驱动复选框的标题，请在字段配置或应用程序的语言环境中提供。

## 框架集成

- [React 的 useEffortDriven hook](integrations/react/hooks.md#useeffortdriven) 通过封装 ref 读取和更新工作量字段。
- [Vue 的 useEffortDriven composable](integrations/vue/overview.md#effort-driven-tasks) 以计算值的形式提供相同的辅助方法。
- [Angular](integrations/angular/overview.md#effort-driven-tasks) 使用通过 `ready` 事件接收的 Gantt 实例。
