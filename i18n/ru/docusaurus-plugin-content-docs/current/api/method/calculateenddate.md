---
sidebar_label: calculateEndDate
title: calculateEndDate method
description: "вычисляет дату окончания задачи"
---

# calculateEndDate

### Description

@short: Определяет дату завершения задачи

@signature: calculateEndDate: (config: object, duration: number) =\> Date

### Parameters

- `config` - (required) *object | Date* - либо <a href="#configuration-object-properties">объект конфигурации временного диапазона</a> или начальная дата задачи
- `duration` - (optional) *number* - продолжительность задачи. Параметр обязателен, когда первый параметр указан как start_date

### Returns
- ` end_date` - (Date) - дата, на которую запланировано завершение задачи

### Example

~~~jsx
gantt.config.work_time = true;
gantt.init("gantt_here");
 
// calculate the end date using global worktime settings
gantt.calculateEndDate({start_date: new Date(2013,02,15), duration: 48});
// or
gantt.calculateEndDate(new Date(2013,02,15), 48);

// calculate end date for a specific task calendar
gantt.calculateEndDate({start_date: new Date(2013,02,15), duration: 48, task:task});
// or, a short form:
// will use calendar currently assigned to a task, task.start_date and task.duration
gantt.calculateEndDate(task);
~~~

### Details

:::note
Если включена опция [work_time](api/config/work_time.md), метод учитывает duration как рабочее время.
:::

- Если рабочее время включено, метод использует календарь задачи, когда передан параметр `task`. В противном случае используется явно указанный `calendar` или [глобальный календарь рабочего времени](guides/working-time.md#multipleworktimecalendars).
- В JavaScript используйте `gantt.calculateEndDate({ start_date, duration, calendar })`. В TypeScript-объявлении метода Gantt параметр `calendar` отсутствует. В типизированном коде вызывайте `calendar.calculateEndDate({ start_date, duration })` для [объекта calendar](api/other/calendar.md).
- Для задачи с [паузами](guides/resource-leveling.md) передайте саму задачу или включите её как `task`. Если запрошенная продолжительность положительна, а единица и шаг совпадают с настройками продолжительности диаграммы, Gantt планирует работу с учётом пауз, принимая переданную дату начала за их точку отсчёта.

Вы также можете вычислить начальную дату, используя метод **calculateEndDate**:

~~~js
//calculate the start date:
task.start_date = gantt.calculateEndDate({
    start_date: task.end_date,
    duration: -task.duration
});
~~~

## Свойства объекта конфигурации {#configuration-object-properties}

Объект конфигурации может содержать следующие свойства:

- **start_date** - (*Date*) дата начала выполнения задачи
- **duration** - (*number*) продолжительность задачи
- * **unit** - (*string*) optional, единица времени продолжительности: "minute", "hour", "day", "week", "month", "year"
- * **task** - (*object*) optional, объект задачи, для которого должна быть рассчитана продолжительность
* **calendar** - (*object*) необязательный, календарь рабочего времени, используемый в форме JavaScript-объекта, когда задача не указана

### Related API
- [calculateDuration](api/method/calculateduration.md)
- [calculateTaskLevel](api/method/calculatetasklevel.md)