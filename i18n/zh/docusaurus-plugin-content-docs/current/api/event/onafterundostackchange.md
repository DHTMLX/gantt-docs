---
sidebar_label: onAfterUndoStackChange
title: onAfterUndoStackChange 事件
description: "在撤销或重做栈发生变化时触发"
---

# onAfterUndoStackChange

### Description

@short: 在撤销或重做栈发生变化时触发

@signature: onAfterUndoStackChange: (undoLength: number, redoLength: number) =\> void

### Parameters

- `undoLength` - 撤销栈中的操作数量
- `redoLength` - 重做栈中的操作数量

### Example

~~~js
gantt.attachEvent("onAfterUndoStackChange", function (undoLength, redoLength) {
    document.getElementById("undo-button").disabled = undoLength === 0;
    document.getElementById("redo-button").disabled = redoLength === 0;
});
~~~

### Details

需要 [undo 插件](guides/undo-redo.md)。可使用此事件在记录、撤销、重做或清除操作后更新命令的可用状态。
