---
title: "迁移 PDF/PNG/Excel 模块"
sidebar_label: "PDF/PNG/Excel 模块迁移"
---

# 迁移 PDF/PNG/Excel 模块

本页列出了 [PDF、PNG、Excel 和 iCal 的导出模块](guides/pdf-export-module.md) 中在更新时可能需要你采取操作的变更。有关完整的变更列表，请参阅 [PDF 导出模块的新特性](guides/pdf-export-module-whatsnew.md)。

该模块从环境变量中读取设置。模块的 README 文件对所有设置进行了说明。

## 0.8 -> 0.9 {#08---09}

0.9.0 版本更改了多项默认值。在更新运行于你服务器上的模块之前，请查看下面的每个部分。

### MS Project 和 Primavera P6 请求 {#msp-service-endpoint}

PDF/PNG/Excel 模块不会转换 MS Project 和 Primavera P6 文件。它会将这些请求转发到 `MSP_SERVICE_ENDPOINT` 环境变量中的地址。请参阅 [两个模块如何协同工作](guides/export-modules.md#service-topology)。

从 0.9.0 开始，该变量没有默认值。如果未设置，模块不会发送任何内容，并返回以下错误：

~~~
MSP service endpoint is not configured
~~~

将该变量设置为以下地址之一：

- 在线导出服务，以保持早期版本的行为：

  ~~~
  MSP_SERVICE_ENDPOINT=https://export.dhtmlx.com/msproject
  ~~~

  此后模块会将 Gantt 数据以及上传的 MS Project 和 Primavera P6 文件发送到在线导出服务。

- 你自己的 [MS Project/P6 模块](guides/msp-export-module.md) 的根地址，以便将数据保留在你的网络内：

  ~~~
  MSP_SERVICE_ENDPOINT=http://localhost:5128
  ~~~

模块的 `docker-compose.yml` 文件中以被注释掉的行的形式包含此变量。

该变更不影响你直接发送到 MS Project/P6 模块的请求，即在 `exportToMSProject()`、`importFromMSProject()`、`exportToPrimaveraP6()` 和 `importFromPrimaveraP6()` 的 `server` 参数中指定其地址的请求。

### 渲染超时 {#render-timeouts}

从 0.9.0 开始，模块从其设置中获取渲染超时时间。当某个变量未设置时，将使用其默认值：

| 变量 | 默认值 | 限制内容 |
|---|---|---|
| `PAGE_RENDER_TIMEOUT` | `300000`（5 分钟） | 一次 PDF 或 PNG 渲染，一次 Gantt Excel 导出或导入 |
| `PROTOCOL_TIMEOUT` | `600000`（10 分钟） | 模块发送给 Chrome 的一条命令 |

- 这些值以毫秒为单位。
- 设置 `0` 可关闭超时。
- 空值（例如 `PAGE_RENDER_TIMEOUT=`）使用默认值。
- 保持 `PROTOCOL_TIMEOUT` 等于或大于 `PAGE_RENDER_TIMEOUT`。
- 如果你的 `docker-compose.yml` 或启动命令设置了某个变量，则使用该值而不是默认值。

当渲染时间超过 `PAGE_RENDER_TIMEOUT` 时，导出会停止。Gantt 导出报告 `Page render timeout` 错误，Scheduler 的 PDF 和 PNG 导出报告 `Timeout trigger` 错误。如果大型图表的导出因这些错误而失败，请增大超时时间。

使用 `merge_pages` 的 Gantt PDF 导出和使用 `slice_archive` 的 Gantt PNG 导出并不总是报告错误：它们可能只返回超时前已就绪的页面或图像。如果此类文件的页面或图像数量少于预期，请增大超时时间。

默认情况下，模块一次运行一个导出（`EXPORT_CONCURRENCY=1`），其他导出会等待它完成。在许多用户共享的模块上，较短的超时时间（例如 `PAGE_RENDER_TIMEOUT=20000`）可防止一个缓慢的导出阻塞其他导出。

### 导出大小限制 {#export-limits}

0.9.0 版本为 PDF 和 PNG 导出增加了限制。这些限制不适用于 Excel 和 iCal 导出。将限制设置为 `0` 可将其移除。

| 变量 | 默认值 | 限制内容 | 错误中的名称 |
|---|---|---|---|
| `EXPORT_MAX_TASKS` | `100000` | 一次 Gantt PDF 或 PNG 导出中的任务数量 | `Task count` |
| `EXPORT_MAX_LINKS` | `200000` | 一次 Gantt PDF 或 PNG 导出中的链接数量 | `Link count` |
| `EXPORT_MAX_COLUMNS` | `500` | 一次 Gantt PDF 或 PNG 导出中的网格列数量 | `Column count` |
| `EXPORT_MAX_PDF_PAGES` | `2000` | 使用 `merge_pages` 的 Gantt PDF 导出生成的页面数量 | `PDF page count` |
| `EXPORT_MAX_SLICE_COUNT` | `10000` | 使用 `slice_archive` 的 Gantt PNG 导出中的图像数量 | `PNG slice count` |
| `EXPORT_MAX_RENDER_DIMENSION` | `10000` | PDF 或 PNG 导出请求的宽度和高度，以及单张 PNG 图像的尺寸，以像素为单位 | - |

模块仅在图表数据中检查任务、链接和列的数量。使用 `raw: true` 的导出发送的是标记而不是数据，因此这三项限制不适用于它。

当导出超过某项数量限制时，它会失败并返回包含该计数名称的错误，例如：

~~~
Task count (120000) exceeds the server limit of 100000. Reduce the export or raise the corresponding limit.
~~~

其中一些错误以 `Internal server error.` 开头，后面跟着计数名称。请增大表格中同一行的变量。

`EXPORT_MAX_RENDER_DIMENSION` 不会导致错误：

- 导出请求中较大的 `width` 或 `height` 会被缩减到限制值。
- 大于限制的单张 PNG 图像会被裁剪到限制大小。
- 不带 `width`、`height` 和 `format` 的单页 PDF 导出采用图表的尺寸。

对于宽度超过约 10000 像素的 PNG 图像，Chrome 可能会留下空白区域，因此为 PNG 导出增大此限制时请谨慎。

### 队列限制 {#queue-limit}

`EXPORT_MAX_QUEUE` 变量设置在其他导出运行时可以等待的导出请求数量。从 0.9.0 开始，其默认值为 `100`。模块的 `docker-compose.yml` 文件设置了相同的值。

当队列已满时，模块会以 HTTP `503` 状态和 `Retry-After` 标头拒绝新请求。每个等待中的请求都会占用内存。如果你的用户经常同时导出，并且服务器有足够的内存，请增大该值。设置 `0` 可移除限制。

### 导出内容中的脚本 {#scripts-in-exported-content}

从 0.9.0 开始，模块渲染的页面带有内容安全策略（Content Security Policy）。在此页面上只有模块自身的脚本会运行。浏览器会阻止：

- 导出内容中的 `<script>` 元素，例如 `header` 或 `footer` 中的元素；
- 内联事件处理程序，例如 `onclick` 或 `onerror`；
- `<object>` 和 `<embed>` 元素。

样式、字体和图像仍会加载。如果你过去使用脚本来修改导出的图表，请在调用导出方法之前在应用程序中修改图表。然后使用 `raw: true` 按原样导出其标记，并在 `header` 中发送样式。请参阅 [导出自定义标记和样式](guides/export.md#exportingcustommarkupandstyles) 和 [输出文件的自定义样式](guides/export.md#customstylefortheoutputfile)。

### 任务字段、列标题和刻度标签中的 HTML {#html-sanitizing}

本节适用于 Gantt 的 PDF 和 PNG 导出。如果你的导出在任务字段、网格列标题或刻度标签中使用了标记，请检查这些标记在导出的文件中是否保留。

模块应用以下规则：

- 任务文本、以 `$` 开头的任务字段、网格列的标签以及时间线刻度的标签和格式保留任务文本允许的格式标记；
- 任务的其他字符串字段（包括网格列显示的值）允许更多标记。网格单元格还可以使用 `u`、`s`、`sub`、`sup`、`small`、`mark`、`del`、`ins`、`abbr`、`label` 和 `input` 元素（例如复选框）、`title`、`data-*` 和 `aria-*` 属性，以及带 `data:` URL 的图像；
- `id` 和 `parent` 字段不会改变；
- 当 `resource_id`、`calendar_id`、`owner_id` 和 `constraint_type` 字段不包含标记字符时，它们保持原值，因此 `R&D` 之类的值仍能与你的列表匹配。

这些规则不适用于使用 `raw: true` 的导出。

如果某个网格列在导出的文件中丢失了标记，请使用上面列出的元素和属性，或使用 CSS 类应用格式。

### 从 0.8.1 或更早版本更新 {#from-081}

0.8.2 版本增加了以下变更。如果你是从 0.8.1 或更早版本更新，请检查这些变更：

- **外部资源。** 模块不会从私有地址、环回地址、链路本地地址和云元数据地址加载样式表、字体和图像。来自公共互联网的资源照常加载。要从你网络内的服务器加载资源，请将其主机添加到 `EXPORT_ALLOWED_RESOURCE_HOSTS`（此后仅加载列出的主机），或设置 `EXPORT_BLOCK_PRIVATE_NETWORK=false`。
- **Chrome 沙箱。** 模块启动 Chrome 时启用沙箱。如果服务器不允许使用沙箱，模块会在不启用沙箱的情况下启动 Chrome 并写入一条警告。`CHROME_SANDBOX_MODE` 变量（`auto`、`on` 或 `off`）控制此行为。
- **Docker 卷。** 在 `docker-compose.yml` 中，数据卷挂载在 `FILES_ROOT`（`/home/pptruser/data`），因此已存储的导出在容器重启后会保留。如果你使用自己的 compose 文件，请将卷挂载到相同的路径。
