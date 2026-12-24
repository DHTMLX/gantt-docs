---
sidebar_label: onColumnResize
title: onColumnResize 事件
description: "当用户拖动列边框以调整列宽时触发"
---

# onColumnResize
:::info
此功能仅在 PRO 版本中可用。 
:::
### Description {#description}

@short: 当用户拖动列边界调整列宽时触发

@signature: onColumnResize: (index: number, column: GridColumn, new_width: number) =\> void;

### Parameters {#parameters}

- `index` - (required) *number* - 列的索引
- `column` - (required) *GridColumn* - 列对象
- `new_width` - (required) *number* - 该列的新宽度

### Example {#example}

~~~jsx
gantt.attachEvent("onColumnResize", function(index, column, new_width){
    if(!message){
        message = gantt.message({expire:-1,
        text:`<b>${gantt.locale.labels["column_"+column.name]}
        </b> is now <b id='width_placeholder'></b><b>px</b> width`});
    }
    document.getElementById("width_placeholder").innerText = new_width
});
~~~

### Related samples {#related-samples}
- [网格列调整大小事件](https://docs.dhtmlx.com/gantt/samples/02_extensions/04_grid_resize.html)

### Related API {#related-api}
- [onColumnResizeStart](api/event/oncolumnresizestart.md)
- [onColumnResizeEnd](api/event/oncolumnresizeend.md)
- [onGridResize](api/event/ongridresize.md)

### Related Guides {#related-guides}
- [指定列](guides/specifying-columns.md#resizing)

