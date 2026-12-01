---
sidebar_label: 高级任务表单
title: 高级任务表单
description: "在高级任务表单中配置选项卡、字段、依赖关系编辑和验证。"
---

# 高级任务表单

:::info
此功能仅在 PRO 版本中可用。
:::

高级任务表单支持选项卡、行和列、内置的依赖关系编辑、资源分配以及字段级验证。

## 启用表单

在初始化 Gantt 之前启用 [`task_form` 插件](api/method/plugins.md)。

~~~js
gantt.plugins({ task_form: true });
gantt.init("gantt_here");
~~~

双击任务或调用 [`gantt.showLightbox(id)`](api/method/showlightbox.md) 即可打开表单。将 [`gantt.config.lightbox.advanced`](api/config/lightbox.md) 设置为 `false`，可在启用该插件的同时使用经典 Lightbox。请在表单关闭时更改此设置。

内置布局取决于任务类型。

| 任务类型 | 内置布局 |
| --- | --- |
| 任务 | 常规、前置任务、后继任务、资源和高级 |
| 项目 | 常规和高级，其中工期字段为只读 |
| 里程碑 | 常规、前置任务、后继任务和高级，其中工期字段为单一日期 |

如果某些字段对应的功能不可用，Gantt 会跳过这些字段；没有可渲染字段的选项卡将被省略。

## 完整的默认配置 {#default-configuration}

以下是任务、项目和里程碑的内置布局，插件会自动使用它们。
如果需要替换默认设置并编辑单个字段或选项卡，请复制此配置。
若要从已安装的版本中获取默认布局的全新副本，请使用 `getDefaultSections(type)`。

~~~js
gantt.plugins({ task_form: true });

gantt.config.lightbox.sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                {
                    cols: [
                        { name: "type", type: "typeselect", map_to: "type" },
                        { name: "progress", type: "progress", map_to: "progress" }
                    ]
                },
                { name: "time", type: "duration", map_to: "auto" }
            ]
        },
        {
            name: "predecessors",
            children: [
                { name: "predecessors", type: "predecessors" }
            ]
        },
        {
            name: "successors",
            children: [
                { name: "successors", type: "successors" }
            ]
        },
        {
            name: "resources",
            children: [
                { name: "resources", type: "resource_selector", map_to: "auto" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                {
                    cols: [
                        { name: "work", type: "work" },
                        { name: "scheduling_mode", type: "scheduling_mode" }
                    ]
                },
                { name: "effort_driven", type: "effort_driven" },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                },
                {
                    cols: [
                        { name: "hide_bar", type: "switch", map_to: "hide_bar" },
                        { name: "rollup", type: "switch", map_to: "rollup" }
                    ]
                }
            ]
        }
    ]
};

gantt.config.lightbox.project_sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                { name: "type", type: "typeselect", map_to: "type" },
                { name: "time", type: "duration", readonly: true, map_to: "auto" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                { name: "work", type: "work", readonly: true },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                }
            ]
        }
    ]
};

gantt.config.lightbox.milestone_sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                { name: "type", type: "typeselect", map_to: "type" },
                { name: "time", type: "duration", single_date: true, map_to: "auto" }
            ]
        },
        {
            name: "predecessors",
            children: [
                { name: "predecessors", type: "predecessors" }
            ]
        },
        {
            name: "successors",
            children: [
                { name: "successors", type: "successors" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                },
                {
                    cols: [
                        { name: "hide_bar", type: "switch", map_to: "hide_bar" },
                        { name: "rollup", type: "switch", map_to: "rollup" }
                    ]
                }
            ]
        }
    ]
};

gantt.init("gantt_here");
~~~

## 配置布局 {#layout}

将 [`lightbox.sections`](api/config/lightbox.md) 设置为条目数组可得到单面板表单，设置为 `{ tabs: [...] }` 则得到带选项卡的表单。表单首先使用您为当前任务类型定义的布局，其次使用共享的 `sections` 布局，最后使用该类型的内置布局。如果没有适用的应用布局，自定义任务类型将使用内置的任务布局。若要为某一类型保留单独的布局，请使用 `project_sections`、`milestone_sections` 或 `<type>_sections`。

每个选项卡可以定义 `name` 或 `id`、`label`、`hidden` 和 `children`。使用 `children` 列出各个 section 条目。section 条目可以是：

- 单个字段，例如 `{ name: "ticket", type: "text", map_to: "ticket" }`。
- 并排排列的一组条目，例如 `{ cols: [fieldA, fieldB] }`。
- 垂直堆叠的一组条目，例如 `{ rows: [fieldA, fieldB] }`。

