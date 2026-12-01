---
sidebar_label: onAfterUndoStackChange
title: onAfterUndoStackChange event
description: "Срабатывает при изменении стека отмены или повтора"
---

# onAfterUndoStackChange

### Description

@short: Срабатывает при изменении стека отмены или повтора

@signature: onAfterUndoStackChange: (undoLength: number, redoLength: number) =\> void

### Parameters

- `undoLength` - количество действий в стеке отмены
- `redoLength` - количество действий в стеке повтора

### Example

~~~js
gantt.attachEvent("onAfterUndoStackChange", function (undoLength, redoLength) {
    document.getElementById("undo-button").disabled = undoLength === 0;
    document.getElementById("redo-button").disabled = redoLength === 0;
});
~~~

### Details

Требуется [плагин undo](guides/undo-redo.md). Используйте это событие, чтобы обновлять доступность команд после записи, отмены, повтора или очистки действий.
