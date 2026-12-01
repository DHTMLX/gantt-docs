---
sidebar_label: isLinkActive
title: isLinkActive 方法
description: "检查依赖关系连线是否实际处于激活状态"
---

# isLinkActive

### Description

@short: 检查依赖关系连线是否实际处于激活状态

@signature: isLinkActive: (link: Link | string | number) =\> boolean

### Parameters

- `link` - (必填) *Link | string | number* - 连线对象或其 ID

### Returns

如果连线的 `active` 标志不存在或为 `true`，并且两端的任务实际上都处于激活状态，则返回 `true`。对于未知的连线 ID 或缺失的端点任务，返回 `false`。

### Example

~~~js
const active = gantt.isLinkActive(linkId);
~~~

### Related Guides

- [Inactive Tasks and Links](guides/inactive-tasks-links.md)

### Change log

- 在 v10.1 中新增
