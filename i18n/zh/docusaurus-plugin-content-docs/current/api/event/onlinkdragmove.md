---
sidebar_label: onLinkDragMove
title: onLinkDragMove event
description: "当用户拖拽新依赖链接时触发。"
---

# onLinkDragMove

### Description

@short: 在拖拽新依赖链接期间，Gantt 更新方向线之后触发

@signature: onLinkDragMove: (state: LinkDragState) =\> void;

### Parameters

- `state.link_source_id` 是源任务的 ID。
- `state.link_target_id` 是指针下方的任务，或为 `null`。
- `state.link_from_start` 标识源端点。`true` 表示开始，`false` 表示结束，未知时为 `null`。
- `state.link_to_start` 标识当前目标端点。`true` 表示开始，`false` 表示结束。
- `state.link_landing_area` 指示指针是否位于目标端点上方。任务条也可以作为有效的放置目标。

### Details

该事件无法取消。对于开销较大的处理，例如[调度预览](guides/auto-scheduling.md#previewing-a-new-link)，请对更新进行节流，或将其限制为每个动画帧一次。该状态的结构与 [getState("linksDnD")](api/method/getstate.md) 的返回结果相同。

### Related API

- [onLinkDragStart](api/event/onlinkdragstart.md)
- [onLinkDragEnd](api/event/onlinkdragend.md)

### Change log

- 在 v10.1 中新增
