---
title: "约束控件"
sidebar_label: "约束控件"
---

# 约束控件

:::info
此功能仅包含在 PRO 版本中。
:::

一个用于设置 [甘特任务的时间约束](guides/auto-scheduling.md#timeconstraintsfortasks) 的复杂控件。

![约束控件](/img/constraint_control.png)

~~~js {3}
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "constraint", type: "constraint" },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~


**相关示例**： [Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


## 初始化 {#initialization}

当灯箱保存引入新的依赖冲突时，可使用[约束冲突解决](guides/auto-scheduling.md#resolving-constraint-conflicts)来显示可选方案。

要将 **constraint** 控件添加到灯箱，请按照下列步骤执行：

1. 在灯箱配置中添加一个部分：

~~~js {3}
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "constraint", type: "constraint" },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

2. 为该部分设置标签：

~~~js
gantt.locale.labels.section_constraint = "Constraint";
~~~


**相关示例**： [Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


## 属性 {#properties}

以下属性对 **constraint** 控件非常重要且常被设置（完整列表请参阅 [此处](api/config/lightbox.md)）：

- **name** - (*string*) 部分名称 
- **type** - (*string*) 该 [部分控件](guides/default-edit-form.md#lightboxcontrols) 的类型

