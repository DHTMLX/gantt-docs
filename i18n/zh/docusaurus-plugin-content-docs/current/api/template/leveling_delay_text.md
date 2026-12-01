---
sidebar_label: leveling_delay_text
title: leveling_delay_text 模板
description: "指定资源均衡延迟区域的文本"
---

# leveling_delay_text
:::info
此功能仅在 PRO 版本中提供。
:::
### Description

@short: 指定资源均衡延迟区域的文本

@signature: leveling_delay_text: (task: Task, delay: number, unit: string) =\> string | number | void;

### Parameters

- `task` - (必填) *Task* - 任务对象
- `delay` - (必填) *number* - 任务的 `leveling_delay` 值
- `unit` - (必填) *string* - 延迟的单位，即 [duration_unit](api/config/duration_unit.md) 配置项的值

### Returns
- ` text` - (string | number | void) - 延迟区域的 HTML 内容。其文本同时用作该区域的工具提示。默认模板返回带有简短单位名称的延迟值，例如 "+2d"。

### Example

~~~jsx
gantt.config.leveling_delays = true;
gantt.templates.leveling_delay_text = function(task, delay, unit) {
    return "delay " + delay + " d";
};
~~~

### Related samples
- [Resource leveling delay](https://docs.dhtmlx.com/gantt/samples/11_resources/16_leveling_delay.html)

### Details

启用 [leveling_delays](api/config/leveling_delays.md) 配置项后，才会使用该模板。如果区域宽度小于或等于 40 px，Gantt 不会在区域内显示文本，但工具提示仍会显示该文本。

### Related API
- [leveling_delays](api/config/leveling_delays.md)

### Related Guides
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md#show-delay-in-timeline)

### Change log
- 在 v10.1 中新增
