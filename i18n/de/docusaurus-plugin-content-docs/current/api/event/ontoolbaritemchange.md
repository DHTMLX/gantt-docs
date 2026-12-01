---
sidebar_label: onToolbarItemChange
title: onToolbarItemChange event
description: "Wird ausgelöst, wenn sich ein wertbasiertes Toolbar-Element ändert"
---

# onToolbarItemChange

### Description

@short: Wird ausgelöst, wenn sich ein wertbasiertes Toolbar-Element ändert

@signature: onToolbarItemChange: (id: string | number, value: any, item: UIToolbarItem) =\> void | boolean

### Parameters

- `id` - die ID des Elements
- `value` - der neue Wert
- `item` - der Deskriptor des Elements

### Example

~~~js
gantt.attachEvent("onToolbarItemChange", function (id, value) {
    if (id === "start" && value instanceof Date) gantt.showDate(value);
    return true;
});
~~~

### Details

Erfordert das [Toolbar-Plugin](guides/toolbar.md). Gilt für Elemente vom Typ toggle, combo, segmented, text, stepper und datepicker. Das Ereignis wird vor einer integrierten Aktion ausgelöst. Geben Sie `false` zurück, um die Aktion abzubrechen.
