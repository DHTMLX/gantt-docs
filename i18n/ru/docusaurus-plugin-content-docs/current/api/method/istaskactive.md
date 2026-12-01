---
sidebar_label: isTaskActive
title: isTaskActive method
description: "Проверяет, является ли задача фактически активной"
---

# isTaskActive

### Description

@short: Проверяет, является ли задача фактически активной

@signature: isTaskActive: (task: Task | string | number) =\> boolean

### Parameters

- `task` - (required) *Task | string | number* - объект задачи или её идентификатор

### Returns

`true`, если ни у самой задачи, ни у её предков нет `active: false`. Если передать неизвестный идентификатор, метод возвращает `false`.

### Example

~~~js
const active = gantt.isTaskActive(taskId);
~~~

### Related Guides

- [Неактивные задачи и связи](guides/inactive-tasks-links.md)

### Change log

- Добавлено в v10.1