嵌套使用 `cols` 和 `rows` 可组合两个方向的布局。字段或分组的 `width` 可以是以像素为单位的数字、CSS 像素字符串（如 `"120px"`）、占可用行宽的百分比，或占剩余空间的比例值（如 `"2fr"`）。默认值为 `"1fr"`。若要更改字段之间的间距，请设置 `--dhx-gantt-task-form-gutter`。

复制内置布局即可保留其字段并添加自己的字段。以下示例向“常规”选项卡添加了两个字段，并保留了独立的项目和里程碑布局。

~~~js
gantt.plugins({ task_form: true });

const form = gantt.ext.taskForm;
const layout = form.getDefaultSections("task");
const general = layout.tabs.find(tab => tab.name === "general");

if (general?.children) {
    general.children.push({
        cols: [
            { name: "ticket", label: "Ticket", type: "text", map_to: "ticket" },
            { name: "billable", label: "Billable", type: "switch", map_to: "billable", width: "30%" }
        ]
    });
}

gantt.config.lightbox.sections = layout;
gantt.config.lightbox.project_sections = form.getDefaultSections("project");
gantt.config.lightbox.milestone_sections = form.getDefaultSections("milestone");
gantt.init("gantt_here");
~~~

请在打开表单之前设置好布局和功能标志。若要应用之后对布局或已启用功能所做的更改，请重新打开表单。

## 选择字段 {#fields}

