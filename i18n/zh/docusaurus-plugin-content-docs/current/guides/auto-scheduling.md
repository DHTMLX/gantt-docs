---
title: "自动排程"
sidebar_label: "自动排程"
---

# 自动排程

:::info
该功能仅在 PRO 版本中提供。
:::

该库提供了 **auto_scheduling** 扩展，使 Gantt 能够根据任务之间的关系自动安排任务的开始时间和结束时间。

![auto_scheduling](/img/auto_scheduling.png)

例如，假设你有两个通过依赖关系连接的任务，第二个任务在第一个任务结束时开始，并且你需要通过将第一个任务移动到新日期来改变其时间表。

自动排程会在第一任务结束日期每次更改时，自动更新第二任务的开始日期。该特性允许你通过指定任务之间的关系来生成和维护项目进度，而无需手动为每个任务设置日期。

## 如何使用

要使用自动排程功能，请通过 [gantt.plugins](api/method/plugins.md) 方法启用 [auto_scheduling](guides/extensions-list.md#autoscheduling) 插件：

~~~js
gantt.plugins({
    auto_scheduling: true
});
~~~

并将 **auto_scheduling** 配置中的 **enabled** 属性设置为 *true*：

~~~js
gantt.config.auto_scheduling = {
    enabled: true
};
~~~


[Auto Scheduling extension](https://docs.dhtmlx.com/gantt/samples/02_extensions/12_auto_scheduling.html)


启用自动排程后，单个任务仍然可以手动进行排程。 

## Forward/backward planning {#forwardbackwardplanning}

### 项目计划策略

项目中有两种任务规划策略：正向规划和逆向规划。它们由以下配置设置的组合来定义：

- [gantt.config.auto_scheduling.schedule_from_end](api/config/auto_scheduling.md#schedule_from_end) - (*boolean*) 定义规划策略的类型
- [project_start](api/config/project_start.md) - (*Date*) 项目的开始日期；若应用正向规划，默认作为任务的开始日期，默认值为 *null*
- [project_end](api/config/project_end.md) - (*Date*) 项目的结束日期；若应用逆向规划，用作任务的默认结束时间，默认值为 *null*

### 正向规划

默认使用正向规划，即 **gantt.config.auto_scheduling.schedule_from_end** 设置为 *false*。

~~~js
// 正向规划将被使用
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_from_end: false
};
~~~

在这种情况下，任务的排程从开始日期或最早任务的日期开始实现。若没有其他约束，任务将尽快排程。

项目开始日期可以通过 **gantt.config.project_start** 配置进行可选设置：

~~~js
gantt.config.project_start = new Date(2025, 2, 1);
~~~


[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


### 逆向规划 {#backwardscheduling}

同样也可以从项目结束日期开始对任务进行排程，即应用逆向规划。为此，需要将 **gantt.config.auto_scheduling.schedule_from_end** 属性设置为 *true*，并通过 **gantt.config.project_end** 配置项指定项目结束日期：

~~~js
gantt.config.project_end = new Date(2025, 10, 1);
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_from_end: true
};
~~~

在这种情况下，任务将尽可能晚地被排程。最后一个任务应在项目结束日期结束。


[Auto-Schedule From Project End (backward)](https://docs.dhtmlx.com/gantt/samples/02_extensions/20_backwards_scheduling.html)


## 任务的时间约束 {#timeconstraintsfortasks}

dhtmlxGantt 提供为任务设置额外时间约束的能力。

:::note
时间约束仅适用于任务和 [milestones](guides/milestones.md)。项目不受其影响。
:::

### 通过弹出层设置约束

你可以通过任务弹出层中的 [**Constraint** 控件](guides/constraint.md) 指定任务的约束。

![Inbuilt datepicker for constraints](/img/inbuilt_constraint_datepicker.png)

~~~js
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true},
    { name: "constraint", type: "constraint" }, /*!*/
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

### 通过内联编辑器设置约束

还可以在网格中 [为约束类型及其日期指定独立的列](guides/specifying-columns.md#timeconstraintsfortasks)，并使用内联编辑器为任务定义约束。

![Constraints columns](/img/constraints_columns.png)

分别使用列名 **constraint_type** 和 **constraint_date**。

~~~js
const constraintTypeEditor = {
    type: "select", map_to: "constraint_type", options: [
        { key: "asap", label: gantt.locale.labels.asap },
        { key: "alap", label: gantt.locale.labels.alap },
        { key: "snet", label: gantt.locale.labels.snet },
        // more options
    ]
};

const constraintDateEditor = {
    type: "date",
    map_to: "constraint_date",
    min: new Date(2025, 0, 1),
    max: new Date(2026, 0, 1)
};

gantt.config.columns = [
    { /* previous column */ },
    {
        name: "constraint_type", align: "center", width: 100,
        template: task => gantt.locale.labels[gantt.getConstraintType(task)],
        resize: true, editor: constraintTypeEditor
    },
    {
        name: "constraint_date", align: "center", width: 120, template: (task) => {
            // template logic
        },
        resize: true, editor: constraintDateEditor
    },
    { name: "add", width: 44 }
];
~~~


[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


### 约束类型

时间约束有多种类型：

1. **As soon as possible** - 如果此约束设为独立任务且开启了严格模式，则任务在与项目相同的时间开始。如果严格模式被禁用，任务在指定日期开始。

若此约束设为依赖任务，任务将在其前驱任务结束后立即开始。

2. **As late as possible** - 如果此约束设为独立任务，则任务在与项目相同的时间结束。如果此约束设为依赖任务，则任务结束与其直接后续任务的开始时间相同。

其他约束类型无论任务的类型为依赖还是独立，均会影响任务：

3. **Start no earlier than** - 任务应在指定日期或之后开始。

4. **Start no later than** - 任务应在指定日期或之前开始。

5. **Finish no earlier than** - 任务应在指定日期或之后结束。

6. **Finish no later than** - 任务应在指定日期或之前结束。

7. **Must start on** - 任务应在指定日期开始。

8. **Must finish on** - 任务应在指定日期结束。

:::note
在这里所说的独立任务，是指没有任何后继或前驱的任务。换言之，这些任务之间没有相互连接的链接/关系，且它们的父任务也没有与其他任务建立链接。
:::

## 解决约束冲突 {#resolving-constraint-conflicts}

依赖关系所要求的日期可能超出任务的约束范围。Gantt 可以保留约束、调整约束，或在出现新冲突时询问用户如何解决。要启用该对话框，请在 [auto_scheduling 配置](api/config/auto_scheduling.md#resolve_constraint_conflicts)中启用自动排程和 `apply_constraints`。

~~~js
gantt.plugins({ auto_scheduling: true, undo: true });
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: true,
    resolve_constraint_conflicts: "prompt"
};
gantt.init("gantt_here");
~~~

| 模式 | 行为 |
| --- | --- |
| `"keep"`（默认） | 保留约束，即使依赖关系仍未满足。 |
| `"adjust"` | 自动移动约束日期并保留约束类型。 |
| `"prompt"` | 显示冲突并请用户选择解决方式。 |

Gantt 会在任务移动、调整大小、灯箱保存和内联编辑之后检查新冲突。它也会检查显式作为用户编辑运行的编程式编辑。解析数据、添加或删除链接以及调用 `gantt.autoSchedule()` 不会打开此对话框。绘制会产生循环的链接时，可能会显示单独的[循环链接提示](api/event/oncircularlinkerror.md)。

提示会描述受影响的任务和日期。当用户选择了一种补救措施后，才可以点击“应用”。该选择适用于提示中的所有冲突。

- **Move constraint date**（移动约束日期）保留约束类型。
- **Deactivate dependency**（停用依赖关系）会将链接保留在项目中并[将其标记为非活动](guides/inactive-tasks-links.md#how-gantt-determines-activity)。当已知依赖关系可以通过停用来解决所有新冲突时，Gantt 才会提供此选项。
- **Remove constraint**（移除约束）会清除约束日期，并在正向排程中恢复为 ASAP，在逆向排程中恢复为 ALAP。
- **Keep constraint**（保留约束）会让依赖关系保持未满足状态。

取消、按 Escape 键或点击对话框外部会还原该编辑。启用 Undo 插件后，可将已接受的编辑及其解决方案合并为一个撤销步骤。在 `"adjust"` 和 `"prompt"` 模式下，已知的未满足链接使用 `gantt_link_conflict` 类，默认显示为红色虚线。如果提供程序省略了相关链接的 ID，则无法为该冲突提供此标记，也无法提供停用依赖关系的选项。

### 保存自定义表单 {#saving-a-custom-form}

当自定义表单编辑现有任务并调用 `updateTask()` 时，请使用 [asUserEdit](api/other/autoscheduling-ext.md)。请同步传入回调，并在回调内更新所指定的任务。

~~~js
function saveTask(id, text, startDate) {
    return gantt.ext.autoScheduling.asUserEdit(id, () => {
        const task = gantt.getTask(id);
        task.text = text;
        task.start_date = startDate;
        task.end_date = gantt.calculateEndDate({
            start_date: startDate,
            duration: task.duration,
            task
        });
        gantt.updateTask(id);
    });
}
~~~

对于以变更集形式描述的任务更新，请使用 `apply(changes, { interactive: true })`。如果任一方法返回 `resolution: "pending"`，请等待 [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md) 来处理最终结果。

若要显示你自己的对话框，请从 [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md) 返回 `false`，并将其 `resolutions` 数组用作用户的选项。使用所选选项或 `"cancel"` 调用提供的 `resolve` 回调。若要更改内置文本，请覆盖 [gantt.locale.labels](guides/localization.md#creating-a-custom-locale) 中的 `as_conflict_*` 键。

## 设定任务之间的滞后与提前时间 {#settinglagandleadtimesbetweentasks}

滞后和提前时间是用于在任务之间创建复杂关系的特殊数值。

Lag 是由一个依赖关系连接的任务之间的延迟。Lead 是由依赖关系连接的任务之间的重叠。

后继任务可能有两种类型：

- 可以在前驱任务结束前开始的任务（任务 B 在任务 A 结束前开始）

例如：如果我们为依赖链接设置一个提前时间 lead 为 1 天，任务 B 将在任务 A 结束前一天开始；

- 不能在前驱任务结束后的一段延迟才开始的任务（任务 B 在任务 A 结束后的一段时间才开始）

例如：如果我们为依赖链接设置一个滞后时间 lag 为 1 天，任务 B 将在任务 A 结束后一日开始。

Lag 和 Lead 值在链接对象的附加属性 - **link.lag** 中设置：

- lag - 任何正整数值，
- lead - 滞后值的负值。

默认情况下，假设每条依赖链接的 lag 值为 0。

### 从 UI 编辑链接值

Gantt 不提供用于编辑滞后或链接其他属性的内置 UI。不过，你可以按照 [相关章节](guides/crud-dependency.md#editing-link-values-from-ui) 中的建议手动实现。

**相关示例** [Edit-lag Popup](https://snippet.dhtmlx.com/2208ic0t)

## 禁用特定任务的自动排程 {#disabling-auto-scheduling-for-specific-tasks}

若要将任务、项目分支或依赖关系排除在排程之外，同时保留其在图表上的显示，请使用[非活动任务和链接](guides/inactive-tasks-links.md#how-gantt-determines-activity)。

若要为特定任务禁用自动排程并使其手动排程，请将任务对象的 **auto_scheduling** 属性设置为 *false*：

~~~js
const task = gantt.getTask(id);
task.auto_scheduling = false;
~~~

你也可以使用 [onBeforeTaskAutoSchedule](api/event/onbeforetaskautoschedule.md) 处理程序来阻止特定任务的自动排程：

~~~js
gantt.attachEvent("onBeforeTaskAutoSchedule", (task, start, link, predecessor) => {
    return !task.completed;
});
~~~

## 已排程完成的任务的排程

默认情况下，自动排程算法对已完成的任务（进度值为 1 的任务）与未完成的任务处理没有区别。你也可以选择启用 [auto_scheduling.use_progress](api/config/auto_scheduling.md#use_progress) 配置来改变这一行为：

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    use_progress: true
};
 
gantt.init("gantt_here");
~~~

启用该配置后，已完成的任务将不再进入关键路径和自动排程。

你可以在 [API 页面](api/config/auto_scheduling_use_progress.md) 找到更多细节。


## API 概览

可用的方法和属性列表：

- [auto_scheduling](api/config/auto_scheduling.md)
- [project_start](api/config/project_start.md)
- [project_end](api/config/project_end.md)
- [autoSchedule](api/method/autoschedule.md)
- [isUnscheduledTask](api/method/isunscheduledtask.md)
- [findCycles](api/method/findcycles.md)
- [isCircularLink](api/method/iscircularlink.md)
- [getConnectedGroup](api/method/getconnectedgroup.md)
- [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md)

### 启用

要在 Gantt 图中启用自动排程，请将 **auto_scheduling** 配置的 **enabled** 属性设置为 *true*：

~~~js
gantt.config.auto_scheduling = {
    enabled: true
};
~~~

### 严格模式

默认情况下，任务仅在新的日期违反约束时才重新排程。若要始终将任务排程到最早的日期，请使用属性 [auto_scheduling.gap_behavior](api/config/auto_scheduling.md#gap_behavior)：

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false,
    gap_behavior: "compress"
};
~~~

:::note
请注意，在版本 6.1.0 - 7.1.3 中，该配置仅在启用 [auto_scheduling_compatibility](api/config/auto_scheduling_compatibility.md) 选项时才生效。
:::

### 初始自动排程

[auto_scheduling.schedule_on_parse](api/config/auto_scheduling.md#schedule_on_parse) 属性指定在数据加载时 Gantt 是否执行自动排程。默认设置为 *true*：

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_on_parse: true
};
~~~

### 项目约束的继承

[auto_scheduling.project_constraint](api/config/auto_scheduling.md#project_constraint) 属性定义没有指定约束类型的任务是否应从其父项目继承约束类型：

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    project_constraint: true
};
~~~

### 重新计算项目

要重新计算整个项目的排程，请使用 [autoSchedule](api/method/autoschedule.md) 方法：

~~~js
gantt.autoSchedule();
~~~

如果需要从某个特定任务开始重新计算排程，请将该任务的 id 作为参数传递给 [autoSchedule](api/method/autoschedule.md) 方法：

~~~js
gantt.autoSchedule(taskId);
~~~

### 检查任务是否未排程

若需要检查任务是否未排程，请将任务对象作为参数调用 [isUnscheduledTask](api/method/isunscheduledtask.md) 方法：

~~~js
const isUnscheduled = gantt.isUnscheduledTask(task);
~~~

### 查找循环引用

要在图表中查找所有循环引用，请使用 [findCycles](api/method/findcycles.md) 方法：

~~~js
gantt.findCycles();
~~~

### 检查链接是否循环

若需要检查链接是否循环，可以应用 [isCircularLink](api/method/iscircularlink.md) 方法：

~~~js
const isCircular = gantt.isCircularLink(link);
~~~

### 获取连接的任务和链接

要获取一个任务连接的任务和链接的列表，请使用 [getConnectedGroup](api/method/getconnectedgroup.md) 方法：

~~~js
gantt.getConnectedGroup(18);
// => {links:["16", "17", "18"], tasks:[18, 17, 19, 20]}
~~~


## 排程 API {#scheduling-api}

将 [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md) 与 `auto_scheduling` 插件配合使用，可以以数据形式检查排程、预览更改或应用更改。`enabled` 设置控制自动排程。当应用程序需要控制运行时机时，请显式调用排程方法。

| 方法 | 是否更改图表？ | 用途 |
| --- | --- | --- |
| `preview()` | 否 | 预览拟议编辑对排程的影响。 |
| `analyze()` | 否 | 读取已接受图表的松弛时间、关键路径和循环。 |
| `solve()` | 是 | 像 `gantt.autoSchedule()` 一样重新计算并返回结果。 |
| `apply()` | 是 | 写入变更集，然后可选地对图表进行排程。 |

如需资源均衡、负载报告、候选方案比较和人员配置，请使用[支持这些功能的排程提供程序](guides/planning-engine.md)。

### 重新计算并读取结果

`solve()` 方法返回日期、冲突和循环。如果运行被取消或排程已在进行中，则返回 `null`。

~~~js
const result = gantt.ext.autoScheduling.solve({ subtree: { task: 5 } });
if (result) {
    for (const update of result.updates) {
        console.log(update.id, update.start_date, update.end_date);
    }
}
~~~

### 预览更改 {#previewing-a-change}

将你的编辑描述为[变更集](api/other/autoscheduling-ext.md#scheduling-changes)。预览会报告这些编辑所引起的排程变化。输入的编辑本身不会作为变更出现在 `updates` 中。

~~~js
const changes = {
    tasks: { update: [{ id: 5, start_date: new Date(2027, 3, 5) }] },
    links: { add: [{ source: 2, target: 7, type: gantt.config.links.finish_to_start }] }
};
const preview = gantt.ext.autoScheduling.preview(changes, {
    analytics: { criticalPath: true }
});
const newConflicts = preview.conflicts.filter(conflict => conflict.isNew);
~~~

应用更改之前，请检查 `preview.cycles` 和 `newConflicts`。使用 `summary.finishBefore` 和 `summary.finishAfter` 来显示其对项目完成时间的影响。调用 `preview(null)` 可查看当前图表在不添加编辑的情况下将如何排程。

预览描述的是调用时的数据。接受或撤销编辑、重新加载数据，或更改日历或排程选项之后，请再次运行预览。

### 读取松弛时间和关键路径

使用 `analyze()` 检查当前已接受的排程。默认情况下，它会同时计算松弛时间和关键路径。循环可能导致分析结果不可用。

~~~js
const { analytics } = gantt.ext.autoScheduling.analyze();
if (analytics.status === "available") {
    console.log(analytics.criticalPath?.tasks, analytics.slack);
}
~~~

### 应用变更集

使用 `apply(changes)` 写入已接受的变更集。传入 `{ solve: true }` 可在之后重新计算。Gantt 会在写入之前验证输入，使用其常规的更新事件，并在启用 Undo 插件时将这些更改合并为一个撤销步骤。事件处理程序可以阻止写入。请检查 `status: "stopped"`，并在决定如何继续之前查看 `applied` 和 `stoppedAt`。

~~~js
const result = gantt.ext.autoScheduling.apply(changes, { solve: true });
if (result.status === "stopped") {
    console.log(result.stoppedAt, result.applied);
}
~~~

### 预览任务拖动

在拖动期间，`preview()` 和 `analyze()` 读取的是拖动开始之前的排程。请将放下操作将写入的日期和工期传给 `preview()`，并使用 `{ interactive: true }`。这会模拟用户编辑的行为，包括移动时应用的约束。当多个任务一起移动时，请包含所有受影响的任务。请对更新进行节流，或每个动画帧最多运行一次预览。

### 预览新链接 {#previewing-a-new-link}

使用 [onLinkDragStart](api/event/onlinkdragstart.md) 设置预览，并使用 [onLinkDragMove](api/event/onlinkdragmove.md) 在指针移动时更新预览。请检查拖动是否有目标任务，根据两个端点标志推断链接类型，并在预览候选链接之前检查 [isLinkAllowed](api/method/islinkallowed.md)。即使 `link_landing_area` 为 false，任务条也可以是有效的目标。

~~~js
function previewLink(state) {
    const { link_source_id: source, link_target_id: target } = state;
    if (target == null || source === target) return null;

    const types = gantt.config.links;
    const type = state.link_from_start
        ? (state.link_to_start ? types.start_to_start : types.start_to_finish)
        : (state.link_to_start ? types.finish_to_start : types.finish_to_finish);
    const link = { source, target, type };
    if (!gantt.isLinkAllowed(link)) return null;

    return gantt.ext.autoScheduling.preview({ links: { add: [link] } });
}
~~~

请在节流后的移动处理程序中调用它。在 [onLinkDragEnd](api/event/onlinkdragend.md) 中清除临时预览，即使放下操作没有创建链接。

### 在服务器上验证保存

在 Node 构建中，创建一个启用了排程插件的 Gantt 实例并加载当前项目。将拟议的更改传给 `preview()`，以便在保存之前检查新引入的冲突和循环。Gantt 会读取项目并返回拟议结果，而不会写入。

~~~js
const { Gantt } = require("@dhx/gantt-node");

function validateSave(projectData, changes) {
    const chart = Gantt.getGanttInstance({
        plugins: { auto_scheduling: true },
        config: {
            auto_scheduling: { enabled: true, schedule_on_parse: false },
            work_time: true
        },
        data: projectData
    });
    try {
        const result = chart.ext.autoScheduling.preview(changes);
        return {
            conflicts: result.conflicts.filter(conflict => conflict.isNew),
            cycles: result.cycles.filter(cycle => cycle.isNew)
        };
    } finally {
        chart.destructor();
    }
}
~~~

## 事件列表

可用的事件如下所示：

- [onBeforeAutoSchedule](api/event/onbeforeautoschedule.md)
- [onAfterAutoSchedule](api/event/onafterautoschedule.md)
- [onBeforeTaskAutoSchedule](api/event/onbeforetaskautoschedule.md)
- [onAfterTaskAutoSchedule](api/event/onaftertaskautoschedule.md)
- [onCircularLinkError](api/event/oncircularlinkerror.md)
- [onAutoScheduleCircularLink](api/event/onautoschedulecircularlink.md)
- [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md)
- [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md)

~~~js
// 自动排程开始之前
gantt.attachEvent("onBeforeAutoSchedule", (taskId) => {
    // 这里可以放置自定义逻辑
    return true;
});

// 自动排程完成之后
gantt.attachEvent("onAfterAutoSchedule", (taskId, updatedTasks) => {
    // 这里可以放置自定义逻辑
});

// 特定任务被重新排程之前
gantt.attachEvent("onBeforeTaskAutoSchedule", (task, start, link, predecessor) => {
    // 这里可以放置自定义逻辑
    return true;
});

// 特定任务被重新排程之后
gantt.attachEvent("onAfterTaskAutoSchedule", (task, start, link, predecessor) => {
    // 这里可以放置自定义逻辑
});

// 若检测到循环引用且无法进行自动排程
gantt.attachEvent("onCircularLinkError", (link, group) => {
    // 这里可以放置自定义逻辑
});

// 若在自动排程过程中发现了循环链接
gantt.attachEvent("onAutoScheduleCircularLink", (groups) => {
    // 这里可以放置自定义逻辑
});
~~~

## 版本兼容性

当用户通过鼠标拖动任务日期或通过弹出层修改日期时，任务会自动获得两种约束类型之一：要么是 **start no earlier than+%start date%**，要么是
**finish no later than+%end date%**，具体取决于所选的规划策略。

因此，如果 UI 设置了较晚的日期，任务不会被排程到最早日期。这对于未做好准备的用户可能会造成困惑，尤其是约束默认不会在图表中显示时。

从 **v9.1** 开始，你可以通过 [auto_scheduling.show_constraints](api/config/auto_scheduling.md#show_constraints) 属性启用显示约束。较旧的版本则需要使用 [addTasklayer](api/method/addtasklayer.md) 方法将约束添加到图表中。

[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


此行为与 Gantt 在 **v6.1** 之前的自动排程逻辑不同，但被认为是正确的，因为它与 MS Project 的自动计划工作方式相同。

如果这不是你想要的，可以通过以下方式切换回 6.1 之前的自动排程，禁用约束：

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false
};
~~~

### 相关 API
- [auto_scheduling](api/config/auto_scheduling.md)

### 更新日志
- 在 v10.1 中，新增了 [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md) 和[约束冲突解决](#resolving-constraint-conflicts)。

- v10.0 中自动排程引擎重新设计。公共 API 与可见行为保持不变，除了之前存在问题的情况。完整的行为变更列表，请参阅迁移指南 [migration guide](migration.md#auto-scheduling-v2)。