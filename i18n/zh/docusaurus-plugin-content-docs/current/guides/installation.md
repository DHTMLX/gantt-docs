--- 
title: "如何安装 dhtmlxGantt"
sidebar_label: "安装"
---

# 如何安装 dhtmlxGantt

你可以使用 [npm](https://www.npmjs.com/) 包管理器将 dhtmlxGantt 包安装到你的项目中。

也可以通过 CDN 引入所需的 JS/CSS 文件。

:::tip 使用前端框架？
如果你正在使用 React、Angular 或 Vue 进行开发，请使用对应的封装包及其安装指南，而不是核心库：

- [React Gantt 安装](integrations/react/installation.md)
- [Angular Gantt 安装](integrations/angular/installation.md)
- [Vue Gantt 安装](integrations/vue/installation.md)

| 框架 | Community 版（MIT） | PRO 版 | 公开试用版 |
| --- | --- | --- | --- |
| React | `@dhtmlx/react-gantt-community` | `@dhx/react-gantt` | `@dhtmlx/trial-react-gantt` |
| Vue | `@dhtmlx/vue-gantt-community` | `@dhx/vue-gantt` | `@dhtmlx/trial-vue-gantt` |
| Angular | `@dhtmlx/angular-gantt-community` | `@dhx/angular-gantt` | `@dhtmlx/trial-angular-gantt` |

Community 版封装会安装与封装版本相同的 `dhtmlx-gantt`，PRO 版封装会安装与封装版本相同的 `@dhx/gantt`。公开试用版内置核心库。私有试用版（`@dhx/trial-react-gantt`、`@dhx/trial-vue-gantt`、`@dhx/trial-angular-gantt`）会安装匹配的 `@dhx/trial-gantt`。

本指南其余部分介绍核心 JavaScript 库。
:::

## npm - 评估版和 PRO 版本 {#npmevaluationandproversions}

评估版和专业版构建发布在 DHTMLX 私有 npm 注册表的 `@dhx` 作用域下。请先将 `@dhx` 作用域指向该注册表：

~~~bash
npm config set @dhx:registry=https://npm.dhtmlx.com
~~~

**Professional Evaluation 版本**

评估版构建功能完备，但会显示水印，表明其运行在评估模式下。请使用 npm 安装：

~~~bash
npm install @dhx/trial-gantt
~~~

你也可以在网站上[开始正式评估](https://dhtmlx.com/docs/products/dhtmlxGantt/download.shtml)。正式试用（为期 30 天）提供免费技术支持，并包含可下载的离线示例。

**Professional 版本**

专业版构建面向生产环境，需要有效的商业许可证。获得许可证后，请在 [Client's Area](https://dhtmlx.com/clients/) 生成 npm 凭据，并登录注册表：

~~~bash
npm login --registry=https://npm.dhtmlx.com --scope=@dhx
~~~

然后安装该包：

~~~bash
npm install @dhx/gantt
~~~

订阅到期后，你仍可以安装订阅有效期间你有权访问的软件包版本。要获取更新的版本，请续订订阅。参见 [订阅过期后的软件包使用](guides/using-packages-after-subscription-expires.md)。

## 从试用包迁移到商业包

大多数项目先使用评估版，待商业许可证到位后再切换。两者共享相同的 API，因此迁移基本是机械性的：

1. [配置私有注册表并使用商业凭据登录](#npmevaluationandproversions)。
2. 在 `package.json` 中，将 `@dhx/trial-gantt` 依赖替换为 `@dhx/gantt`（保留你需要的版本）。
3. 将代码中所有 `@dhx/trial-gantt` 引用更新为 `@dhx/gantt`，包括单独引入样式表时的 CSS 导入。
4. 运行 `npm install` 并重新构建。

在项目中搜索残留的 `@dhx/trial-gantt` 引用，CSS 导入最容易遗漏。如需验证没有评估版文件残留，请参阅 [卸载试用版本](#uninstall-trial-version)。水印消失且 UI 行为完全一致后，切换即告完成。

## npm - Community edition

你可以从 [npmjs.com](https://www.npmjs.com/package/dhtmlx-gantt) 安装 dhtmlxGantt 的免费 Community edition，执行以下命令：

~~~html
npm install dhtmlx-gantt
~~~

:::note
从 v10 开始，公开的 `dhtmlx-gantt` 包是 **社区版**，在 **MIT 许可证** 下分发。该包的早期版本（v9.x 及以下）是遗留的 **GPL** 版本；GPL v2 仍然适用于这些版本。
:::


## CDN

要从 CDN 包含 JS/CSS 文件，你应设置指向 **dhtmlxgantt.js** 和 **dhtmlxgantt.css** 的直接链接：

~~~html
<link rel="stylesheet" href="https://cdn.dhtmlx.com/gantt/edge/dhtmlxgantt.css" 
    type="text/css"> 
<script src="https://cdn.dhtmlx.com/gantt/edge/dhtmlxgantt.js"></script>
~~~

你可以在一个[单独的文章](guides/cdn-links-list.md)中找到可包含的 CDN 链接完整列表，具体取决于 dhtmlxGantt 的版本。

:::note
对于 v10 及更高版本，CDN 提供的 **社区版** 在 MIT 许可证下。
:::

## 下载软件包

### Community edition

[从 GitHub 下载 dhtmlxGantt Community edition 的免费包](https://github.com/DHTMLX/gantt)。

### 遗留 GPL 版本

在 v10 之前的免费版本是以 **GPL** 许可证分发的。这些版本（v9.x 及更早）仍然可用，且 GPL v2 仍适用于它们；它们位于 [主 GitHub 仓库](https://github.com/DHTMLX/gantt) 的专门分支中，但不再 actively maintained（不再积极维护）。 


### PRO 版本 {#adding-pro-edition-into-project}

如果你拥有组件的 PRO 版本，需要前往 [Client Area](https://dhtmlx.com/clients/) 并在那里下载 PRO 包。

无论版本如何，请将下载的包解压到你项目中的某个文件夹。然后在页面中包含 **dhtmlxgantt.js** 和 **dhtmlxgantt.css** 文件。确保为这些文件设置正确的相对路径：

~~~html
<script type="text/javascript" src="codebase/dhtmlxgantt.js"></script>  
<link rel="stylesheet" href="codebase/dhtmlxgantt.css">
~~~

## 将 PRO 版加入到项目

### **安装 Pro 版本**

:::note
在安装 Gantt 的 Pro 版本之前，应该先 [卸载试用版本包](#uninstall-trial-version)（如果你已安装）
:::

专业版和评估版从上文描述的 [私有 npm 注册表](#npmevaluationandproversions) 安装。如果无法使用该方式，还有另外两种添加 Pro 版本的方法：
 
- 你可以手动将 Pro 版本添加到你的项目中
- 你也可以通过本地目录从 npm 将 Pro 版本安装到你的项目中

### 从本地文件夹安装包 {#installfromlocalfolder}

若使用 **npm**，可以通过本地文件夹安装 Pro 包，使用 [`npm install ./local_path`](https://docs.npmjs.com/cli/install/) 或 [`npm link`](https://docs.npmjs.com/cli/link/)。
两种变体都有逐步说明：

#### npm install

1. 将 Gantt 包复制到本地某个目录。
2. 进入你的项目目录。 
3. 运行 `npm install ../gantt-local-package-path`。

#### npm link

1. 将 Gantt 包复制到本地某个目录。
2. 在包目录中运行 `npm link`。
3. 进入你的项目目录。
4. 运行 `npm link dhtmlx-gantt`。

要查看 Community 与 PRO 版本之间的差异，请查看相关文档 [Community 版与 PRO 版对比](guides/editions-comparison.md)。

### **卸载试用版本** {#uninstall-trial-version} 

安装 Pro 版本的正确方法是卸载试用版本包：

~~~js
npm uninstall @dhx/trial-gantt
~~~

然后你需要彻底检查你的应用程序中是否没有任何 *dhtmlxgantt.js* 文件。

**在 Linux 和 macOS 上**，你可以在终端使用以下命令：

~~~js
grep -rin "dhtmlxGantt v"
grep -rin evaluation
~~~

**在 Windows 上**，你可以在命令行使用以下命令：

~~~js
findstr /mis "dhtmlxGantt v" path_to_your_app\*
findstr /mis "evaluation" path_to_your_app\*
~~~

之后你即可按照上述方法安装 Gantt 图表的 Pro 版本。
