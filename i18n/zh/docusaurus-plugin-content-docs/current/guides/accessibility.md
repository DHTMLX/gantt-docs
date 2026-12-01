---
title: "无障碍"
sidebar_label: "无障碍"
description: "在 DHTMLX Gantt 中配置键盘导航、屏幕阅读器支持、对比度和非颜色提示。"
---

# 无障碍

DHTMLX Gantt 旨在让所有人都能使用，包括依赖键盘、屏幕阅读器、屏幕放大或高对比度显示模式的用户。

:::info 目标合规性
DHTMLX Gantt 的目标是达到 **WCAG 2.2 AA 级**。无障碍合规性报告（Accessibility Conformance Report）描述了所评估的配置，以及 WCAG 2.2、Section 508 和 EN 301 549 的适用标准。

我们提供了逐条标准的详细 **无障碍合规性报告（VPAT® 2.5）**：
[无障碍合规性报告](guides/accessibility-conformance-report.md)。
:::

## 概览

| 领域 | 支持情况 |
|---|---|
| 键盘操作 | 通过 `keyboard_navigation` 插件提供内置快捷键 |
| WAI-ARIA 语义 | 内置（`grid` / `treegrid` 模型），默认启用 |
| 屏幕阅读器 | 有关已测试的屏幕阅读器和浏览器，请参见合规性报告 |
| 视觉无障碍 | 专用高对比度主题、增强对比度选项以及非颜色提示 |
| 文本缩放 / 放大 | 有关已评估的缩放和文本间距设置，请参见合规性报告 |
| 自定义 | 通过公共 API 更改每一条屏幕阅读器描述并播报动态变化 |
| 标准 | WCAG 2.2 AA、Section 508、EN 301 549 |

