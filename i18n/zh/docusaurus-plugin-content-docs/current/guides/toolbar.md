---
sidebar_label: 工具栏
title: 工具栏
description: "添加并自定义内置的 Gantt 工具栏。"
---

# 工具栏

使用工具栏可将常用的 Gantt 操作和您自己的控件放置在图表上方。

## 添加工具栏 {#add-a-toolbar}

在初始化 Gantt 之前启用 [toolbar 插件](api/method/plugins.md)。

~~~js
gantt.plugins({ toolbar: true });
gantt.init("gantt_here");
~~~

Gantt 会在图表上方添加一行。若要选择其他位置，请在[布局](guides/layout-config.md)中包含一个 `view: "toolbar"` 单元格。将 [`gantt.config.toolbar`](api/config/toolbar.md) 设置为项目数组，或设置为包含 `items` 和可选 `css` 类的对象。省略该设置或将其设置为 `true` 即使用默认预设。设置为 `false` 则不显示默认的工具栏行。

例如，在初始化 Gantt 之前，将工具栏移到当前布局的下方：

~~~js
const chartLayout = gantt.config.layout;
gantt.config.layout = {
    rows: [chartLayout, { view: "toolbar", id: "toolbar", height: 44 }]
};
~~~

## 内置项目

默认预设按以下顺序列出项目：

~~~js
[
    "add_task", "|", "undo", "redo", "|",
    "zoom_in", "zoom_out", "zoom_level", "|",
    "critical_path", "expand_all", "collapse_all", "spacer", "theme", "fullscreen"
]
~~~

