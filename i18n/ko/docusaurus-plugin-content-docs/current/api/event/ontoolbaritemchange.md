---
sidebar_label: onToolbarItemChange
title: onToolbarItemChange 이벤트
description: "값을 가지는 툴바 항목이 변경될 때 발생합니다"
---

# onToolbarItemChange

### Description

@short: 값을 가지는 툴바 항목이 변경될 때 발생합니다

@signature: onToolbarItemChange: (id: string | number, value: any, item: UIToolbarItem) =\> void | boolean

### Parameters

- `id` - 항목의 ID
- `value` - 새 값
- `item` - 항목 디스크립터

### Example

~~~js
gantt.attachEvent("onToolbarItemChange", function (id, value) {
    if (id === "start" && value instanceof Date) gantt.showDate(value);
    return true;
});
~~~

### Details

[툴바 플러그인](guides/toolbar.md)이 필요합니다. toggle, combo, segmented, text, stepper, datepicker 항목에 적용됩니다. 이 이벤트는 기본 제공 동작보다 먼저 발생합니다. 동작을 취소하려면 `false`를 반환하세요.
