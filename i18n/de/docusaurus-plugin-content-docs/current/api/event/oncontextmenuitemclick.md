---
sidebar_label: onContextMenuItemClick
title: onContextMenuItemClick event
description: "Wird ausgelöst, wenn ein integrierter oder benutzerdefinierter Kontextmenüeintrag ausgewählt wird"
---

# onContextMenuItemClick

### Description

@short: Wird ausgelöst, wenn ein integrierter oder benutzerdefinierter Kontextmenüeintrag ausgewählt wird

@signature: onContextMenuItemClick: (id: string | number, item: UIMenuItem, context: IContextMenuEventContext) =\> void | boolean

### Parameters

- `id` - die ID des ausgewählten Eintrags
- `item` - der Deskriptor des ausgewählten Eintrags
- `context` - der Kontext, mit dem das Menü geöffnet wurde

### Example

~~~js
gantt.attachEvent("onContextMenuItemClick", function (id, item, context) {
    if (id === "delete" && context.task?.protected) return false;
    return true;
});
~~~

### Details

Erfordert das [Kontextmenü-Plugin](guides/context-menu.md). Das Event wird für benutzerdefinierte und integrierte Einträge ausgelöst. Geben Sie `false` zurück, um eine integrierte Aktion abzubrechen.
