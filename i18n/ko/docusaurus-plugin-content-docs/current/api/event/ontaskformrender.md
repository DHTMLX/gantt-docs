---
sidebar_label: onTaskFormRender
title: onTaskFormRender 이벤트
description: "고급 작업 폼이 열리거나 다시 빌드될 때 발생합니다"
---

# onTaskFormRender

### Description

@short: 고급 작업 폼이 열리거나 다시 빌드될 때 발생합니다

@signature: onTaskFormRender: (taskId: string | number, api: TaskFormExt) =\> void

### Parameters

- `taskId` - 편집 중인 작업의 ID
- `api` - 고급 작업 폼 API, `gantt.ext.taskForm`

### Example

~~~js
gantt.attachEvent("onTaskFormRender", function (taskId, api) {
    console.log(taskId, api.getActiveTab());
});
~~~

### Details

[고급 작업 폼](guides/advanced-task-form.md)이 필요합니다. 이벤트가 발생하는 시점에 폼은 열려 있으며 데이터가 채워져 있습니다. 또한 사용자가 작업 유형을 변경하는 경우처럼 열려 있는 폼이 다시 빌드된 후에도 발생합니다.
