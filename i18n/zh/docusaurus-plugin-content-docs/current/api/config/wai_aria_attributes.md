---
sidebar_label: wai_aria_attributes
title: wai_aria_attributes 配置
description: "启用 WAI-ARIA 支持，使组件对屏幕阅读器可识别"
---

# wai_aria_attributes

### Description

@short: 启用 WAI-ARIA 支持，使组件对屏幕阅读器可识别

@signature: wai_aria_attributes: boolean

### Example

~~~jsx
gantt.config.wai_aria_attributes = true;
...
gantt.init("gantt_here");
~~~

**默认值：** undefined。ARIA 输出默认通过 [`gantt.config.accessibility.aria`](api/config/accessibility.md) 启用。

### Details

显式设置的 `true` 或 `false` 优先于 `gantt.config.accessibility.aria`。新的配置请使用 `gantt.config.accessibility`。

在版本 4.1 中新增。

### Related Guides
- [无障碍访问](guides/accessibility.md#wai-aria-attributes)