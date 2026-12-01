---
sidebar_label: onToolbarItemClick
title: onToolbarItemClick event
description: "当工具栏按钮或菜单项被激活时触发"
---

# onToolbarItemClick

### Description

@short: 当工具栏按钮或菜单项被激活时触发

@signature: onToolbarItemClick: (id: string | number, item: UIToolbarItem, e?: Event | null) =\> void | boolean

### Parameters

- `id` - 项的 ID，或工具栏菜单中所选叶子节点的 ID
- `item` - 项的描述对象
- `e` - 触发该操作的原始事件（如果可用）

### Example

~~~js
gantt.attachEvent("onToolbarItemClick", function (id) {
    if (id === "refresh") gantt.render();
    return true;
});
~~~

### Details

需要[工具栏插件](guides/toolbar.md)。该事件在内置操作之前触发。返回 `false` 可取消该操作。对于字段和开关，另请参阅 [onToolbarItemChange](api/event/ontoolbaritemchange.md)。
