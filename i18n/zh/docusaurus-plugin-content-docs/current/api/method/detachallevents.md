---
sidebar_label: detachAllEvents
title: detachAllEvents 方法
description: "从 dhtmlxGantt 解除所有事件（包括自定义和内部事件）"
---

# detachAllEvents

### Description {#description}

@short: 从 dhtmlxGantt 解除所有事件（包括自定义和内部事件）

### Example {#example}

~~~jsx
gantt.attachEvent("onTaskClick", function(id, e) {
    alert("You've just clicked an item with id="+id);
});
gantt.attachEvent("onTaskDblClick", function(id, e) {
    alert("You've just double clicked an item with id="+id);
});

gantt.detachAllEvents();
~~~

### Details {#details}

请注意，**detachAllEvents** 方法会移除所有事件处理程序——包括自定义代码添加的和 dhtmlxGantt 内部用于连接不同功能的事件处理程序，因此可能会破坏 dhtmlxGantt 的正常功能。 

更安全的做法是保存 [attachEvent](api/method/attachevent.md) 方法的返回结果，并在需要时使用 [detachEvent](api/method/detachevent.md) 方法解除已保存的事件，如上例所示。


:::note
**detachAllEvents** 方法已被废弃。建议使用以下方式替代： 
:::

~~~js
// 在绑定事件时保存处理程序ID
var events = [];
events.push(gantt.attachEvent("onTaskClick", function(id, e) {
    alert("You've just clicked an item with id="+id);
}));
events.push(gantt.attachEvent("onTaskDblClick", function(id, e) {
    alert("You've just double clicked an item with id="+id);
}));

// 移除所有保存的事件
while (events.length)
   gantt.detachEvent(events.pop()); /*!*/
~~~

### Related API {#related-api}
- [detachEvent](api/method/detachevent.md)
- [attachEvent](api/method/attachevent.md)

### Related Guides {#related-guides}
- [Event Handling](guides/handling-events.md)

