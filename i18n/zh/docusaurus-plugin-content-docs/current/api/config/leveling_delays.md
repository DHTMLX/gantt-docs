---
sidebar_label: leveling_delays
title: leveling_delays 配置
description: "在时间线中显示任务的资源均衡延迟"
---

# leveling_delays
:::info
此功能仅在 PRO 版本中可用。 
:::
### Description

@short: 在时间线中显示任务的资源均衡延迟

@signature: leveling_delays: boolean

### Example

~~~jsx
gantt.config.leveling_delays = true;
gantt.init("gantt_here");
~~~

**默认值：** false

### Related samples
- [Resource leveling delay](https://docs.dhtmlx.com/gantt/samples/11_resources/16_leveling_delay.html)

### Details

启用该配置后，Gantt 会将任务的 `leveling_delay` 绘制为任务条旁边的斜线填充区域。在正向排程中，该区域位于任务条之前。在反向排程（[schedule_from_end](api/config/auto_scheduling.md#schedule_from_end)）中，则位于任务条之后。

该区域的长度为 `leveling_delay` 的值，以 [duration_unit](api/config/duration_unit.md) 为单位的日历时间，包含非工作时间。对于[摘要任务](api/method/issummarytask.md)、设置了 `hide_bar` 的任务以及未排程的任务，Gantt 不会绘制该区域。

该区域的标签和工具提示来自 [leveling_delay_text](api/template/leveling_delay_text.md) 模板。

当根据任务计算图表的日期范围时，会将延迟区域包含在内。

请在 [init](api/method/init.md) 之前设置该配置。若要在之后更改，请再次调用 `gantt.init()`。

若要更改该区域的颜色，请设置 `--dhx-gantt-leveling-delay-color` 变量。默认情况下，它与任务条的颜色相同：

~~~css
:root {
    --dhx-gantt-leveling-delay-color: #7a7a7a;
}
~~~

### Related API
- [leveling_delay_text](api/template/leveling_delay_text.md)
- [duration_unit](api/config/duration_unit.md)

### Related Guides
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md#show-delay-in-timeline)

### Change log
- 已在 v10.1 中新增
