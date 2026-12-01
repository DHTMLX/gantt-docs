---
sidebar_label: getOutlineNumber
title: getOutlineNumber 메서드
description: "작업의 개요 번호를 반환합니다"
---

# getOutlineNumber

### Description

@short: 작업의 개요 번호를 반환합니다

@signature: getOutlineNumber: (task: Task) =\> string

### Parameters

- `task` - (필수) *Task* - 작업 객체

### Returns

`"2.1"`과 같은 점으로 구분된 개요 번호를 반환합니다. 개요 번호가 없는 작업의 경우 빈 문자열을 반환합니다.

### Example

~~~js
const number = gantt.getOutlineNumber(gantt.getTask(taskId));
~~~

### Details

Gantt는 계층 구조에서 작업의 위치를 기준으로 개요 번호를 산출합니다. 그리드를 정렬, 필터링하거나 접어도 개요 번호는 변경되지 않습니다. 그룹화가 활성화된 경우 번호는 그룹화된 계층 구조를 따릅니다.

이 메서드는 유료 에디션에서 사용할 수 있습니다.

### Related API

- [getTaskByOutlineNumber](api/method/gettaskbyoutlinenumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