| 项目 | 操作或要求 |
| --- | --- |
| `add_task` | 打开新任务的编辑器。在只读模式下隐藏。 |
| `undo`, `redo` | 撤销或重做更改。需要 [undo 插件](guides/undo-redo.md)。 |
| `zoom_in`, `zoom_out`, `zoom_level` | 更改时间刻度。需要[已配置的缩放级别](guides/zoom.md)。 |
| `critical_path` | 切换关键路径高亮显示。需要 [critical path 插件](guides/critical-path.md)。 |
| `expand_all`, `collapse_all` | 展开或折叠所有分支。 |
| `theme` | 切换[皮肤](guides/skins.md)。请参阅[主题选择器](#theme-selector)。 |
| `fullscreen` | 切换[全屏模式](guides/fullscreen-mode.md)。需要 `fullscreen` 插件。 |
| `today` | 滚动到当前日期。需要时请显式添加。 |
| `"\|"`, `separator`, `spacer` | 添加分隔线或弹性空隙。 |

toolbar 插件在 Community 版和 PRO 版中均可使用。每个内置操作遵循其所属功能的可用性。例如，Undo、Redo 和 Critical Path 需要 PRO 版。Gantt 会隐藏其要求未满足的项目。

付费包中的 `samples/02_extensions/31_toolbar.html` 包含 **Built-in toolbar** 示例。

## 配置项目

对内置项目使用字符串。若要在保留其操作的同时自定义其外观，请使用具有相同 `id` 的对象。

~~~js
gantt.plugins({ toolbar: true, undo: true });
gantt.config.toolbar = {
    css: "project-toolbar",
    items: [
        "add_task",
        { id: "undo", label: "Undo change", icon: null },
        "spacer",
        { id: "theme", comp: "menu" }
    ]
};
~~~

| 项目属性 | 用途 |
| --- | --- |
| `id` | 在事件和运行时调用中标识该项目的字符串或数字。 |
| `comp` | `button`、`toggle`、`menu`、`combo`、`segmented`、`text`、`stepper`、`datepicker`、`label`、`separator` 或 `spacer`。自定义项目省略该属性时，Gantt 会根据 `items` 推断为 `menu`，根据 `options` 推断为 `combo`，否则使用 `button`。 |
| `label`, `tooltip`, `icon`, `variant` | 标题、提示、图标 CSS 类和按钮样式。可用的样式变体有 `primary`、`outline`、`danger` 和 `link`。独立的 `comp: "label"` 显示静态文本。 |
| `items`, `options` | 菜单项，或用于 combo 或 segmented 控件的由 `{ key, label, icon? }` 选项组成的数组。 |
| `value`, `pressed`, `placeholder` | 字段的初始值、开关的初始状态或输入框的占位符。 |
| `width`, `ariaLabel` | 输入框宽度（像素）以及 combo、text、stepper 和 datepicker 项目的可访问名称。省略 `width` 则使用紧凑的默认值。可见的输入框 `label` 会与该输入框关联。当工具栏使用共享的可见标题时，请使用 `ariaLabel` 为每个字段提供特定的名称。 |
| `config` | 传递给输入控件的选项，例如 stepper 的 `min`、`max` 和 `step`。 |
| `disabled`, `hidden` | 禁用或隐藏该项目。 |
| `overflow` | 在窄工具栏上该项目的位置：`"auto"`（默认）、`"never"` 或 `"always"`。请参阅[窄屏幕](guides/toolbar.md#narrow-screens)。 |

~~~js
gantt.config.toolbar = [
    { comp: "label", label: "Displayed date range" },
    { id: "start", comp: "datepicker", ariaLabel: "Start date", width: 132 },
    { id: "end", comp: "datepicker", ariaLabel: "End date", width: 132 },
    { id: "refresh", label: "Refresh chart" }
];

gantt.attachEvent("onToolbarItemClick", function (id) {
    if (id === "refresh") gantt.render();
    return true;
});

gantt.attachEvent("onToolbarItemChange", function (id, value) {
    if (id === "start" && value instanceof Date) gantt.showDate(value);
    return true;
});
~~~

通过 Gantt 配置工具栏时，请将处理程序添加到 [onToolbarItemClick](api/event/ontoolbaritemclick.md) 和 [onToolbarItemChange](api/event/ontoolbaritemchange.md)。这些事件在内置操作之前触发。返回 `false` 可取消该操作。点击菜单时会报告所选叶子项的 ID。

### 主题选择器 {#theme-selector}

theme 项目默认使用开关。它在第一个常规浅色选项和深色选项之间切换。设置 `comp: "menu"` 或 `comp: "segmented"` 可显示完整列表。默认列表包含 Terrace、Dark、Contrast White、Contrast Black 和 Auto。Auto 跟随操作系统当前的颜色偏好。

~~~js
gantt.config.toolbar = [
    "add_task",
    "spacer",
    { id: "theme", comp: "menu", remember: true }
];
~~~

使用 `themes` 提供由 `{ id, label?, mode?, contrast?, icon? }` 选项组成的数组。请使用带连字符的皮肤 ID，例如 `contrast-black`，并将 mode 设置为 `"light"`、`"dark"` 或 `"auto"`。设置 `remember: true` 后，Gantt 会将所选内容存储在 `localStorage["gantt_theme"]` 中。若要在启动时恢复它，请在初始化 Gantt 之前应用已存储的皮肤。工具栏的选中状态会跟随通过该项目所做的选择。外部调用 `setSkin()` 可能会更改图表，但不会更新该项目。

## 窄屏幕 {#narrow-screens}

工具栏在窄屏幕上依然可用。默认情况下，它保持为一行，放不下的项目会移入 **More** 菜单按钮。可在 [`gantt.config.toolbar`](api/config/toolbar.md) 中设置 `overflow` 来选择其他行为。

| 模式 | 行为 |
| --- | --- |
| `"menu"`（默认） | 工具栏保持为一行。放不下的项目从末尾开始移入 "More" 菜单按钮。 |
| `"collapse"` | 所有未固定的项目始终位于一个汉堡菜单按钮中。 |
| `"wrap"` | 项目换行到更多行，工具栏行随之增高。 |

使用 `"menu"` 时，可将 `collapseWidth` 设置为以 CSS px 为单位的宽度。当工具栏窄于该值时，除固定项目外的所有项目都会进入一个汉堡菜单按钮。该宽度是工具栏自身的宽度，而不是视口宽度。`collapseWidth` 默认未设置。

每个项目都有自己的 `overflow` 属性，用于控制该项目的位置：

| 项目 `overflow` | 行为 |
| --- | --- |
| `"auto"`（默认） | 该项目可以移入菜单。 |
| `"never"` | 该项目被固定，始终保留在行内。 |
| `"always"` | 该项目仅显示在菜单中。 |

固定的项目（`overflow: "never"`）保留在行内。移入菜单的项目在菜单中保持其顺序。若要在运行时更改项目，请调用 `updateItem`：

~~~js
gantt.ext.toolbar.updateItem("critical_path", { overflow: "always" });
~~~

下面的示例将 "New task" 按钮保留在行内。宽度低于 480 px 时，其他项目进入一个菜单。

~~~js
gantt.plugins({ toolbar: true, undo: true, critical_path: true });
gantt.config.toolbar = {
    collapseWidth: 480,
    items: [
        { id: "add_task", overflow: "never" }, "|",
        "undo", "redo", "|",
        "zoom_in", "zoom_out", "zoom_level", "|",
        "critical_path", "expand_all", "collapse_all",
        "spacer", "theme", "fullscreen"
    ]
};
gantt.init("gantt_here");
~~~

项目在菜单中的显示方式如下：

- 按钮变为菜单项。
- 开关变为可勾选的项目。
- 菜单、缩放控件和主题控件变为子菜单。
- Segmented 控件和 combo 变为子菜单，并勾选当前选择。
- Text、stepper 和 datepicker 字段从菜单中以弹出窗口的形式打开。

`comp: "label"` 标题用于标注紧随其后的项目。当该项目位于菜单中时，标题会被隐藏，并且标题绝不会列在菜单中。位于带有 `hidden: true` 的项目旁边的标题仍会显示。

菜单按钮及其菜单共用一个可访问名称：汉堡菜单为 "Menu"，其他情况为 "More"。菜单按钮是一个键盘停靠点。按 Enter 或 Space 打开菜单，按 ArrowDown 移至第一项。Escape 会关闭菜单并将焦点返回到菜单按钮。菜单中的项目会触发与行内项目相同的 `onToolbarItemClick` 和 `onToolbarItemChange` 事件。返回 `false` 同样会取消操作。

## 更改已挂载的工具栏

工具栏挂载后，请使用 `gantt.ext.toolbar`。

| 方法 | 作用 |
| --- | --- |
| `setItems(items)` | 替换显示的项目。 |
| `updateItem(id, patch)` | 更新项目属性，例如 `width`、`ariaLabel` 或 `disabled`。 |
| `getItem(id)` | 返回该项目或 `null`。 |
| `getValue(id)`, `setValue(id, value)` | 读取或设置控件的值。 |
| `show()`, `hide()` | 显示或隐藏工具栏布局单元格。 |
| `refresh()` | 重新从 `gantt.config.toolbar` 读取项目列表。 |
| `getToolbar()` | 返回已挂载的工具栏小部件或 `null`。 |

~~~js
gantt.ext.toolbar.updateItem("end", { width: 160, ariaLabel: "Finish date" });
gantt.ext.toolbar.updateItem("refresh", { disabled: true });
~~~

### 在图表之外挂载工具栏

当工具栏属于应用程序的页眉或其他容器时，请使用独立的 `Toolbar` 导出。将 Gantt 实例传递给构造函数。独立项目可以直接定义 `onClick` 或 `onChange`。

~~~js
import { gantt, Toolbar } from "@dhx/gantt";

const toolbar = new Toolbar({
    gantt,
    items: [
        "add_task",
        { id: "refresh", label: "Refresh chart", onClick: () => gantt.render() }
    ]
});
toolbar.mount(document.getElementById("app-header"));
~~~

独立小部件还提供 `getControl(id)` 用于访问已挂载的输入框，以及上文所示的项目和值方法。

## 键盘与样式

如果在工具栏挂载时已启用[键盘导航](guides/keyboard-navigation.md)，则 Tab 键进入工具栏，方向键在其已启用的项目之间移动。Home 和 End 键移至第一个和最后一个项目。关闭 Gantt 键盘导航时，Tab 和 Shift+Tab 按浏览器的常规 Tab 顺序到达每个已启用的项目。在菜单内，使用方向键导航，按 Escape 关闭菜单。

`css` 选项会向 `.dhx_ui_toolbar` 元素添加一个类。若要更改工具栏的高度、颜色或 segmented 控件的轨道，请参阅[工具栏主题变量](guides/custom-skins.md#toolbar-theme-variables)。选中的 segmented 选项显示为凸起的芯片。带标签的开关显示带滑块的开关样式，在从右到左的容器中滑块会镜像。默认情况下，工具栏保持为一行，并将放不下的项目移入菜单。设置 `overflow: "wrap"` 可让项目换行。请参阅[窄屏幕](guides/toolbar.md#narrow-screens)。

使用 `ui_toolbar_label`、`ui_toolbar_add_task`、`ui_toolbar_more`、`ui_toolbar_menu` 和 `ui_theme_*` 等本地化标签来自定义内置文本。请参阅[本地化](guides/localization.md)。
