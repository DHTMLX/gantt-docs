---
title: "WBS 编码与任务编号"
sidebar_label: "WBS 编码与任务编号"
---

# WBS 编码与任务编号

使用大纲编号显示任务在层级结构中的位置，使用行号显示任务的顺序，使用存储的工作分解结构（WBS）编码通过可随项目保存的编码来标识任务。

此处介绍的大纲、行号和存储编码 API 在付费版本中提供。

| 值 | 示例 | 来源 |
| --- | --- | --- |
| 大纲编号 | `2.3.1` | [getOutlineNumber](api/method/getoutlinenumber.md) 遵循层级结构和同级顺序。 |
| 行号 | `12` | [getRowNumber](api/method/getrownumber.md) 在子任务之前对每个任务计数。 |
| 存储的 WBS 编码 | `PRJ-B.003` | `wbs` 扩展将编码存储在任务字段中，并可根据掩码生成编码。 |
| 旧版 WBS 编号 | `2.3.1` | [getWBSCode](api/method/getwbscode.md) 返回按显示顺序的编号，对表格排序时该编号可能发生变化。 |

## 大纲编号和行号

使用任务对象调用编号方法。相应的查找方法可按编号查找已加载的任务。

~~~js
const task = gantt.getTask(taskId);
const outline = gantt.getOutlineNumber(task);
const row = gantt.getRowNumber(task);

const taskByOutline = gantt.getTaskByOutlineNumber(outline);
const taskByRow = gantt.getTaskByRowNumber(row);
~~~

对表格进行排序、过滤或折叠时，大纲编号和行号保持稳定。插入、删除或移动任务可能会改变它们。启用分组时，这些方法遵循分组后的层级结构。生成的分组行可以占据大纲路径中的一个位置，但它们没有自己显示的编号，也不计入行数。

