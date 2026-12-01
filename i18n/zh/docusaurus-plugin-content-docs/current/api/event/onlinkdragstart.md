---
sidebar_label: onLinkDragStart
title: onLinkDragStart event
description: "当用户开始拖拽新依赖链接时触发。"
---

# onLinkDragStart

### Description

@short: 当用户开始拖拽新依赖链接时触发

@signature: onLinkDragStart: (sourceId: string | number, fromStart: boolean) =\> void;

### Parameters

- `sourceId` 是依赖关系源任务的 ID。
- `fromStart` 为 `true` 表示用户从任务的开始处开始拖拽，为 `false` 表示从结束处开始。

### Details

该事件用于报告拖拽已开始。返回 `false` 不会产生任何效果。如需取消链接的创建，请使用 [onLinkCreated](api/event/onlinkcreated.md)。

### Related API

- [onLinkDragMove](api/event/onlinkdragmove.md)
- [onLinkDragEnd](api/event/onlinkdragend.md)
- [预览新链接](guides/auto-scheduling.md#previewing-a-new-link)

### Change log

- 在 v10.1 中新增
