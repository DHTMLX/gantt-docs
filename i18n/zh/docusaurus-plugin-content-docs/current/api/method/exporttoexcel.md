---
sidebar_label: exportToExcel
title: exportToExcel method
description: "将甘特图中的数据导出到一个 Excel 文档"
---

# exportToExcel

### Description {#description}

@short: 将甘特图中的数据导出到一个 Excel 文档

@signature: exportToExcel: (_export_?: any) =\> void

### Parameters {#parameters}

- `export` - object - 可选，一个带有导出设置的对象（详见下文）

### Example {#example}

~~~jsx
gantt.exportToExcel({
    name: "document.xlsx", 
    columns:[
        { id: "text",  header: "Title", width: 150 },
        { id: "start_date",  header: "Start date", width: 250, type: "date" }
    ],
    server: "https://myapp.com/myexport/gantt",
    raw: true,
    callback: (res) => {
        alert(res.url);
    },
    visual: true,
    cellColors: true,
    data: { },
    date_format: "dddd d, mmmm yyyy"
});
~~~

### Details {#details}

:::note
此方法属于**export**扩展，请确保已激活[export_api](guides/extensions-list.md#export-service)插件。
更多详情请参阅[](guides/excel.md)文章。
:::

:::note
如果你使用的 Gantt 版本低于 8.0，需要在页面中引入 `https://export.dhtmlx.com/gantt/api.js` 以启用在线导出服务，例如：

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~

:::

**exportToExcel()** 方法接受一个包含若干属性的对象作为参数（所有属性均为可选）：

| 属性 | Description |
| --- | --- |
| **name** | (*string*) 设置输出文件的名称，扩展名为 '.xlsx' |
| **columns** | (*array*) 允许配置输出的 Excel 工作表的列。列对象的属性包括：<ul><li><b>'id'</b> - (<i>string,number</i>) 将映射到列的事件属性</li><li><b>'header'</b> - (<i>string</i>) 列头文本</li><li><b>'width'</b> - (<i>number</i>) 列宽，单位为像素</li><li><b>'type'</b> - (<i>string</i>) 列类型</li></ul> |
| **server** | (*string*) 设置请求的 API 端点。可与导出服务的本地安装版本一起使用。默认值为 `https://export.dhtmlx.com/gantt` |
| **raw** | (*boolean*) 定义甘特图数据的导出方式。它执行两项任务：<ul><li>如果某个任务通过 [`onBeforeTaskDisplay`](api/event/onbeforetaskdisplay.md) 事件被过滤掉，即未显示在网格或时间线中，则该任务不会导出到 Excel 文件中（默认情况下会导出所有任务）。<br/> **相关示例**：[Gantt. 将筛选后的数据导出到 PDF、Excel 和 MSProject 文件](https://snippet.dhtmlx.com/twfy116w)</li><li>如果某列通过 `hide:true` 设置被[隐藏](guides/specifying-columns.md#visibility)，则该列不会导出到 Excel 文件中（默认情况下会导出所有列）。<br/> **相关示例**：[Gantt. 导出到 Excel。使用 raw 模式隐藏网格列](https://snippet.dhtmlx.com/b7y0ps8m)</li></ul> 默认值为 *false*。[阅读详情](guides/excel.md#exporting-filtered-tasks-and-hidden-columns) |
| **callback** | (*function*) 如果你希望接收下载生成的 XLSX 文件的 URL，可以使用 callback 属性。它接收一个包含 url 属性的 JSON 对象 |
| **visual** | (*boolean*) 将时间线图添加到导出的 Excel 文档中；默认值为 *false*。请参阅[如何向导出文件添加任务颜色](guides/excel.md#adding-colors-of-tasks-to-export) |
| **cellColors** | (*boolean*) 如果设置为 *true*，导出文档的单元格将具有由 [](api/template/timeline_cell_class.md) 模板定义的颜色，导出的是 *color* 与 *background-color* 属性 |
| **data** | (*object*) 设置将在输出甘特图中呈现的自定义数据源 |
| **date_format** | (*string*) 设置导出 Excel 文档中日期的显示格式。可以使用以下格式代码： |

<div class="auto-width-table">

| 格式代码           | 输出              |
| --------------------- | ------------------- |
| d                     | 9                   |
| dd                    | 09                  |
| ddd                   | Mon                 |
| dddd                  | Monday              |
| mm                    | 01                  |
| mmm                   | Jan                 |
| mmmm                  | January             |
| mmmmm                 | J                   |
| yy                    | 12                  |
| yyyy                  | 2021                |
| mm/dd/yyyy            | 01/09/2021          |
| m/d/y                 | 1/9/21              |
| ddd, mmm d            | Mon, Jan 9          |
| mm/dd/yyyy h:mm AM/PM | 01/09/2021 6:20 PM  |
| dd/mm/yyyy hh:mm:ss   | 09/01/2012 16:20:00 |

</div>


#### 默认日期参数 {#default-date-parameters}

导出模块期望 start_date 与 end_date 列具有 Date 类型，duration 列具有 number 类型。 

在应用 [自定义模板](guides/specifying-columns.md#datamappingandtemplates) 时，需返回期望类型的值，或在列配置的 **name** 属性中定义不同的值。例如：

~~~jsx {7,10-12}
gantt.config.columns = [
    ...
    { name: "start_date", align: "center", width: 100, resize: true, 
        editor: start_dateEditor },
    { name: "end_date", align: "center", width: 100, resize: true, 
        editor: end_dateEditor },
    { name: "duration_formatted", 
        align: "center", width: 40, resize: true, 
        editor: durationEditor, 
        template: (task) => { 
            return formatter.format(task.duration_formatted); 
        }
    },
    ...
];
~~~

否则，Gantt 数据将不会被导出。 [查看相关示例](https://snippet.dhtmlx.com/q1lhyvt3)。

### Related API {#related-api}

- [exportToMSProject](api/method/exporttomsproject.md)
- [exportToPrimaveraP6](api/method/exporttoprimaverap6.md)
- [exportToICal](api/method/exporttoical.md)
- [exportToPDF](api/method/exporttopdf.md)
- [exportToPNG](api/method/exporttopng.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Related Guides {#related-guides}

- [Excel 的导出和导入](guides/excel.md)


