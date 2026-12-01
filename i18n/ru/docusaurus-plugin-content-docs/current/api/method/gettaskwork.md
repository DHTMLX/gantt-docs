---
sidebar_label: getTaskWork
title: getTaskWork method
description: "Возвращает объём работы задачи."
---

# getTaskWork

### Description

@short: Возвращает объём работы задачи в настроенной единице работы

@signature: getTaskWork: (taskId: string | number) =\> number;

### Parameters

- `taskId` - идентификатор существующей задачи.

### Returns

Объём работы в [настроенной единице работы](api/config/effort.md). Если расчёты трудозатрат включены, для суммарной задачи возвращается суммарная работа её дочерних задач. Для остальных задач метод возвращает сохранённое значение работы, если оно есть. Если сохранённого значения нет, Gantt вычисляет работу по датам задачи и назначениям при включённых расчётах трудозатрат или возвращает `0`, если они отключены.

### Example

~~~js
const work = gantt.getTaskWork(1);
~~~

### Related API

- [effort](api/config/effort.md)
- [task_work](api/template/task_work.md)

### Related guides

- [Задачи с трудозатратами](guides/effort-driven-tasks.md)

### Change log

- Добавлено в v10.1.
