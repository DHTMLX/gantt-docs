---
title: "订阅过期后的软件包使用"
sidebar_label: "订阅过期后"
description: "当订阅结束时，您对付费 DHTMLX @dhx Gantt npm 包的访问权限会发生什么变化，以及如何备份它们。"
---

# 订阅过期后的软件包使用

付费的 Gantt 软件包——商业 JavaScript 库（`@dhx/gantt`）以及框架封装（`@dhx/react-gantt`、`@dhx/angular-gantt`、`@dhx/vue-gantt`）——托管在位于 `https://npm.dhtmlx.com` 的私有注册表中。该注册表上的账户在订阅到期后仍然有效：你仍可以登录并安装订阅有效期间你有权访问的软件包版本。要获取更新的版本，请续订订阅。

根据您的许可证，您有权使用的版本仍归您所有。本地备份是可选的。备份后，即使无法访问 `npm.dhtmlx.com`，您也可以安装这些版本，例如在离线构建环境中或从您自己的注册表安装。

:::note
这仅适用于付费的 `@dhx` 软件包。公开的 `dhtmlx-gantt`（社区版）和 `@dhtmlx/trial-*`（评估版）软件包位于公共 npm 注册表中，不受影响。
:::

## 备份您的软件包

### 1. 将软件包安装到一个临时项目中

~~~bash
mkdir dhtmlx-backup
cd dhtmlx-backup
npm init -y
npm install <your-dhtmlx-packages>   # e.g. npm install @dhx/gantt @dhx/react-gantt
~~~

### 2. 打包每个库

已安装的库位于 `node_modules/@dhx`。对于您要保留的每个包，运行 `npm pack`：

~~~bash
cd node_modules/@dhx/<package-name>
npm pack
~~~

这会在当前目录生成一个 `.tgz` 文件（例如 `dhx-gantt-9.0.10.tgz`）。将生成的 `.tgz` 文件复制到一个安全的位置，例如项目中的 `./lib/` 文件夹。

## 使用备份的软件包

在项目的 `package.json` 中引用本地的 `.tgz` 文件，而不是注册表：

~~~json
"dependencies": {
  "@dhx/gantt": "file:./lib/dhx-gantt-9.0.10.tgz"
}
~~~

然后像往常一样运行 `npm install`。npm 将从本地文件解析依赖，因此无需访问注册表。

对于依赖 `@dhx/gantt` 的 PRO 版封装，请备份同一版本的两个软件包。请同时列出两个 tarball，以便 npm 能在本地解析核心库。例如，将下面的文件名替换为你的 React 封装和核心库归档文件。

~~~json
"dependencies": {
  "@dhx/react-gantt": "file:./lib/wrapper.tgz",
  "@dhx/gantt": "file:./lib/core.tgz"
}
~~~

使用 pnpm 时，还需在工作区根目录的 `pnpm-workspace.yaml` 中添加此覆盖项。请使用同一个核心库归档文件。

~~~yaml
overrides:
  "@dhx/gantt": "file:./lib/core.tgz"
~~~

## 发布到您自己的私有注册表

如果您维护自己的 npm 注册表，您可以将备份的软件包重新发布到那里，而不是引用本地文件。将软件包提取到一个新文件夹中（或从 `node_modules/@dhx/<package-name>` 复制），打开其 `package.json`，并将 `publishConfig` 指向您的注册表：

~~~json
"publishConfig": {
  "registry": "https://your.registry.example.com"
}
~~~

然后发布它：

~~~bash
npm publish
~~~

## 如果无法访问您的软件包

如果您无法登录 `npm.dhtmlx.com` 或安装您有权获取的版本，请通过 [info@dhtmlx.com](mailto:info@dhtmlx.com) 给我们发送电子邮件，我们将向您提供您有权获取的最新版本。
