---
sidebar_label: getTaskNode
title: метод getTaskNode
description: "возвращает HTML-элемент панели задачи"
---

# getTaskNode

### Description

@short: Возвращает HTML-элемент панели задачи

@signature: getTaskNode: (id: string | number) =\> HTMLElement

### Parameters

- `id` - (required) *string | number* - идентификатор задачи

### Returns
- `node` - (HTMLElement) - HTML-элемент панели задачи

### Example

~~~jsx
gantt.addTask({
    id:10,
    text:"Task #5",
    start_date:"02-09-2013",
    duration:28
}, "project_2");

gantt.getTaskNode(10);//-><div task_id=​"2" class=​"gantt_task_line" ​…​​>​​…​</div>​
~~~

### Details

Обратите внимание, что при перерисовке задачи старый DOM-элемент отбрасывается и заменяется новым. Это означает, что любые изменения, внесённые в элемент, будут сброшены после следующей перерисовки.

Если нужно изменить внешний вид элемента, рекомендуется использовать шаблоны, так как это предпочтительный способ настройки внешнего вида элементов Gantt.

### Related API
- [getTaskRowNode](api/method/gettaskrownode.md)
- [getTask](api/method/gettask.md)
- [task_text](api/template/task_text.md)
- [task_class](api/template/task_class.md)
- [grid_row_class](api/template/grid_row_class.md)