---
sidebar_label: onLinkDragEnd
title: onLinkDragEnd event
description: "当拖拽新依赖链接结束时触发。"
---

# onLinkDragEnd

### Description

@short: 当拖拽新依赖链接结束时触发，包括未创建链接的放置操作

@signature: onLinkDragEnd: (state: LinkDragState) =\> void;

### Parameters

- `state` 是最终的[链接拖拽状态](api/event/onlinkdragmove.md#parameters)，包含源任务和目标任务的 ID、端点标志以及落点区域标志。

### Details

该事件在 Gantt 校验放置操作或创建链接之前触发。可用它清除临时 UI，例如调度预览。返回 `false` 不会产生任何效果。如需取消链接的创建，请使用 [onLinkCreated](api/event/onlinkcreated.md)。

### Related API

- [onLinkDragStart](api/event/onlinkdragstart.md)
- [onLinkDragMove](api/event/onlinkdragmove.md)
- [isLinkAllowed](api/method/islinkallowed.md)

### Change log

- 在 v10.1 中新增
