---
sidebar_label: onToolbarItemClick
title: onToolbarItemClick event
description: "Срабатывает при активации кнопки или пункта меню панели инструментов"
---

# onToolbarItemClick

### Description

@short: Срабатывает при активации кнопки или пункта меню панели инструментов

@signature: onToolbarItemClick: (id: string | number, item: UIToolbarItem, e?: Event | null) =\> void | boolean

### Parameters

- `id` - ID элемента или ID выбранного конечного пункта в меню панели инструментов
- `item` - дескриптор элемента
- `e` - исходное событие, если оно доступно

### Example

~~~js
gantt.attachEvent("onToolbarItemClick", function (id) {
    if (id === "refresh") gantt.render();
    return true;
});
~~~

### Details

Требуется [плагин toolbar](guides/toolbar.md). Событие срабатывает до встроенного действия. Верните `false`, чтобы отменить действие. Для полей и переключателей см. также [onToolbarItemChange](api/event/ontoolbaritemchange.md).
