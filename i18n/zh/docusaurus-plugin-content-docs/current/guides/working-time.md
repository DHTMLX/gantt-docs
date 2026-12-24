---
title: "工作时间计算"
sidebar_label: "工作时间计算"
---

# 工作时间计算


默认情况下，dhtmlxGantt 按日历时间计算任务的持续时间。它假设任务的最终持续时间可以包含周末和节假日。

:::note
请查阅 [Task end date display & Inclusive end dates](guides/loading.md#taskenddatedisplayampinclusiveenddates) 文章，了解任务结束日期的格式。
:::


## 启用工作时间计算 {#enabling-work-time-calculation}

若要提供按工作时间计算任务持续时间的功能，请使用 [work_time](api/config/work_time.md) 选项：

**启用在工作时间内计算任务持续时间的模式**
~~~js
gantt.config.work_time = true;     // 从计算中移除非工作时间 /*!*/
gantt.config.skip_off_time = true; /*!*/   // 在图表中隐藏非工作时间
 
gantt.init("gantt_here");
~~~

请注意，[skip_off_time](api/config/skip_off_time.md) 配置选项仅在 PRO 版本中可用。


[仅包含工作日的持续时间](https://docs.dhtmlx.com/gantt/samples/09_worktime/02_working_days.html)


:::note
根据 [duration_unit](api/config/duration_unit.md) 的取值，dhtmlxGantt 会以不同的时间单位来计算任务的持续时间（例如，若
duration_unit = "hour"，则持续时间在工作时段内计算）。
:::

![calculating_different_time](/img/calculating_different_time.png)


## 小数格式的任务持续时间 {#taskdurationindecimalformat}

:::info
此功能仅在 PRO 版本中可用。
:::

从 v6.3 开始，dhtmlxGantt 允许将任务的持续时间以小数格式指定（如 "2.5 days"、 

"0.5 hours"、"3.75 hours"），这通过 [Duration Formatter](guides/formatters-ext.md) 模块实现。

需要记住的要点是，Gantt 在内部始终以整数值存储任务的持续时间。 

而提供的模块允许将用户输入的持续时间从一种格式解析为 Gantt 存储的格式（例如，输入 "1.5 hours" 时，Gantt 将存储分钟数 - `90`）。此外，存储的值可以转换回可读格式（将 `12` 小时转换为 "0.5 days"）。

![decimal_duration](/img/decimal_duration.png)

:::note
持续时间可以表示为小时、天或 [duration_unit](api/config/duration_unit.md) 配置支持的任何其他单位的分数，分钟除外。
:::


### 实现小数格式 {#implementing-decimal-format}

若要实现以小数格式显示任务持续时间，请按下列逻辑操作：

- 将 [duration_unit](api/config/duration_unit.md) 设置为 minute
 
~~~js
gantt.config.work_time = true;
gantt.config.duration_unit = "minute"; /*!*/
~~~

请注意，存储任务持续时间所用的单位需要小于以小数格式显示的数值所用的单位。简而言之：


    - 如果您希望用户能够将持续时间指定为一个小时的分数（例如 "0.5 hours"），需要将 [duration_unit](api/config/duration_unit.md) 设置为 minute 


    - 如果您希望用户能够将持续时间指定为一天的分数，需要将 [duration_unit](api/config/duration_unit.md) 设置为 hour。在这种情况下，用户将能够把任务持续时间输入为 "0.5 day"，但由于持续时间以整数小时存储，"0.5 hour" 将被向上取整为 1 小时。

:::note
默认情况下，任务日期会对齐到时间刻度。如果您的时间刻度以天为单位，您可能希望在同一天内拖放任务到不同的小时段时禁用它。 

要启用此拖放功能，您需要禁用 [round_dnd_dates](api/config/round_dnd_dates.md) 并为 [time_step](api/config/time_step.md) 设置合适的值。
:::
例如：

~~~js
// 全局时间步长为 15 分钟，需将持续时间单位设为 "minute"
gantt.config.time_step = 15;
gantt.config.round_dnd_dates = false;
~~~

或 

~~~js
// 全局时间步长为 1 小时 
// 当持续时间单位设为 "hour" 时，可以使用该值
gantt.config.time_step = 60;
gantt.config.round_dnd_dates = false;
~~~

- 为格式化任务持续时间创建 *formatter* 对象：

~~~js
// 格式化持续时间
const formatter = gantt.ext.formatters.durationFormatter({
    enter: "day", 
    store: "minute", // duration_unit
    format: "day",
    hoursPerDay: 8,
    hoursPerWeek: 40,
    daysPerMonth: 30
});
~~~

- 通过列参数的 **template** 属性定义一个返回*格式化后的任务持续时间*的模板函数，从而将 *formatter* 对象添加到 "Duration" 列：

~~~js
gantt.config.columns = [
    { name: "text", tree: true, width: 170, resize: true, editor: textEditor },
    { name: "start_date", align: "center", resize: true, editor: dateEditor },
    { name: "duration", label: "Duration", resize: true, align: "center",
        template: task => formatter.format(task.duration), width: 100 },
    { name: "add", width: 44 }
];
~~~

- 通过为 **time** 控件设置 **formatter** 属性，将 *formatter* 对象添加到灯箱部分中：

~~~js
gantt.config.lightbox.sections = [
    { name: "description", map_to: "text", type: "textarea", height: 70, focus: true },
    { name: "time", map_to: "auto", type: "duration", formatter: formatter }
];
~~~

- 如果在网格中启用了内联编辑，您还需要通过 **formatter** 属性将 *formatter* 对象添加到 durationEditor 对象中：

~~~js
const durationEditor = {
    type: "duration",
    map_to: "duration",
    formatter: formatter, /*!*/
    min: 0,
    max: 1000
};

gantt.config.columns = [
    { name: "text", tree: true, width: 170, resize: true },
    { name: "start_date", align: "center", resize: true },
    { name: "duration", label: "Duration", resize: true, align: "center", 
        template: (task) => formatter.format(task.duration),
        editor: durationEditor, width: 100 },
    { name: "add", width: 44 }
];
~~~

:::note
如果您的 Gantt 中任务持续时间已经以分钟、小时或其他单位存储，也可以使用 [Duration Formatter](guides/formatters-ext.md) 模块将持续时间以小数格式呈现。
:::


## 全局设置 {#global-settings}

### 设置工作时间 {#setting-the-working-time}

默认工作时间如下：

- 工作日：周一至周五。
- 工作时间：8:00-12:00，13:00-17:00。

要更改默认工作时间，请使用 [setWorkTime](api/method/setworktime.md) 方法：

~~~js title="Setting a custom working time"
// 更改工作日的工作时间
gantt.setWorkTime({ hours: ["9:00-18:00"] });

// 将所有周五设为休息日
gantt.setWorkTime({ day: 5, hours: false });

// 更改周五和周六的工作时间
gantt.setWorkTime({ day: 5, hours: ["8:00-12:00"] });
gantt.setWorkTime({ day: 6, hours: ["8:00-12:00"] });

// 将特定日期设为工作日 
gantt.setWorkTime({ date: new Date(2025, 2, 31) });

// 将特定日期设为休息日
gantt.setWorkTime({ date: new Date(2025, 0, 1), hours: false });
~~~

**相关示例**： [Custom working days and time](https://docs.dhtmlx.com/gantt/samples/09_worktime/04_custom_workday_duration.html)


### 为夜班设置工作时间 {#setting-working-time-hours-for-the-night-shift}

[setWorkTime](api/method/setworktime.md) 方法的配置对象中 **hours** 属性的工作时间设置，应按从较早时间段到较晚时间段的顺序指定，即按升序排列。如果按降序提供时间设置，其中一部分会被忽略。在下面的示例中，`18:00` 之后的时间段会被忽略：

~~~js
// 下面的设置不正确 
gantt.setWorkTime({ day: 5, hours: ["16:00-18:00", "14:00-15:00", "08:00-10:00"] });
gantt.setWorkTime({ day: 5, hours: ["16:00-18:00", "00:00-04:00", "05:00-06:00"] });
~~~

如果需要为夜班指定工作时间，请按以下方式设置： 

- 第一天的 24 小时以内
- 次日的 24 小时以内

例如：

~~~js
gantt.setWorkTime({ day: 5, hours: ["16:00-18:00"] });
gantt.setWorkTime({ day: 6, hours: ["00:00-04:00", "05:00-06:00"] });
~~~


### 配置工作时间规则 {#configuring-working-time-rules}

可以通过使用 [setWorkTime](api/method/setworktime.md) 方法的 **customWeeks** 属性，为不同时间段配置不同的工作时间规则。例如，您可以在冬季月份为默认工作时间应用单独的计划：

~~~js
//为冬季月份更改工作时间
gantt.setWorkTime({
    customWeeks: {
        winter: {
            from: new Date(2025, 11, 1), // 2025 年 12 月 1 日
            to: new Date(2026, 2, 1), // 2026 年 3 月 1 日 00:00
            hours: ["9:00-13:00", "14:00-16:00"],
            days: [1, 1, 1, 1, 0, 0, 0]
        }
    }
});
~~~

要不仅从小时到小时（如 "8:00-12:00"）指定工作时间，还要包括分钟（如 "8:15-12:45"），请将 [duration_unit](api/config/duration_unit.md) 配置设置为 *"minute"*。

~~~js title="Setting a custom working time up to minutes"
gantt.config.duration_unit = "minute";

// 将工作时间精确设置到分钟
gantt.setWorkTime({ hours: ["8:15-12:45"] });
~~~

:::note
7.0 版本之前一直使用的工作时间格式仍将照常工作：

~~~js
gantt.setWorkTime({ hours: [9, 18] });
~~~
:::


### 重写工作时间规则 {#re-writing-a-working-time-rule} 

注意，对同一日期的每次后续方法调用都会覆盖之前的工作时间规则。因此，如果您需要取消某条规则，请使用其他配置调用 [setWorkTime](api/method/setworktime.md) 方法： 

~~~js
gantt.setWorkTime({ hours: ["8:00-12:00"] });
gantt.setWorkTime({ hours: ["13:00-17:00"] });
//上述命令的结果为工作时间 13:00-17:00
//而不是两者的混合
~~~

### 设置自定义工作日/休息日 {#setting-custom-working-daysdays-off}

请注意，不可能应用不包含任何工作日/工作时段的工作时间设置。例如，以下用法将不可行：

~~~js
gantt.setWorkTime({ day: 0, hours: [] });
gantt.setWorkTime({ day: 1, hours: [] });
gantt.setWorkTime({ day: 2, hours: [] });
gantt.setWorkTime({ day: 3, hours: [] });
gantt.setWorkTime({ day: 4, hours: [] });
gantt.setWorkTime({ day: 5, hours: [] });
gantt.setWorkTime({ day: 6, hours: [] });
~~~

因此，Gantt 将忽略对其中某个工作日应用该方法，该日仍会包含工作时间。 

如果您尝试在某日期附近计算最近的工作时间或持续时间，将不存在该日期或持续时间。这意味着设置这样的日历没有意义。即使您为某些日期设定了工作小时，亦无法正确工作，因为 Gantt 只能在包含工作日/工作小时的日期范围内计算日期。若尝试在此范围之外计算日期，将导致缺少日期及各种错误。 

如果您希望创建一个日历，使某些月份甚至某些年份只有非工作日，请使用 **setWorkTime()** 方法的 *customWeeks* 设置。为在所需范围内指定工作日/工作小时，您需要：

- 将其分段为没有工作小时的区段
- 为必要日期设置工作小时

~~~js
gantt.setWorkTime({ date: new Date(2025, 3, 10), hours: ["8:00-12:00"] })
gantt.setWorkTime({ date: new Date(2025, 3, 11), hours: ["13:00-17:00"] })

gantt.setWorkTime({
    customWeeks: {
        period1: {
            from: new Date(2025, 3, 1),
            to: new Date(2025, 3, 10),
            hours: false,
        },

        period2: {
            from: new Date(2025, 3, 12),
            to: new Date(2025, 5, 1),
            hours: false,
        },

    }
});
~~~

**相关示例** [Using `customWeeks` to make all days in the calendar days-off](https://snippet.dhtmlx.com/i0o74zg7)


### 取消工作时间设置 {#unsetting-the-working-time}

你可以使用 [unsetWorkTime](api/method/unsetworktime.md) 方法取消工作时间设置：

~~~js
// changes the working time of working days from ["8:00-17:00"] to ["8:00-12:00"]
gantt.setWorkTime({ hours: ["8:00-12:00"] });
// unsets the working time
gantt.unsetWorkTime({ hours: ["8:00-12:00"] });
~~~


### 检查工作时间 {#checking-the-working-time}

要检查指定日期是否为工作时间，请使用 [isWorkTime](api/method/isworktime.md) 方法：

~~~js
// makes 1 January, 2025 a day off
gantt.setWorkTime({ date: new Date(2025, 0, 1), hours: false });
gantt.isWorkTime(new Date(2025, 0, 1)); // -> false  /*!*/

// makes 15 March, 2025 a working day from 9:00 till 18:00
gantt.setWorkTime({ date: new Date(2025, 2, 15), hours: ["8:00-17:00"] });
gantt.isWorkTime(new Date(2025, 2, 15, 10, 0), "hour"); // -> true  /*!*/
gantt.isWorkTime(new Date(2025, 2, 15, 8, 0), "hour"); // -> false  /*!*/
~~~


**相关示例**： [拖动时修正任务位置](https://docs.dhtmlx.com/gantt/samples/09_worktime/05_adjust_to_worktime.html)


### 获取工作时间 {#getting-the-working-time}

要获取指定日期的工作时段，请使用 [getWorkHours](api/method/getworkhours.md) 方法：

~~~js
gantt.getWorkHours(new Date(2025, 3, 30)); // -> ["8:00-17:00"]
~~~

要获取距指定日期最近的工作日，请使用 [getClosestWorkTime](api/method/getclosestworktime.md) 方法：

~~~js
gantt.getClosestWorkTime(new Date(2025, 3, 30));
~~~


### 重复特定的工作时间 {#repeating-the-specific-working-time}

你可能经常需要指定某些仅在特定日子重复的工作时间（例如每月最后一个星期五为短工作日，12 月 25 日为节假日），但要贯穿项目的整个时间跨度。

当前版本的 dhtmlxGantt 未提供用于设置此类工作时间的任何配置。 

该库仅允许你： 

- 为一周中的某一天（星期一、星期二……）指定工作时间
- 为特定日期（2025 年 6 月 4 日）指定工作时间
- 覆盖某个日期范围（2025 年 6 月 1 日 - 2025 年 9 月 1 日）的工作时间规则

因此，如果你的工作时间规则存在一些例外情况，需要手动获取符合规则的日期，并分别为这些日期逐一应用工作时间设置。

例如，你有一个持续 5 年的项目，希望将 1 月 1 日设为休息日，将每月最后一个星期五设为短工作日。 

要将 1 月 1 日指定为休息日，你只需像下面这样硬编码数值：

~~~js
gantt.setWorkTime({ hours: false, date: new Date(2025, 0, 1) });
gantt.setWorkTime({ hours: false, date: new Date(2026, 0, 1) });
gantt.setWorkTime({ hours: false, date: new Date(2027, 0, 1) });
gantt.setWorkTime({ hours: false, date: new Date(2028, 0, 1) });
gantt.setWorkTime({ hours: false, date: new Date(2029, 0, 1) });
~~~

下面的代码示例展示了如何在整个项目期间将每月最后一个星期五设为短工作日：

~~~js
const lastFridayOfMonth = (date) => {
    let lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

    if (lastDay.getDay() < 5) {
        lastDay.setDate(lastDay.getDate() - 7);
    }

    lastDay.setDate(lastDay.getDate() - (lastDay.getDay() - 5));

    return lastDay;
};

const projectStart = new Date(2025, 5, 1);
const projectEnd = new Date(2026, 5, 1);
let currentDate = new Date(projectStart);

while (currentDate <= projectEnd) {
    const lastFriday = lastFridayOfMonth(currentDate);
    gantt.setWorkTime({ hours: ["8:00-12:00", "13:00-15:00"], date: lastFriday });
    currentDate = gantt.date.add(currentDate, 1, "month");
}
~~~


### 为休息日时段着色 {#coloring-the-day-off-times}

要在图表区域对休息日时段进行着色，请使用 [timeline_cell_class](api/template/timeline_cell_class.md) 模板：

~~~js
gantt.templates.timeline_cell_class = (task, date) => 
    !gantt.isWorkTime({ task, date }) ? "week_end" : "";
~~~


**相关示例**： [Custom working days and time](https://docs.dhtmlx.com/gantt/samples/09_worktime/04_custom_workday_duration.html)


在 [Highlighting Time Slots](guides/highlighting-time-slots.md) 文章中了解更多信息。

:::note
要隐藏休息日时间，请使用文章 [Hiding Time Units in the Scale](guides/custom-scale.md) 中介绍的方法。
:::


## 多个工作时间日历 {#multipleworktimecalendars}

除了全局工作时间设置外，Gantt 还允许创建多个工作时间日历。您可以将它们分配给单独任务或一组任务。


### 创建工作日历 {#creating-a-working-calendar}

可以使用 [createCalendar](api/method/createcalendar.md) 方法创建一个新的日历实例。

该方法预设了两种可能的选项：

- 无参数调用时，创建一个全天候日历：每天 24 个工作小时，每周 7 天 

~~~js
const calendar = gantt.createCalendar();
~~~

- 如果您已有一个日历并希望在不同选项下复用它来创建一个新的日历，可以将现有日历作为参数传递给 [createCalendar](api/method/createcalendar.md) 方法

~~~js
const newCalendar = gantt.createCalendar(calendar);
~~~

日历对象最初与 Gantt 分离，直到将其加入 Gantt 之后才会生效。


### 将工作日历添加到 Gantt {#adding-a-working-calendar-into-gantt}

创建日历后，您需要通过 [addCalendar](api/method/addcalendar.md) 方法将其添加到 Gantt 中。这次同样有两种可能：

- 添加一个已有日历配置 

~~~js
const calendarId = gantt.addCalendar(calendar);
~~~

- 设置一个新的日历配置，其中包含日历 id 和带有工作日与工作时间的 **worktime** 对象：

~~~js
const calendarId = gantt.addCalendar({
    id: "custom", // 可选
    worktime: {
        hours: ["8:00-17:00"],
        days: [1, 1, 1, 1, 1, 1, 1]
    }
});
~~~

:::note
您也可以使用此选项来创建日历。
:::


### 为不同时间段配置不同的工作时间规则 {#rules_for_periods}

从 v7.1 开始，您可以在一个日历中为不同时间段设置不同的工作时间规则。例如，在将日历加入 Gantt 时为冬季月份应用单独的日程。为此，您需要使用 [addCalendar](api/method/addcalendar.md) 方法的 **customWeeks** 属性：

~~~js
const calendarId = gantt.addCalendar({
    id: "global", // 可选
    worktime: {
        hours: ["8:00-17:00"],
        days: [1, 1, 1, 1, 1, 1, 1],
        customWeeks: {
            winter: {
                from: new Date(2025, 11, 1), // 2025年12月1日
                to: new Date(2026, 2, 1), // 2026年3月1日 00:00
                hours: ["9:00-13:00", "14:00-16:00"],
                days: [1, 1, 1, 1, 0, 0, 0]
            }
        }
    }
});
~~~


**相关示例**： [Different worktimes for different time periods](https://docs.dhtmlx.com/gantt/samples/09_worktime/12_calendar_ranges.html)


### 变更工作时间 {#changing-working-hours}

您可以通过 [setWorkTime()](api/method/setworktime.md) 方法为日历的特定日期设置工作时间：

~~~js
const calendar = gantt.getCalendar("custom");
calendar.setWorkTime({ day: 6, hours: ["8:00-12:00"] });
calendar.setWorkTime({ date: new Date(2025, 0, 1), hours: ["8:00-12:00"] });
~~~


### 获取日历 {#getting-calendars}

您可以获取工作日历对象以便稍后使用。下面描述了几种可用的选项。


#### 获取全局 Gantt 日历 {#getting-the-global-gantt-calendar}

使用 [getCalendar](api/method/getcalendar.md) 方法获取全局 Gantt 日历对象：

~~~js
const calendar = gantt.getCalendar(id);
~~~

*calendar* 对象是 [calendar](api/other/calendar.md) 接口的一个实例。

默认日历实例（全局设置）可通过预定义的 **"global"** id 访问：

~~~js
const globalSettings = gantt.getCalendar("global");
~~~

当没有指定其他日历时，该日历被 [工作时间方法](guides/working-time.md#global-settings) 使用，并默认分配给任务。


#### 获取某个任务的当前日历 {#getting-the-current-calendar-of-a-task}

要获取分配给特定任务的工作日历对象，请应用 [getTaskCalendar](api/method/gettaskcalendar.md) 方法。需要将任务对象传递给该方法：

~~~js
const task = gantt.getTask(taskId);
const calendar = gantt.getTaskCalendar(task);

if (calendar.isWorkTime(date)) {
    alert("TaskWorkTime");
}
~~~


**相关示例**： [Task level calendars](https://docs.dhtmlx.com/gantt/samples/09_worktime/06_task_calendars.html)


如果在 gantt 配置中禁用了工作时间，该方法将返回一个 24/7 的工作时间日历。


### 使用全局方法访问日历 {#using-global-methods-to-access-calendars}

Gantt 对象的 [工作时间方法](guides/working-time.md#global-settings) 可用于在不手动访问日历的情况下计算特定任务的持续时间。 

在这种情况下，方法接收一个对象参数，其中相关的 "task" 对象作为其中一个属性传递。


- [**gantt.isWorkTime**](api/method/isworktime.md)

~~~js
if (gantt.isWorkTime({ date: date, task: task })) {
    alert(`Work time of a task: ${task.text}`);
}
~~~

等价于：

~~~js
const calendar = gantt.getTaskCalendar(task);

if (calendar.isWorkTime({ date: date })) {
    alert(`Work time of a task: ${task.text}`);
}
~~~

- [**gantt.calculateEndDate**](api/method/calculateenddate.md)

~~~js
const endDate = gantt.calculateEndDate({  
    start_date: date, duration: duration, task: task  
});
// 或
const endDate = gantt.calculateEndDate(task);
~~~

- [**gantt.calculateDuration**](api/method/calculateduration.md)

~~~js
const duration = gantt.calculateDuration({  
    start_date: start, end_date: end, task: task  
});
// 或
const duration = gantt.calculateDuration(task);
~~~

- [**gantt.getClosestWorkTime**](api/method/getclosestworktime.md)

~~~js
const closestTime = gantt.getClosestWorkTime({ date: date, task: task });
~~~


### 获取所有 Gantt 日历 {#getting-all-gantt-calendars}

要获取 Gantt 中添加的所有日历（全局日历和分配给各任务的日历），请使用 [getCalendars](api/method/getcalendars.md) 方法：

~~~js
const calendars = gantt.getCalendars();
~~~

该方法返回一个 [Calendar interface](api/other/calendar.md) 对象数组。


### 删除日历 {#deleting-calendars}

如果不再需要某个日历，可以通过 [deleteCalendar](api/method/deletecalendar.md) 方法将其移除。传递日历 id 给此方法：

~~~js
// 添加一个日历
gantt.addCalendar({
    id: "custom",
    worktime: {
        hours: ["8:00-17:00"],
        days: [1, 1, 1, 1, 1, 1, 1]
    }
});

// 删除一个日历
gantt.deleteCalendar("custom");
~~~


## 将日历分配给任务 {#assigningcalendartotask}

要为任务分配工作日历，您需要设置日历 id 和带有工作日和工作时间的 **worktime** 对象：

~~~js
gantt.addCalendar({
    id: "custom", // 可选
    worktime: {
        hours: ["8:00-17:00"],
        days: [1, 1, 1, 1, 1, 1, 1]
    }
});
~~~

然后在任务对象中将日历的 id 设置为 **"calendar_id"** 属性的值：

~~~js
{
    id: 2, text: "Task #1", start_date: "02-04-2025", duration: 8,
    calendar_id: "custom" /*!*/
}
~~~

您可以通过配置项 [calendar_property](api/config/calendar_property.md) 修改用于将日历绑定到任务的任务属性名称：

~~~js
gantt.config.calendar_property = "property_name";
~~~


**相关示例**： [Task level calendars](https://docs.dhtmlx.com/gantt/samples/09_worktime/06_task_calendars.html)


## 将日历分配给资源 {#assigningcalendartoresource}

:::info
此功能仅在 PRO 版本中可用。
:::

也可以为需要特定资源（人员、设备等）的任务分配特定的工作日历。 

例如，您可以根据任务所分配的用户，为任务设置单独的日历。操作顺序如下：

- 通过配置属性 [resource_property](api/config/resource_property.md) 定义任务对象中用于存储资源 id 的属性。在下例中，名为 **user** 的属性将存储用户 id：

~~~js
gantt.config.resource_property = "user";
~~~

- 使用 [resource_calendars](api/config/resource_calendars.md) 配置选项，为每个用户添加所需的日历，并将各日历分组到一个对象中。

~~~js
gantt.config.resource_calendars = {
    1 : gantt.addCalendar({
        worktime: {
            days: [0, 1, 1, 1, 1, 1, 0]
        }
    }),
    2 : gantt.addCalendar({
        worktime: {
            days: [1, 0, 0, 0, 0, 0, 1]
        }
    }),
    3 : gantt.addCalendar({
        worktime: {
            days: [0, 1, 1, 1, 0, 1, 1]
        }
    })
};
~~~

对象包含一组 *key:value* 对，其中 key 是资源的 id，value 对应 [addCalendar](api/method/addcalendar.md) 方法返回的日历的 id。

- 在任务配置对象中指定 **user** 属性。该属性的值应使用 **resource_calendars** 配置选项所定义对象中相应日历的键：

~~~js
{ id: 1, user: 1, text: "Project #2", start_date: "01-04-2025", duration: 5 },
{ id: 2, user: 0, text: "Task #1", start_date: "02-04-2025", duration: 2 },
{ id: 3, user: 2, text: "Task #2", start_date: "11-04-2025", duration: 4 },
{ id: 4, user: 3, text: "Task #3", start_date: "13-04-2025", duration: 3 },
{ id: 5, user: 0, text: "Task #1.1", start_date: "02-04-2025", duration: 7 },
{ id: 6, user: 1, text: "Task #1.2", start_date: "03-04-2025", duration: 7 }
~~~


[Resource level calendars](https://docs.dhtmlx.com/gantt/samples/09_worktime/07_resource_calendars.html)


:::note
请注意，当任务同时具有自定义日历和资源日历时，自定义日历具有更高的优先级，会覆盖资源日历设置。
:::


### 合并多个日历 {#mergingcalendars}

从 v7.0 起，可以将多个日历合并为一个日历。 


例如，您想为同一个任务设置两个或多个具有不同工作日历的资源。第一位资源的工作时间为 9:00-15:00，而另一位的工作时间为 12:00-17:00。合并后，您将得到一个工作时间为 12:00-15:00 的日历。

将 [dynamic_resource_calendars](api/config/dynamic_resource_calendars.md) 配置设为 true 将自动启用此特性： 

~~~js
gantt.config.dynamic_resource_calendars = true;
~~~


**相关示例**： [Merge work Calendars of different resources](https://docs.dhtmlx.com/gantt/samples/09_worktime/10_merge_calendars.html)


但您也可以使用 [mergeCalendars](api/method/mergecalendars.md) 方法手动合并日历：

~~~js
const johnCalendarId = gantt.addCalendar({
    worktime: {
        hours: ["0:00-24:00"],
        days: [0, 1, 1, 1, 1, 1, 0]
    }
});

const mikeCalendarId = gantt.addCalendar({
    worktime: {
        hours: ["8:00-12:00", "13:00-17:00"],
        days: [0, 1, 1, 1, 1, 1, 0]
    }
});

const joinedCalendar = gantt.mergeCalendars(
    gantt.getCalendar(mikeCalendarId),
    gantt.getCalendar(johnCalendarId)
);
~~~

在 [mergeCalendars()](api/method/mergecalendars.md) 文章中学习关于工作时间合并的逻辑。


## 将日历分配给项目 {#assigning-calendar-to-project}

:::info
此功能仅在 PRO 版本中可用。
:::

除了为特定任务或资源分配工作日历，您还可以为整个项目指定工作日历，以便任务可以继承其父项目所分配的同一日历。

任务继承日历的逻辑如下：

- 如果用户向带有任务的子项目分配了日历，则该子项目的所有任务都将使用此日历。 
- 如果某个任务被分配了个人日历，则它将使用自己的日历，而不是父项目的日历。

要启用此功能，需要将 [inherit_calendar](api/config/inherit_calendar.md) 配置选项设置为 *true*。默认此选项为禁用状态。

~~~js
gantt.config.inherit_calendar = true;
~~~

- 若为 true，未分配日历的任务将使用分配给其摘要父项的日历（该父项也可能从其父项继承日历）。
- 若为 false，未分配日历的任务将使用全局日历。

在下面的示例中，任务默认继承其父项目的日历。如果某个任务分配了不同的日历，则改用该日历。因此，“Task #2.2”和“Task #3”使用“Full week”日历，这与它们的父项目不同：

![项目的工作日历](/img/working_calendar_project.png)


**相关示例**： [Project level calendars](https://docs.dhtmlx.com/gantt/samples/09_worktime/08_project_calendars.html)


## 动态更改日历 {#changing-calendar-dynamically}

自 v7.0 起，Gantt 会检测任务日历的变化并自动重新计算任务时间。

不过，当任务的日历发生变化时，您也可以手动更新任务时间表。例如，可以从 lightbox 中更改日历：

~~~js
const updateTaskTiming = (task) => {
    task.start_date = gantt.getClosestWorkTime({
        dir: "future",
        date: task.start_date,
        unit: gantt.config.duration_unit,
        task: task
    });
    task.end_date = gantt.calculateEndDate(task);
};

gantt.attachEvent("onLightboxSave", (id, task, is_new) => {
    updateTaskTiming(task);
    return true;
});
~~~

或者，您也可以在需要时重新计算所有任务：

~~~js
gantt.batchUpdate(() => {
    gantt.eachTask((task) => {
        task.start_date = gantt.getClosestWorkTime({
            dir: "future",
            date: task.start_date,
            unit: gantt.config.duration_unit,
            task: task
        });
        task.end_date = gantt.calculateEndDate(task);
        gantt.updateTask(task.id);
    });
});
~~~

**相关示例**： [切换工作时间设置并将任务移动到工作日期](https://snippet.dhtmlx.com/6cvo9dy9)

**相关示例**： [切换工作时间设置并重新计算任务的结束日期](https://snippet.dhtmlx.com/wb8vc82p)

## 在 Day/Week 刻度中基于工作时间显示任务条 {#work-time-based-displaying-of-task-bars-in-dayweek-scales}

自 v9.1 起，Gantt 允许在任务对象配置中指定 `projection` 设置。通过该属性，您可以在 Day 和 Week 刻度中基于 **工作时间** 来设置任务条的位置与大小，而不是基于 00:00-24:00 的区间。

请查看[相关指南中](guides/configuring-time-scale.md#workhourawaretaskbarsrenderingindayweekscales)对**刻度投影**功能的详细说明。
