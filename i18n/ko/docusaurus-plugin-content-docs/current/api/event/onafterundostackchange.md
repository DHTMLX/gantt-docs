---
sidebar_label: onAfterUndoStackChange
title: onAfterUndoStackChange 이벤트
description: "실행 취소 또는 다시 실행 스택이 변경될 때 발생합니다"
---

# onAfterUndoStackChange

### Description

@short: 실행 취소 또는 다시 실행 스택이 변경될 때 발생합니다

@signature: onAfterUndoStackChange: (undoLength: number, redoLength: number) =\> void

### Parameters

- `undoLength` - 실행 취소 스택에 있는 작업의 수
- `redoLength` - 다시 실행 스택에 있는 작업의 수

### Example

~~~js
gantt.attachEvent("onAfterUndoStackChange", function (undoLength, redoLength) {
    document.getElementById("undo-button").disabled = undoLength === 0;
    document.getElementById("redo-button").disabled = redoLength === 0;
});
~~~

### Details

[undo 플러그인](guides/undo-redo.md)이 필요합니다. 작업을 기록하거나 실행 취소, 다시 실행 또는 초기화한 후 명령의 사용 가능 여부를 업데이트하려면 이 이벤트를 사용하세요.
