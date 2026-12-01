---
sidebar_label: ext.autoScheduling
title: ext.autoScheduling 对象
description: "预览、分析并应用调度变更。"
---

# ext.autoScheduling

### Description

@short: 预览、分析并应用调度变更

:::info
此 API 需要 Gantt PRO 和 `auto_scheduling` 插件。
:::

~~~js
gantt.plugins({ auto_scheduling: true });
~~~

## Methods

| 方法 | 返回值 | 作用 |
| --- | --- | --- |
| `solve(options?: AutoScheduleSolveOptions)` | `AutoScheduleResult \| null` | 重新计算并写入调度结果，事件流程与 [autoSchedule](api/method/autoschedule.md) 相同。 |
| `preview(changes?: SchedulingChanges \| null, options?: AutoSchedulePreviewOptions)` | `AutoSchedulePreviewResult` | 对变更建模并返回其调度影响，不写入数据，也不触发事件。 |
| `analyze(options?: AutoScheduleAnalyzeOptions)` | `AutoScheduleAnalysis` | 读取图表的时差、关键路径和循环依赖，不写入数据，也不触发事件。 |
| `apply(changes: SchedulingChanges, options?: AutoScheduleApplyOptions)` | `AutoScheduleApplyResult` | 通过 Gantt 的任务和连线 API 写入变更集，可选择同时执行调度。 |
| `asUserEdit(id: Id, write: () => void)` | `AutoScheduleUserEditResult` | 通过[约束冲突解决](guides/auto-scheduling.md#resolving-constraint-conflicts)流程，对单个现有任务执行同步编辑。 |
| `level(options?: AutoScheduleLevelOptions)` | `AutoScheduleLevelResult \| null` | 写入均衡后的调度结果。需要支持资源调度的 provider。 |
| `evaluate(candidates: AutoScheduleCandidate[], options?: AutoScheduleEvaluateOptions)` | `AutoScheduleEvaluation` | 独立地为各个备选变更集评分，不写入数据。需要支持候选方案评估。 |
| `slots(pool: AutoScheduleSkillPool, requirements: AutoScheduleRequirement[])` | `AutoScheduleSlot[]` | 将任务的人员配置需求与符合条件的资源和现有分配相匹配。需要支持人员配置。 |
| `suggestAssignments(slots: AutoScheduleSlot[], options?: AutoScheduleSuggestOptions)` | `AutoScheduleSuggestion` | 为人员配置槽位提出变更集建议，不写入数据。需要支持人员配置。 |

`Id` 为字符串或数字。有关资源调度选项和 provider 要求，请参阅 [PlanningEngine](guides/planning-engine.md)。

## Scheduling changes {#scheduling-changes}

变更集包含可选的 `tasks`、`links` 和 `assignments` 部分。每个部分都有可选的 `add`、`update` 和 `remove` 数组。

| 部分 | 添加和更新 | 删除 |
| --- | --- | --- |
| `tasks` | 包含 `id` 和待写入任务字段的记录。添加任务时，需要提供 `start_date`，以及 `duration` 或 `end_date`。更新可以修改日期、工期、约束、任务是否自动调度以及均衡相关字段。任务的 `text` 可以通过 `apply()` 写入。 | 任务 ID。删除摘要任务时，会同时删除其子树和相关连线。 |
| `links` | 新连线需要 `source` 和 `target`，可以包含 `id`、`type` 和 `lag`。更新需要 `id`，可以修改端点、类型或延迟时间。添加时省略类型，则默认为完成-开始。 | 连线 ID。 |
| `assignments` | 添加需要 `task_id` 和 `resource_id`。更新需要 `id`。请参阅[资源调度选项](guides/planning-engine.md#resource-scheduling)。 | 分配 ID。 |

添加任务时可以指定 `parent`、`type`、`calendar_id` 和 `progress`。任务更新不能修改 `parent` 或 `unscheduled`。每个新任务都需使用唯一的 ID。如果添加的连线和分配省略了 ID，Gantt 会为其生成 ID。预览中的 ID 是临时的，请使用 `apply()` 返回的 ID 来标识已保存的记录。

## Options

- `solve()` 接受 `subtree: { task, inclusive? }`。省略 `inclusive` 时，包含指定的任务本身。
- `preview()` 接受相同的子树选择，并且可以包含 `interactive: true` 以模拟用户编辑，或包含 `analytics: { slack?, criticalPath? }` 以计算所提议调度的分析数据。省略变更集或传入 `null`，则预览对当前图表执行调度的结果。
- `analyze()` 接受相同的 `analytics` 选项。默认情况下，它会为已接受的图表同时计算时差和关键路径。
- `apply()` 接受 `solve: true` 或 solve 选项对象，以便在写入后执行调度。使用 `level: true` 或均衡选项对象，以便在写入后执行均衡。`solve` 和 `level` 二选一。两者都不指定时，只写入变更集，不运行调度器。
- `apply(changes, { interactive: true })` 仅接受任务更新，并按用户编辑的方式进行调度。它不能与 `solve` 或 `level` 同时使用。对于自行调用 `updateTask()` 的自定义表单，请使用 [asUserEdit](guides/auto-scheduling.md#saving-a-custom-form)。

使用支持资源的 provider 时，`solve()`、`preview()` 和 `analyze()` 可以报告 `overallocations`。`preview()` 还接受 `level` 和 `profile`。均衡预览作用于整个图表，不能与 `subtree` 同时使用。请参阅 [PlanningEngine](guides/planning-engine.md#resource-scheduling)。

## Results

`AutoScheduleResult` 包含按计划顺序排列的 `updates`，以及 `conflicts`、`cycles` 和 `converged`。循环依赖通过 `tasks` 和 `links` 标识受影响的任务 ID 和连线 ID。计划中存在循环依赖时，调度器不会写入任何日期。如果 `onBeforeAutoSchedule` 取消了调度，或者已有调度正在运行，`solve()` 和 `level()` 将返回 `null`。

每个更新包含 `id`、`kind`（`"task"`、`"summary"` 或 `"milestone"`）、`start_date`、`end_date`、`constraint` 和 `reason`。`reason` 的 `kind` 可以是 `"asap"`、`"alap"`、`"constraint"`、`"preferred"`、`"summary-translation"` 或 `"leveling"`。适用时，它会标明起决定作用的连线或摘要任务。摘要任务的日期表示 Gantt 根据子任务推导出的时间跨度。均衡更新还可以包含 `leveling_delay` 和 `pauses`。

冲突为 `kind: "constraint-violation"`，包含 `task`、`constraint`、`violation`、`required`、`actual` 和可选的 `links`；或为 `kind: "calendar-non-working"`，包含 `task`、`proposed` 和 `snapped`。日历类冲突可能在启用 [strict_calendar](api/config/auto_scheduling.md#strict_calendar) 时出现。对于 Gantt 写入的调度结果，也可能报告冲突。

`AutoSchedulePreviewResult` 额外包含：

- 每个冲突和循环依赖上的 `isNew` 标志。它标识当前图表基线计划中不存在的发现项。
- `summary.tasksAffected`，即任务和里程碑更新的数量；以及 `summary.finishBefore` 和 `summary.finishAfter`，即预览前后最晚的任务结束时间。没有任务的图表，其结束时间为 `null`。
- 在相应的预览选项请求时返回的 `analytics`、`profile` 和 `rounds`。

`AutoScheduleAnalysis` 包含 `cycles` 和 `analytics`。分析数据可以包含 `criticalPath: { tasks, links? }` 和 `slack: [{ task, total, free }]`。时差使用 [duration_unit](api/config/duration_unit.md)。provider 可以省略关键连线的 ID。如果循环依赖导致无法分析，则 `analytics.status` 为 `"invalid"`，且不包含路径和时差字段。

`AutoScheduleApplyResult` 报告 Gantt 校验变更集之后的执行情况：

- `status: "applied"` 表示所有写入均已成功。如果请求了后续调度，`scheduled` 包含随后的调度或均衡运行的结果。
- `status: "stopped"` 表示某个任务或连线事件取消了写入。`stoppedAt` 标识其 `section`、`action` 和 `id`。之前的写入会保留，Gantt 会跳过之后的写入和调度。
- `applied` 记录已写入的变更，包括生成的 ID。交互式编辑还可以返回 `resolution`，即最终选择；若正在等待用户决定，则为 `"pending"`。

`asUserEdit()` 返回的对象同样包含可选的 `resolution`。如果编辑返回 `"pending"`，请等待 [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md)。

仅修改 `leveling_delay` 的 `asUserEdit()` 调用，会以与任务表单保存相同的方式重新调度任务，并保留任务已存储的约束。仅修改 `leveling_delay` 的普通 [updateTask()](api/method/updatetask.md) 调用不会重新调度任务。请参阅 [Edit the delay in the task form](guides/resource-leveling.md#edit-delay-in-task-form)。

## Invalid changes and timing

`preview()` 会拒绝格式错误的变更，例如更新未知 ID 或添加没有日期的新任务。对于提议的依赖循环，它会在结果中报告。`apply()` 在写入前校验变更集，并拒绝会产生新循环的变更。启用 [deleteAfterConfirmation](api/other/dataprocessor.md) 时，它也会拒绝删除任务。

请在拖拽、批量更新、调度运行或其他调度编辑进行期间之外调用 `apply()` 或 `asUserEdit()`。交互式编辑还要求先完成所有待处理的冲突决定。如果处理程序在写入过程中抛出异常，该错误会向上传播，之前的写入可能会保留。启用 Undo 插件后，已应用的变更和所请求的调度会合并为一个[撤销](guides/undo-ext.md)步骤。

## Related guides

- [Auto Scheduling](guides/auto-scheduling.md#scheduling-api)
- [PlanningEngine](guides/planning-engine.md)
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md)

### Change log

- 在 v10.1 中新增。