可在[表格列](guides/specifying-columns.md#task-number-columns)中显示这些编号，或在[前置任务和后继任务编辑器](guides/inline-editing.md#linkformatter)中使用它们。数据关系请使用任务 ID，因为结构性编辑之后编号可能会变化。

## 启用存储的 WBS 编码

在初始化 Gantt 之前启用 `wbs` 插件。默认情况下，它读取和写入任务属性 `wbs_code` 和 `wbs_locked`。通过 [wbs 配置](api/config/wbs.md)，可以选择不同的字段名称和自动更新规则。

~~~js
gantt.plugins({ wbs: true });
gantt.init("gantt_here");
~~~

编码为空、缺失或为 `null` 表示该任务未分配编码。非空编码且 `wbs_locked: true` 时，该编码受到保护，不会被自动更改。没有编码的锁定任务是无效的。加载的编码按精确且区分大小写的方式比较。Gantt 会保留加载数据中发现的重复编码，以便您诊断并解决它们。

移动任务会保留其存储的字段，除非更新策略更改了编码。复制任务会清除副本的编码和锁定状态。

使用 `getCode(taskOrId)` 读取存储的编码，使用 `setCode(id, code, { locked })` 分配编码或更改其锁定状态。将 `null` 作为编码传入即可清除它；如果任务还必须解锁，请同时传入 `locked: false`。

如果在 [onLightboxSave](api/event/onlightboxsave.md) 处理程序中写入锁定状态或编码，请更新处理程序的 `task` 参数，以便 lightbox 能够保存该值。

~~~js
const result = gantt.ext.wbs.setCode(taskId, "PRJ-A", { locked: true });
if (result.status === "rejected") {
    console.log(result.conflicts);
}
~~~

## 设置掩码并生成编码

掩码包含 `prefix` 和 `levels` 数组。每个层级指定 `sequence`、`length` 和 `separator`。内置的序列有 `numeric`、`uppercase` 和 `lowercase`。使用 `null` 表示可变长度，或使用正整数表示固定长度。如果某个层级的取值用尽，生成时会报告容量冲突。低于最后一个已配置层级的各层级会重用该层级。

~~~js
gantt.ext.wbs.setMask({
    prefix: "PRJ-",
    levels: [
        { sequence: "uppercase", length: null, separator: "." },
        { sequence: "numeric", length: 3, separator: "." }
    ]
});

const request = { mode: "renumber", includeMissing: true };
const preview = gantt.ext.wbs.generate({ ...request, dryRun: true });
if (preview.status === "preview" && preview.conflicts.length === 0) {
    gantt.ext.wbs.generate(request);
}
~~~

该示例生成诸如 `PRJ-A` 和 `PRJ-A.001` 的编码。掩码是纯数据，您的应用程序可以将其随项目保存。调用 `setMask(null)` 可恢复默认的数字掩码。更改掩码不会改动现有编码，直到您生成新的编码。

| 模式 | 效果 |
| --- | --- |
| `assignMissing` | 填充空编码，同时保留现有编码。 |
| `renumber` | 根据任务位置生成编码。使用 `includeMissing: true` 也可填充空编码。 |
| `rebaseChildren` | 保留指定父任务的编码，并为其后代生成编码。在 `scope` 中传入父任务 ID。使用 `includeMissing: true` 可填充空编码。 |

传入 `scope` 可将操作限制在某个分支。对于 `renumber` 和 `rebaseChildren`，`skipLocked: true` 会在处理符合条件的后代时保留锁定的编码。试运行会返回拟议的变更和冲突。再次调用 `generate()` 会根据当前数据重新计算该操作。

生成器可以重用因删除而释放的编码。如果您的项目需要永久标识符，请在服务器上分配编码。

结果包含 `status`（`"applied"`、`"preview"` 或 `"rejected"`）、带有任务 ID 以及变更前后编码的 `changes` 数组，以及 `conflicts` 数组。请检查 `conflicts`，了解诸如受保护的编码、重复项或容量不足的掩码等问题。被拒绝的生成不会应用任何编码更改。

## 任务移动时更新编码

| 更新策略 | 效果 |
| --- | --- |
| `preserve`（默认） | 移动、重新排序和删除时保留编码。 |
| `reparent` | 任务移到其他父任务下时分配新编码，并更新其后代。在同一父任务下重新排序则保留编码。 |
| `structure` | 在结构变更后更新受影响的编码，使其与同级顺序一致。 |

对于根据父任务生成子任务编码的策略，Gantt 使用父任务存储的编码作为前缀。该编码可以是手动分配的编码。直接编辑父任务的编码不会改动子任务的编码。请使用 `rebaseChildren` 使它们保持一致。

诸如锁定编码之类的冲突通常会阻止结构性编辑。当为新任务自动生成编码而无法分配时，Gantt 仍可添加不带编码的任务。排序、过滤、分组和折叠不会改动存储的编码。

## 查找并验证编码

使用非空编码调用 `getTaskByCode(code)`。它返回匹配的已加载任务，没有任务匹配时返回 `null`。如果编码无效，或有多个已加载任务具有相同的编码，则会抛出错误。

[存储编码示例](https://docs.dhtmlx.com/gantt/samples/07_grid/15_wbs_stored_codes.html)展示了自定义掩码编辑器、带唯一性检查的内联编码编辑器以及锁定字段。[行号示例](https://docs.dhtmlx.com/gantt/samples/07_grid/16_row_numbers.html)展示了如何在依赖关系编辑器中使用行号。

### 扩展方法

| 方法 | 用途 |
| --- | --- |
| `getCode(taskOrId)` | 返回存储的编码，任务没有编码时返回 `null`。 |
| `getTaskByCode(code)` | 按精确的存储编码查找已加载的任务。 |
| `setCode(id, code, options?)` | 设置或清除编码，并可选地设置其锁定标志。返回 `WBSResult`。 |
| `generate(request)` | 生成或预览编码变更，并返回 `WBSResult`。 |
| `validate()` | 报告重复项、格式错误的编码、没有编码的锁定任务，以及并非由其父任务编码派生的子任务编码。该方法不会改动任务数据。 |
| `setMask(mask)` | 验证并设置掩码。传入 `null` 可恢复默认值。 |
| `addSequence(name, { format, parse })` | 注册自定义序列。每个处理程序接收已配置的段长度作为其第二个参数。第一个参数对于 `format` 是序数，对于 `parse` 是段字符串。如果无法转换该值，则返回 `null`。 |

## WBS 事件 {#wbs-events}

使用 [onBeforeWBSOperation](api/event/onbeforewbsoperation.md) 批准或取消拟议的编辑，使用 [onAfterWBSOperation](api/event/onafterwbsoperation.md) 读取已应用的变更。两者都接收包含 `operationId`、`reason`、`origin` 和 `codeChanges` 的计划。每项变更包含任务 ID 以及操作前后的编码。

不改变编码的操作和预览不会触发这些事件。

## 保存存储的编码 {#save-stored-codes}

请将编码和锁定字段随每个任务一起保存。一次操作可以更新多个任务，包括可见表格之外的任务。数据处理器通过其常规更新路径发送已更改的任务记录。如果服务器接受批处理格式，请使用[批量 JSON 请求](guides/server-side.md#batched-json-requests)。请在服务器上对整个项目强制执行唯一性，尤其是在浏览器仅加载了部分项目时。

当 `wbs` 扩展处于活动状态时，对于 JSON，[serialize()](api/method/serialize.md) 默认使用规范顺序。将 `{ order: "display" }` 作为第二个参数传入，可保留当前的表格顺序。启用 undo 扩展后，一次撤销步骤会恢复一次 WBS 操作所更改的结构、编码和锁定状态。

## 框架封装

React 封装提供 [useWBS hook](integrations/react/hooks.md#usewbs)，Vue 封装提供 [useWBS composable](integrations/vue/customization-patterns.md#usewbs)。在 Angular 中，请通过[封装配置](integrations/angular/configuration-props.md)启用插件，并在 Gantt 实例上使用 `gantt.ext.wbs`。
