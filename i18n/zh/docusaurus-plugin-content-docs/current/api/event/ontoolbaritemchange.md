---
sidebar_label: onToolbarItemChange
title: onToolbarItemChange event
description: "当带值的工具栏项更改时触发"
---

# onToolbarItemChange

### Description

@short: 当带值的工具栏项更改时触发

@signature: onToolbarItemChange: (id: string | number, value: any, item: UIToolbarItem) =\> void | boolean

### Parameters

- `id` - 项的 ID
- `value` - 新值
- `item` - 项的描述对象

### Example

~~~js
gantt.attachEvent("onToolbarItemChange", function (id, value) {
    if (id === "start" && value instanceof Date) gantt.showDate(value);
    return true;
});
~~~

### Details

需要[工具栏插件](guides/toolbar.md)。适用于 toggle、combo、segmented、text、stepper 和 datepicker 项。该事件在内置操作之前触发。返回 `false` 可取消该操作。
