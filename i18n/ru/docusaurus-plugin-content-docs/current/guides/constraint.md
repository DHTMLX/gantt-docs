---
title: "Контрол ограничений"
sidebar_label: "Контрол ограничений"
---

# Контрол ограничений

:::info
Эта функциональность доступна только в PRO-версии.
:::

Сложный элемент управления, используемый для задания [временных ограничений для задач Gantt](guides/auto-scheduling.md#timeconstraintsfortasks).

![Контрол ограничений](/img/constraint_control.png)

~~~js {3}
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "constraint", type: "constraint" },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~


[Авто-планирование от начала проекта и ограничений](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


## Инициализация {#initialization}

Используйте [разрешение конфликтов ограничений](guides/auto-scheduling.md#resolving-constraint-conflicts), чтобы показывать варианты выбора, когда сохранение в lightbox приводит к новому конфликту зависимостей.

Чтобы добавить элемент управления **constraint** в lightbox, выполните следующие шаги:

1. Добавьте секцию в конфигурацию lightbox:

~~~js {3}
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "constraint", type: "constraint" },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

2. Задайте метку для секции:

~~~js
gantt.locale.labels.section_constraint = "Constraint";
~~~


[Авто-планирование от начала проекта и ограничений](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


## Свойства {#properties}

Следующие свойства в основном важны и обычно устанавливаются для элемента управления **constraint** (см. полный список [здесь](api/config/lightbox.md)):

- **name** - (*string*) имя секции 
- **type** - (*string*) тип [контрола секции](guides/default-edit-form.md#lightboxcontrols)

