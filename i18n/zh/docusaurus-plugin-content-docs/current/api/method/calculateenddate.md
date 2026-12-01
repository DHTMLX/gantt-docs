---
sidebar_label: calculateEndDate
title: calculateEndDate 方法
description: "计算任务的结束日期"
---

# calculateEndDate

### Description

@short: 计算任务的结束日期

@signature: calculateEndDate: (config: object, duration: number) =\> Date

### Parameters

- `config` - (required) *object | Date* - 作为一个时间跨度的配置对象(<a href="#configuration-object-properties">configuration object</a>), 或任务的开始日期
- `duration` - (optional) *number* - 任务的持续时间。当第一个参数被指定为 start_date 时，该参数为必填

### Returns
- ` end_date` - (Date) - 任务计划完成的日期

### Example

~~~jsx
gantt.config.work_time = true;
gantt.init("gantt_here");
 
// 使用全局工作时间设置计算结束日期
gantt.calculateEndDate({start_date: new Date(2013,02,15), duration: 48});
// 或者
gantt.calculateEndDate(new Date(2013,02,15), 48);

// 为特定任务日历计算结束日期
gantt.calculateEndDate({start_date: new Date(2013,02,15), duration: 48, task:task});
// 或者，简短形式：
// 将使用当前分配给任务的日历、task.start_date 和 task.duration
gantt.calculateEndDate(task);
~~~

### Details

:::note
如果启用了 [work_time](api/config/work_time.md) 选项，该方法会将持续时间视为工作时间。 
:::  

- 启用工作时间后，如果传入 `task`，该方法使用该任务的日历。否则使用显式指定的 `calendar` 或[全局工作时间日历](guides/working-time.md#multipleworktimecalendars)。
- 在 JavaScript 中，使用 `gantt.calculateEndDate({ start_date, duration, calendar })`。Gantt 方法的 TypeScript 声明中不包含 `calendar`。在带类型的代码中，请在[日历对象](api/other/calendar.md)上调用 `calendar.calculateEndDate({ start_date, duration })`。
- 对于带有[暂停](guides/resource-leveling.md)的任务，请传入任务本身或将其作为 `task` 包含在内。当请求的持续时间为正，且单位和步长与图表的持续时间设置一致时，Gantt 会围绕暂停安排工作，并以所提供的开始日期作为暂停的起点。


你也可以通过以下方式使用 **calculateEndDate** 计算开始日期:

~~~js
// 计算开始日期：
task.start_date = gantt.calculateEndDate({
    start_date: task.end_date,
    duration: -task.duration
});
~~~

## 配置对象属性 {#configuration-object-properties}

配置对象可以包含以下属性：

- **start_date** - (*Date*) 任务开始日期
- **duration** - (*number*) 任务的持续时间
* **unit** - (*string*) 可选，持续时间的时间单位："minute", "hour", "day", "week", "month", "year"
* **task** - (*object*) 可选，要计算持续时间的任务对象
* **calendar** - (*object*) 可选，在未提供任务时，以 JavaScript 对象形式使用的工作时间日历

### Related API
- [calculateDuration](api/method/calculateduration.md)
- [calculateTaskLevel](api/method/calculatetasklevel.md)