---
sidebar_label: isWorkTime
title: метод isWorkTime
description: "проверяет, является ли указанная дата рабочей или нет"
---

# isWorkTime

### Description

@short: Проверяет, является ли указанная дата рабочей

@signature: isWorkTime: Calendar['isWorkTime']

### Parameters

- `config` - (required) *object | Date* - либо конфигурационный объект временного диапазона, либо конкретная дата

### Returns
- `isWorkTime` - (boolean) - <i>true</i>, если указанная дата относится к рабочему времени. В противном случае <i>false</i>

### Example

~~~jsx
//проверяет, является ли указанная дата рабочим днем в глобальных настройках
gantt.isWorkTime({ date: new Date(2023,3,5) });
// или
gantt.isWorkTime(new Date(2023,3,5));

//проверяет, является ли указанная дата рабочим днем для конкретной задачи
gantt.isWorkTime({date: new Date(2023,3,5), task: task});
~~~

### Details

:::note
Если опция [work_time](api/config/work_time.md) отключена, метод всегда возвращает `true`. 
:::

- Если задача не указана, метод будет использовать [глобальный календарь рабочего времени](guides/working-time.md#multipleworktimecalendars). 
- Кроме того, метод можно вызвать непосредственно из [объекта календаря](api/other/calendar.md).


Предположим, что для диаграммы задано следующее рабочее время:

- **Рабочие дни**: понедельник - пятница
- **Рабочие часы**: 6:00 - 15:00

Тогда, если проверить понедельник, 3 апреля 2023 года, как в примере ниже, вы получите: 

~~~js
gantt.isWorkTime({date: new Date(2023,3,3,17,00), unit: "hour"}); 
//->false, потому что 17:00-18:00 не является рабочим временем

gantt.isWorkTime({date: new Date(2023,3,3,17,00), unit:  "day"}); 
//-> true, потому что понедельник является рабочим днем
~~~

## Свойства конфигурационного объекта {#configuration-object-properties}

Конфигурационный объект может содержать следующие свойства:

- **date** - (*Date*) дата для проверки 
* **unit** - (string)    необязательный, единица времени: "minute", "hour", "day", "week", "month", "year"
* **task** - (*object*)    необязательный, объект задачи, длительность которой должна быть рассчитана

~~~js
if (gantt.isWorkTime({date: date, task: task})){
    alert("worktime of task" + task.text);
}
~~~

### Related API
- [work_time](api/config/work_time.md)
- [setWorkTime](api/method/setworktime.md)
- [getWorkHours](api/method/getworkhours.md)

### Related Guides
- [Work Time Calculation](guides/working-time.md)