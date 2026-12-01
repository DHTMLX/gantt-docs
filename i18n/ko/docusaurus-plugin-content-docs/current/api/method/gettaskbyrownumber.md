---
sidebar_label: getTaskByRowNumber
title: getTaskByRowNumber 메서드
description: "행 번호로 작업을 찾습니다"
---

# getTaskByRowNumber

### Description

@short: 행 번호로 작업을 찾습니다

@signature: getTaskByRowNumber: (rowNumber: number) =\> Task | null

### Parameters

- `rowNumber` - (필수) *number* - 양의 정수

### Returns

일치하는 로드된 작업을 반환합니다. 번호가 올바르지 않거나 일치하는 작업이 없으면 `null`을 반환합니다.

### Example

~~~js
const task = gantt.getTaskByRowNumber(5);
~~~

### Details

작업을 찾으려면 [getRowNumber](api/method/getrownumber.md)가 반환한 번호를 전달하세요.

이 메서드는 유료 에디션에서 사용할 수 있습니다.

### Related API

- [getRowNumber](api/method/getrownumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
