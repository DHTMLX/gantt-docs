---
title: "Обработка событий"
sidebar_label: "Обработка событий"
---

# Обработка событий

События помогают взаимодействовать с пользователями и добавлять интерактивность на страницу.

Когда пользователь выполняет какое-либо действие в диаграмме Ганта, dhtmlxGantt вызывает событие. Вы можете использовать это событие для определения действия и выполнения нужного кода.

## Подключение обработчиков событий {#attaching-events}

Чтобы подключить обработчик события, используйте метод [`attachEvent()`](api/method/attachevent.md).

~~~js
gantt.attachEvent("onTaskClick", (id, e) => {
    alert(`You've just clicked an item with id=${id}`);
});
~~~

**Связанный пример**: [D'n'D Events](https://docs.dhtmlx.com/gantt/samples/08_api/01_dnd_events.html)


**Примечание:**

- Названия событий не чувствительны к регистру.
- Вы можете привязать несколько обработчиков к одному и тому же событию.

## Отключение обработчиков {#detaching-events}

Чтобы отключить обработчик события, используйте метод [`detachEvent()`](api/method/detachevent.md):

~~~jsx {6} title="A general way to attach/detach the event handler"
// чтобы подключить обработчик
const eventId = gantt.attachEvent("onTaskClick", (id, e) => {
    alert(`You've just clicked an item with id=${id}`);
});
// чтобы отключить обработчик
gantt.detachEvent(eventId);
~~~

Чтобы отключить все обработчики сразу, можно использовать следующую логику:

~~~js {13}
// сохраняем идентификаторы обработчиков при подключении событий
const eventIds = [];

eventIds.push(gantt.attachEvent("onTaskClick", (id, e) => {
    alert(`You've just clicked an item with id=${id}`);
}));
eventIds.push(gantt.attachEvent("onTaskDblClick", (id, e) => {
    alert(`You've just double clicked an item with id=${id}`);
}));

// отключаем все сохраненные события
while (eventIds.length) {
    gantt.detachEvent(eventIds.pop());
}
~~~

## Проверка существования обработчика {#checking-the-existence-of-a-handler}

Чтобы проверить, прикреплены ли к конкретному событию какие-либо обработчики, используйте метод [`checkEvent()`](api/method/checkevent.md):

~~~js {5}
gantt.attachEvent("onTaskClick", (id, e) => {
    alert(`You've just clicked a task with id=${id}`);
});

gantt.checkEvent("onTaskClick"); // возвращает 'true'
~~~

## Отменяемые события {#cancelable-events}

Все события с префиксом 'onBefore' можно отменить.

Чтобы отменить некоторое событие, верните **false** из соответствующего обработчика события.

~~~jsx {6} title="Cancelling the event handler"
gantt.attachEvent("onBeforeTaskChanged", (id, mode, oldTask) => {
    const task = gantt.getTask(id);
    if (mode === gantt.config.drag_mode.progress) {
        if (task.progress < oldTask.progress) {
            dhtmlx.message(`${task.text} progress can't be undone!`);
            return false;
        }
    }
    return true;
});
~~~

**Связанный пример**: [D'n'D Events](https://docs.dhtmlx.com/gantt/samples/08_api/01_dnd_events.html)

## Доступ к объекту gantt внутри обработчика {#accessing-the-gantt-object-inside-the-handler}

Внутри обработчика события вы можете ссылаться на объект gantt через ключевое слово `this`.

~~~jsx title="Referring within the event handler"
gantt.attachEvent("onTaskClick", function(id, e) {
    const parentId = this.getTask(id).parent;
});
~~~