普通字段请使用 [Lightbox section 控件](guides/default-edit-form.md#lightboxcontrols)。常用选项包括 `name`、`type`、`map_to`、`label`、`focus` 和 `readonly`（取决于控件是否支持）。表单会读取并保存标记为 `hidden` 的字段，包括位于隐藏选项卡中的字段。不可用的字段在渲染和保存时会被跳过。

| 字段类型 | 值和配置 |
| --- | --- |
| `text` | 单行字符串输入框，可选 `placeholder`。 |
| `switch` | 布尔字段。当任务属性可能未设置时，请使用 `default_value`；使用 `switch_label` 设置开关旁边的文本。 |
| `progress` | 编辑百分比并以小数存储，例如 `0.5` 表示 50%。步进器的范围默认为 0 到 100，步长为 5。 |
| `combo` | 从 `options`（`{ key, label }` 对象）中选择一项。 |
| `stepper` | 编辑数字。支持 `min`、`max` 和 `step`。 |
| `datepicker` | 编辑单个日期并以 `Date` 形式保存。可读取 `Date` 或符合图表数据日期格式的字符串。使用 `format` 设置字段的显示格式。 |
| `calendar` | 选择任务日历。清除该字段将恢复自动选择日历。设置 `options` 可提供自己的选项。默认使用已配置的 [calendar property](api/config/calendar_property.md)。 |
| `resource_selector` | 编辑[资源分配](guides/resource-assignments.md)。 |
| `predecessors`、`successors` | 编辑传入和传出的依赖关系。请参阅[编辑依赖关系](#edit-dependencies)。 |

某些字段类型需要启用相应的功能。

| 类型 | 要求 |
| --- | --- |
| `constraint` | `auto_scheduling` 插件 |
| `calendar` | 至少有一个应用程序日历 |
| `work`、`scheduling_mode`、`effort_driven` | [工作量驱动调度](guides/effort-driven-tasks.md#editing-effort-fields) |
| `auto_scheduling` | 在 Gantt 配置中启用了自动调度 |
| `unscheduled` | 启用了 [`show_unscheduled`](api/config/show_unscheduled.md) |

工作量和调度相关的字段类型默认使用其对应的任务属性。若要编辑单独的应用程序属性，请使用通用控件及其 `map_to` 选项。

### 编辑依赖关系 {#edit-dependencies}

`predecessors` 或 `successors` section 允许用户更改关联任务、依赖类型和延迟。新行默认为完成到开始（finish-to-start）且延迟为零。使用 `link_types` 限制可用的依赖类型 ID，使用 `hide_lag: true` 隐藏输入框并保留现有延迟，或使用 `readonly: true` 仅显示依赖关系而不允许编辑。

~~~js
gantt.config.lightbox.sections = {
    tabs: [
        {
            name: "general",
            children: [{ name: "description", type: "textarea", map_to: "text" }]
        },
        {
            name: "predecessors",
            children: [{ name: "predecessors", type: "predecessors", hide_lag: true }]
        }
    ]
};
~~~

在保存链接的编辑之前，表单会检查经过被编辑任务的循环依赖。如果检查失败，表单保持打开，并在可见且可编辑的链接 section 或表单摘要中显示错误。

## 验证任务 {#validation}

为 `gantt.ext.taskForm` 附加 `onSave` 处理程序。返回 `true` 表示允许保存。若要保持表单打开，请显示错误并返回 `false`。

~~~js
gantt.ext.taskForm.attachEvent("onSave", function (taskId, task) {
    if (task.text?.trim()) {
        gantt.ext.taskForm.setSectionError("description", null);
        return true;
    }

    gantt.ext.taskForm.setActiveTab("general");
    gantt.ext.taskForm.setSectionError("description", "Enter a task name");
    return false;
});
~~~

错误消息显示在可见字段的下方；如果字段没有可见的单元格，则显示在错误摘要中。

## 表单 API {#api}

启用插件后，请使用 `gantt.ext.taskForm` 执行以下操作。

| 方法 | 结果 |
| --- | --- |
| `isOpen()` | 报告高级表单当前是否已为某个任务打开。 |
| `getTabs()` | 为包含可渲染字段的选项卡返回 `{ id, label, hidden }`。这包括标记为隐藏的选项卡，以及其所有可渲染字段均被隐藏的选项卡。 |
| `getActiveTab()`、`setActiveTab(id)` | 读取或设置活动选项卡。getter 可能返回 `null`。setter 会忽略未知或隐藏的选项卡。 |
| `getSectionTab(name)` | 返回某个 section 所在选项卡的 ID，或返回 `null`。 |
| `getControl(name)` | 返回已挂载的控件、原生元素或 section 节点，或返回 `null`。 |
| `setSectionError(name, message)` | 显示并播报错误。传入 `null` 可清除错误。 |
| `getDefaultSections(type?)` | 返回 `"task"`、`"project"` 或 `"milestone"` 布局的全新副本。默认为 `"task"`。 |
| `findSection(sections, name)` | 返回匹配的配置对象，或返回 `null`。可搜索扁平布局和带选项卡的布局，包括嵌套分组和隐藏字段。 |
| `attachEvent(name, handler, settings?)`、`detachEvent(id)`、`checkEvent(name)` | 订阅表单事件、移除订阅，或检查某个事件是否有处理程序。 |

布局辅助方法在表单关闭时也可使用。使用 [`getLightboxSection(name)`](api/method/getlightboxsection.md) 可访问已挂载的 section 状态。运行时，缺失或被跳过的 section 会返回 `null`。

| 表单事件 | 触发时机 |
| --- | --- |
| `onRender(taskId, api)` | 表单打开并填充数据之后，或已打开的表单被重建时。Gantt 同时会触发 [onTaskFormRender](api/event/ontaskformrender.md)。 |
| `onTabChange(tabId, previousTabId)` | 活动选项卡发生变化时。Gantt 同时会触发 [onTaskFormTabChange](api/event/ontaskformtabchange.md)。 |
| `onSave(taskId, task, isNew)` | 保存之前。返回真值以继续。 |
| `onDelete(taskId)` | 删除之前。返回真值以继续。 |
| `onCancel(taskId, isNew)` | 用户取消或按下 Escape 时。 |
| `onHide()` | 表单关闭之后。 |

现有的 Lightbox 方法和事件同样适用于高级表单。

## 本地化表单

设置选项卡的 `label`，或定义 `gantt.locale.labels.tab_<id>`。设置字段的 `label`，或定义 `gantt.locale.labels.section_<name>`。依赖关系编辑使用 `task_form_*` 标签。calendar 字段使用 `calendar_none` 作为继承日历选项。

键盘导航时，焦点按配置的顺序在字段间移动。按 Escape 可关闭表单，并将焦点返回到触发表单的控件。

## 与框架封装一起使用

在挂载之前，可使用 `@dhx/gantt` 或您的封装包中名为 `getDefaultTaskFormSections(type?)` 的导出来构建默认布局。这些封装还提供表单状态、验证回调和 API 辅助方法。请参阅 [React hook](integrations/react/configuration-props.md#advanced-task-form)、[Vue composable](integrations/vue/configuration-props.md#advanced-task-form) 或 [Angular service](integrations/angular/configuration-props.md#advanced-task-form)。

高级表单示例位于付费包的示例中，路径为 `samples/05_lightbox/16_advanced_task_form.html`。
