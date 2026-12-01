---
sidebar_label: onToolbarItemChange
title: onToolbarItemChange event
description: "Срабатывает при изменении значения элемента панели инструментов"
---

# onToolbarItemChange

### Description

@short: Срабатывает при изменении значения элемента панели инструментов

@signature: onToolbarItemChange: (id: string | number, value: any, item: UIToolbarItem) =\> void | boolean

### Parameters

- `id` - ID элемента
- `value` - новое значение
- `item` - дескриптор элемента

### Example

~~~js
gantt.attachEvent("onToolbarItemChange", function (id, value) {
    if (id === "start" && value instanceof Date) gantt.showDate(value);
    return true;
});
~~~

### Details

Требуется [плагин toolbar](guides/toolbar.md). Относится к элементам типов toggle, combo, segmented, text, stepper и datepicker. Событие срабатывает до встроенного действия. Верните `false`, чтобы отменить действие.
