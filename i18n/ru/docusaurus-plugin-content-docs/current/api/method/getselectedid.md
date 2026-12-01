---
sidebar_label: getSelectedId
title: getSelectedId method
description: "возвращает идентификатор выбранной задачи"
---

# getSelectedId

### Description

@short: Возвращает идентификатор выбранной задачи

@signature: getSelectedId: () =\> string | number | null

### Returns
- ` id` - (string | number | null) - идентификатор выбранной задачи или <i>null</i>, если в диаграмме Ганта не выбрано ни одной задачи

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