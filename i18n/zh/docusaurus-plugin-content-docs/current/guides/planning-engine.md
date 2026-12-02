---
sidebar_label: PlanningEngine
title: "在 Gantt 中使用 PlanningEngine"
description: "选择排程引擎，并使用 PlanningEngine 进行资源均衡、评估和人员配置。"
---

# 在 Gantt 中使用 PlanningEngine

:::info
引擎选择需要 Gantt PRO 的 `auto_scheduling` 插件。PlanningEngine 适配器需要包含 [Gantt.createPlanningEngine](api/other/gantt.md#createplanningengine) 的构建包。
:::

在 v10.1 中，Gantt 默认使用内置的 v2 引擎。若要通过资源均衡、候选方案评估和人员配置来扩展排程功能，请将图表配置为使用 DHTMLX PlanningEngine。

PlanningEngine 是一个独立的产品。有关安装和 API 详情，请参阅 [PlanningEngine 文档](https://docs.dhtmlx.com/planning-engine/)。

## 选择提供程序 {#select-a-provider}

在创建图表之前，加载并初始化兼容的独立 PlanningEngine 模块。该模块必须暴露 [Gantt.createPlanningEngine](api/other/gantt.md#createplanningengine) 所接受的 `Project` 构造函数。在初始化之前，注册提供程序，启用自动排程，并在图表配置中选择其名称。

~~~js
Gantt.registerSchedulingEngine(
    "plen",
    () => Gantt.createPlanningEngine(planningEngineModule)
);

gantt.plugins({ auto_scheduling: true });
gantt.config.auto_scheduling = { enabled: true, engine: "plen" };
gantt.init("gantt_here");
~~~


注册是全局的。每个图表使用各自的提供程序实例。Gantt 在首次使用时创建该实例，并在其被替换或图表被销毁时释放它。重新注册同一名称只会影响之后创建的提供程序实例。内置名称 `"v2"` 为保留名称。使用未注册的名称或不兼容的提供程序时，会在首次使用时抛出错误。

## 排程数据的来源 {#scheduling-data}

PlanningEngine 对已加载到图表中的数据进行排程。您无需向提供程序或 [ext.autoScheduling](api/other/autoscheduling-ext.md) 方法传递项目数据。

- 使用 [gantt.parse()](api/method/parse.md) 或 [gantt.load()](api/method/load.md)，以 Gantt 常规的[数据格式](guides/loading.md)加载任务、链接、资源和分配。
- 每次调用都会读取图表在当前时刻的状态：任务、链接、日历和排程设置。使用资源的调用还会读取图表的资源和分配。之后的编辑和重新加载会在下一次调用中直接生效，无需任何额外步骤。
- 这些方法接受选项，并在支持时接受[变更集](api/other/autoscheduling-ext.md#scheduling-changes)。变更集相对于图表添加、更新或删除任务、链接和分配。可使用它对拟议的变更进行排程，而无需加载这些变更。
- `preview()`、`analyze()`、`evaluate()`、`slots()` 和 `suggestAssignments()` 不会写入任何内容。`solve()`、`level()` 和 `apply()` 会写入图表。

~~~js
gantt.parse({
    tasks: [
        { id: 1, text: "Design", start_date: new Date(2027, 3, 5), duration: 2,
            owner_id: [{ resource_id: 10, value: 8 }] },
        { id: 2, text: "Review", start_date: new Date(2027, 3, 7), duration: 1 }
    ],
    links: [{ id: 1, source: 1, target: 2, type: "0" }],
    resources: [{ id: 10, text: "Maya", capacity: 8 }]
});

const scheduling = gantt.ext.autoScheduling;
const changes = {
    tasks: { add: [{ id: 3, text: "QA", start_date: new Date(2027, 3, 8), duration: 1 }] },
    links: { add: [{ source: 2, target: 3 }] }
};

// The chart plus the new task, scheduled. Nothing is written.
const proposal = scheduling.preview(changes);

// Write the task and link, then schedule the chart.
scheduling.apply(changes, { solve: true });
~~~

启用自动排程后，Gantt 会在解析数据时对其进行排程。请参阅 [schedule_on_parse](api/config/auto_scheduling.md#schedule_on_parse)。`preview()` 的结果显示变更集将产生的日期。只有 `apply()` 会将任务和链接添加到图表中。不带变更的 `solve()` 调用会按加载时的状态对图表排程，因此不会包含任务 3。

### 对不在图表中的数据进行排程 {#separate-dataset}

若要在不将数据集添加到图表的情况下对其排程，请将其加载到单独的 Gantt 实例中。例如，可将其用于来自服务器的场景或计划导入的项目。如果不指定 `container`，[Gantt.getGanttInstance()](guides/multiple-gantts.md) 会初始化实例但不渲染它。请为其设置与图表相同的插件、提供程序、工作时间、日历和工期单位。然后在该实例上调用排程方法，使用 [serialize()](api/method/serialize.md) 读取结果，并使用 [destructor()](api/method/destructor.md) 释放该实例。

~~~js
function levelDataset(dataset, datasetCalendars) {
    const scratch = Gantt.getGanttInstance({
        plugins: { auto_scheduling: true },
        config: {
            work_time: gantt.config.work_time,
            duration_unit: gantt.config.duration_unit,
            auto_scheduling: { enabled: true, engine: "plen" }
        },
        calendars: datasetCalendars // the calendars that the dataset uses
    });

    try {
        scratch.parse(dataset);
        const result = scratch.ext.autoScheduling.level({ allowSplits: false });
        return { result, data: scratch.serialize() };
    } finally {
        scratch.destructor();
    }
}
~~~

对单独实例的调用只会读取和写入该实例。您的图表及其数据处理器不受影响。该实例拥有自己的提供程序实例，Gantt 会在释放该实例时一并释放它。

## 功能

| 功能 | 内置引擎 | PlanningEngine 适配器 |
| --- | --- | --- |
| 排程 | 是 | 是 |
| 预览 | 是 | 是 |
| 时差 | 是 | 是 |
| 关键路径 | 是 | 是 |
| 资源均衡、负载曲线和超载报告 | 否 | 是 |
| 候选方案评估 | 否 | 是 |
| 技能匹配和分配建议 | 否 | 是 |

调用需要不受支持的功能时会抛出错误。PlanningEngine 还会拒绝不受支持的图表设置，包括以周、月或年为单位的工期、不为 1 的工期步长、每个工作日小时数不一致的日历，以及带有秒的日期。资源操作还有额外的分配和容量限制。资源均衡仅支持正向排程。

时差、关键路径和循环分析由所选引擎提供。旧版的两任务 [getSlack](api/method/getslack.md) 调用继续使用 Gantt 自身的计算。不同提供程序的结果可能不同。如果 PlanningEngine 适配器检测到依赖关系循环，则图表的时差和关键路径分析将不可用。对于约束冲突，适配器会省略依赖关系 ID，因此在这种情况下冲突对话框无法提供停用依赖关系的选项。

## 资源排程 {#resource-scheduling}

使用 [ext.autoScheduling](api/other/autoscheduling-ext.md) 检查或均衡资源负载。请先加载任务、资源及其分配。保持启用 [process_resource_assignments](api/config/process_resource_assignments.md)，以便资源操作可以读取分配存储，包括仅预览变更的情况。

PlanningEngine 在读取资源模型时会检查现有数据。分配必须使用 `"default"` 或 `"fixedDuration"` 模式。如果现有分配使用 `"fixedDates"`，调用可能会失败，即使调用不会更改该分配。资源容量、分配值、延迟和固定工期在提供时必须是有限的非负数。

~~~js
const scheduling = gantt.ext.autoScheduling;
const proposal = scheduling.preview(null, {
    level: { allowSplits: false },
    overallocations: true
});

const result = scheduling.level({ allowSplits: false });
~~~

`preview()` 返回拟议的结果，而不更改图表。`level()` 使用 Gantt 的排程事件写入新的日期、延迟和暂停，并在启用 Undo 插件时对这些变更进行分组。它返回剩余的 `overallocations` 以及 `rounds` 中的均衡轮数。有关保存结果的更多信息，请参阅[资源均衡与暂停任务](guides/resource-leveling.md)。

| 均衡选项 | 含义 |
| --- | --- |
| `scope` | 将均衡限制在所选的 `resources`、`tasks`，或 `from` 与 `to` 之间的超额预订时段。日期用于选择要处理的超载。任务可以移出该时段。 |
| `basis` | 使用 `"hour"` 或 `"day"` 分桶。默认值根据图表的工期单位得出。 |
| `order` | 使用 `"id"`、`"priority"` 或默认的 `"standard"` 顺序选择哪些任务让步。默认顺序依次考虑后继任务、时差、开始日期，然后是优先级。 |
| `withinSlackOnly` | 设置为 `true` 以保持项目结束日期。默认为 `false`。 |
| `clearFirst` | 设置为 `false` 以从现有的延迟和暂停开始。默认情况下，Gantt 会在均衡之前清除范围内可移动任务的延迟和暂停。 |
| `allowSplits` | 设置为 `false` 以延迟整个任务。默认为 `true`，即允许在任务内部暂停。 |
| `step` | 使用 `"skip"` 一次性跳过整个超额预订的区间。默认的 `"minimal"` 使用最小步长。 |

将 `overallocations: true` 与 `solve()`、`analyze()` 或 `preview()` 配合使用，可报告超额预订的时段。每个结果标识一个资源及其 `windows`，包括日期、容量、峰值、总超载量和受影响的任务。均衡还可以报告超载仍然存在的原因。

向 `preview()` 添加 `profile: { from, to, resources?, basis?, tasks? }`，可返回起点位于 `[from, to)` 内的每个分桶的负载和容量。可选的 `tasks` 字段默认为 `"none"`。使用 `"overallocated"` 或 `"all"` 可包含产生负载的任务。负载和容量使用与分配值相同的单位。

分配编辑支持 `value`（默认为 8）、`mode`（`"default"` 或 `"fixedDuration"`）、`delay`（从任务开始起算的工作时间，默认为 0）和 `duration`（`"fixedDuration"` 必需）。有关所需的 ID，请参阅[变更集参考](api/other/autoscheduling-ext.md#scheduling-changes)。

## 比较备选方案

向 `evaluate()` 传递由 `{ id, changes }` 组成的候选方案数组。每个候选方案都独立地与当前图表进行比较。设置 `level: true` 或传递均衡选项，可同时比较均衡后的备选方案。使用 `focus` 可包含特定任务 ID 的指标。启用均衡时，`clearFirst: true` 会从不含可移动任务现有延迟和暂停的基线开始比较候选方案。

~~~js
const comparison = gantt.ext.autoScheduling.evaluate([
    { id: "extend-review", changes: { tasks: { update: [{ id: 5, duration: 4 }] } } },
    { id: "delay-handoff", changes: { links: { update: [{ id: 7, lag: 1 }] } } }
], { level: true, focus: [5] });
~~~

结果包含 `baseline` 指标和按输入顺序排列的 `candidates` 数组。候选方案可能返回 `error` 而不是指标。请比较每个候选方案的 `scheduled` 或 `leveled` 结果中的完成日期、超载、冲突和循环。`cost` 越低，表示按该提供程序的评分越好。

## 提议资源分配

使用 `slots(pool, requirements)` 识别符合条件的人员和现有分配，然后使用 `suggestAssignments(slots, options?)` 提出人员配置变更集。资源池包含 `workers` 数组。每个人员具有图表的 `resource` ID，以及可选的带有 `id` 和 `value` 的 `skills`。每项需求具有稳定的 `id`、`task` ID 和 `matches` 条件。条件包含 `skill` ID、可选的 `value`（默认为 1）和可选的 `op`（默认为 `"at_least"`，也可为 `"no_more"` 或 `"equal"`）。需求还可以设置 `count`（默认为 1）、`units`（默认为 8），以及 `assignments` 中现有分配的 ID。

~~~js
const scheduling = gantt.ext.autoScheduling;
const slots = scheduling.slots({
    workers: [
        { resource: 2, skills: [{ id: "review", value: 2 }] },
        { resource: 3, skills: [{ id: "review", value: 1 }] }
    ]
}, [
    { id: "design-review", task: 5, matches: [{ skill: "review" }] }
]);

const proposal = scheduling.suggestAssignments(slots);
const preview = scheduling.preview(proposal.changes);
~~~

默认情况下，建议会填充空缺位置。将 `targets` 设置为包含 `"broken"` 可替换不符合条件的分配，包含 `"valid"` 则会考虑更改符合条件的分配。使用 `fixed` 保护选定的分配 ID，使用 `passes` 控制优化轮数，使用 `newResourcePenalty` 考虑引入新人员的代价。使用 `level` 时，提供程序会在均衡之后对每个拟议步骤评分。`clearFirst` 与 `level` 一起使用时，还会把移除先前可移动任务的延迟和暂停的操作放入返回的变更集中。

在写入变更集之前，请查看 `steps`、`unfilled`、`invalid`，以及 `baseline` 和 `proposed` 指标。使用 `scheduling.apply(proposal.changes)` 应用已接受的建议。如果应用时还应写入均衡后的排程，请包含 `{ level: true }`。

## 示例 {#samples}

商业版、企业版和 Ultimate 软件包包含八个 PlanningEngine 示例，位于 `samples/19_planning_engine` 中。[在线打开 PlanningEngine 示例](https://docs.dhtmlx.com/gantt/samples/?sample=%2719_planning_engine/01_auto_scheduling_preview.html%27&amp;filter=%27%27)。
