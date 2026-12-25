---
title: "从旧版本迁移"
sidebar_label: "从旧版本迁移"
---

# 从旧版本迁移

## 10.1.1 -> 10.1.2 {#1011---1012}

### 封装依赖项 {#wrapper-core-dependency}

React、Vue 和 Angular 的 PRO 版及私有评估版封装现在会将匹配的核心包作为依赖项安装。请保留现有的 JavaScript 和 CSS 导入。公共 npm 试用版仍然包含核心库。

如果您从 [备份归档](guides/using-packages-after-subscription-expires.md) 安装，请在 `package.json` 中将匹配的 `@dhx/gantt` tarball 与封装 tarball 一起列出。使用 pnpm 时，还需在 `pnpm-workspace.yaml` 中为 `@dhx/gantt` 设置 override。

运行 `npm ls @dhx/gantt @dhx/trial-gantt dhtmlx-gantt` 以检查是否存在第二个副本。如果您的应用还直接依赖核心包，请使用与封装相同的版（edition）和版本号。

## 10.0 -> 10.1 {#100---101}

### 移除旧版排程引擎 {#legacy-scheduling-engine}

Gantt 10.1 移除了 v1 排程引擎和分析引擎及其回退设置。
如果您设置了 `_engine` 或 `_analysis_engine`，请删除这些键，并保留其他排程选项。

之前：

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    _engine: "v1",
    _analysis_engine: "v1"
};
~~~

之后：

~~~js
gantt.config.auto_scheduling = { enabled: true };
~~~

内置引擎为默认引擎。若要注册并选择额外的提供程序，请参阅 [PlanningEngine](guides/planning-engine.md)。

### 含义发生变化的任务和链接字段 {#new-task-fields}

Gantt 10.1 会在所有图表中读取以下字段。无需任何插件或设置来启用它们。

| 字段 | 在 10.1 中的含义 |
| --- | --- |
| 任务或链接上的 `active` | `false` 会使该项变为非活动状态。Gantt 会应用非活动样式，将该项排除在自动排程和关键路径之外，并且不会将非活动任务计入活动父级汇总任务的日期和资源负载。任务的 `false` 同样适用于其所有后代任务以及与其相连的链接。 |
| 任务上的 `pauses` | 形式为 `{ at, length }` 的暂停记录。对于工期单位为分钟、小时或天的常规任务，Gantt 在计算结束日期时会围绕暂停安排工作，并将任务条分段绘制。 |
| 任务上的 `leveling_delay` | 资源均衡延迟。内置自动排程引擎会按此数值移动任务。 |

如果您的数据已将其中某个名称用于其他用途，请在加载数据之前重命名该字段，并在保存数据时使用新名称。否则，升级后现有任务和链接的外观、日期或排程可能会发生变化。

~~~js
data.tasks.forEach(task => {
    if ("active" in task) {
        task.enabled = task.active;
        delete task.active;
    }
});
gantt.parse(data);
~~~

请参阅 [非活动任务和链接](guides/inactive-tasks-links.md) 以及 [资源均衡与暂停任务](guides/resource-leveling.md)。

### 名为 predecessors 或 successors 的列 {#dependency-column-defaults}

如果省略相应属性，名为 `predecessors` 或 `successors` 的列现在会列出依赖关系，并带有内联编辑器。如果该列之前显示的是自定义任务属性且没有编辑器，可通过关闭这两个默认行为来保持原有表现：

~~~js
{ name: "predecessors", label: "Predecessors", template: null, editor: null }
~~~

