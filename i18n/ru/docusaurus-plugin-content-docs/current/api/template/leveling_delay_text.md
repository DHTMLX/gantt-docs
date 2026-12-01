---
sidebar_label: leveling_delay_text
title: leveling_delay_text template
description: "задаёт текст области задержки выравнивания ресурсов"
---

# leveling_delay_text
:::info
Эта функциональность доступна только в PRO-версии. 
:::
### Description

@short: Задаёт текст области задержки выравнивания ресурсов

@signature: leveling_delay_text: (task: Task, delay: number, unit: string) =\> string | number | void;

### Parameters

- `task` - (required) *Task* - объект задачи
- `delay` - (required) *number* - значение `leveling_delay` задачи
- `unit` - (required) *string* - единица измерения задержки, значение конфигурации [duration_unit](api/config/duration_unit.md)

### Returns
- ` text` - (string | number | void) - HTML-содержимое области задержки. Её текст также используется как подсказка области. Шаблон по умолчанию возвращает задержку с кратким названием единицы, например "+2d".

### Example

~~~jsx
gantt.config.leveling_delays = true;
gantt.templates.leveling_delay_text = function(task, delay, unit) {
    return "delay " + delay + " d";
};
~~~

### Related samples
- [Resource leveling delay](https://docs.dhtmlx.com/gantt/samples/11_resources/16_leveling_delay.html)

### Details

Шаблон используется, когда включена конфигурация [leveling_delays](api/config/leveling_delays.md). Если ширина области не превышает 40 px, Gantt не показывает текст внутри неё. Подсказка при этом по-прежнему отображает текст.

### Related API
- [leveling_delays](api/config/leveling_delays.md)

### Related Guides
- [Выравнивание ресурсов и приостановленные задачи](guides/resource-leveling.md#show-delay-in-timeline)

### Change log
- добавлено в v10.1
