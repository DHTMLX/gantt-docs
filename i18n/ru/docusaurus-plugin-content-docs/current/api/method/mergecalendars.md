---
sidebar_label: mergeCalendars
title: метод mergeCalendars
description: "объединяет несколько рабочих календарей в один"
---

# mergeCalendars

### Description

@short: Объединяет несколько рабочих календарей в один

@signature: mergeCalendars: (calendars: Calendar[] | Calendar, calendar2?: Calendar) =\> void

### Parameters

- `calendars` - (required) *Calendar[] | Calendar* - массив объектов Calendar или первый объект календаря
-  `calendar2` -    (optional) *Calendar*   - необязательный, второй объект календаря

### Example

~~~jsx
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

// pass an array of calendars as an argument
const joinedCalendar = gantt.mergeCalendars([
    gantt.getCalendar(mikeCalendarId),
    gantt.getCalendar(johnCalendarId)
]);
~~~

### Details

Вы также можете передать набор [объектов календарей](api/other/calendar.md) в качестве параметров метода **mergeCalendars**:

~~~js
// pass calendars as arguments
const joinedCalendar = gantt.mergeCalendars(
    gantt.getCalendar(mikeCalendarId),
    gantt.getCalendar(johnCalendarId)
);
~~~

## Логика объединения календарей {#logic-for-merging-calendars}

При объединении календарей применяется следующая логика: день недели в новом календаре считается рабочим (1/true) только если он является рабочим во всех объединяемых календарях (логическое И (&&)):

~~~html
// calendar 1 + calendar 2 = merged calendar;

// Case 1: 
// working day (1/true) + working day (1/true) = working day (1/true);

// Case 2: 
// working day (1/true) + non-working day (0/false) = non-working day (0/false);

// Case 3: 
// non-working day (0/false) + non-working day (0/false) = non-working day (0/false);
~~~

Итак, если у нас есть два календаря:

- первый с рабочими днями: понедельник и среда:

~~~js
const calendar1Id = gantt.addCalendar({
    id: "calendar1",
    worktime: {
        days: [ 0, 1, 0, 1, 0, 0, 0 ]
    }
});
~~~

- второй с рабочими днями: понедельник, вторник и четверг:

~~~js
const calendar2Id = gantt.addCalendar({
    id: "calendar2",
    worktime: {
        days: [ 0, 1, 1, 0, 1, 0, 0 ]
    }
});
~~~

При объединении календарей:

~~~js
const joinedCalendar = gantt.mergeCalendars([
    gantt.getCalendar(calendar1Id),
    gantt.getCalendar(calendar2Id)
]);
~~~

мы получаем новый календарь с рабочими днями только по понедельникам:

~~~html
// days: [ 0, 1, 0, 1, 0, 0, 0 ]

// +

// days: [ 0, 1, 1, 0, 1, 0, 0 ]

// =

// days: [ 0, 1, 0, 0, 0, 0, 0 ]
~~~

**Связанный пример:** [Gantt. Merge work calendars (via mergeCalendars() method)](https://snippet.dhtmlx.com/56vubu7a)

:::note
Логика не учитывает [customWeeks](api/method/addcalendar.md). 
:::

### Related API
- [calendar](api/other/calendar.md)
- [getCalendar](api/method/getcalendar.md)
- [getResourceCalendar](api/method/getresourcecalendar.md)

### Related Guides
- [Расчёт рабочего времени](guides/working-time.md#assigningcalendartoresource)

### Change log
- добавлено в v7.0