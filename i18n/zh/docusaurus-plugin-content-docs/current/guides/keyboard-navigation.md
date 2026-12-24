---
title: "键盘导航"
sidebar_label: "键盘导航"
---

# 键盘导航

您可以通过按键或按键组合来访问甘特图及其元素。本篇文章将为您提供关于甘特图键盘导航的特殊性所需的所有信息，包括焦点行为、内置快捷键的使用以及创建自定义快捷键。

## 启用该功能

为了在甘特图中使用键盘导航，需要使用 [gantt.plugins](api/method/plugins.md) 方法启用 **keyboard_navigation** 插件。

~~~js
gantt.plugins({
    keyboard_navigation: true
});
~~~

对 **gantt.ext.keyboardNavigation** 对象的 API 如文中 [键盘导航扩展](guides/keynav-ext.md) 所示。

可用的键盘导航有两种变体：

- 按任务行导航

要启用它，请将 [keyboard_navigation](api/config/keyboard_navigation.md) 属性设置为 *true*。

- 按任务单元格导航

要使用此导航类型，请将 [keyboard_navigation_cells](api/config/keyboard_navigation_cells.md) 属性设置为 *true*。

## Focus 行为在键盘导航过程中 {#jianpandaohangzhongdejiaodianxingwei}

### 甘特图上的焦点 {#focus-on-gantt}

按 **Tab** 键可按布局顺序到达可获得焦点的视图和控件。例如，布局可以先放置任务网格，其后依次为自定义控件、资源网格和资源时间线。
在 Gantt 内部的最后一个停靠点之后，Tab 会移动到页面上的下一个元素。使用 **Shift+Tab** 可反向移动。

### 资源面板

Tab 会分别到达资源网格和资源时间线。Gantt 会跳过没有可聚焦内容的视图。

- 使用箭头键以及 **Home** 或 **End** 在资源网格的行之间或资源时间线的单元格之间移动。将 `keyboard_navigation_cells` 设置为 `true` 可在资源网格的各个单元格之间移动。
- 在资源网格中，**Ctrl+Left Arrow** 折叠分组，**Ctrl+Right Arrow** 展开分组。

### 拆分的网格视图

当多个网格视图共享同一个 store 时，单元格导航遵循连续的列顺序。
Left 和 Right Arrow 可以从一个面板跨到下一个面板，Home 和 End 会跳到所有面板中的第一列和最后一列。在网格单元格或表头单元格上，Tab 和 Shift+Tab 可以跳到相邻面板的第一列或最后一列。

### 工具栏和上下文菜单

当[工具栏](guides/toolbar.md)挂载时若键盘导航处于激活状态，Tab 会通过单个停靠点进入工具栏。使用 Left 和 Right Arrow、Home 和 End 在其控件之间移动。
键盘导航关闭时，Tab 和 Shift+Tab 遵循已启用控件的原生顺序。

在打开的[上下文菜单](guides/context-menu.md)中，使用箭头键在菜单项之间移动，按 Enter 激活菜单项，按 Escape 关闭菜单。若已配置，请使用应用程序的键盘命令打开菜单。

### 模态窗口上的焦点

当模态窗口（灯箱、确认窗口）打开时，焦点从甘特图移到该窗口，导航在其中就像在一个简单表单中一样进行。窗口关闭后，焦点返回到甘特图。

要将焦点返回到甘特图，需要使用 [focus](api/method/focus.md) 方法。当甘特图再次获得焦点时，它会将焦点放在内部的活动元素上，或放在第一行，或放在最近选择的元素上。

模态窗口中的默认导航操作如下：

- *Enter* - 确认并关闭
- *Escape* - 关闭且不进行任何更改

如果焦点设置在表单中的某个按钮上，按下 *Space* 或 *Enter* 将调用焦点所在按钮的点击事件，而不是执行该动作。

#### 经典灯箱中的资源分配

在丰富的资源选择器中，Tab 依次经过 **Add Assignment**、可编辑单元格和 **Delete**。使用 Enter 或 Space 激活获得焦点的按钮。Delete 会打开确认对话框。
在分配网格中，**Ctrl+Enter** 或 **Cmd+Enter** 会将焦点移到 **Save**。从 Save 按 Shift+Tab 可到达 Cancel。为 Start、End 和 Duration 列配置编辑器后，这些列即可编辑。请参阅[资源分配](guides/resource-assignments.md)。

:::note
当焦点设置在网格单元格/行上时，如果点击甘特图内部的自定义 HTML 元素，焦点将返回到该网格单元格/行。

从 v7.1.13 起，您可以为自定义元素添加 *'no_keyboard_navigation'* 类，使焦点不再恢复到网格单元格/行上。
:::

## 快捷键作用域 {#scopes}

一个按键触发的动作取决于上下文。这意味着不同的动作可以附加到不同的元素（作用域）。甘特图中有以下上下文元素（作用域）：

- **"gantt"** - 整个甘特图
- **"taskRow"** - 含任务的一行
- **"taskCell"** - 含任务的那一行的一个单元格
- **"headerCell"** - 表头的一个单元格

如果同一快捷键被附加到多个作用域，触发的将是更具体的快捷键。也就是说，如果同一个快捷键同时附加到甘特图和其某个元素，附加到该元素的快捷键将先于附加到整个甘特图的快捷键被调用。

### 新增快捷键

要创建一个新的键盘快捷键，需要使用 [addShortcut](api/method/addshortcut.md) 方法并向其传递三个参数：

