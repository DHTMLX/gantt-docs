---
title: "非活动任务和链接"
sidebar_label: "非活动任务和链接"
description: "将任务、项目分支和依赖关系排除在排程之外，同时保留在项目中"
---

# 非活动任务和链接

在任务或链接上设置 `active: false`，即可将其保留在项目中，同时将其排除在[自动排程](guides/auto-scheduling.md)之外。Gantt 会为任务行、任务条或依赖线应用非活动样式。设置 `active: true` 或省略该字段，则该项会参与排程。

## 停用任务或链接

在加载或添加该项时包含 `active: false`。对于已加载的项，请修改其属性并调用相应的更新方法：

~~~js
const task = gantt.getTask(taskId);
task.active = false;
gantt.updateTask(taskId);

const link = gantt.getLink(linkId);
link.active = false;
gantt.updateLink(linkId);
~~~

请使用更新方法使更改与排程和渲染保持同步。如果您将项目保存到服务器，请将 `active` 与任务或链接数据一起存储。

若要在时间线中更改依赖关系的活动状态，请使用内置[上下文菜单](guides/context-menu.md)中的 **Activate link** 或 **Deactivate link**。

## Gantt 如何确定活动状态 {#how-gantt-determines-activity}

- 如果任务自身或其任一祖先的 `active` 字段为 `false`，则该任务为非活动状态。停用摘要任务不会改变其后代任务已存储的标志。
- 如果链接自身的 `active` 字段为 `false`，或其任一端点为非活动状态，则该链接为非活动状态。在 A → B → C 的链条中，停用 B 会使两个依赖关系都退出排程。Gantt 不会创建从 A 到 C 的依赖关系。

请使用 [isTaskActive](api/method/istaskactive.md) 和 [isLinkActive](api/method/islinkactive.md) 检查实际生效的状态：

~~~js
const taskParticipates = gantt.isTaskActive(taskId);
const linkParticipates = gantt.isLinkActive(linkId);
~~~

## 对项目的影响

- 非活动任务保留其日期。调度器会跳过它们，它们不会驱动其后继任务，也不会出现在[关键路径](guides/critical-path.md)中。
- 活动的摘要任务在推导其日期和计算子任务工期时会跳过非活动的子任务，在汇总任务条和拆分任务的显示中也会跳过它们。非活动的摘要任务仍然根据其子任务推导自身的时间跨度。
- 在内置的[资源面板](guides/resource-management.md)中，非活动任务不计入资源负载。

## 自定义非活动样式

| CSS 变量 | 影响范围 |
|---|---|
| `--dhx-gantt-inactive-background` | 任务条背景 |
| `--dhx-gantt-inactive-color` | 任务条文本 |
| `--dhx-gantt-inactive-border` | 任务条边框，默认为虚线 |
| `--dhx-gantt-inactive-opacity` | 网格行和链接的不透明度 |

对应的 CSS 类为：任务条上的 `gantt_task_inactive`，网格行上的 `gantt_row_inactive`，时间线行上的 `gantt_task_row_inactive`，以及链接上的 `gantt_link_inactive`。

示例 `samples/02_extensions/30_inactive_tasks.html` 展示了网格中的 Active 复选框、可停用的链接，以及一个完整的非活动项目分支。
