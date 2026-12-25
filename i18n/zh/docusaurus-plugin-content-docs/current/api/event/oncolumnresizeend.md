---
sidebar_label: onColumnResizeEnd
title: onColumnResizeEnd event
description: "在用户完成拖动列边框以调整列宽后触发"
---

# onColumnResizeEnd
:::info
此功能仅在 PRO 版本中可用。 
:::
### Description {#description}

@short: 在用户完成拖动列边框以调整列宽后触发

@signature: onColumnResizeEnd: (index: number, column: GridColumn, new_width: number) =\> boolean;

### Parameters {#parameters}

- `index` - (required) *number* - 列的索引
- `column` - (required) *GridColumn* - 列对象
- `new_width` - (required) *number* - 新列宽

### Returns {#returns}
- ` result` - (boolean) - 定义事件的默认动作是否会被触发（<b>true</b>）或取消（<b>false</b>）

### Example {#example}

~~~jsx
// 返回 false 取消调整大小操作
gantt.attachEvent("onColumnResizeEnd", function(index, column, new_width){
    gantt.message.hide(message);
    message = null;
    gantt.message(`Column <b>${gantt.locale.labels["column_"+column.name]}
    </b> is now ${new_width}px width`);
    return true;
});
~~~

### Related samples {#related-samples}
- [网格列调整大小事件](https://docs.dhtmlx.com/gantt/samples/02_extensions/04_grid_resize.html)

### Details {#details}

该事件是可阻塞的。返回 *false* 将取消列宽调整。

### Related API {#related-api}
- [onColumnResize](api/event/oncolumnresize.md)
- [onColumnResizeStart](api/event/oncolumnresizestart.md)
- [onGridResizeEnd](api/event/ongridresizeend.md)

### Related Guides {#related-guides}
- [指定列](guides/specifying-columns.md#resizing)

