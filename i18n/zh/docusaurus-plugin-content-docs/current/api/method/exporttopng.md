---
sidebar_label: exportToPNG
title: exportToPNG method
description: "将甘特图导出为 PNG 格式"
---

# exportToPNG

### Description {#description}

@short: 将甘特图导出为 PNG 格式

@signature: exportToPNG: (_export_?: any) =\> void

### Parameters {#parameters}

- `export` - *object* - 可选，包含导出选项的对象（详见下文）

### Example {#example}

~~~jsx
gantt.exportToPNG();

//或
gantt.exportToPNG({
  name: "mygantt.png"
});

//或
gantt.exportToPNG({
    name: "mygantt.png",
    header: "<h1>My company</h1>",
    footer: "<h4>Bottom line</h4>",
    locale: "en",
    start: "01-04-2026",
    end: "11-04-2026",
    skin: "terrace",
    data: { },
    server: "https://myapp.com/myexport/gantt",
    raw: true,
    callback: (res) => {
        alert(res.url);
    }
});
~~~

### Details {#details}

:::note
该方法在 **export** 扩展中定义，因此您需要激活 [export_api](guides/extensions-list.md#export-service) 插件。请在 [](guides/export.md) 文章中阅读详细信息。
:::

:::note
对于 8.0 版本之前的 Gantt，需要在页面中引入 `https://export.dhtmlx.com/gantt/api.js` 脚本以使用在线导出服务，例如：

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~
 
:::

[](api/method/exporttopng.md) 方法接受一个对象参数，包含多个可选属性（所有属性均为可选）：

| 属性 | Description |
| --- | --- |
| **name** | (*string*) 输出文件的名称 |
| **skin** | (*'terrace', 'skyblue', 'meadow', 'broadway'*) 输出甘特图的皮肤 |
| **locale** | (*string*) 设置输出甘特图中使用的语言 |
| **start** | (*string*) 设置输出甘特图中呈现的数据范围的开始日期。日期格式由 [](api/config/date_format.md) 配置定义 |
| **end** | (*string*) 设置输出甘特图中呈现的数据范围的结束日期。日期格式由 [](api/config/date_format.md) 配置定义 |
| **data** | (*object*) 设置将在输出甘特图中呈现的自定义数据源 |
| **header** | (*string*) 指定将添加到输出 PDF 图像的页眉。注意，此处可以使用任何 HTML |
| **footer** | (*string*) 指定将添加到输出 PDF 图像的页脚。注意，此处可以使用任何 HTML |
| **server** | (*string*) 设置请求的 API 端点。可与导出服务的本地安装版本一起使用。默认值为 `https://export.dhtmlx.com/gantt` |
| **raw** | (*boolean*) 定义是否按原样导出所有甘特图标记（包括所有自定义元素）。默认为 *false*。[参阅详情](guides/export.md#exportingcustommarkupandstyles) |
| **callback** | (*function*) 如果你希望接收下载生成的 PNG 文件的 URL，可以使用 callback 属性。它接收一个包含 url 属性的 JSON 对象 |
| **additional_settings** | (*object*) 包含额外设置的对象。该对象可包含以下属性：<ul><li><b>width</b> - (<i>number\|string</i>) 输出页面的宽度</li><li><b>height</b> - (<i>number\|string</i>) 输出页面的高度</li>如果指定了 <b>slice_archive</b>，则 <b>width</b> 和 <b>height</b> 参数会被忽略。<li><b>slice_archive</b> - (<i>boolean\|object</i>) 允许将大图分片保存并打包到归档文件中。作为对象时，该属性接受 <b>width</b> 和 <b>height</b> 选项。如果未定义分片大小（即 <i>slice_archive: true</i>），默认大小为 1000×1000。</li><li><b>slice_check</b> - (<i>boolean</i>) 在归档中添加一个 HTML 页面。该页面可用于检查所有分片是否都已正确导出。</li></ul> |

## 分片导出大型甘特图 {#exporting-large-gantt-by-pieces}

最大导出尺寸限制为 10000×10000 像素。 

你可以通过 **additional_settings** 属性中的 **width**/**height** 属性增大其中一个尺寸，同时相应地减小另一个尺寸。但如果宽度与高度的乘积大于 100000000（10000×10000），输出的 PNG 图像会被裁剪。 

还可以使用该方法 **additional_settings** 属性中的 **slice_archive** 选项分片导出甘特图，并在归档文件中获取这些分片：

~~~js
gantt.exportToPNG({
    server: "https://export.dhtmlx.com/beta/gantt",
    additional_settings: {
        //width: 2000,
        //height: 2000,
        slice_archive: { width: 2000, height: 2000 },
        slice_check: true,
    }
});
~~~

**示例:** [导出为 PNG 图片](https://snippet.dhtmlx.com/2mprehlx)

你可以通过将 **slice_archive** 设置为带有 *width* 和 *height* 的对象来指定分片大小:

~~~js
slice_archive: { width: 2000, height: 2000 }
~~~

或者直接设置为 *true*，使用默认的 1000×1000 分片大小:

~~~js
slice_archive: true
~~~

## 时间限制 {#time-restrictions}

:::note
导出服务对处理时间有限制。 
:::

如果导出时间超过 20 秒，导出将被取消，且会显示以下错误:

~~~html
Error: Page render timeout: 20 seconds. Read more here: https://docs.dhtmlx.com/gantt/guides/export-common/#service-limits
~~~

如果多人同时导出 Gantt，处理时间可能比平时长。但这没关系，因为来自特定用户的导出请求所花费的时间会单独计数。

:::note
若需导出大型图表，可以使用[独立导出模块](https://dhtmlx.com/docs/products/dhtmlxGantt/export.shtml)。如果你是在 [Commercial](https://dhtmlx.com/docs/products/dhtmlxGantt/#licensing)、[Enterprise](https://dhtmlx.com/docs/products/dhtmlxGantt/#licensing) 或 [Ultimate](https://dhtmlx.com/docs/products/dhtmlxGantt/#licensing) 许可证下获得的 Gantt，该导出模块免费提供；你也可以[单独购买该模块](https://store.payproglobal.com/checkout?currency=USD&products[1][id]=55210)。 
:::

### Related API {#related-api}

- [exportToMSProject](api/method/exporttomsproject.md)
- [exportToPrimaveraP6](api/method/exporttoprimaverap6.md)
- [exportToExcel](api/method/exporttoexcel.md)
- [exportToICal](api/method/exporttoical.md)
- [exportToPDF](api/method/exporttopdf.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Related Guides {#related-guides}

- [导出为 PDF 和 PNG](guides/export.md)


