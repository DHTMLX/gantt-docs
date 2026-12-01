---
sidebar_label: getSelectedId
title: getSelectedId 메서드
description: "선택된 작업의 ID를 반환합니다"
---

# getSelectedId

### Description

@short: 선택된 작업의 ID를 반환합니다

@signature: getSelectedId: () =\> string | number | null

### Returns
- ` id` - (string | number | null) - 선택된 작업의 ID 또는 Gantt 차트에서 작업이 하나도 선택되지 않은 경우 <i>null</i>를 반환합니다

### Example

~~~jsx
const tasks = {
  data:[
     {id:"p_1", text:"Project #1", start_date:"01-04-2013", duration:18, open:true},
     {id:"t_1", text:"Task #1", start_date:"02-04-2013", duration:8, parent:"p_1"},
     {id:"t_2", text:"Task #2", start_date:"11-04-2013", duration:8, parent:"p_1"}
   ]
};

gantt.init("gantt_here");
gantt.parse(tasks);

gantt.selectTask("t_1"); 
gantt.getSelectedId(); // -> "t_1" /*!*/
~~~

### Related API
- [selectTask](api/method/selecttask.md)
- [unselectTask](api/method/unselecttask.md)