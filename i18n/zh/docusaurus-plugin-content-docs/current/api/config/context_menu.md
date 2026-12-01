---
sidebar_label: context_menu
title: context_menu 配置
description: "按区域配置内置上下文菜单"
---

# context_menu

### Description

@short: 按区域配置内置上下文菜单

@signature: context_menu: boolean | IContextMenuConfig

### Example

~~~js
gantt.plugins({ context_menu: true });
gantt.config.context_menu = {
    task: ["edit", "|", "delete"],
    empty: false
};
gantt.init("gantt_here");
~~~

### Details

需要启用 `context_menu` 插件才能使用此设置。

省略该设置或将其设为 `true` 以使用默认菜单。设为 `false` 则禁用所有内置菜单。对象形式接受 `task`、`link`、`empty` 和 `header`。某个区域的数组会替换其默认菜单项。将某个区域设为 `false` 可禁用该区域，省略则保留其默认值。

有关菜单项定义、事件和运行时 API，请参阅 [Context Menu 指南](guides/context-menu.md)。
