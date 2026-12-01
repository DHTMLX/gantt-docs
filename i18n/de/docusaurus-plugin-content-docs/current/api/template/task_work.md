---
sidebar_label: task_work
title: task_work Vorlage
description: "Formatiert den gespeicherten Arbeitsaufwand einer Aufgabe für die Anzeige."
---

# task_work

### Description

@short: Formatiert den gespeicherten Arbeitsaufwand einer Aufgabe für die Anzeige

@signature: task_work: (task: Task) =\> string | number | void;

### Parameters

- `task` ist die Aufgabe, die angezeigt werden soll.

### Returns

Standardmäßig liefert die Vorlage `task.work`, wenn ein Wert vorhanden ist, andernfalls einen leeren String. Verwenden Sie [getTaskWork](api/method/gettaskwork.md), wenn Sie den berechneten Aufwand auslesen möchten.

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

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- Hinzugefügt in v10.1.
