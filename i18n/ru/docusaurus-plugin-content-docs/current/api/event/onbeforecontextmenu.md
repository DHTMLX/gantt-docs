---
sidebar_label: onBeforeContextMenu
title: onBeforeContextMenu event
description: "Срабатывает перед открытием встроенного контекстного меню"
---

# onBeforeContextMenu

### Description

@short: Срабатывает перед открытием встроенного контекстного меню

@signature: onBeforeContextMenu: (context: IContextMenuEventContext) =\> void | boolean

### Parameters

- `context` - целевая зона, связанные данные и определённые элементы меню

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

Требуется [плагин context menu](guides/context-menu.md). Gantt определяет элементы меню до вызова обработчика. Чтобы изменить меню, присвойте новое значение `context.items` или измените этот массив. Верните `false` или оставьте список элементов пустым, чтобы пропустить встроенное меню.
