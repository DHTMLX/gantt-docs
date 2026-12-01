---
sidebar_label: calculateDuration
title: calculateDuration 方法
description: "计算任务的持续时间"
---

# calculateDuration

### Description

@short: 计算任务的持续时间

@signature: calculateDuration: (config: object, end_date: Date) =\> number

### Parameters

- `config` - (required) *object | Date* - 要么是时间段的 <a href="#configuration-object-properties">配置对象</a>，要么是任务的开始日期
- `end_date` - (optional) *Date* -  任务的结束日期。当第一个参数指定为 start_date 时，该参数为必填。

### Returns
- ` duration` - (number) - 任务的持续时间，单位由 [duration_unit](api/config/duration_unit.md) 选项指定

### Example

~~~jsx
gantt.config.work_time = true;
gantt.init("gantt_here");

// 获取两个日期之间的工作时间时长
// （适用于有多个工作日历的任务）
gantt.calculateDuration({
    start_date: new Date(2013,02,15), 
    end_date: new Date(2013,02,25)
    /*,task: task*/
});

// or 
gantt.calculateDuration(task);

// or 
gantt.calculateDuration(new Date(2013,02,15), new Date(2013,02,25)); //->6
~~~ 

### Details

:::note
如果启用 [work_time](api/config/work_time.md) 选项，该方法将以工作时间计算任务的持续时间。 
:::

- 启用工作时间后，如果传入 `task`，该方法使用该任务的日历。否则使用显式指定的 `calendar` 或[全局工作时间日历](guides/working-time.md#getting-calendars)。
- 在 JavaScript 中，使用 `gantt.calculateDuration({ start_date, end_date, calendar })`。Gantt 方法的 TypeScript 声明中不包含 `calendar`。在带类型的代码中，请在[日历对象](api/other/calendar.md)上调用 `calendar.calculateDuration({ start_date, end_date })`。
- 传入任务或将其作为 `task` 包含在内，可在计算时考虑该任务的[暂停](guides/resource-leveling.md)。当结束日期晚于开始日期，且单位和步长与图表的持续时间设置一致时，Gantt 会将暂停计算在内。直接调用日历则只测量工作时间跨度，不会扣除暂停。

## 配置对象属性 {#configuration-object-properties}

配置对象可以包含以下属性：

- **start_date** - (*Date*) 任务计划开始的日期
- **end_date** - (*Date*) 任务计划完成的日期
* **task** - (*object*)    可选，需要计算持续时间的任务对象
* **calendar** - (*object*) 可选，在未提供任务时，以 JavaScript 对象形式使用的工作时间日历

### Related API
- [calculateEndDate](api/method/calculateenddate.md)
- [calculateTaskLevel](api/method/calculatetasklevel.md)

### Related Guides
- [工作时间计算](guides/working-time.md)