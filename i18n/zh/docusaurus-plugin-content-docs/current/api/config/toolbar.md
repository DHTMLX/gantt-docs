---
sidebar_label: toolbar
title: toolbar 配置
description: "配置内置工具栏"
---

# toolbar

### Description

@short: 配置内置工具栏

@signature: toolbar: boolean | UIToolbarItemDef[] | UIToolbarConfig

### Example

~~~js
gantt.plugins({ toolbar: true, undo: true });
gantt.config.toolbar = {
    items: ["add_task", "|", "undo", "redo", "spacer", "theme"],
    css: "project-toolbar",
    collapseWidth: 480
};
gantt.init("gantt_here");
~~~

### Details

需要启用 `toolbar` 插件才能使用此设置。

- 省略该设置或将其设为 `true` 以使用默认项。
- 传入菜单项定义的数组，或带有 `items` 数组的对象，以选择要显示的项。
- 在对象形式中使用 `css` 为工具栏元素添加类。
- 使用 `overflow` 选择工具栏在宽度不足时的处理方式：`"menu"`（默认）保持单行，并将放不下的项移入 "More" 菜单；`"collapse"` 将所有未固定的项放入一个汉堡菜单；`"wrap"` 则让项换行显示。各项也接受 `overflow`（`"auto"`、`"never"` 或 `"always"`）。请参阅 [Narrow screens](guides/toolbar.md#narrow-screens)。
- 使用 `collapseWidth` 设置以 CSS px 为单位的宽度。在 `overflow: "menu"` 时，当工具栏窄于该值，会折叠为一个菜单。该宽度指工具栏自身的宽度，而非视口宽度。
- 将 `toolbar` 设为 `false` 可跳过默认工具栏行。显式声明的工具栏布局单元格仍然决定其自身在布局中的位置。

有关内置项、项定义和运行时 API，请参阅 [Toolbar 指南](guides/toolbar.md)。
