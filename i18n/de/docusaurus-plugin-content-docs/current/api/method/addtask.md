---
sidebar_label: addTask
title: addTask method
description: "fügt eine neue Aufgabe hinzu"
---

# addTask

### Description {#description}

@short: Fügt eine neue Aufgabe hinzu

@signature: addTask: (task: TaskInput, parent?: string | number, index?: number) =\> string | number

### Parameters {#parameters}

- `task` - (erforderlich) *TaskInput* - das Task-Objekt
- `parent` - (optional) *string | number* - die ID der übergeordneten Aufgabe
- `task` - (optional) *number* - die Position, an der die Aufgabe eingefügt wird (0 oder größer)

### Returns {#returns}
- ` id` - (string, number) - die ID der Aufgabe

### Example {#example}

~~~jsx
const taskId = gantt.addTask({
    id: 10,
    text: "Task #5",
    start_date: "02-09-2025",
    duration: 28
}, "project_2", 1);
~~~

### Details {#details}

Wenn Sie den *index*-Parameter mit dem Wert von 0 oder größer setzen, wird eine Aufgabe an der angegebenen Position im Zweig hinzugefügt. 
Andernfalls wird die Aufgabe am Ende des Aufgaben-Zweigs hinzugefügt.

Die Methode löst die Ereignisse [onBeforeTaskAdd](api/event/onbeforetaskadd.md) und [onAfterTaskAdd](api/event/onaftertaskadd.md) aus.

Hinweis: Wenn Sie die Aufgabe beispielsweise dann nicht speichern möchten, wenn der Benutzer in der Lightbox auf 'Abbrechen' klickt, verwenden Sie die [createTask](api/method/createtask.md)-Methode und das [onTaskCreated](api/event/ontaskcreated.md)-Ereignis, das von dieser Methode ausgelöst wird.


## Verhindern des Hinzufügens von Aufgaben zu bestimmten Ebenen {#preventing-from-adding-tasks-to-certain-levels}
Eine einfache Möglichkeit, Benutzern das Hinzufügen von Unteraufgaben unter bestimmten Aufgaben zu verwehren, besteht darin, den 'Add'-Button per CSS auszublenden.


Weisen Sie zunächst jeder Aufgabenzeile eine CSS-Klasse mit der Vorlage [grid_row_class](api/template/grid_row_class.md) zu:
~~~js
gantt.templates.grid_row_class = (start, end, task) => {
    if (task.$level > 1) {
        return "nested_task";
    }
    return "";
};
~~~

Blenden Sie anschließend den 'Add'-Button für diese Zeilen aus:

~~~css
.nested_task .gantt_add{
    display: none !important;
}
~~~

:::note
Beispiel [Vordefinierte Projektstruktur](https://docs.dhtmlx.com/gantt/samples/08_api/11_project_structure.html)
:::

### Related API {#related-api}
- [createTask](api/method/createtask.md)
- [addLink](api/method/addlink.md)
- [onAfterTaskAdd](api/event/onaftertaskadd.md)
- [onBeforeTaskAdd](api/event/onbeforetaskadd.md)

### Related Guides {#related-guides}
- [Grundlegende Operationen mit Aufgaben](guides/crud-task.md)

