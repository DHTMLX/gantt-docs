---
sidebar_label: onAfterUndoStackChange
title: onAfterUndoStackChange event
description: "Wird ausgelöst, wenn sich der Undo- oder Redo-Stack ändert"
---

# onAfterUndoStackChange

### Description

@short: Wird ausgelöst, wenn sich der Undo- oder Redo-Stack ändert

@signature: onAfterUndoStackChange: (undoLength: number, redoLength: number) =\> void

### Parameters

- `undoLength` - die Anzahl der Aktionen im Undo-Stack
- `redoLength` - die Anzahl der Aktionen im Redo-Stack

### Example

~~~js
gantt.attachEvent("onAfterUndoStackChange", function (undoLength, redoLength) {
    document.getElementById("undo-button").disabled = undoLength === 0;
    document.getElementById("redo-button").disabled = redoLength === 0;
});
~~~

### Details

Erfordert das [Undo-Plugin](guides/undo-redo.md). Verwenden Sie das Event, um die Verfügbarkeit von Befehlen zu aktualisieren, nachdem Aktionen aufgezeichnet, rückgängig gemacht, wiederhergestellt oder gelöscht wurden.
