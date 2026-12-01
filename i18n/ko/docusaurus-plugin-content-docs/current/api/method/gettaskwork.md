---
sidebar_label: getTaskWork
title: getTaskWork 메서드
description: "작업의 작업량을 반환합니다."
---

# getTaskWork

### Description

@short: 구성된 작업량 단위로 작업의 작업량을 반환합니다

@signature: getTaskWork: (taskId: string | number) =\> number;

### Parameters

- `taskId` - 기존 작업의 ID입니다.

### Returns

[구성된 작업량 단위](api/config/effort.md)의 작업량을 반환합니다. 공수 계산이 활성화된 경우 요약 작업은 하위 작업의 총 작업량을 반환합니다. 그 외의 작업은 저장된 작업량이 있으면 해당 값을 반환합니다. 저장된 값이 없으면 공수 계산이 활성화된 경우 Gantt가 작업 날짜와 할당 정보로부터 작업량을 산출하고, 비활성화된 경우 `0`을 반환합니다.

### Example

~~~js
const work = gantt.getTaskWork(1);
~~~

### Related API

- [effort](api/config/effort.md)
- [task_work](api/template/task_work.md)

### Related guides

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- v10.1에서 추가되었습니다.
