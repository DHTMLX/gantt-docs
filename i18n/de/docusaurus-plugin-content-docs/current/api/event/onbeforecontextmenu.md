---
sidebar_label: onBeforeContextMenu
title: onBeforeContextMenu event
description: "Wird ausgelöst, bevor sich das integrierte Kontextmenü öffnet"
---

# onBeforeContextMenu

### Description

@short: Wird ausgelöst, bevor sich das integrierte Kontextmenü öffnet

@signature: onBeforeContextMenu: (context: IContextMenuEventContext) =\> void | boolean

### Parameters

- `context` - die Zielzone, zugehörige Daten und die ermittelten Menüeinträge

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

Erfordert das [Kontextmenü-Plugin](guides/context-menu.md). Gantt ermittelt die Einträge, bevor der Handler aufgerufen wird. Weisen Sie `context.items` neu zu oder ändern Sie das Array, um das Menü anzupassen. Geben Sie `false` zurück oder lassen Sie die Eintragsliste leer, um das integrierte Menü zu überspringen.
