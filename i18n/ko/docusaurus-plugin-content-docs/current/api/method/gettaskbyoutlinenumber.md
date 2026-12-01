---
sidebar_label: getTaskByOutlineNumber
title: getTaskByOutlineNumber 메서드
description: "개요 번호로 작업을 찾습니다"
---

# getTaskByOutlineNumber

### Description

@short: 개요 번호로 작업을 찾습니다

@signature: getTaskByOutlineNumber: (code: string) =\> Task | null

### Parameters

- `code` - (필수) *string* - `"2.1"`과 같은 점으로 구분된 개요 번호

### Returns

일치하는 로드된 작업을 반환합니다. 번호가 올바르지 않거나 일치하는 작업이 없으면 `null`을 반환합니다.

### Example

~~~js
const task = gantt.getTaskByOutlineNumber("2.1");
~~~

### Details

개요 번호의 각 부분은 앞에 0이 없는 양의 정수여야 합니다. 작업을 찾으려면 [getOutlineNumber](api/method/getoutlinenumber.md)가 반환한 값을 전달하세요.

이 메서드는 유료 에디션에서 사용할 수 있습니다.

### Related API

- [getOutlineNumber](api/method/getoutlinenumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
