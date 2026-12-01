---
sidebar_label: task_work
title: task_work template
description: "Форматирует сохранённую работу задачи для отображения."
---

# task_work

### Description

@short: Форматирует сохранённую работу задачи для отображения

@signature: task_work: (task: Task) =\> string | number | void;

### Parameters

- `task` - задача для отображения.

### Returns

По умолчанию шаблон возвращает `task.work`, если значение задано, или пустую строку. Если нужно получить рассчитанный объём работы, используйте [getTaskWork](api/method/gettaskwork.md).

### Example

~~~js
gantt.config.columns = [
    { name: "text", tree: true, width: "*" },
    {
        name: "work",
        label: gantt.locale.labels.column_work,
        template: task => gantt.templates.task_work(task)
    }
];
~~~

### Related guides

- [Задачи с трудозатратами](guides/effort-driven-tasks.md)

### Change log

- Добавлено в v10.1.
