---
sidebar_label: onAfterAutoScheduleConflictResolve
title: onAfterAutoScheduleConflictResolve 事件
description: "报告约束冲突解决的结果。"
---

# onAfterAutoScheduleConflictResolve

:::info
此事件需要 Gantt PRO 的 `auto_scheduling` 插件以及[提示或调整模式](api/config/auto_scheduling.md#resolve_constraint_conflicts)。
:::

### Description

@short: 在 Gantt 完成交互式或自动的约束冲突解决后触发

@signature: onAfterAutoScheduleConflictResolve: (choice: AutoScheduleConflictChoice, conflicts: AutoScheduleConflict[], changedTaskIds: Id[], changedLinkIds: Id[]) =\> void;

### Parameters

- `choice` 为 `"adjust"`、`"deactivate"`、`"remove"`、`"keep"` 或 `"cancel"`。
- `conflicts` 描述导致此次解决操作的约束冲突。
- `changedTaskIds` 列出约束已被调整或移除的任务。
- `changedLinkIds` 列出已被停用的链接。

### Details

这两个 ID 数组描述所选补救措施所做的更改。对于 `"cancel"`，两个数组均为空。

### Related API

- [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md)
- [解决约束冲突](guides/auto-scheduling.md#resolving-constraint-conflicts)
- [ext.autoScheduling](api/other/autoscheduling-ext.md)

### Change log

- 在 v10.1 中新增。
