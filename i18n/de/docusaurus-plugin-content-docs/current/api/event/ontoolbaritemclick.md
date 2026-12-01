---
sidebar_label: onToolbarItemClick
title: onToolbarItemClick event
description: "Wird ausgelöst, wenn eine Toolbar-Schaltfläche oder ein Menüelement aktiviert wird"
---

# onToolbarItemClick

### Description

@short: Wird ausgelöst, wenn eine Toolbar-Schaltfläche oder ein Menüelement aktiviert wird

@signature: onToolbarItemClick: (id: string | number, item: UIToolbarItem, e?: Event | null) =\> void | boolean

### Parameters

- `id` - die ID des Elements oder die ID des ausgewählten Blattelements in einem Toolbar-Menü
- `item` - der Deskriptor des Elements
- `e` - das auslösende Ereignis, sofern verfügbar

### Example

~~~js
gantt.attachEvent("onToolbarItemClick", function (id) {
    if (id === "refresh") gantt.render();
    return true;
});
~~~

### Details

Erfordert das [Toolbar-Plugin](guides/toolbar.md). Das Ereignis wird vor einer integrierten Aktion ausgelöst. Geben Sie `false` zurück, um die Aktion abzubrechen. Zu Feldern und Umschaltern siehe auch [onToolbarItemChange](api/event/ontoolbaritemchange.md).