使用本页可对照您自己的无障碍检查清单验证该组件，并了解如何配置 Gantt 以进行无障碍部署。若要亲自体验，请参见在线
[无障碍示例](https://docs.dhtmlx.com/gantt/samples/01_initialization/22_accessibility.html)。

## 范围

本指南涵盖 Gantt 组件本身：**数据网格 / 树**、带有任务条和依赖链接的**时间线**、**时间刻度表头**、**资源面板**以及
**灯箱**（任务编辑器）。与任何可嵌入的组件一样，最终页面的无障碍程度还取决于宿主应用程序（请参见[宿主页面的责任](#hostpageresponsibilities)）。

## 设置无障碍 Gantt {#recommendedconfiguration}

ARIA 输出默认开启。请启用键盘导航，选择一个对比度选项，并启用非颜色提示。此示例使用默认的 Terrace 皮肤。请结合您应用程序的控件、模板和样式评估最终页面。

~~~js
gantt.plugins({ keyboard_navigation: true });

gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;

gantt.init("gantt_here");
~~~

### 用于键盘链接管理的网格设置 {#gridsetup}

为了获得最完整的键盘和屏幕阅读器体验，请设置任务网格，使依赖链接无需鼠标即可读取和创建：

- 启用**内联编辑**，以便可以通过键盘编辑网格单元格（请参见
  [内联编辑](guides/inline-editing.md)）。
- 添加 **`predecessors`** 列，也可以选择添加 **`successors`** 列。这些列会自动获得默认模板和内联编辑器：屏幕阅读器会将依赖关系作为文本读出（例如
  *"Predecessors: Office facing finish-to-start"*），用户可以在单元格中输入相关任务的编码来创建或更改链接，这是拖动链接箭头的键盘替代方式，无需拖动
  （WCAG 2.5.7 拖动动作）。

默认编辑器为 `predecessor` 和 `successor`。自定义模板或编辑器会覆盖其对应的默认设置。将 `template: null` 或 `editor: null` 设置为关闭相应的默认设置。详细信息请参见
[指定列](guides/specifying-columns.md#dependencycolumns)。

~~~js
gantt.config.columns = [
    { name: "text", label: "Task name", tree: true, width: 200, resize: true },
    { name: "start_date", label: "Start", align: "center", width: 100, resize: true },
    { name: "duration", label: "Duration", align: "center", width: 70, resize: true },
    { name: "predecessors", label: "Predecessors", width: 120, align: "left", resize: true },
    { name: "successors", label: "Successors", width: 120, align: "left", resize: true },
    { name: "add", width: 44 }
];
~~~

下面的各节将详细介绍每项功能。

## WAI-ARIA 属性 {#wai-aria-attributes}

DHTMLX Gantt 提供 WAI-ARIA 支持，这意味着在组件标记中使用特殊属性。这些额外的属性可以使组件对屏幕阅读器更易识别。您可以在
[WAI-ARIA 官方规范](https://www.w3.org/WAI/standards-guidelines/aria/) 中找到更多信息。

该组件向辅助技术呈现为一个交互式的行树，并与任务条时间线相互对应。语义按组件的各个结构部分分别应用，因此每个部分都会以正确的角色和状态被播报。

### 数据网格 / 树行

| 元素 | 角色 / 属性 | 用途 |
|---|---|---|
| 任务网格 | `role="treegrid"` 以及 `aria-rowcount` / `aria-colcount` | 整个网格 |
| `.gantt_row` | `role="row"` + `aria-label` | 任务行，附带朗读摘要（类型、名称、日期、工期、进度） |
| `.gantt_row` | `aria-level` | 任务在层级结构中的深度 |
| `.gantt_row` | `aria-expanded` | 含有子项的分支的展开/折叠状态 |
| `.gantt_row` | `aria-selected` | 行的选中状态 |
| `.gantt_row` | `aria-posinset` / `aria-setsize` | 行在其层级中的位置 |
| `.gantt_grid_head_cell` | `role="columnheader"` + `aria-label` | 网格列标题及其名称 |

### 时间线和资源面板

| 元素 | 角色 / 属性 | 用途 |
|---|---|---|
| `.gantt_task_line` | `role="img"` + `aria-label` | 任务条，附带描述性标签 |
| `.gantt_scale_cell` | `role="columnheader"` | 时间刻度表头单元格 |
| 资源单元格 | `role="grid"` / `row` / `gridcell` | 资源负载以文本形式呈现（例如 "John: 5 of 8 hours on 21 Apr"），而不是通过条形高度或颜色 |

### 灯箱（任务编辑器）

灯箱以模态对话框的形式打开（`role="dialog"`，`aria-modal="true"`）。对话框打开时焦点会移入其中，打开期间焦点保持在对话框内（焦点陷阱），关闭时焦点返回到触发它的任务，因此键盘和屏幕阅读器用户不会丢失自己的位置。

### 启用 / 禁用 ARIA 输出

ARIA 输出由一个总开关控制，并且**默认开启**：

~~~js
gantt.config.accessibility.aria = true;
gantt.config.accessibility.announcements = true;
gantt.config.accessibility.grid_semantics = true;
~~~

这三个标志默认均为 `true`。有关每项设置的作用，请参见[无障碍配置参考](api/config/accessibility.md)。

:::note
为了向后兼容，仍然支持旧版的 [wai_aria_attributes](api/config/wai_aria_attributes.md) 配置。如果您显式设置了它，则它优先于 `accessibility.aria`；否则由 `accessibility.aria` 决定。您可以随时通过 `gantt.ext.accessibility.isEnabled()` 检查最终生效的状态。
:::

## 屏幕阅读器支持

有关测试中使用的屏幕阅读器、浏览器和平台，请参见[无障碍合规性报告](guides/accessibility-conformance-report.md)中的评估方法。

默认情况下，屏幕阅读器会将任务读作**类型 + 名称 + 日期 + 工期 + 进度**，例如
*"Task: Interior office, Start date: 3 Apr, End date: 11 Apr, Duration: 7, 60% complete"*。里程碑是单个时间点，因此读出的内容较短：*"Milestone: Release, Start date: 15 Apr"*。层级结构通过 `aria-level` 和 `aria-expanded` 呈现，选中状态通过 `aria-selected` 呈现，因此无需依赖视觉即可了解项目的结构和状态。

### 自定义屏幕阅读器播报的内容 {#customizing-what-screen-readers-announce}

公共的 `gantt.ext.accessibility` API 允许您更改每一条屏幕阅读器描述。每个标签都是一个函数，接收一个项目并返回纯文本（HTML 会被去除，引号会被自动转义）；您只需覆盖想要更改的部分。

| 标签 | 接收 | 描述 |
|---|---|---|
| `labels.taskBar(task)` | 任务 | 时间线上的任务条 |
| `labels.taskRow(task)` | 任务 | 网格中的行 |
| `labels.link(link)` | 链接 | 依赖箭头 |
| `labels.timelineCell(date, scale, precomputedText?)` | 日期、刻度和可选的显示文本 | 时间刻度的表头单元格 |
| `labels.resourceCell(resource, date, value)` | 资源、日期和 `{ used, capacity? }` | 资源面板中的单元格 |
| `labels.resourceRow(resource)` | 资源 | 资源网格中的行 |
| `labels.gridCell(column, textValue, task)` | 列、单元格文本、任务 | 任务网格中的单元格（JavaScript） |

直方图单元格的标签中可以包含容量。负载矩阵单元格提供已用小时数，而没有正容量的直方图单元格使用同样的仅小时数措辞。默认的任务网格单元格标签会在 `predecessors` 和 `successors` 列中按任务名称、链接类型和滞后来描述依赖关系，即使显示的值由自定义模板提供也是如此。

~~~js
// Describe a task row for a medical schedule
gantt.ext.accessibility.labels.taskRow = (task) =>
    `Appointment: ${task.text}, ${task.duration} days, ${Math.round(task.progress * 100)}% complete`;

// A simpler bar description
gantt.ext.accessibility.labels.taskBar = (task) => task.text;
~~~

:::note
标签函数会在渲染期间生成写入 HTML `aria-label` 属性的文本。如果您在 `gantt.init()` **之后**替换标签，请随后调用 `gantt.render()`，以便更改能够传达给屏幕阅读器。如果在 `gantt.init()` **之前**设置，则无需额外调用。
:::

### 播报动态变化

对于*发生*的事件且没有可供标注的固定元素的情况（例如拖动结果、重新排序、保存成功/失败状态），请使用 `announce()`。它会将文本写入一个视觉上隐藏的 ARIA 实时区域，由屏幕阅读器朗读出来：

~~~js
gantt.ext.accessibility.announce("Task moved to 21 Jul - 25 Jul");
gantt.ext.accessibility.announce("Saving failed", { assertive: true }); // interrupts current speech
~~~

默认情况下，消息为**礼貌**模式（屏幕阅读器会先读完当前语句）；`{ assertive: true }` 会打断当前朗读，应仅用于时间紧迫的消息。Gantt 已经开箱即用地为您播报两类内容：**拖动结果**（移动 / 调整大小 / 进度会朗读任务更新后的行描述）和**排序方向**（点击网格列标题会朗读
*"&lt;column&gt;, sorted ascending/descending"*）。

### 可翻译的屏幕阅读器名称 {#translatable-screen-reader-names}

静态的屏幕阅读器名称存放在语言包中，因此会与界面的其余部分一起翻译。可以像覆盖其他语言包标签一样覆盖它们：

~~~js
gantt.locale.labels.aria_grid = "Project tasks";
~~~

相关键包括 `aria_task_duration`、`aria_task_progress`、`aria_grid`、`aria_sort_ascending` /
`aria_sort_descending`、`aria_resource_load`、`aria_toggle_row`，以及 `aria_link_*` 链接类型名称。所有这些键在每个内置语言包中都已提供翻译。

## 键盘导航

使用 [gantt.plugins](api/method/plugins.md) 方法启用键盘导航：

~~~js
gantt.plugins({ keyboard_navigation: true });

// optional: navigate individual grid cells instead of whole rows
gantt.config.keyboard_navigation_cells = true;
~~~

`Tab` 会遵循布局中可获得焦点的视图和控件。方向键以及 `Home` / `End` 在当前获得焦点的视图内移动。[键盘导航指南](guides/keyboard-navigation.md)涵盖了资源面板、拆分网格和资源分配。常用的任务网格快捷键包括：

| 按键 | 操作 |
|---|---|
| `↑` / `↓` | 移至上一个 / 下一个任务 |
| `Page Up` / `Page Down` | 跳至第一个 / 最后一个任务 |
| `Space` | 选中 / 取消选中任务 |
| `Ctrl` + `←` / `→` | 折叠 / 展开分支 |
| `Enter` | 打开灯箱（编辑任务） |
| `Ctrl` + `Enter` | 添加任务 |
| `Delete` | 删除任务 |

无需鼠标即可通过灯箱（使用 `Enter` 打开）编辑任务的**日期和工期**，灯箱提供完全可通过键盘操作的日期和工期控件。可以使用 `gantt.ext.keyboardNavigation.addShortcut(...)` 添加自定义的就地快捷键（例如，沿时间线微调选中的任务条）。

完整的快捷键参考、焦点行为、作用域以及自定义快捷键 API 在
[键盘导航](guides/keyboard-navigation.md) 文章中进行了说明。

## 低视力与颜色

### 高对比度主题 {#highcontrastthemes}

DHTMLX Gantt 支持使用对比鲜明颜色的主题，使界面更加清晰、易于辨认。它们对具有特定视觉需求的用户很有帮助。

有两种专用的高对比度皮肤：

- 黑色对比度皮肤

![contrast_black_skin](/img/contrast_black_skin.png)

~~~html
<link rel="stylesheet" href="../../codebase/dhtmlxgantt_contrast_black.css"
    type="text/css" media="screen" title="no title" charset="utf-8">
~~~

[High contrast theme - Black](https://docs.dhtmlx.com/gantt/samples/06_skins/07_high_contrast_black.html)

- 白色对比度皮肤

![contrast_white_skin](/img/contrast_white_skin.png)

~~~html
<link rel="stylesheet" href="../../codebase/dhtmlxgantt_contrast_white.css"
    type="text/css" media="screen" title="no title" charset="utf-8">
~~~

[High contrast theme - White](https://docs.dhtmlx.com/gantt/samples/06_skins/08_high_contrast_white.html)

合规性报告在对最小文本对比度的评估中包含了内置的**深色**主题。有关如何切换主题，请参见[皮肤](guides/skins.md)。

### 增强对比度和色盲提示

您可以提高默认浅色皮肤中的文本对比度，并为特定状态添加视觉提示：

~~~js
gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;
~~~

- **`increase_contrast`**（默认关闭）会提高 Terrace 皮肤中的文本对比度，以满足 WCAG 2.2 标准 1.4.3。
- **`colorblind_friendly`**（默认关闭）会添加非颜色提示：进度边界处的线条、项目条上的斜线填充、关键任务的轮廓/阴影，以及过度分配的资源单元格上的斜线填充。

两者都会在下一次 `gantt.render()` 时生效。

若要为周末或非工作时间添加自定义的非颜色提示，请通过 `timeline_cell_class` 添加一个类，并在您的应用程序中为其设置样式。请参见[高亮时间段](guides/highlighting-time-slots.md)。

### 其他低视力支持

- **状态和层级。** 文本标签、ARIA 状态和内置的非颜色提示会传达这些信息。
- **缩放和重排。** 页面放大到 400% 时，网格/时间线布局仍可操作。
- **文本间距。** 应用 WCAG 文本间距覆盖样式不会使网格单元格或任务条中的文本被裁剪或重叠。
- **可见焦点。** 获得焦点的行、单元格或任务条会显示持续的 2px 焦点指示器；在 `forced-colors: active`（Windows 高对比度模式）下仍然可见。

## 宿主页面的责任 {#hostpageresponsibilities}

一些无障碍要求存在于页面级别，而不是组件内部。要使您的页面完全达到 WCAG 2.2 AA，请确保宿主文档：

- 设置文档语言，例如 `<html lang="en">`；
- 提供页面 `<h1>`，并将 Gantt 包裹在适当的地标中（例如 `<main>`）；
- 当同一页面上有多个组件时，为 Gantt 容器提供可访问名称。

## 测试和方法

无障碍会被持续验证：

1. 使用 [axe-core](https://github.com/dequelabs/axe-core) 对具有代表性的示例进行**自动化测试**：基本初始化、高对比度皮肤、灯箱、键盘导航和资源面板。
2. **手动测试**：键盘走查和屏幕阅读器测试，记录在合规性报告中。
3. **合规性报告**：结果公开发布在
   [无障碍合规性报告](guides/accessibility-conformance-report.md)中。

## 资源

- [无障碍合规性报告（VPAT 2.5）](guides/accessibility-conformance-report.md)
- [无障碍示例（在线）](https://docs.dhtmlx.com/gantt/samples/01_initialization/22_accessibility.html)
- [键盘导航](guides/keyboard-navigation.md)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA Authoring Practices: Grid / Treegrid](https://www.w3.org/WAI/ARIA/apg/patterns/)
