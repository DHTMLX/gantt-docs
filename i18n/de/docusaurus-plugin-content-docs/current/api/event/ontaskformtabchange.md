---
sidebar_label: onTaskFormTabChange
title: onTaskFormTabChange event
description: "Wird ausgelöst, wenn sich der aktive Tab im erweiterten Aufgabenformular ändert"
---

# onTaskFormTabChange

### Description

@short: Wird ausgelöst, wenn sich der aktive Tab im erweiterten Aufgabenformular ändert

@signature: onTaskFormTabChange: (tabId: string, prevTabId: string) =\> void

### Parameters

- `tabId` - die ID des neuen aktiven Tabs
- `prevTabId` - die ID des vorherigen aktiven Tabs

### Example

~~~js
gantt.attachEvent("onTaskFormTabChange", function (tabId, prevTabId) {
    console.log(prevTabId, tabId);
});
~~~

### Details

Erfordert das [erweiterte Aufgabenformular](guides/advanced-task-form.md). Informationen zum Lesen oder Ändern des aktiven Tabs finden Sie in der [Formular-API](guides/advanced-task-form.md#api).
