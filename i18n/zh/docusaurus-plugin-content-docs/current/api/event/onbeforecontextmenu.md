---
sidebar_label: onBeforeContextMenu
title: onBeforeContextMenu 事件
description: "在内置上下文菜单打开之前触发"
---

# onBeforeContextMenu

### Description

@short: 在内置上下文菜单打开之前触发

@signature: onBeforeContextMenu: (context: IContextMenuEventContext) =\> void | boolean

### Parameters

- `context` - 目标区域、相关数据以及已解析的菜单项

### Example

~~~js
gantt.attachEvent("onBeforeContextMenu", function (context) {
    if (context.zone === "task" && context.task?.readonly) {
        context.items = context.items.filter(item => item.id !== "delete");
    }
    return true;
});
~~~

### Details

需要[上下文菜单插件](guides/context-menu.md)。Gantt 会在调用处理函数之前解析菜单项。可通过赋值或修改 `context.items` 来更改菜单。返回 `false` 或将项目列表置空可跳过内置菜单。
