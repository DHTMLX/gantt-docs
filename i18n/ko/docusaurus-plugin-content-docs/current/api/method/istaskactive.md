---
sidebar_label: isTaskActive
title: isTaskActive 메서드
description: "작업이 실제로 활성 상태인지 확인합니다"
---

# isTaskActive

### Description

@short: 작업이 실제로 활성 상태인지 확인합니다

@signature: isTaskActive: (task: Task | string | number) =\> boolean

### Parameters

- `task` - (필수) *Task | string | number* - 작업 객체 또는 ID

### Returns

작업 자체와 모든 상위 작업에 `active: false`가 없으면 `true`를 반환합니다.
알 수 없는 ID를 전달하면 `false`를 반환합니다.

### Example

~~~js
const active = gantt.isTaskActive(taskId);
~~~

### Related Guides

- [Inactive Tasks and Links](guides/inactive-tasks-links.md)

### Change log

- v10.1에서 추가됨
