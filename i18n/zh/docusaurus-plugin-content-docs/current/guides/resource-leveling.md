---
sidebar_label: "资源均衡与暂停任务"
title: "资源均衡与暂停任务"
description: "存储均衡延迟，渲染被中断的任务，并计算暂停期间的工作量和资源负载。"
---

# 资源均衡与暂停任务

资源均衡可以延迟或暂停工作，以避免资源被超额预订。若要在 Gantt 中计算均衡后的排程，请启用 PRO 版的 `auto_scheduling` 插件，并[选择支持资源均衡的提供程序](guides/planning-engine.md#resource-scheduling)。您也可以加载并显示在其他地方计算出的均衡排程。

## 存储均衡计划

任务存储均衡计划的实际开始和结束日期。它还可以包含以下字段。

| 字段 | 含义 |
| --- | --- |
| `leveling_delay` | 有限的非负数。它记录任务相对于其依赖链接所隐含的日期偏移了多少。使用 `0` 清除延迟。 |
| `pauses` | 形如 `{ at, length, by? }` 的记录数组。每条记录从距任务开始的已流逝偏移量 `at` 处开始，持续 `length`。请指定非负的 `at` 和正的 `length`。条目必须有序且互不重叠。允许相邻的暂停。提供程序可以使用 `by: "leveling"` 标记其条目。使用 `[]` 清除暂停。 |

这两个字段都使用图表的 [duration_unit](api/config/duration_unit.md) 中的已流逝时间。一天为 24 个已流逝小时，包括非工作时间。例如，在以天为单位配置的图表上，`{ at: 2, length: 1 }` 表示从任务开始后经过两个已流逝日起，暂停一天。

加载数据时，Gantt 接受数字字符串形式的延迟，以及 JSON 编码数组形式的暂停。通过 API 更新任务时，请使用数字和数组。若要根据外部均衡结果更新现有任务，请以 `Date` 对象提供实际日期，并为每个任务调用 [updateTask](api/method/updatetask.md)。

~~~js
gantt.batchUpdate(() => {
    for (const result of leveledTasks) {
        const task = gantt.getTask(result.id);
        task.start_date = result.start_date;
        task.end_date = result.end_date;
        task.leveling_delay = result.leveling_delay;
        task.pauses = result.pauses;
        gantt.updateTask(task.id);
    }
});
~~~

内置排程器使用延迟在正向排程中将任务的开始时间后移，或在反向排程中将其结束时间提前。约束可能会限制该偏移。如果更改排程方向，请清除现有调整或重新进行均衡。手动更改前导日期会通过自动排程编辑流程清除延迟。仅更改尾部边缘则保留延迟。移动任务时，其暂停会随之移动。

### 在时间线中显示延迟 {#show-delay-in-timeline}

:::info
该功能仅在 PRO 版本中提供。
:::

启用 [leveling_delays](api/config/leveling_delays.md) 配置，即可在时间线中显示延迟。Gantt 会在每个带有 `leveling_delay` 的任务旁绘制一个斜线填充区域。在正向排程中，该区域位于任务条之前。在反向排程中，则位于任务条之后。请在 `gantt.init()` 之前设置该配置。

~~~js
gantt.config.leveling_delays = true;
gantt.templates.leveling_delay_text = function(task, delay, unit) {
    return "delay " + delay + " d";
};
gantt.init("gantt_here");
~~~

[leveling_delay_text](api/template/leveling_delay_text.md) 模板设置该区域的标签和提示。默认文本为延迟值加简短的单位名称，例如 "+2d"。

该区域具有 `gantt_leveling_delay` CSS 类，以及 `gantt_leveling_delay_forward` 或 `gantt_leveling_delay_backward`。若要更改其颜色，请设置 `--dhx-gantt-leveling-delay-color` 变量。默认情况下，它是任务条的颜色。

~~~css
:root {
    --dhx-gantt-leveling-delay-color: #7a7a7a;
}
~~~

### 在任务表单中编辑延迟 {#edit-delay-in-task-form}

向 lightbox 添加 `stepper` 部分，即可在任务表单中编辑 `leveling_delay`。示例 `samples/11_resources/16_leveling_delay.html` 使用以下配置：

~~~js
gantt.config.lightbox.sections = [
    { name: "description", height: 70, map_to: "text", type: "textarea", focus: true },
    { name: "leveling_delay", label: "Leveling delay, days", type: "stepper",
        map_to: "leveling_delay", min: 0, step: 1 },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

保存表单时若字段为空，则会清除延迟。`step: 1` 会将编辑后的值取整到整数单位。如果用户未编辑该字段，已存储的小数延迟保持不变。

启用自动排程后，仅更改 `leveling_delay` 的任务表单保存会对该任务重新排程，在 `gantt.ext.autoScheduling.asUserEdit()` 内部所做的更改也是如此。两者都遵循现有约束下交互式编辑的规则。更长的延迟会使任务离其依赖链接所隐含的日期更远。更短或已清除的延迟只会将任务移回交互式编辑所允许的程度。没有前置任务的任务保持其开始时间。

任务已存储的约束会被保留，无论是在约束模式还是首选日期模式下。为解决[约束冲突](guides/auto-scheduling.md#resolving-constraint-conflicts)而选择的补救措施仍可能更改约束。取消冲突会恢复原来的延迟；如果任务原本没有 `leveling_delay`，则将其移除。使用 [Undo](guides/undo-ext.md) 插件时，一次撤销即可恢复保存之前的延迟和日期。

:::note
仅调用 `gantt.updateTask()` 更改 `leveling_delay` 不会对任务重新排程。映射到 `leveling_delay` 的内联编辑器同样不会重新排程。请随后调用 [gantt.autoSchedule()](api/method/autoschedule.md)，或在 [asUserEdit()](api/other/autoscheduling-ext.md) 内部进行更改。
:::

## 对带有暂停的任务排程

当 `duration_unit` 为 `"minute"`、`"hour"` 或 `"day"` 且 `duration_step` 为 1 时，暂停会影响常规的已排程任务。Gantt 会将工作安排在暂停之外的工作时间内。完全落在非工作时间内，或位于任务工作结束之后的暂停不会给任务增加时间。

给定开始日期和工期，Gantt 会推导出包含中断的结束日期。给定两个日期，Gantt 会用它们来确定工作工期。对于暂停的任务，请提供开始日期，因为根据结束日期和工期向前推算时不会考虑暂停。

~~~js
gantt.config.work_time = true;
gantt.config.duration_unit = "day";
gantt.config.duration_step = 1;
gantt.init("gantt_here");

gantt.parse({
    tasks: [{
        id: 1,
        text: "Review",
        start_date: new Date(2027, 3, 5),
        duration: 5,
        pauses: [{ at: 2, length: 1 }]
    }]
});

const task = gantt.getTask(1);
const work = gantt.calculateDuration(task);
const span = gantt.getTaskCalendar(task).calculateDuration({
    start_date: task.start_date,
    end_date: task.end_date
});
~~~

使用默认的工作日历时，该任务在周三暂停，在六个工作日内共有五天的工作。若要进行考虑暂停的计算，请将任务传递给 [calculateDuration](api/method/calculateduration.md) 或 [calculateEndDate](api/method/calculateenddate.md)。直接调用日历可测量工作跨度，包括暂停期间已排程的工作时间。

暂停的任务仍是一条任务记录。Gantt 会在其工作片段之间绘制间隙，并将标签放在最宽的片段上。若要在同一行上为带有各自日期的子任务建模，请使用[拆分任务](guides/split-tasks.md)。暂停任务的标准任务条没有进度指示器。若要更改暂停条目，请更新任务数据。

## 分配与资源负载 {#assignments-and-resource-load}

分配的 `delay` 和固定 `duration` 按任务开始起算的工作量计算。Gantt 在计数时会跳过暂停，因此分配可能更晚开始或结束。完全落在暂停内的资源直方图单元格不会计入该任务。暂停之外存在已排程工作的单元格仍可计入该分配。

工作量驱动的计算不支持暂停任务。PDF 和 PNG 导出服务可能会渲染为单个任务条，而不是暂停的片段。MS Project 的导入和导出不会保留暂停记录。

## 相关指南

- [在 Gantt 中使用 PlanningEngine](guides/planning-engine.md)
- [资源管理](guides/resource-management.md)
- [工作量驱动任务](guides/effort-driven-tasks.md)
