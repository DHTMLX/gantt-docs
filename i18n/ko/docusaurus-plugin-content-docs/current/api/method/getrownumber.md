---
sidebar_label: getRowNumber
title: getRowNumber 메서드
description: "작업의 행 번호를 반환합니다"
---

# getRowNumber

### Description

@short: 작업의 행 번호를 반환합니다

@signature: getRowNumber: (task: Task) =\> number

### Parameters

- `task` - (필수) *Task* - 작업 객체

### Returns

1부터 시작하는 행 번호를 반환합니다. 행 번호가 없는 작업의 경우 `0`을 반환합니다.

### Example

~~~js
const number = gantt.getRowNumber(gantt.getTask(taskId));
~~~

### Details

행 번호는 각 작업을 해당 작업의 하위 작업보다 먼저 계산합니다. 그리드를 정렬, 필터링하거나 접어도 행 번호는 변경되지 않습니다. 구조를 편집하면 작업 번호가 다시 매겨질 수 있습니다. 그룹화가 활성화된 경우 번호는 그룹화된 계층 구조를 따르며 자동 생성된 그룹 행은 건너뜁니다.

이 메서드는 유료 에디션에서 사용할 수 있습니다.

### Related API

- [getTaskByRowNumber](api/method/gettaskbyrownumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
