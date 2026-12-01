---
title: "配置 Lightbox 元素"
sidebar_label: "配置 Lightbox 元素"
---

# 配置 Lightbox 元素

Lightbox 是一个用于修改任务详细信息的编辑表单。

如需使用标签页、行和列或内置的依赖关系编辑，请使用[高级任务表单](guides/advanced-task-form.md)。

下方显示的是默认的 Lightbox。

![lightbox](/img/lightbox.png)

Lightbox 配置会因任务类型而异。每种类型的设置存储在 [lightbox](api/config/lightbox.md) 对象中：

- **gantt.config.lightbox.sections** - 用于常规任务。
- **gantt.config.lightbox.project_sections** - 用于项目任务。
- **gantt.config.lightbox.milestone_sections** - 用于里程碑。

你也可以 [添加自定义类型](guides/task-types.md#creating-a-custom-type) 并为其定义 Lightbox 结构。
有关详细信息，请参见 [任务类型](guides/task-types.md#specificlightboxpertasktype)。

整体类型结构如下所示：

- <span class="subproperty">**advanced?**</span> - (*boolean*) - 启用 `task_form` 插件时控制表单模式
- <span class="subproperty">**sections?**</span> - (*LightboxSectionEntry[] | LightboxTabSections*) - 常规任务的 sections，以及高级表单中的共享布局
- <span class="subproperty">**project_sections?**</span> - (*LightboxSectionEntry[] | LightboxTabSections*) - 项目任务的 sections
- <span class="subproperty">**milestone_sections?**</span> - (*LightboxSectionEntry[] | LightboxTabSections*) - 里程碑的 sections
- <span class="subproperty">**`<type>_sections`**</span> - (*LightboxSectionEntry[] | LightboxTabSections*) - 自定义任务类型的 sections

:::note
自 v7.1.13 起，如果 [gantt.config.csp](api/config/csp.md) 被设置为 *true*，或 Gantt 在 Salesforce 环境中运行，Lightbox 将在 Gantt 容器内呈现。
:::

## Lightbox 结构 {#lightbox-structure}

### 区段

Lightbox 的结构由 Lightbox 对象的 **sections** 属性指定：

~~~js
// 默认 Lightbox 定义
gantt.config.lightbox.sections = [
    { name: 'description', height: 70, map_to: 'text', type: 'textarea', focus: true },
    { name: 'time', height: 72, map_to: 'auto', type: 'duration' }
];
~~~

此经典 **sections** 数组中的每一项用于定义 Lightbox 的一个单独区段。
有关可用的区段属性，请参见 [Lightbox 配置](api/config/lightbox.md)。


### 区段控件 {#lightboxcontrols}

Lightbox 的每个区段都基于某种控件。Lightbox 中可使用的控件类型如下：

- [文本区域](guides/textarea.md) - 一个多行文本字段
- `text` - 单行文本输入框
- `combo` - 可搜索的选项列表
- `datepicker` - 单个日期的输入框
- `stepper` - 带增减按钮的数字输入框
- `switch` - 布尔值开关
- `progress` - 保存为小数的百分比输入框
- `calendar` - 任务日历选择器
- [时间](guides/time.md) - 通过指定任务的起始日期和结束日期来设置任务时长的一对选择器
- [时长](guides/duration.md) - 通过指定任务的起始日期和天数来设置任务时长的一组选择器
- [下拉框](guides/select.md) - 一个简单的选择框
- [类型选择](guides/typeselect.md) - 用于更改任务类型的下拉框
- [父任务](guides/parent.md) - 用于更改任务父级的下拉框
- [模板](guides/template.md) - 包含某些 HTML 内容的容器
- [复选框](guides/checkbox.md) - 用于开启/关闭一个或多个选项的复选框
- [单选按钮](guides/radio.md) - 用于从给定选项集中仅选择一个选项的单选按钮
- [资源](guides/resources.md) - 一种用于为任务分配若干资源的复杂控件
- [资源分配](guides/resource-assignments.md) - 为任务分配资源的扩展控件
- [约束](guides/constraint.md) - 用于为任务设置约束的复杂控件
- [基线](guides/baseline.md) - 用于为任务设置基线的复杂控件

有关依赖关系区段，请参见[高级表单字段列表](guides/advanced-task-form.md#fields)；有关工作量和调度模式控件，请参见[工作量字段指南](guides/effort-driven-tasks.md#editing-effort-fields)。

~~~js
const opts = [
    { key: 1, label: 'High' },
    { key: 2, label: 'Normal' },
    { key: 3, label: 'Low' }
];

gantt.config.lightbox.sections = [
    { name: 'description', height: 38, map_to: 'text', type: 'textarea', focus: true },
    { name: 'priority', height: 22, map_to: 'priority', type: 'select', options: opts },
    { name: 'time', height: 72, map_to: 'auto', type: 'duration' }
];
~~~