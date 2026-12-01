---
sidebar_label: accessibility
title: accessibility 配置
description: "控制 ARIA 输出、播报、对比度和非颜色提示"
---

# accessibility

### Description

@short: 控制 ARIA 输出、播报、网格语义、对比度和非颜色提示

@signature: accessibility: object

### Properties

| 属性 | 类型 | 默认值 | 描述 |
|---|---|---|---|
| `aria` | boolean | `true` | 输出 ARIA 属性。显式设置的 [wai_aria_attributes](api/config/wai_aria_attributes.md) 值优先。 |
| `announcements` | boolean | `true` | 启用 `gantt.ext.accessibility.announce()` 所使用的实时区域（live regions）。同时必须启用 ARIA 输出。 |
| `grid_semantics` | boolean | `true` | 包含网格位置信息，例如行数、列数及其索引。 |
| `colorblind_friendly` | boolean | `false` | 为特定的任务和资源指示器添加图案和边界。 |
| `increase_contrast` | boolean | `false` | 在默认的 Terrace 皮肤中提高文本对比度。 |

### Example

~~~js
gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;
gantt.init("gantt_here");
~~~

### Details

在已初始化的图表上更改视觉选项后，请调用 `gantt.render()`。使用
`gantt.ext.accessibility.isEnabled()` 可检查最终生效的 ARIA 设置。

### Related Guides

- [Accessibility](guides/accessibility.md)

### Change log

- 已在 v10.1 中新增
