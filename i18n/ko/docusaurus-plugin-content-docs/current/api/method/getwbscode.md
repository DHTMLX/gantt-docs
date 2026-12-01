---
sidebar_label: getWBSCode
title: getWBSCode 메서드
description: "작업의 WBS 코드(개요 번호)를 반환합니다"
---

# getWBSCode

### Description

@short: 작업의 WBS 코드(개요 번호)를 반환합니다

@signature: getWBSCode: (task: Task) => string

### Parameters

- `task` - (필수) *Task* - 작업의 객체

### Returns
- ` wbs_code` - (string) - 간트 차트에서 작업의 WBS 코드

### Example

~~~jsx
gantt.init("gantt_here");

gantt.parse({
 "data":[
  {"id":1, "text":"Project #1", "start_date":"28-03-2013", "duration":"11", 
      "parent":"0", "open": true},
  {"id":2, "text":"Task #1", "start_date":"01-04-2013", "duration":"18", "parent":"1"},
  {"id":3, "text":"Task #2", "start_date":"02-04-2013", "duration":"8", "parent":"1"}
 ],
 "links":[]
});

const wbs_code = gantt.getWBSCode(gantt.getTask(3)) // -> "1.2"를 반환합니다
~~~

### Related samples
- [작업 WBS 코드(개요 번호) 보기](https://docs.dhtmlx.com/gantt/samples/07_grid/09_wbs_column.html)

### Details

이 레거시 메서드는 표시 순서를 따릅니다. 그리드를 정렬하면 반환되는 번호가 바뀔 수 있습니다. 작업 계층 구조와 형제 순서를 기반으로 한 번호가 필요하면 [getOutlineNumber](api/method/getoutlinenumber.md)를 사용하십시오.

added in version 4.2

### Related API
- [getTaskByWBSCode](api/method/gettaskbywbscode.md)

### Related Guides
- [열 지정](guides/specifying-columns.md#wbscode)
- [WBS 코드 및 작업 번호 매기기](guides/wbs-and-task-numbering.md)