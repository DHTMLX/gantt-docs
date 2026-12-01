---
sidebar_label: updateTask
title: метод updateTask
description: "обновляет указанную задачу"
---

# updateTask

### Description

@short: Обновляет указанную задачу

@signature: updateTask: (id: string | number, newState?: Task) =\> void

### Parameters

- `id` - (обязательный) *string | number* - идентификатор задачи
- `newState` - (необязательный) *Task* - новые значения задачи

### Example

~~~jsx
const taskId = gantt.addTask({
    id: 10,
    text: "Task #10",
    start_date: "2027-04-02",
    duration: 8,
    parent: 1
});

gantt.getTask(taskId).text = "Task #13"; // changes task data
gantt.updateTask(taskId); // renders the updated task
~~~

### Details

:::note
Метод вызывает событие [`onAfterTaskUpdate`](api/event/onaftertaskupdate.md).
:::

:::note
Метод запускает [DataProcessor](api/method/dataprocessor.md), если dataProcessor включён.
:::

Этот метод следует вызывать после изменения объекта задачи, чтобы обновить состояние Gantt, перерисовать связанные элементы интерфейса и отправить изменения на бэкенд.

Вызов этого метода запускает событие [`onAfterTaskUpdate`](api/event/onaftertaskupdate.md), которое может инициировать дополнительные пересчёты.

Если вы используете [DataProcessor](api/method/dataprocessor.md), вызов этого метода приведёт к отправке на сервер запроса **update**.

Для визуальных изменений, которые не требуют сохранения, **используйте вместо этого метод [`refreshTask()`](api/method/refreshtask.md)**. Он перерисует задачу без запуска дополнительных вычислений.

~~~js {5}
gantt.templates.task_class = (startDate, endDate, task) => task.$active ? "active_task" : "";

gantt.attachEvent("onTaskClick", (taskId, event) => {
    gantt.getTask(taskId).$active = true;
    gantt.refreshTask(taskId);
});
~~~

Вы также можете заменить существующую задачу новыми значениями, передав новый объект задачи вторым параметром метода `updateTask()`:

~~~js
const updatedTask = {
    id: 2,
    text: 'New task text',
    start_date: new Date(2025, 3, 2),
    end_date: new Date(2025, 3, 4),
    $source: [1],
    $target: [2]
};

gantt.updateTask(2, updatedTask);
~~~

:::note
Sample: [Обновление задачи](https://snippet.dhtmlx.com/fnfpoiik)
:::

### Related API
- [updateLink](api/method/updatelink.md)
- [refreshLink](api/method/refreshlink.md)
- [refreshTask](api/method/refreshtask.md)

### Related Guides
- [Server-Side Integration](guides/server-side.md)