- **shortcut** - (*string*) 新的快捷键或按键组合名称
- **handler** - (*function*) 在调用快捷键时将被执行的处理函数
- **scope** - (*string*) 可选，附加处理函数的上下文元素名称；默认值为 "gantt"

~~~js
gantt.addShortcut("shift+w", function(e){ 
    var task = gantt.locate(e); 
    if(task) 
        gantt.showQuickInfo(task)
},"taskRow");
~~~

### 移除快捷键

要从某个作用域中移除快捷键，需要使用 [removeShortcut](api/method/removeshortcut.md) 方法。该方法接收两个参数：

- **shortcut** - (*string*) 快捷键名称或按键组合
- **scope** - (*string*) 附加该快捷键的上下文元素名称

~~~js
gantt.removeShortcut("shift+w","taskRow");
~~~

### 获取快捷键处理函数

可以使用 [getShortcutHandler](api/method/getshortcuthandler.md) 方法获取快捷键的处理函数。它接收两个参数：

- **shortcut** - (*string*) 快捷键名称或按键组合
- **scope** - (*string*) 附加该快捷键的上下文元素名称

~~~js
var shortcut_handler = gantt.getShortcutHandler("shift+w","taskRow");
~~~

该方法返回一个函数，表示快捷键调用时的处理程序。

## 快捷键语法 {#shortcutsyntax}

一个键盘快捷键可以由以下按键或按键组合组成：

- 修饰键 + 字符键（"ctrl+a"）
- 修饰键 + 非字符键（"ctrl+space"）
- 字符键（"a"）
- 非字符键（"space"）

一个动作可以有多个按键组合。在这种情况下，所有组合用逗号分隔： "ctrl+a, ctrl+space"。

### 支持在快捷键中使用的按键列表

- 修饰键：**shift**、**alt**、**ctrl**、**meta**；
- 非字符键：**backspace**、**tab**、**enter**、**esc**、**space**、**up**、**down**、**left**、**right**、**home**、**end**、**pageup**、**pagedown**、**delete**、**insert**、**plus**、**f1-f12**。

## 现有快捷键 {#existingshortcuts}

有一组现成的快捷键，您可以用来导航甘特图：

### 通用键盘快捷键：

- **Tab** - 移动到下一个可聚焦的视图或控件
- **Alt+Up/Down** - 纵向滚动甘特图
- **Alt+Left/Right** - 横向滚动甘特图
- **Ctrl+Enter** - 创建新任务
- **Ctrl+Z** - 撤销操作
- **Ctrl+R** - 重做

### 头部单元格的快捷键

- **Left/Right Arrow Keys** - 在表头单元格之间导航
- **Home/End** - 导航到第一列/最后一列
- **Down** - 移动到含任务的行
- **Space/Enter** - 点击表头（例如，用于排序）

### 任务行的快捷键

- **Up/Down** - 在行之间导航
- **PageDown/PageUp** - 导航到第一条/最后一条任务
- **Space** - 选择一个任务
- **Ctrl+Enter** - 创建一个新任务
- **Delete** - 删除所选任务
- **Enter** - 打开灯箱
- **Ctrl+Left/Right** - 展开/折叠树
- **Shift+Left/Right** - 缩进/取消缩进任务
- **Shift+Down/Up** - 展开/折叠分支

:::note
Enter、Ctrl+Enter、Shift+Left/Right 和 Delete 对[只读任务](guides/readonly-mode.md#readonlymodeforspecifictaskslinks)不起作用。在只读图表中，Enter 会打开带有 `editable: true` 的任务的灯箱。
:::

[键盘导航](https://docs.dhtmlx.com/gantt/samples/02_extensions/16_keyboard_navigation.html)

:::note
你可以在相关的文章 [如何复制粘贴任务](guides/how-to.md#how-to-copy-and-paste-tasks) 中找到通过 **Ctrl+C/Ctrl+V** 组合实现复制/粘贴任务的示例。
:::

### 任务单元格的快捷键

- **Up/Down/Left/Right Arrow Keys** - 在任务单元格之间导航
- **PageDown/PageUp** - 导航到列中的第一/最后一个单元格
- **Home/End** - 导航到列中的第一/最后一个单元格
- **Space** - 选择一个任务
- **Ctrl+Enter** - 创建一个新任务
- **Delete** - 删除所选任务
- **Enter** - 打开灯箱
- **Ctrl+Left/Right** - 展开/折叠树

[键盘导航 - 导航单元格](https://docs.dhtmlx.com/gantt/samples/02_extensions/17_keyboard_navigation_cell.html)

## 内置水平时间轴滚动快捷键 {#builtinshortcutforhorizontaltimelinescrolling}

从版本 4.2 开始，甘特图提供了通过以下组合水平滚动时间轴的功能：

- -> Shift 键 + 鼠标滚轮滚动。

从版本 6.3 起，您可以通过 [horizontal_scroll_key](api/config/horizontal_scroll_key.md) 属性，将组合中的默认 Shift 键改为 Alt 键或 Meta 键之一，并使用鼠标滚轮来实现水平滚动：

~~~js
gantt.config.horizontal_scroll_key = "altKey";
~~~

或者通过将 [horizontal_scroll_key](api/config/horizontal_scroll_key.md) 属性设置为 *false* 来禁用水平滚动：

~~~js
gantt.config.horizontal_scroll_key = false;
~~~