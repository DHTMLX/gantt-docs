---
sidebar_label: onContextMenuItemClick
title: onContextMenuItemClick 事件
description: "在选中内置或自定义上下文菜单项时触发"
---

# onContextMenuItemClick

### Description

@short: 在选中内置或自定义上下文菜单项时触发

@signature: onContextMenuItemClick: (id: string | number, item: UIMenuItem, context: IContextMenuEventContext) =\> void | boolean

### Parameters

- `id` - 所选菜单项的 ID
- `item` - 所选菜单项的描述对象
- `context` - 打开菜单时使用的上下文

### Example

~~~js
gantt.attachEvent("onContextMenuItemClick", function (id, item, context) {
    if (id === "delete" && context.task?.protected) return false;
    return true;
});
~~~

### Details

需要[上下文菜单插件](guides/context-menu.md)。该事件对自定义菜单项和内置菜单项均会触发。返回 `false` 可取消内置操作。