您也可以重命名该列，并使用模板显示原来的值。请参阅 [指定列](guides/specifying-columns.md#dependencycolumns)。

### 存储 WBS 编码时的序列化顺序 {#wbs-serialization-order}

启用 `wbs` 插件后，即使在显示排序之后，`gantt.serialize()` 也会按规范的树形顺序生成任务。如果使用方依赖之前的显示顺序，请显式指定：

~~~js
gantt.serialize("json", { order: "display" });
~~~

启用 WBS 时，iCal、MS Project、Primavera P6、JSON 导出以及非 raw 的 PDF/PNG 导出的默认任务数据也采用规范顺序，因为这些导出在内部调用 `serialize()`。
上述选项仅适用于您直接调用的序列化。Excel 导出默认显式使用显示顺序，raw PDF/PNG 导出则捕获已渲染的图表。

请参阅 [WBS 编码与任务编号](guides/wbs-and-task-numbering.md)。

### Gantt 布局中的 Tab 顺序 {#keyboard-layout-tab-order}

启用键盘导航后，Tab 键可以在 Gantt 内部到达多个独立的停靠点。布局可以包含任务网格、自定义控件、资源网格和资源时间线。如果您的宿主页面在处理 Tab 键时假定按一次即可离开图表，请让焦点按其自然顺序在布局中移动。请参阅 [键盘导航](guides/keyboard-navigation.md#focus-on-gantt)。

### 只读任务的添加按钮和快捷键 {#readonly-task-add-button}

在 10.0 中，带有 `readonly: true` 的任务上的 "+" 按钮会添加子任务。Enter、Ctrl+Enter、Shift+Left 和 Shift+Right 也会作用于此类任务。在 10.1 中，该按钮仍然保留，但处于禁用状态，这些操作对只读任务不再起作用。如果您的应用允许用户在只读任务下添加子任务，请提供调用 API 的自定义控件。若要隐藏禁用的按钮，请使用以下 CSS：

~~~css
.gantt_add_disabled {
    display: none;
}
~~~

请参阅 [只读模式](guides/readonly-mode.md#readonlymodeforspecifictaskslinks)。

### TypeScript lightbox 部分配置 {#lightbox-section-types}

标准 lightbox 部分设置现在接受 `LightboxSectionEntry[] | LightboxTabSections`。数组中除字段外还可以包含行或列布局。此类型同样适用于使用经典 lightbox 的应用。调用数组方法之前，请先缩小该值的类型。

之前：

~~~ts
gantt.config.lightbox.sections!.push(section);
~~~

之后：

~~~ts
const sections = gantt.config.lightbox.sections;
if (Array.isArray(sections)) {
    sections.push(section);
}
~~~

读取数组中的字段属性时，请使用 `"name" in entry` 将该条目缩小为字段类型。从 lightbox 配置中读取自定义任务类型键时，请先缩小该值的类型，再将其视为部分列表，因为索引签名还允许布尔值和 `undefined`。布局示例请参阅 [高级任务表单](guides/advanced-task-form.md)。

## 10.0.3 -> 10.0.4 {#1003---1004}

### React Gantt 使用自己的 config 属性副本 {#react-config-copy}

在 v10.0.4 之前，[React Gantt](integrations/react.md) 直接使用 `config` 属性的对象并向其中写入数据。从 v10.0.4 起，Gantt 会为每个 `config` 值创建自己的副本（请参阅 [配置与属性](integrations/react/overview.md#configuration--props)）。如果您的应用存在以下情况之一，请进行更新：

1. 从您自己的 config 对象中读取 Gantt 写回的值，例如调整大小后的列宽。请改为从 Gantt 实例读取，或通过相关事件获取：

~~~js
// before v10.0.4
const width = config.columns[0].width;

// from v10.0.4
const width = ganttRef.current.instance.config.columns[0].width;
// or use the onColumnResizeEnd event
~~~

2. 就地修改传入的对象并调用 `render()`。请改为传入新的 `config` 值：

~~~js
// before v10.0.4
config.columns[0].label = "Name";
ganttRef.current.instance.render();

// from v10.0.4
setConfig({
  ...config,
  columns: config.columns.map((column) =>
    column.name === "text" ? { ...column, label: "Name" } : column
  ),
});
~~~

3. 将 [serverList()](api/method/serverlist.md) 数组放入 `config` 中，例如作为 lightbox 部分或列编辑器的 `options`。[updateCollection()](api/method/updatecollection.md) 和已加载数据的 `collections` 会就地填充服务器列表，因此 Gantt 使用的副本不会获得新的选项。请将选项保存在应用状态中，并在其变化时传入新的 `config` 值。

## 9.1 -> 10.0 {#91---100}

### 从 GPL 版迁移到 Community (MIT) 版 {#gpl-to-mit}

自 v10 起，DHTMLX Gantt 的免费版为 **Community 版**，在 **MIT 许可证**下分发。它取代了同一 `dhtmlx-gantt` 包之前的免费 **GPL** 版本。GPL v2 仍适用于之前的免费版本（v9.x 及更早版本），这些版本仍在 [主 GitHub 仓库](https://github.com/DHTMLX/gantt) 的专门分支中可用，但不再积极维护。

要将现有项目从 GPL 版迁移到 Community 版：

- **检查软件包版本。** `dhtmlx-gantt` v10 及更高版本为 Community (MIT) 版；v9.x 及更早为 GPL 版。
- **更新许可证说明**，若在项目中引用了 Gantt 的许可证——免费版现在是 MIT，而不是 GPL。
- **在运行时验证许可证值** - [`gantt.license`](api/other/license.md) 对 Community 版返回 `"mit"`（之前的免费版返回的是 `"gpl"`）。
- **测试导出行为。** 在线导出服务对免费导出仍然会添加水印；此行为保持不变，与 GPL 许可证不再绑定（导出服务是独立产品）。
- **查看功能差异。** Community 版不是旧 GPL 版的严格超集。它 **新增** 项目（汇总任务）、里程碑、自定义任务类型，以及每页支持多个 Gantt 实例的能力，但 **移除了** 撤销/重做、标记、多选、未排程任务、新任务占位行、工作日历和 WBS 编码。完整功能对比请参见 [Community 版与 PRO 版对比](guides/editions-comparison.md)。

### 框架封装中的 XSS 防护 {#xss-protection-in-framework-wrappers}

自 v10.0 起，[React Gantt](integrations/react.md)、[Vue Gantt](integrations/vue.md) 及 [Angular Gantt](integrations/angular.md) 封装默认对来自用户提供的模板函数的字符串值进行清理，而不是直接将其作为原始 HTML 插入。这可防止通过模板渲染未经过净化的数据导致的 XSS 漏洞。

它适用于：

- 通过 `templates` 属性传递的函数
- `config.columns[].template` 函数
- `config.scales[].format` 函数

默认情况下（`htmlTemplatePolicy="basic-sanitize"`），返回的 HTML 采用白名单净化：保留常见的格式标签（`<b>`、`<span>`、`<div>` 等）、`class`、受限的一组内联样式、`data-*` 属性以及具有安全 `src` 的 `<img>`，同时移除 `<script>`、内联事件处理程序和危险的 URL。返回简单标记的模板仍然可以工作；只有不安全的结构会被删除。

#### 恢复以前的原始 HTML 行为 {#restoring-the-previous-raw-html-behavior}

将 `htmlTemplatePolicy` 属性设为 `"unsafe-html"` 以按以前的方式原样渲染模板字符串，无需处理：

~~~jsx
<ReactGantt htmlTemplatePolicy="unsafe-html" /* ... */ />
~~~

~~~vue
<VueGantt htmlTemplatePolicy="unsafe-html" /* ... */ />
~~~

~~~html
<dhx-gantt htmlTemplatePolicy="unsafe-html" /* ... */></dhx-gantt>
~~~

#### 针对单个模板的原始 HTML {#per-template-raw-html}

用 `allowRawHTML` 包裹单个模板，以绕过该模板的净化——请自行使用导出的 `escapeHTML` 辅助函数对任意用户数据进行清理：

~~~jsx
import { allowRawHTML, escapeHTML } from "@dhx/react-gantt";
// 或 "@dhx/vue-gantt" / "@dhx/angular-gantt"

<ReactGantt
    templates={{
        task_text: allowRawHTML((start, end, task) => `<b>${escapeHTML(task.text)}</b>`)
    }}
/>
~~~

#### 自定义清理器或文本渲染 {#custom-sanitizer-or-text-rendering}

使用 `htmlTemplatePolicy={{ mode: "sanitize", sanitize }}` 来接入诸如 DOMPurify 之类的清理器，或使用 `"escape"` 将模板字符串渲染为纯文本。更多信息请参阅 [应用程序安全](guides/app-security.md#framework-wrapper-xss-protection)。


### 自动排程引擎更新 {#auto-scheduling-v2}

v10.0 内置了经过重新设计的自动排程引擎。它修复了若干长期存在的错误，主要集中在松弛时间（Slack）计算以及在启用 [move_projects](api/config/auto_scheduling.md#move_projects) 时对项目（汇总任务）的排程。

公共 API 与可见行为保持不变，除了先前工作不正确的情况。可能影响现有代码的变更如下所列。

在 v10.0 中，新引擎默认启用。对于在过渡期间需要使用旧引擎的应用，v10.0 提供了以下退出标志：

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    _engine: "v1",          // previous scheduling engine
    _analysis_engine: "v1"  // previous slack / critical path calculation
};
~~~

这些标志已在 [v10.1 中移除](#legacy-scheduling-engine)。

#### 行为变更 {#behavior-changes}

| 领域 | 之前（v9.x） | 自 v10.0 起 | 应该怎么做 |
|---|---|---|---|
| 重复调用 `gantt.autoSchedule()` | 在混合使用若干日历的项目上，任务可能向前移动 | 在未改动的数据上再次运行自动排程将保留相同日期 | 无需操作 |
| Slack 与关键路径值 | 当 `move_projects` / `gap_behavior` 改变时可能变化 | 仅依赖数据，与排程模式选项无关 | 无需操作 |
| 针对不参与计算的任务的 `getTotalSlack()` / `getFreeSlack()`（依赖环、已完成任务） | 可能返回 `undefined` | 返回 `0` | 更新将 `undefined` 与 `0` 区分对待的代码 |
| `getSlack(task1, task2)` | 仅对直接相连的任务准确 | 跨链接任务的数值更准确；未链接任务对的数值保持不变 | 更推荐使用 `getTotalSlack` / `getFreeSlack` |
| 约束与偏好驱动移动的 `onBeforeTaskAutoSchedule` / `onAfterTaskAutoSchedule` 参数 | `link` 和源任务参数可能被设置 | 对此类移动，这些参数为 `null` | 在假设 `link` 参数总是被设置的监听器中增加 null 检查 |
| 含 `gap_behavior: "preserve"` 的 Start-to-Finish 链接 | 后继任务总是尽快排程（如同 `"compress"`） | 将遵循 `gap_behavior` 选项 | 无需操作——这是修正后的行为 |
| 使用 `move_projects: true` 移动项目 | 某个后代任务自身的约束可能悄无声息地让整个项目停留在原位 | 整个项目一起移动；如果某个后代任务的约束发生冲突，会通过 `onAutoScheduleConflict` 报告 | 可选地监听 `onAutoScheduleConflict` 以暴露冲突 |

#### 新的事件与配置 {#new-events-and-config}

- [onAutoScheduleConflict](api/event/onautoscheduleconflict.md) - 排程期间每发现一个冲突时触发。
- [onAutoScheduleNoConverge](api/event/onautoschedulenoconverge.md) - 当排程无法收敛到稳定结果时触发。
- [strict_calendar](api/config/auto_scheduling.md#strict_calendar) - 可选开启项（默认 `false`），当任务落在其自身的非工作时间时发出报告。

#### 已知限制 {#known-limitations}

- 当约束日期（例如 **must-finish-on** 或 **start-no-later-than**）落在自定义日历的非工作时间内时，任务会获得符合约束的正确日期，但其存储的 `end_date`（按 start + duration 计算）可能与约束日期不完全一致。此时会触发 [onAutoScheduleConflict](api/event/onautoscheduleconflict.md) 事件，便于您对这种不一致做出处理。若要严格遵守约束，请使用工作时间包含该约束日期的日历。
- 在数据解析后直接在代码中对项目（汇总任务）设置约束类型，可能在解析过程中被覆盖。请在加载的数据中设置此类约束，或通过灯箱 / 内联编辑器进行设置。

### 日期辅助函数变更 {#date-helpers}

#### 区间起始辅助函数现在是纯函数 {#interval-start-helpers-are-now-pure}

[`gantt.date`](api/other/date.md) 的区间起始辅助函数 - `day_start`、`week_start`、`month_start`、`quarter_start`、`year_start`、`hour_start`、`minute_start`，以及 `date_part` - 现在返回一个新的 `Date`，不再修改传给它们的日期。

返回值保持不变，因此仅对依赖就地变更并忽略返回值的代码需要更新：

~~~js
// before v10.0 - relied on day_start mutating `date`
gantt.date.day_start(date);

// since v10.0 - use the returned date
date = gantt.date.day_start(date);
~~~

#### 单一日期解析器与已弃用的 `csp` 配置 {#single-date-parser-and-the-deprecated-csp-config}

Gantt 不再提供基于 `new Function` 的“快速”日期解析器。现在唯一的实现是 [CSP](api/config/csp.md)-安全解析器，[csp](api/config/csp.md) 配置不再影响日期格式化。

该选项仍然保留，并仍被 lightbox 视为一个安全环境提示，因此现有配置将继续工作。无需迁移——仅为日期格式设置的 `gantt.config.csp` 可以移除。

### TypeScript：`SerializedTask` 现在是严格的序列化类型 {#serialized-task-types}

`SerializedTask` 和 `SerializedLink` 类型现在仅描述 **JSON 形式**：

- 日期字段（`start_date`、`end_date`、`constraint_date`、`deadline`、…）被标注为 `string`。在 9.x 版本中它们是 `Date | string`。
- `SerializedTask.id` 现已可选。

如果您将应用数据（例如 store、种子数组、演示数据）定义为 `SerializedTask[]`，但实际用 `Date` 对象填充，编译器现在会报告错误，例如 *"Type 'Date' is not assignable to type 'string'"*。

请根据数据实际保存的内容选择相应的类型：

- **`Task` / `Link`** - 运行时对象，日期为 `Date`，并带有 `$` 前缀的字段（这是 `gantt.getTask()` 返回的对象）。
- **`SerializedTask` / `SerializedLink`** - 含 `string` 日期的 JSON（服务器交换、持久化 JSON）。
- **`TaskInput`** - 您提供给 Gantt 的数据；日期可以是 `Date` 或 `string`，并且每个字段（包括 `id`）都是可选的。这通常是应用程序拥有的状态的正确类型。

~~~ts
// before v10 - SerializedTask accepted Date, so this compiled
const tasks: SerializedTask[] = [
    { id: 1, text: "Task #1", start_date: new Date(2026, 3, 1), duration: 5 }
];

// since v10 - use Task (Date dates), or TaskInput when the date form may vary
const tasks: TaskInput[] = [
    { id: 1, text: "Task #1", start_date: new Date(2026, 3, 1), duration: 5 }
];
~~~

`TaskInput` 是规范的输入类型，取代了此前已弃用的 `NewTask` 别名（为保持向后兼容，仍然导出）。完整说明请参阅 [数据模型](guides/data-model.md#taskinput)。

## 9.0 -> 9.1 {#90---91}

v9.1 不会引入重大变更，但若干配置选项已被标记为弃用，并建议 [迁移到新的统一格式](#autoscheduling)。
另请注意，先前被弃用的 [`subscales`](#subscales) 配置选项已被删除。

### 统一的自动排程配置 {#autoscheduling}

此前用于控制 [自动排程](guides/auto-scheduling.md) 行为的多个属性已被弃用，取而代之的是统一的 [`auto_scheduling`](api/config/auto_scheduling.md) 配置对象。

~~~js
// before v9.1
gantt.config.auto_scheduling = true;
gantt.config.auto_scheduling_compatibility = true;
gantt.config.auto_scheduling_strict = true;
gantt.config.auto_scheduling_initial = false;

// since v9.1
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false,
    gap_behavior: "compress",
    schedule_on_parse: false
};
~~~

为保持向后兼容，这些已弃用的属性仍然可以使用，但建议切换到新的对象格式。

以下选项已弃用：

- [auto_scheduling_initial](api/config/auto_scheduling_initial.md)
- [auto_scheduling_compatibility](api/config/auto_scheduling_compatibility.md)
- [auto_scheduling_descendant_links](api/config/auto_scheduling_descendant_links.md)
- [auto_scheduling_move_projects](api/config/auto_scheduling_move_projects.md)
- [auto_scheduling_project_constraint](api/config/auto_scheduling_project_constraint.md)
- [auto_scheduling_strict](api/config/auto_scheduling_strict.md)
- [auto_scheduling_use_progress](api/config/auto_scheduling_use_progress.md)

**已弃用配置与统一对象的对应关系**


- `gantt.config.auto_scheduling_initial` -> `schedule_on_parse`
- `gantt.config.auto_scheduling_descendant_links` -> `descendant_links`
- `gantt.config.auto_scheduling_move_projects` -> `move_projects`
- `gantt.config.auto_scheduling_project_constraint` -> `project_constraint`
- `gantt.config.auto_scheduling_use_progress` -> `use_progress`
- `gantt.config.auto_scheduling_compatibility = true` -> `apply_constraints: false`
- `gantt.config.auto_scheduling_compatibility = false` -> `apply_constraints: true`
- `gantt.config.auto_scheduling_strict = true` -> `gap_behavior: "compress"`
- `gantt.config.auto_scheduling_strict = false` -> `gap_behavior: "preserve"`

### 删除过时的 `subscales` 配置选项 {#subscales}

请注意，[在 v6.2 中被弃用](#timescalesettings)的 `subscales` 配置选项已在 v9.1 中删除。

## 8.0 -> 9.0 {#80---90}

v9.0 更新引入了若干重大变更。
### 皮肤切换为 CSS 变量 {#skins-switched-to-css-variables}

CSS 皮肤（主题）已完全重构，现在采用 CSS 变量实现。虽然组件的 HTML 结构和 CSS 类名大部分保持不变，但为旧版本 Gantt 编写的 CSS 样式在 v9.0 中可能无法如预期生效。

例如，以下样式用于根据任务优先级着色:

~~~html
<style>
    /* 覆盖边框/进度颜色的通用样式 */
    .gantt_task_line {
        border-color: rgba(0, 0, 0, 0.25);
    }
    .gantt_task_line .gantt_task_progress {
        background-color: rgba(0, 0, 0, 0.25);
    }

    /* 高优先级 */
    .gantt_task_line.high {
        background-color: #03A9F4;
    }
    .gantt_task_line.high .gantt_task_content {
        color: #fff;
    }

    /* 中优先级 */
    .gantt_task_line.medium {
        background-color: #f57730;
    }
    .gantt_task_line.medium .gantt_task_content {
        color: #fff;
    }

    /* 低优先级 */
    .gantt_task_line.low {
        background-color: #e157de;
    }
    .gantt_task_line.low .gantt_task_content {
        color: #fff;
    }
</style>
~~~

从 v9.0 开始，可以使用以下样式实现相同效果:

~~~html
<style>
    /* 高优先级 */
    .gantt_task_line.high {
        --dhx-gantt-task-background: #d96c49;
        --dhx-gantt-task-color: #fff;
    }

    /* 中优先级 */
    .gantt_task_line.medium {
        --dhx-gantt-task-background: #f57730;
        --dhx-gantt-task-color: #fff;
    }

    /* 低优先级 */
    .gantt_task_line.low {
        --dhx-gantt-task-background: #fff;
        --dhx-gantt-task-color: #fff;
    }
</style>
~~~

可在 [皮肤自定义](guides/custom-skins.md) 页面查看可用变量。

:::note
迁移时很可能需要更新现有 CSS 以达到所需设计效果。
:::

### 单一 CSS 文件 {#single-css-file}

所有主题现在都集成在一个 `dhtmlxgantt.css` 文件中。

如需激活特定皮肤，请使用 `gantt.skin` 属性:

~~~js
gantt.skin = "material";
~~~

或使用 [`setSkin()`](api/method/setskin.md)：

~~~js
gantt.setSkin("material");
~~~

:::note
请注意，`gantt.setSkin()` 会重新渲染 Gantt。
:::

如果您使用的是 `terrace` 以外的皮肤，迁移步骤如下：

1) 替换皮肤的 CSS 文件为 `dhtmlxgantt.css` 文件:

~~~html
<!-- 旧 -->
<link rel="stylesheet" href="./codebase/dhtmlxgantt_material.css" type="text/css">
<!-- 新 -->
<link rel="stylesheet" href="./codebase/dhtmlxgantt.css" type="text/css">
~~~

2) 在 JavaScript 中启用所需皮肤:

~~~js
gantt.setSkin("material");
gantt.init("gantt_here");
~~~

### 内置基线、截止日期和约束支持 {#built-in-support-for-baselines-deadlines-and-constraints}

此前，添加基线需要通过 [`addTaskLayer()`](api/method/addtasklayer.md) API 手动实现。从 Gantt 9.0 起，已内置对基线实体、截止日期和任务约束的支持。

如果需要关闭默认设置，手动渲染基线和截止日期，可以使用相关配置项：[`baselines`](api/config/baselines.md) 与 [`deadlines`](api/config/deadlines.md)：

~~~js
// 禁用内置基线功能
gantt.config.baselines = false;

// 禁用内置截止日期功能
gantt.config.deadlines = false;
~~~

任务约束的内置显示也可通过扩展的 [`auto_scheduling`](api/config/auto_scheduling.md) 配置关闭：

~~~js {3}
gantt.config.auto_scheduling = {
    enabled: true,
    show_constraints: false
};
~~~

这样会关闭任务约束的默认显示，但仍保留自动排程功能。

### 时间线中的粘性标签 {#sticky-labels-in-the-timeline}

自 v9.0 起，时间刻度标签默认为粘性。即标签在滚动时始终可见，直到自然滚动出视口。在旧版本中，标签居中显示在单元格内，滚动时不会保持可见。

如需恢复旧行为并禁用粘性标签，可将 [scale](guides/configuring-time-scale.md) 对象的 `sticky` 属性设为 false:

~~~js
gantt.config.scales = [
    { unit: "year", step: 1, format: "%Y", sticky: false },
    { unit: "month", step: 1, format: "%F", sticky: false },
    { unit: "day", step: 1, format: "%j", sticky: false }
];
~~~

### Promise 实现 {#promise-implementation}

**Bluebird** 库已从 Gantt 包中移除。[`promise()`](api/method/promise.md) 现在使用原生 `Promise` 实现。

### Lightbox 调整大小 {#lightbox-resizing}

自 v9.0 起，[`resizeLightbox()`](api/method/resizelightbox.md) 已弃用并从 Gantt 代码中移除。现在 lightbox 的尺寸调整已自动实现，因此不再需要它。
如果您的配置中仍包含 `resizeLightbox()`，应将其移除以避免报错。

## 7.1 -> 8.0 {#71---80}

### 资源分配 {#resource-assignments}

在早期版本的 DHTMLX Gantt 中，资源分配的变更作为任务对象的属性发送到后端，这在某些情况下使后端 API 集成变得更复杂。

从 DHTMLX Gantt v8.0 起，对资源及资源分配的变更可通过 dataProcessor 路由。详见 [对资源和资源分配的路由 CRUD 操作](guides/server-side.md#resources_crud) 部分。

### 导出服务 {#export-service}

自 v8.0 起，导入/导出功能已集成到 gantt 库中。

因此，如果您已在页面中包含 `https://export.dhtmlx.com/gantt/api.js` 以启用在线导出服务，例如：

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~

则需移除该文件，并通过 `plugins()` 启用 `export_api` 扩展：

~~~js
gantt.plugins({
    export_api: true
});
~~~

### 已弃用的类名 {#deprecated-class-names}

自 v8.0 起，以下已弃用的类名被移除并替换为新的类名:

- `".dhtmlx-info"` -> `".gantt-info"`
- `".dhtmlx-error"` -> `".gantt-info"`
- `".dhtmlx_popup_title"` -> `".gantt_popup_title"`
- `".dhtmlx_popup_text"` -> `".gantt_popup_text"`
- `".dhtmlx_popup_controls"` -> `".gantt_popup_controls"`
- `".dhtmlx_ok_button"` -> `".gantt_ok_button"`
- `".dhtmlx_click_me_button"` -> `".gantt_click_me_button"`
- `".dhtmlx_popup_button"` -> `".gantt_popup_button"`
- `".dhtmlx_modal_box"` -> `".gantt_modal_box"`
- `".dhtmlx-" + config.type` -> `".gantt-" + config.type`
- `".dhtmlx_" + btn.label.toLowerCase() + "_button"` -> `".gantt_" + btn.label.toLowerCase() + "_button"`

## 7.0 -> 7.1 {#70---71}

7.1 版本未引入任何需要修改现有代码的重大变更。

里程碑渲染方式有细微视觉变化，如有需要可通过代码还原。对于使用资源面板的大型项目，由于资源分配新逻辑，可能会出现性能下降问题，可通过禁用不需要的逻辑进行优化。

### 里程碑 {#milestones}

与旧版本相比，里程碑元素的尺寸已更改，使其高度与常规条形一致。

如需让里程碑外观与旧版本一致，可通过 `bar_height` 属性调整里程碑元素高度：

~~~js
const milestoneTask = {
    id: 23, text: "Mediate milestone", start_date: "2027-04-13",
    type: "milestone", parent: "15", bar_height: 35
};
~~~

### 资源分配 {#resource-assignments-1}

7.1 版本为资源分配增加了新逻辑，允许指定资源分配的日期，并可通过 DataStore 操作资源分配。
该更改应该不会影响现有代码，但可能会给资源计算带来明显的性能开销。

如果不需要为任务的特定日期分配资源，可通过 `process_resource_assignments` 配置关闭新功能以提升性能：

~~~js
gantt.config.process_resource_assignments = false;
~~~

### 任务对象的新可选属性 {#new-optional-properties-of-task-objects}

以下任务对象属性现在由 Gantt 处理，并影响任务的显示：

- `task.row_height`
- `task.bar_height`
- `task.hide_bar`
- `task.rollup`
  
如果你有同名的自定义属性，请重命名以避免冲突。

### 数据解析时的深拷贝 {#deep-copy-on-data-parsing}

从 [v6.3.2](whats-new.md#632) 到 v7.1，Gantt 在解析数据时会对数据对象进行深拷贝。

从 v7.1 起，该功能默认禁用。

可通过将 [`deepcopy_on_parse`](api/config/deepcopy_on_parse.md) 设置为 `true` 启用旧行为：

~~~js
gantt.config.deepcopy_on_parse = true;
~~~

### 已弃用的配置项 {#deprecated-config}

自 v7.1 起，`gantt.config.task_height` 属性已弃用。尽管该属性仍可用，且如指定 `task_height` 配置会继续生效，但建议改用 [`bar_height`](api/config/bar_height.md)：

~~~js
gantt.config.bar_height = 50;
~~~


## 6.3 -> 7.0 {#63---70}

### 扩展和本地化文件 {#extensions-and-locale-files}

最新的 v7.0 更新在 Gantt 包结构上有两项重要变更:

1. 所有扩展文件现已与 *dhtmlxgantt.js* 文件打包在一起。
因此，如需激活 dhtmlxGantt 提供的任何扩展，需使用 API 调用。

- 如果你已在页面中引入内置包中的扩展文件，例如:

~~~html
<script src="../codebase/dhtmlxgantt.js"></script>
<script src="../codebase/ext/dhtmlxgantt_auto_scheduling.js"></script>
~~~

或

~~~js
import "dhtmlx-gantt";
import "dhtmlx-gantt/ext/dhtmlxgantt_auto_scheduling";
~~~

则需移除扩展文件，并通过 `plugins()` 启用扩展：

~~~js
gantt.plugins({
    auto_scheduling: true
});
~~~

完整扩展列表见 [此处](guides/extensions-list.md)。

- 如果你使用的是修改过的扩展文件或自行开发的扩展，将它们作为文件引入页面即可正常使用。 

- 注意，`dhtmlxgantt_smart_rendering.js` 和 `dhtmlxgantt_csp.js` 扩展已完全移除，无需手动启用。


2. 所有本地化文件现已集成在 *dhtmlxgantt.js* 文件中。如需启用，可通过 API 调用。

- 如果你在页面中引入了本地化文件，需将其从页面中移除，并通过 `gantt.i18n.setLocale()` 启用所需语言：

~~~js
gantt.i18n.setLocale("de");
~~~

- 如使用自定义本地化文件，可继续按原方式加载。

### 工作时间默认设置变更 {#default-settings-of-the-working-time-are-changed}

7.0 之前的所有版本，默认工作时间为 8:00 至 17:00，即每天 9 小时。

从 v7.0 起，工作时间为 8:00-12:00, 13:00-17:00，即每天 8 小时。

如需恢复旧设置，请手动设置：

~~~js
gantt.setWorkTime({ hours: [8, 17] });
~~~

### 内容安全策略（Content Security Policy） {#content-security-policy}

**ext/dhtmlxgantt_csp.js** 扩展不再需要，因为它已被移除，并由默认启用的 [`csp`](api/config/csp.md) 配置替代；应将该扩展从 Gantt 中移除。

由于 dhtmlxGantt 库新增了 `csp` 属性，系统将为所有 Gantt 元素分配有效的 HTML5 属性，支持 HTML5 doctype 的浏览器均支持这些属性。


因此，建议将已有属性更新为新的属性:

- `task_id` -> [`data-task-id`](api/config/task_attribute.md)
- `link_id` -> [`data-link-id`](api/config/link_attribute.md)
- `resource_id` -> [`data-resource-id`](api/config/resource_attribute.md)
- `column_index` -> [`data-column-index`](api/config/grid_resizer_column_attribute.md)

不过，旧属性仍包含在标记中，因此如果不更改属性名称，你的代码仍可继续运行。

### 网格单元格样式 {#styling-grid-cells}

以前，网格单元格的对齐方式通过 `display:inline-block` 实现。从 v7.0 开始，改为使用 `display:flex`，单元格位于 flex 容器内。

此更改不会影响用户可见的界面（保持完全一致），应该不会引发任何迁移问题。
不过，网格单元格样式方面的某些回归问题可能与此更新有关。

### 移除 "xml_date" 配置和模板，以及 "xml_format" 模板 {#xml_date-config-and-template-and-xml_format-templates-are-removed}

在 v6.2 已弃用的配置和模板，在 v7.0 被移除，并用新方案替代:

- `gantt.config.xml_date` → [`gantt.config.date_format`](api/config/date_format.md)
- `gantt.templates.xml_date` → [`gantt.templates.parse_date`](api/template/parse_date.md)
- `gantt.templates.xml_format` → [`gantt.templates.format_date`](api/template/format_date.md)

如果你的代码中已定义旧名称，它们仍可继续使用。否则，请使用新版 API。

## 6.2 -> 6.3 {#62---63}

### 多任务选择 {#multi-task-selection}

自 v6.3 起，`ext/dhtmlxgantt_multiselect.js` 扩展自动允许同时水平拖动多个已选任务。
如需禁用该功能，请使用 [`drag_multiple`](api/config/drag_multiple.md) 并将其设为 `false`（默认启用）。

~~~js
gantt.config.drag_multiple = false;
~~~

### Google Roboto 字体不再包含在 Material 皮肤中 {#google-roboto-font-is-no-longer-included-into-material-skin}

在 v6.3 之前，Google [Roboto](https://fonts.google.com/specimen/Roboto) 字体通过 `import` 语句包含在 dhtmlxGantt 的 ['Material' 皮肤](guides/skins.md#materialskin) 中。
自 v6.3 起，该导入已被移除，因此你需要手动添加 `Roboto` 字体：

~~~html
<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans|Roboto:regular,medium,thin,bold">
~~~

### 与 Require.JS 的配合使用 {#usage-with-requirejs}

早期，在基于 RequireJS 的应用中，dhtmlxGantt 库的不同文件可使用任意名称:

~~~js
requirejs.config({
    paths: {
        "gantt": "../../codebase/dhtmlxgantt",
        "tooltip": "../../codebase/ext/dhtmlxgantt_tooltip",
        "marker": "../../codebase/ext/dhtmlxgantt_marker",
        "locale_de": "../../codebase/locale/locale_de"
    },
    shim: {
        "tooltip": ["gantt"],
        "marker": ["gantt"],
        "locale_de": ["gantt"]
    }
});
requirejs(["gantt", "tooltip", "marker", "locale_de"], (dhx) => {
    const gantt = dhx.gantt;
    ...
});
~~~

自 6.3 起，模块名称必须根据 dhtmlxGantt 库的文件夹结构固定:

~~~js
requirejs.config({
    paths: {
        "dhtmlxgantt": "../../codebase/dhtmlxgantt",
        "ext/dhtmlxgantt_tooltip": "../../codebase/ext/dhtmlxgantt_tooltip",
        "ext/dhtmlxgantt_critical_path": "../../codebase/ext/dhtmlxgantt_critical_path",
        "locale/locale_de": "../../codebase/locale/locale_de"
    },
    shim: {
        "ext/dhtmlxgantt_tooltip": ["dhtmlxgantt"],
        "ext/dhtmlxgantt_critical_path": ["dhtmlxgantt"],
        "locale/locale_de": ["dhtmlxgantt"]
    }
});

requirejs([
    "dhtmlxgantt",
    "ext/dhtmlxgantt_tooltip",
    "ext/dhtmlxgantt_critical_path",
    "locale/locale_de"
], (dhx) => {
    const gantt = dhx.gantt;
    ...
});
~~~

请确保包内任意文件的模块名为*包中 `codebase` 文件夹内的相对路径*加*文件名*，例如：

**核心库:**

- `"dhtmlxgantt": "./vendor/dhtmlxgantt/dhtmlxgantt"`

**扩展:**

- `"ext/dhtmlxgantt_critical_path": "./vendor/dhtmlxgantt/ext/dhtmlxgantt_critical_path"`
- `"ext/dhtmlxgantt_tooltip": "./vendor/dhtmlxgantt/ext/dhtmlxgantt_tooltip"`

**语言包:**

- `"locale/locale_de": "./vendor/dhtmlxgantt/locale/locale_de"`
- `"locale/locale_be": "./vendor/dhtmlxgantt/locale/locale_be"`

### 内联编辑器 {#inline_editors}

在 6.3 之前，`date` [内联编辑器](guides/inline-editing.md#types-of-editors) 的最小和最大值受时间刻度上可见日期的限制，除非提供了自定义的 `min` 或 `max` 值。

自 v6.3 起，日期编辑器默认不再有最小和最大值限制。

如需恢复旧行为，可指定动态 `min` 和 `max` 值：

~~~js
const dateEditor = {
    type: "date",
    map_to: "start_date",
    min: (taskId) => gantt.getState().min_date,
    max: (taskId) => gantt.getState().max_date
};
~~~

## 6.1 -> 6.2 {#61---62}

升级到 v6.2 通常与 v6.1 兼容，无需更改代码。
但部分组件行为已更改（可通过配置恢复旧行为），部分 API 已弃用。

### 智能渲染与静态背景 {#smart-rendering-and-static-background}

智能渲染功能已更新并内嵌到组件中。现在它应当在主时间线区域和资源面板中均可正常工作。从现在起，所有时间线应仅渲染当前可见的行和单元格。

可通过 `smart_rendering` 配置禁用智能渲染，恢复 v6.1 的默认行为：

~~~js
gantt.config.smart_rendering = false;
~~~

`dhtmlxgantt_smart_rendering` 扩展已不再需要，应从 gantt 中移除。该扩展仍包含在包内以防兼容性问题。
如果页面中添加了该扩展，gantt 会回退至 v6.1 的智能渲染模式。

[`static_background`](api/config/static_background.md) 的行为也已更新。从 v6.2 起，将渲染 PNG 背景以及通过模板函数附加了 CSS 类的所有单元格。

如需回退到 v6.1 行为，请使用 `static_background_cells` 配置：

~~~js
gantt.config.static_background_cells = false;
~~~


### 时间刻度设置 {#timescalesettings}

时间刻度配置已简化。无需为每个刻度分别指定多个刻度设置，现在应使用单个 [`scales`](api/config/scales.md) 配置选项，其中包含带有各自设置的刻度对象。

总的来说，以下时间刻度 API 已弃用：

- `gantt.config.scale_unit`
- `gantt.config.step`
- `gantt.config.date_scale`
- `gantt.templates.date_scale`
- `gantt.config.subscales`

例如，以下代码:

~~~js
gantt.config.scale_unit = "day";
gantt.config.step = 1;
gantt.config.date_scale = "%d %M";
gantt.templates.date_scale = null;
gantt.config.subscales = [];
~~~

现在应写为:

~~~js
gantt.config.scales = [{ unit: "day", step: 1, format: "%d %M" }];
~~~

#### task_cell_class 模板重命名 {#task_cell_class-template-renamed}

用于定义时间线区域单元格 CSS 类的模板已重命名:

- `gantt.templates.task_cell_class` → [`gantt.templates.timeline_cell_class`](api/template/timeline_cell_class.md)

重命名后的模板用法示例:

~~~html
<style>
    .weekend { background: #f4f7f4 !important; }
</style>

<script>
    gantt.templates.timeline_cell_class = (task, date) => {
        if (date.getDay() === 0 || date.getDay() === 6) {
            return "weekend";
        }

        return "";
    };
</script>
~~~

### `xml_date` 配置和模板，以及 `xml_format` 模板重命名 {#xml_date-config-and-template-and-xml_format-templates-are-renamed}

以下为旧 API 的替换方案:

- `gantt.config.xml_date` → [`gantt.config.date_format`](api/config/date_format.md)
- `gantt.templates.xml_date` → [`gantt.templates.parse_date`](api/template/parse_date.md)
- `gantt.templates.xml_format` → [`gantt.templates.format_date`](api/template/format_date.md)


自 v6.2 起，`xml_date` 配置以及 `xml_date` 和 `xml_format` 模板的默认值为 *undefined*。因此，如果未为其赋值，则不会生效。

不过，Gantt 仍会继续支持这些旧名称，因此如果代码中重定义了这些 API，仍可正常工作。例如:

~~~js
// 仍可正常工作
gantt.templates.xml_date = (dateString) => new Date(dateString);
~~~


### 移除未使用的 API {#unused-api-removed}

`gantt.config.api_date` 配置和 `gantt.templates.api_date` 模板已从 API 移除，因为 Gantt 代码内部并未使用它们。如果你的代码中有用到，需要重新声明。

~~~js
gantt.config.api_date = "%d-%m-%Y %H:%i";
gantt.templates.api_date = gantt.date.date_to_str(gantt.config.api_date);
~~~

## 6.0 -> 6.1 {#60---61} 

### 时间约束和自动排程 {#time-constraints-and-auto-scheduling}

`dhtmlxgantt_auto_scheduling.js` 扩展已升级并支持 [任务约束](guides/auto-scheduling.md#timeconstraintsfortasks) 功能。由于此功能会修改自动排程的默认行为，
Gantt 支持兼容模式，可恢复原有行为，在自动排程时不考虑任务约束。

进入兼容模式，请使用以下配置项：

~~~js
gantt.config.auto_scheduling_compatibility = true;
~~~

### 工具提示显示区域 {#tooltips-displaying-area}

在 6.1 版本之前，[工具提示](guides/tooltips.md)仅显示在时间线区域内。从 v6.1 版本开始，工具提示的显示不再受限，并会跟随鼠标指针移动。

如有需要，可以在Gantt初始化前，通过以下代码恢复之前的行为:

~~~js
gantt.attachEvent("onGanttReady", () => {
    const tooltips = gantt.ext.tooltips;
    tooltips.tooltip.setViewport(gantt.$task_data);
});

gantt.init("gantt_here");
gantt.parse(demo_tasks);
~~~

## 5.2 -> 6.0 {#52---60}

在 6.0 版本中，`getSlack()` 已废弃。新增了两个方法：

- [`getFreeSlack()`](api/method/getfreeslack.md) - 返回任务的自由时差
- [`getTotalSlack()`](api/method/gettotalslack.md) - 返回任务的总时差

在 v[4.0](#3x---40) 中标记为废弃的方法在 v6.0 中已停止工作。`dhtmlx` 对象定义已从 *dhtmlxgantt.js* 中移除。

如果你仍在使用这些已废弃的方法，需要根据下表将其替换为支持的方法。方法的参数和行为没有变化。

<table class="my_table">

<tr><td class="version_info">过时方法</td><td class="version_info">可用方法</td></tr>

<tr><td>dhtmlx.alert</td><td>gantt.alert</td></tr>
<tr><td>dhtmlx.confirm</td><td>gantt.confirm</td></tr>
<tr><td>dhtmlx.modalbox</td><td>gantt.modalbox</td></tr>
<tr><td>dhtmlx.uid</td><td>gantt.uid</td></tr>
<tr><td>dhtmlx.copy</td><td>gantt.copy</td></tr>
<tr><td>dhtmlx.mixin</td><td>gantt.mixin</td></tr>
<tr><td>dhtmlx.defined</td><td>gantt.defined</td></tr>
<tr><td>dhtmlx.bind</td><td>gantt.bind</td></tr>
<tr><td>dhtmlx.assert</td><td>gantt.assert</td></tr>
<tr><td>window.dataProcessor</td><td>gantt.dataProcessor</td></tr>
</table>


## 3.x -> 4.0 {#3x---40}

4.0版本对公共API做了一些调整，主要包括:

- 旧版模块以及与dhtmlxSuite模块重叠的模块不再由dhtmlxGantt库定义
- 常用模块，如 `dhtmlxMessage`、`dataProcessor` 和 `Ajax`，被移至 `window.gantt` 命名空间，并成为 dhtmlxGantt 公共 API 的一部分

v4.x 中包含了对旧 API 的兼容，因此为 v3.3 及更早版本编写的代码仍可继续使用。但在某些情况下需要做出调整。
通常，除 `window.gantt` 和 `window.Gantt`（仅限企业版）外的所有全局声明都已废弃，并将在 5.0 版本中移除。

### 废弃的API {#deprecated-api}

有些方法已被废弃。在v4.x中仍可使用，但每次调用时会在控制台发出警告（终端用户不可见）。

概述:

- `dhtmlxMessage` 已从 `window.dhtmlx` 对象移至 `window.gantt` 对象。更多关于消息框的信息见 [此处](guides/message-boxes.md)
- `dhtmlxDataProcessor` 已从 `window.dataProcessor` 移至 `window.gantt.dataProcessor`
- 工具方法如 `dhtmlx.copy`、`dhtmlx.uid` 和 `dhtmlx.mixin` 已移至 `window.gantt` 对象

如果你正在使用这些方法，升级到v4.0后应用仍可继续正常运行，无需立即调整。但建议后续升级为新版API。

完整的废弃方法列表如下:

<table class="my_table">

<tr><td class="version_info">3.3及以前版本</td><td class="version_info">4.0及以后版本</td></tr>

<tr><td>dhtmlx.alert</td><td>gantt.alert</td></tr>
<tr><td>dhtmlx.confirm</td><td>gantt.confirm</td></tr>
<tr><td>dhtmlx.modalbox</td><td>gantt.modalbox</td></tr>
<tr><td>dhtmlx.uid</td><td>gantt.uid</td></tr>
<tr><td>dhtmlx.copy</td><td>gantt.copy</td></tr>
<tr><td>dhtmlx.mixin</td><td>gantt.mixin</td></tr>
<tr><td>dhtmlx.defined</td><td>gantt.defined</td></tr>
<tr><td>dhtmlx.bind</td><td>gantt.bind</td></tr>
<tr><td>dhtmlx.assert</td><td>gantt.assert</td></tr>
<tr><td>window.dataProcessor</td><td>gantt.dataProcessor</td></tr>
</table>

### 过时的 API {#obsolete-api}

某些方法已经过时，在 v4.x 中将不再使用。
如果你仍在使用这些方法或对象，需要修改应用代码，或在页面中引入 `dhtmlxgantt_deprecated.js` 文件。

概述:

- `window.dhx4` 不再由 `dhtmlxgantt.js` 定义
- 之前定义在 `window.dhx4` 中的环境变量现在可以通过 `gantt.env` 对象获得
- Ajax 模块已从 `dhx4.ajax` 移至 `gantt.ajax`
- 应使用 `gantt.event` 和 `gantt.eventRemove` 替代 `dhtmlxEvent`/`dhtmlxDetachEvent`

完整的过时 API 列表如下：

<table class="my_table">

<tr><td class="version_info">3.3及以前版本</td><td class="version_info">4.0及以后版本</td></tr>
<tr><td>window.dhtmlxEvent</td><td>gantt.event</td></tr>
<tr><td>window.dhtmlxDetachEvent</td><td>gantt.eventRemove</td></tr>
<tr><td>window.dhx4.isIE</td><td>gantt.env.isIE</td></tr>
<tr><td>window.dhx4.isIE6</td><td>gantt.env.isIE6</td></tr>
<tr><td>window.dhx4.isIE7</td><td>gantt.env.isIE7</td></tr>
<tr><td>window.dhx4.isIE8</td><td>gantt.env.isIE8</td></tr>
<tr><td>window.dhx4.isOpera</td><td>gantt.env.isOpera</td></tr>
<tr><td>window.dhx4.isChrome</td><td>gantt.env.isChrome</td></tr>
<tr><td>window.dhx4.isKHTML</td><td>gantt.env.isKHTML</td></tr>
<tr><td>window.dhx4.isFF</td><td>gantt.env.isFF</td></tr>
<tr><td>window.dhx4.isIPad</td><td>gantt.env.isIPad</td></tr>
</table>


## 2.0 -> 3.0 {#20---30}

1. 为避免与 dhtmlxScheduler 发生 CSS 冲突，dhtmlxGantt 重命名了两个组件都在使用的类名，这些类均与灯箱（lightbox）相关。
如果你自定义了灯箱的样式，迁移时需将类名改为相应的 CSS 类名。

有两种重命名模式:

- 将 `'.dhx_gantt_'` 替换为 `'.gantt_'`（`.dhx_gantt_duration` -> `.gantt_duration`）
- 将 `'.dhx_'` 前缀替换为 `'.gantt_'`（`.dhx_custom_button` -> `.gantt_custom_button`）

*如果在迁移CSS类名时遇到困难，请参见[完整重命名类列表](guides/migrating-renamedcss.md)。*


2. [`buttons_right`](api/config/buttons_right.md) 和 [`buttons_left`](api/config/buttons_left.md) 的默认值做了如下更改：

~~~js
// Before
gantt.config.buttons_left = [
    "dhx_save_btn",
    "dhx_cancel_btn"
];
gantt.config.buttons_right = [
    "dhx_delete_btn"
];

// After
gantt.config.buttons_left = [
    "gantt_save_btn",
    "gantt_cancel_btn"
];
gantt.config.buttons_right = [
    "gantt_delete_btn"
];
~~~

旧配置（`"dhx_save_btn"`、`"dhx_cancel_btn"`、`"gantt_delete_btn"`）仍然可用。这些更改不会影响现有行为。

3. 以下功能现在仅在商业版或企业版中提供（GPL版dhtmlxGantt不支持）:

- 在周、月、时间线视图中隐藏某些天的能力
- 项目、里程碑及其他自定义类型

## 1.0 -> 2.0 {#10---20}

1. 多种对象（`GanttProjectInfo`、`GanttTaskInfo`、`GanttChart`、`GanttProject`、`GanttTask`）被统一为一个静态对象 `gantt`。

`gantt` 对象包含一组方法和两个主要属性：[`config`](api/overview/properties-overview.md) 和 [`templates`](api/overview/templates-overview.md)。

- [`gantt.config`](api/overview/properties-overview.md) - 日期、刻度、控件等的配置选项
- [`gantt.templates`](api/overview/templates-overview.md) - 用于甘特图日期和标签的格式化模板


2. dhtmlxGantt 通过 [`init()`](api/method/init.md) 方法初始化。

`const gantt = new GanttChart()` -> `gantt.init("gantt_div")`.


3. 现在数据以[包含若干强制属性和任意自定义属性的普通对象数组](guides/loading.md#dataproperties)存储，而不再使用GanttProject和GanttTask:

~~~js
const taskData = {
    data: [
        { id: "1", text: "Project #2", start_date: "2027-04-01", duration: 18, open: true },
        { id: "2", text: "Task #1", start_date: "2027-04-02", duration: 8, parent: "1" },
        { id: "3", text: "Task #2", start_date: "2027-04-11", duration: 8, parent: "1" }
    ],
    links: [
        { id: "1", source: "1", target: "2", type: "1" },
        { id: "2", source: "2", target: "3", type: "0" },
        { id: "3", source: "3", target: "4", type: "0" },
        { id: "4", source: "2", target: "5", type: "2" }
    ]
};
~~~

4. [XML格式](guides/supported-data-formats.md#xmldhtmlxgantt20)已更改，但[旧XML格式](guides/supported-data-formats.md#xmldhtmlxganttlt20)仍可通过 [`load()`](api/method/load.md) 加载。

~~~js
gantt.load("tasks.xml", "oldxml");
~~~

5. **设计时对象**:

- *GanttProjectInfo* 对象的方法替换为：
- `addTask` -> [`gantt.addTask()`](api/method/addtask.md)
- `deleteTask` -> [`gantt.deleteTask()`](api/method/deletetask.md)
- `getTaskById` -> [`gantt.getTask()`](api/method/gettask.md)
- *GanttTaskInfo* 对象的方法替换为：
- `addChildTask` -> [`gantt.addTask()`](api/method/addtask.md)（通过任务对象的 `parent` 设置父任务）


6. **运行时对象**:

dhtmlxGantt 2.0 不再区分项目和任务对象类型。现在，任何任务对象都可以有一个父对象和任意数量的子任务。

- *GanttProject*
- 以前的 `getDuration()`、`getId()`、`getName()`、`getPercentCompleted()` 和 `getStartDate()` 方法，现在改为通过 `gantt.getTask(projectTaskId).propertyName` 访问项目属性。
- *GanttTask*
- 以前的 `getDuration()`、`getId()`、`getName()`、`getParentTaskId()`、`getPercentCompleted()`、`getPredecessorTaskId()` 和 `setDuration()` 方法，现在改为通过 `gantt.getTask(taskId).propertyName` 访问任务属性。
  
获取父/子对象的方法列表:

- [`getTask()`](api/method/gettask.md)
- [`hasChild()`](api/method/haschild.md)
- [`getChildren()`](api/method/getchildren.md)

:::note
父任务的 ID 可通过 `gantt.getTask(task_id).parent` 获取。根元素没有 `parent` 属性。
:::
