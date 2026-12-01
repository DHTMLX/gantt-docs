---
sidebar_label: effort
title: конфигурация effort
description: "Настраивает трудозатраты задач, единицы работы и режим планирования по умолчанию."
---

# effort

### Description

@short: Настраивает расчёты задач, управляемых трудозатратами

@signature: effort: EffortConfig

### Details

Задайте конфигурацию до инициализации диаграммы.

| Свойство | По умолчанию | Назначение |
| --- | --- | --- |
| `enabled: boolean` | `false` | Включает расчёты трудозатрат. |
| `mode: "fixed_duration" \| "fixed_units" \| "fixed_work"` | `"fixed_duration"` | Режим планирования по умолчанию для задач, у которых он не указан. |
| `effort_driven: boolean` | `false` | Флаг управления трудозатратами по умолчанию для задач, у которых он не указан. Влияет на реакцию задачи на добавление или удаление назначений. |
| `work_unit: "minute" \| "hour" \| "day" \| "week" \| "month" \| "year"` | `"hour"` | Единица измерения работы задачи. |
| `hours_per_day: number` | `8` | Значение назначения, соответствующее полной загрузке рабочего дня. Задавайте его согласованно с единицей работы и значениями назначений. |

### Example

~~~js
gantt.config.effort = {
    enabled: true,
    mode: "fixed_duration",
    effort_driven: false,
    work_unit: "hour",
    hours_per_day: 8
};
~~~

### Related API

- [getTaskWork](api/method/gettaskwork.md)
- [task_work](api/template/task_work.md)

### Related guides

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- Добавлено в v10.1.
