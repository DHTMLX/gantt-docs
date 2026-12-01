---
sidebar_label: onBeforeAutoScheduleConflictResolve
title: onBeforeAutoScheduleConflictResolve 事件
description: "允许应用程序替换约束冲突解决对话框。"
---

# onBeforeAutoScheduleConflictResolve

:::info
此事件需要 Gantt PRO 的 `auto_scheduling` 插件以及[提示模式](api/config/auto_scheduling.md#resolve_constraint_conflicts)。
:::

### Description

@short: 在 Gantt 针对用户编辑引入的新约束冲突显示选项之前触发

@signature: onBeforeAutoScheduleConflictResolve: (conflicts: AutoScheduleConflict[], resolve: (choice: AutoScheduleConflictChoice) =\> void, resolutions: AutoScheduleConflictResolution[]) =\> boolean;

### Parameters

- `conflicts` 描述受影响的任务、约束、要求日期和实际日期，以及可用时的驱动依赖项 ID。此事件中的每个冲突都带有 `kind: "constraint-violation"`。
- `resolve` 接受一个提供的选项或 `"cancel"`。
- `resolutions` 包含提供的选项。每个条目包含 `choice` 和本地化的 `text`，并且可以包含该选项所影响的任务 ID 或链接 ID。

### Returns

返回 `false` 可替换内置对话框。使用您的对话框中的选项调用 `resolve`，或使用 `"cancel"` 调用以还原此次编辑。返回其他任何值则允许 Gantt 显示其对话框。

### Details

回调可以在用户做出选择之后延迟调用。选择不可用的选项会抛出错误。如果 Gantt 无法再停用建议的链接，例如链接更新被否决，则可能提供更新后的选项集。请使用 [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md) 处理最终决定。

### Related guides

- [解决约束冲突](guides/auto-scheduling.md#resolving-constraint-conflicts)
- [ext.autoScheduling](api/other/autoscheduling-ext.md)

### Change log

- 在 v10.1 中新增。
