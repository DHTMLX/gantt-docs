---
sidebar_label: onAfterRowResize
title: onAfterRowResize 事件
description: "在行高调整完成后触发"
---

# onAfterRowResize

### Description {#description}

@short: 在行高调整完成后触发

@signature: onAfterRowResize: (id: string | number, task: Task, oldHeight: number, newHeight: number) =\> void;

### Parameters {#parameters}

- `id` - (required) *string | number* - 任务 ID
- `task` - (required) *Task* - 任务对象
- `oldHeight` - (required) *number* - 该行的原始高度
- `newHeight` - (required) *number* - 该行的新高度

### Example {#example}

~~~jsx
gantt.attachEvent("onAfterRowResize", function (id, task, oldHeight, newHeight) {
    gantt.message(`<b>${item.text}</b> was <b>${oldHeight}px</b> height.<br>
    <b>${item.text}</b> is now <b>${newHeight}px</b> height`);
});
~~~

### Related samples {#related-samples}
- [网格中的可调整行高](https://docs.dhtmlx.com/gantt/samples/02_extensions/28_row_resize.html)

### Related API {#related-api}
- [resize_rows](api/config/resize_rows.md)
- [onBeforeRowResize](api/event/onbeforerowresize.md)
- [onRowResize](api/event/onrowresize.md)
- [onBeforeRowResizeEnd](api/event/onbeforerowresizeend.md)

### Change log {#change-log}
- 在 v7.1 中新增

