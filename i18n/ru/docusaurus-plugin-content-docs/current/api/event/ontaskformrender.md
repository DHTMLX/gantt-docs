---
sidebar_label: onTaskFormRender
title: onTaskFormRender event
description: "Срабатывает при открытии или перестроении расширенной формы задачи"
---

# onTaskFormRender

### Description

@short: Срабатывает при открытии или перестроении расширенной формы задачи

@signature: onTaskFormRender: (taskId: string | number, api: TaskFormExt) =\> void

### Parameters

- `taskId` - ID редактируемой задачи
- `api` - API расширенной формы задачи, `gantt.ext.taskForm`

### Example

~~~js
gantt.attachEvent("onTaskFormRender", function (taskId, api) {
    console.log(taskId, api.getActiveTab());
});
~~~

### Details

Требуется [расширенная форма задачи](guides/advanced-task-form.md). В момент срабатывания события форма открыта и заполнена данными. Событие также срабатывает после перестроения открытой формы, например когда пользователь меняет тип задачи.
