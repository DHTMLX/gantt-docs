---
sidebar_label: silent
title: silent method
description: "bewirkt, dass sämtlicher Code darin keine internen Ereignisse auslöst oder serverseitige Aufrufe tätigt"
---

# silent

### Description

@short: Stellt sicher, dass der gesamte Code darin keine internen Ereignisse auslöst oder serverseitige Aufrufe tätigt

@signature: silent: (callback: GanttCallback) =\> void

### Parameters

- `callback` - (erforderlich) *Funktion* - die Callback-Funktion

### Example

~~~jsx
gantt.silent(function () {
    // die Aufgabe wird nur auf der Client-Seite entfernt
    // das Gantt wird nicht automatisch neu gezeichnet
    gantt.deleteTask(id);
});

// das Gantt manuell neu zeichnen, wenn bereit
gantt.render();
~~~

### Details

Eine Aufgabe, die innerhalb von `silent()` verschoben wird, zum Beispiel mit [moveTask()](api/method/movetask.md) oder durch Ändern ihres Parents, löst die Events [onBeforeTaskMove](api/event/onbeforetaskmove.md) und [onAfterTaskMove](api/event/onaftertaskmove.md) nicht aus, wird nicht zum Undo-Verlauf hinzugefügt und nicht an den Server gesendet.

### Related Guides
- [Serverseitige Integration](guides/server-side.md#error-handling)