---
sidebar_label: getGanttInstance
title: getGanttInstance
description: "一個可用於建立 dhtmlxGantt 圖表新實例的工廠對象"
---

# getGanttInstance

:::info
该功能在 Gantt PRO 版本中提供，适用于 Commercial（自 2021 年 10 月 6 日起）、Enterprise 与 Ultimate 许可。
:::

### Description

@short: 一个可用于创建 dhtmlxGantt 图表新实例的工厂对象

@signature: Gantt: object

### Example

~~~jsx
// can be used as a global object
const myGantt = Gantt.getGanttInstance();

// or imported from `dhtmlxgantt.js` as a module
import { Gantt } from 'dhtmlx-gantt';
...
const myGantt = Gantt.getGanttInstance();
~~~

## 方法

- **getGanttInstance(ganttConfig)** - 用于创建一个新的 dhtmlxGantt 实例。参数如下：
    - **ganttConfig** - (*object*) 可选，用于新建甘特图实例的 [配置对象](guides/multiple-gantts.md#gantt-instance-configuration)。

Example:

~~~js
const myGantt = Gantt.getGanttInstance();
~~~

当不再需要时，可以使用该实例的 `destructor()` 方法销毁 gantt 实例，例如：

~~~js
const myGantt = Gantt.getGanttInstance();
...
myGantt.destructor();
~~~

### registerSchedulingEngine {#registerschedulingengine}

`Gantt.registerSchedulingEngine(name: string, createEngine: () => SchedulingEngine): void` 用于注册一个具名的调度提供程序。工厂函数必须为每个图表返回一个新的提供程序。内置名称 `"v2"` 为保留名称。使用其他名称重新注册时，会更新后续引擎实例所使用的工厂函数。

对于使用 PRO 自动调度插件的图表，请设置 [auto_scheduling.engine](api/config/auto_scheduling.md#engine) 以选择已注册的引擎。

### createPlanningEngine {#createplanningengine}

`Gantt.createPlanningEngine(plen: PlanningEngineModule): SchedulingEngine` 为单独加载并已初始化的 PlanningEngine 模块创建 Gantt 适配器。该模块必须提供兼容的 `Project` 构造函数，该构造函数接受可选设置 `{ dates?: "string" | "date" }`。

请在传递给 `registerSchedulingEngine()` 的工厂函数中使用此方法。该方法可用于提供该适配器的 PRO 浏览器和 Node.js 构建包。示例请参阅 [Using PlanningEngine with Gantt](guides/planning-engine.md)。

这两个调度提供程序方法均在 v10.1 中添加。
