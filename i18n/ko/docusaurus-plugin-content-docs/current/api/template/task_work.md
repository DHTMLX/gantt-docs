---
sidebar_label: task_work
title: task_work 템플릿
description: "저장된 작업의 작업량을 표시용으로 포맷합니다."
---

# task_work

### Description

@short: 저장된 작업의 작업량을 표시용으로 포맷합니다

@signature: task_work: (task: Task) =\> string | number | void;

### Parameters

- `task` - 표시할 작업입니다.

### Returns

기본적으로 이 템플릿은 값이 있으면 `task.work`를, 없으면 빈 문자열을 반환합니다. 계산된 작업량을 읽어야 하는 경우 [getTaskWork](api/method/gettaskwork.md)를 사용하세요.

### Example

~~~js
gantt.config.columns = [
    { name: "text", tree: true, width: "*" },
    {
        name: "work",
        label: gantt.locale.labels.column_work,
        template: task => gantt.templates.task_work(task)
    }
];
~~~

### Related guides

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- v10.1에서 추가되었습니다.
