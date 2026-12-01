---
sidebar_label: onTaskFormTabChange
title: onTaskFormTabChange 이벤트
description: "고급 작업 폼에서 활성 탭이 변경될 때 발생합니다"
---

# onTaskFormTabChange

### Description

@short: 고급 작업 폼에서 활성 탭이 변경될 때 발생합니다

@signature: onTaskFormTabChange: (tabId: string, prevTabId: string) =\> void

### Parameters

- `tabId` - 새로 활성화된 탭의 ID
- `prevTabId` - 이전에 활성화되어 있던 탭의 ID

### Example

~~~js
gantt.attachEvent("onTaskFormTabChange", function (tabId, prevTabId) {
    console.log(prevTabId, tabId);
});
~~~

### Details

[고급 작업 폼](guides/advanced-task-form.md)이 필요합니다. 활성 탭을 읽거나 변경하려면 [폼 API](guides/advanced-task-form.md#api)를 참고하세요.
