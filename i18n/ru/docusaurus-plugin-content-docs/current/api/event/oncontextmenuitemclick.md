---
sidebar_label: onContextMenuItemClick
title: onContextMenuItemClick event
description: "Срабатывает при выборе встроенного или пользовательского элемента контекстного меню"
---

# onContextMenuItemClick

### Description

@short: Срабатывает при выборе встроенного или пользовательского элемента контекстного меню

@signature: onContextMenuItemClick: (id: string | number, item: UIMenuItem, context: IContextMenuEventContext) =\> void | boolean

### Parameters

- `id` - ID выбранного элемента
- `item` - описание выбранного элемента
- `context` - контекст, с которым было открыто меню

### Example

~~~js
gantt.attachEvent("onContextMenuItemClick", function (id, item, context) {
    if (id === "delete" && context.task?.protected) return false;
    return true;
});
~~~

### Details

Требуется [плагин context menu](guides/context-menu.md). Событие срабатывает как для пользовательских, так и для встроенных элементов. Верните `false`, чтобы отменить встроенное действие.
