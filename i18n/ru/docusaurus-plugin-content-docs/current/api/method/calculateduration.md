---
sidebar_label: calculateDuration
title: calculateDuration метод
description: "вычисляет продолжительность задачи"
---

# calculateDuration

### Description

@short: Вычисляет продолжительность задачи

@signature: calculateDuration: (config: object, end_date: Date) => number

### Parameters

- `config` - (required) *object | Date* - либо <a href="#configuration-object-properties">объект конфигурации временного диапазона</a> или начальная дата задачи
- `end_date` - (optional) *Date* -  конечная дата задачи. Параметр обязателен, если первый параметр указан как start_date.

### Returns
- ` duration` - (number) - продолжительность задачи в единицах, указанных опцией [duration_unit](api/config/duration_unit.md)

### Example

~~~jsx
gantt.config.work_time = true;
gantt.init("gantt_here");

// calculate worktime duration between specified dates 
// (for specific task, if multiple working calendars used)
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
Если опция [work_time](api/config/work_time.md) включена, метод рассчитывает продолжительность задачи в рабочем времени. 
:::

- Если рабочее время включено, метод использует календарь задачи, когда передан параметр `task`. В противном случае используется явно указанный `calendar` или [глобальный календарь рабочего времени](guides/working-time.md#getting-calendars).
- В JavaScript используйте `gantt.calculateDuration({ start_date, end_date, calendar })`. В TypeScript-объявлении метода Gantt параметр `calendar` отсутствует. В типизированном коде вызывайте `calendar.calculateDuration({ start_date, end_date })` для [объекта calendar](api/other/calendar.md).
- Передайте задачу или включите её как `task`, чтобы измерять работу с учётом её [пауз](guides/resource-leveling.md). Gantt учитывает паузы, когда конец следует за началом, а единица и шаг совпадают с настройками продолжительности диаграммы. При прямом вызове календаря измеряется рабочий интервал без вычета пауз.

## Свойства конфигурационного объекта {#configuration-object-properties}

Конфигурационный объект может содержать следующие свойства:

- **start_date** - (*Date*) дата начала задачи
- **end_date** - (*Date*) дата завершения задачи
* **task** - (*object*)    необязательный, объект задачи, продолжительность которой должна быть рассчитана
* **calendar** - (*object*) необязательный, календарь рабочего времени, используемый в форме JavaScript-объекта, когда задача не указана

### Связанные API
- [calculateEndDate](api/method/calculateenddate.md)
- [calculateTaskLevel](api/method/calculatetasklevel.md)

### Связанные руководства
- [Расчет рабочего времени](guides/working-time.md)