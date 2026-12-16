--- 
title: "导出模块：系统要求" 
sidebar_label: "系统要求" 
---

# 导出模块：系统要求

若要在您自己的服务器上安装[导出模块](guides/export-modules.md)，请确保您的系统满足下面每个模块的要求。

## PDF/PNG/Excel Service {#pdfpngexcel-service}

### 概述

导出为 PDF/PNG/Excel 是一个基于 JS 的跨平台 Node.js 应用。 


它以源代码和 Docker 镜像的形式分发。

### 系统需求

<table class="dp_table">
  <tr>
  <th><b>硬件</b></th><th><b>操作系统</b></th><th><b>运行时</b></th>
  </tr>
  <tr>
  <td>- 1 个 CPU 内核（共享虚拟核心也可用）- 至少 500MB RAM</td>
  <td>- Linux - Windows - MacOS</td>
  <td>- Node.js v22.12 或更高版本，或 - Docker</td>
  </tr>
</table>

导出所需的内存取决于图表的大小。导出大型图表为 PDF 时，通常 4GB RAM 即可满足需求。导出为 PNG 且图像达到最大尺寸 10000x10000 像素时，至少需要 4GB RAM。


## MS Project 与 Primavera P6 的导入与导出 {#import-and-export-from-ms-project-and-primavera-p6}

### 概述

导出到 MS Project 是一个用 C# 编写、在 Windows、MacOS、Linux 上运行的 .Net Core Framework 应用程序。

我们可以向您提供可在您自己的服务器或任意云服务提供商上部署的源代码。该源项目与 MS Visual Studio 2022 及以上版本兼容。

### 系统要求

<table class="dp_table">
  <tr>
  <th><b>硬件</b></th><th><b>操作系统</b></th><th><b>运行时</b></th>
  </tr>
  <tr>
  <td>- 1 个 CPU 内核（共享虚拟核心也可用）- 至少 1000MB RAM</td>
  <td>- Windows - MacOS - Linux</td>
  <td>- .NET Core 7.0+ 或 - Docker</td>
  </tr>
</table>

导入或导出所需的内存取决于文件。大型 MS Project 文件可能需要 6GB 或更多 RAM，因为模块会将整个已加载的项目保存在内存中。请参阅 [导入大文件](guides/msp-export-module.md#import-of-large-files)。
