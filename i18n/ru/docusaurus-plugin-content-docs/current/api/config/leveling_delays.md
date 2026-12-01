---
sidebar_label: leveling_delays
title: конфигурация leveling_delays
description: "показывает задержку выравнивания ресурсов задач на временной шкале"
---

# leveling_delays

:::info
Эта функциональность доступна только в PRO-версии.
:::

### Description

@short: Показывает задержку выравнивания ресурсов задач на временной шкале

@signature: leveling_delays: boolean

### Example

~~~jsx
gantt.config.leveling_delays = true;
gantt.init("gantt_here");
~~~

**Значение по умолчанию:** false

### Related samples
- [Resource leveling delay](https://docs.dhtmlx.com/gantt/samples/11_resources/16_leveling_delay.html)

### Details

Если настройка включена, Gantt рисует `leveling_delay` задачи в виде заштрихованной области рядом с полосой задачи. При прямом планировании область находится перед полосой. При обратном планировании ([schedule_from_end](api/config/auto_scheduling.md#schedule_from_end)) область находится после полосы.

Длина области равна значению `leveling_delay` в виде календарного времени в единицах [duration_unit](api/config/duration_unit.md). Нерабочее время учитывается. Gantt не рисует область для [суммарных задач](api/method/issummarytask.md), для задач с `hide_bar` и для незапланированных задач.

Подпись и подсказка области берутся из шаблона [leveling_delay_text](api/template/leveling_delay_text.md).

Если диапазон дат диаграммы вычисляется по задачам, он включает области задержки.

Задайте настройку до вызова [init](api/method/init.md). Чтобы изменить её позже, вызовите `gantt.init()` снова.

Чтобы изменить цвет области, задайте переменную `--dhx-gantt-leveling-delay-color`. По умолчанию используется цвет полосы задачи:

~~~css
:root {
    --dhx-gantt-leveling-delay-color: #7a7a7a;
}
~~~

### Related API
- [leveling_delay_text](api/template/leveling_delay_text.md)
- [duration_unit](api/config/duration_unit.md)

### Related Guides
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md#show-delay-in-timeline)

### Change log
- добавлено в v10.1
