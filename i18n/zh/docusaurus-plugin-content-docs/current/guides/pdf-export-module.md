---
title: "PDF、PNG、Excel 和 iCal 的导出模块"
sidebar_label: "PDF/PNG/Excel 模块"
---

# PDF、PNG、Excel 和 iCal 的导出模块

本导出模块可以将数据导出为 PDF、PNG、Excel 和 iCal 文件。它可以在任意平台上作为 Node.js 应用程序或作为 Docker 镜像进行安装。

它不包含 MS Project 和 Primavera 文件的导入/导出功能。如果你需要这样的功能，你应该使用 [对应的导出模块](guides/msp-export-module.md) 或我们的在线服务器。

:::note
此模块会将 MS Project 和 Primavera P6 请求转发到 `MSP_SERVICE_ENDPOINT` 环境变量中的地址。从 0.9.0 版本开始，该变量没有默认值：请将其设置为 `https://export.dhtmlx.com/msproject` 的在线导出服务，或设置为你自己的 MS Project 导出模块。在未设置该变量时，0.8.4 及更早版本使用在线导出服务。请参阅 [两个模块如何协同工作](guides/export-modules.md#service-topology)。
:::


## 安装指南

首先，你需要下载并安装 Node.js。你可以在[其官方网站](https://nodejs.org/en/)上找到安装说明。

你可以在客户端区域的 Downloads 选项卡中下载导出模块。请查看下图：

![PDF export module download](/img/pdf_export_module_download.png)

下载该文件后，将其解压到任意位置，然后打开命令行并导航到包含导出模块的文件夹。例如：

~~~
cd C:\export_module
~~~

然后你需要为应用安装模块：

~~~
npm install
~~~

在 0.7.7 及更早版本中，你需要 [在没有图形界面的计算机上安装额外组件](#using-server-without-graphical-interface)。

要启动导出模块，请使用以下命令：

~~~
npm start
~~~

要检查服务是否正常运行，请打开网址:[http://localhost:3200/test](http://localhost:3200/test)。

或者，您也可以访问主页 [http://localhost:3200](http://localhost:3200) 并点击 Test 链接。

## 配置 {#configuration}

该模块从环境变量中读取设置，例如：

~~~
PAGE_RENDER_TIMEOUT=600000 npm start
~~~

在 Docker 中，请在 `docker-compose.yml` 的 `environment` 部分中设置变量，或使用 `docker run` 的 `-e` 选项设置。模块的 README 文件对所有设置进行了说明。

0.9.0 版本增加了以下设置或更改了其默认值。更新模块时请检查它们：

| 变量 | 默认值 | 说明 |
|---|---|---|
| `MSP_SERVICE_ENDPOINT` | 无 | MS Project 和 Primavera P6 请求的地址。请参阅 [MS Project 和 Primavera P6 请求](guides/pdf-export-module-migration.md#msp-service-endpoint) |
| `PAGE_RENDER_TIMEOUT` | `300000` | 一次渲染的时间限制，以毫秒为单位。`0` 表示关闭该限制。请参阅 [渲染超时](guides/pdf-export-module-migration.md#render-timeouts) |
| `PROTOCOL_TIMEOUT` | `600000` | 发送给 Chrome 的一条命令的时间限制，以毫秒为单位。`0` 表示关闭该限制 |
| `EXPORT_MAX_QUEUE` | `100` | 可以等待导出的请求数量。`0` 表示移除该限制。请参阅 [队列限制](guides/pdf-export-module-migration.md#queue-limit) |
| `EXPORT_MAX_RENDER_DIMENSION`, `EXPORT_MAX_SLICE_COUNT`, `EXPORT_MAX_PDF_PAGES`, `EXPORT_MAX_TASKS`, `EXPORT_MAX_LINKS`, `EXPORT_MAX_COLUMNS` | 请参阅 [导出大小限制](guides/pdf-export-module-migration.md#export-limits) | PDF 和 PNG 导出的限制。`0` 表示移除某项限制 |

## 无图形界面的服务器使用 {#using-server-without-graphical-interface}

本节适用于 0.7.7 及更早版本，这些版本使用 Electron 渲染图表。0.8.0 及更高版本使用 Puppeteer 在无头 Chrome 中渲染图表，不需要 Xvfb。

如果你计划在无头服务器上使用导出模块，需要安装额外的组件。以下是在基于 Deb 的发行版上的命令：

~~~
apt-get install -y xvfb libgtk2.0-0 libgtk-3-0 libgbm-dev 
libnotify-dev libnss3 libxss1 libasound2 libxtst6 xauth
~~~

以下是在基于 RPM 的发行版上的命令：

~~~
yum install -y xorg-x11-server-Xvfb gtk2-devel gtk3-devel 
libnotify-devel GConf2 nss libXScrnSaver alsa-lib
~~~

然后你需要使用另一个命令来运行它：

~~~
npm run start:docker
~~~

或

~~~
xvfb-run node index.js
~~~

## 解决问题

### 旧版 Node.js

导出模块兼容 Node.js v22.12 及更高版本。如果你使用的是旧版本，请更新 Node.js。

### MS Project 导出返回 "MSP service endpoint is not configured" {#ms-project-export-returns-msp-service-endpoint-is-not-configured}

在你设置 `MSP_SERVICE_ENDPOINT` 环境变量之前，0.9.0 及更高版本不会将 MS Project 和 Primavera P6 请求发送到任何地方。请参阅 [MS Project 和 Primavera P6 请求](guides/pdf-export-module-migration.md#msp-service-endpoint)。

### 导出失败并显示 "Page render timeout" 或 "Timeout trigger" {#export-fails-with-page-render-timeout-or-timeout-trigger}

导出耗时超过了 `PAGE_RENDER_TIMEOUT`。Gantt 导出报告 `Page render timeout`，Scheduler 的 PDF 和 PNG 导出报告 `Timeout trigger`。在 0.9.0 及更高版本中，未设置该变量时默认值为 5 分钟。对于大型图表，请增大该值。使用 `merge_pages` 的 Gantt PDF 导出和使用 `slice_archive` 的 Gantt PNG 导出可能返回不完整的文件而不是错误。请参阅 [渲染超时](guides/pdf-export-module-migration.md#render-timeouts)。

### 导出失败并显示 "exceeds the server limit" {#export-fails-with-exceeds-the-server-limit}

PDF 或 PNG 导出的任务、链接、网格列、PDF 页面或 PNG 分块数量超过了模块允许的数量。错误中包含该计数的名称，例如 `Task count`。请在 [导出大小限制](guides/pdf-export-module-migration.md#export-limits) 的表格中找到此名称，并增大同一行中的变量。

### 导出请求返回 HTTP 503 {#export-requests-return-http-503}

等待导出的队列已满。请稍后重新发送请求，或增大 `EXPORT_MAX_QUEUE`。请参阅 [队列限制](guides/pdf-export-module-migration.md#queue-limit)。

### 导出到 PDF 永远不结束

如果你在 Windows 上使用自定义 DPI 设置或字体，0.6.7 及更早版本的 Electron 组件存在一个 bug。要使其正常工作，你需要安装较早的版本：

~~~
npm install electron@6.1
~~~

### Mac M1 上的 PDF/PNG 不工作

该问题出现在 0.6.7 及更早版本中。要解决此问题，请更新导出模块。

这些版本所使用的 Electron 版本没有为 Darwin-ARM64 架构提供构建。如果你无法更新模块，可以尝试安装 Electron 11 作为变通办法：

~~~
npm install electron@11
~~~

基本导出功能应能正常工作，但我们尚未检查该版本下的所有功能是否都能正确运行。

### 导出到 PDF 不工作

可能原因有很多。你需要检查错误信息。

如果你收到以下错误之一：

* Failed to get crash dump id

* Electron crashed!

* Chrome launch failed

最可能的原因是渲染图表的浏览器无法在你的服务器上启动：

- 0.8.0 及更高版本使用 Puppeteer 渲染图表，并将 `Chrome launch failed` 写入其控制台输出。请检查服务器是否具有 Chrome 所需的系统库，参见 Puppeteer 文档中的 [Chrome doesn't launch on Linux](https://pptr.dev/troubleshooting#chrome-doesnt-launch-on-linux)。
- 0.7.7 及更早版本使用 Electron 渲染图表。如果导出模块在无头服务器上运行，你需要 [安装用于 PDF 和 PNG 导出的必要组件](#using-server-without-graphical-interface)。

或者，你可以构建 Docker 镜像：它包含导出模块所需的所有组件。

### 使用 Docker 镜像

使用以下命令构建 Docker 镜像：

~~~
docker build -t dhtmlx/scheduler-gantt-export ./
~~~

使用下面的命令运行 Docker 镜像：

~~~
docker run -d -p 3200:3200 dhtmlx/scheduler-gantt-export
~~~

3200 是 Docker 服务将要监听的端口。
