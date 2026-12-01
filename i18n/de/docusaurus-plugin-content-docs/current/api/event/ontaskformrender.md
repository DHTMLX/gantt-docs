---
sidebar_label: onTaskFormRender
title: onTaskFormRender event
description: "Wird ausgelöst, wenn das erweiterte Aufgabenformular geöffnet oder neu aufgebaut wird"
---

# onTaskFormRender

### Description

@short: Wird ausgelöst, wenn das erweiterte Aufgabenformular geöffnet oder neu aufgebaut wird

@signature: onTaskFormRender: (taskId: string | number, api: TaskFormExt) =\> void

### Parameters

- `taskId` - die ID der Aufgabe, die bearbeitet wird
- `api` - die API des erweiterten Aufgabenformulars, `gantt.ext.taskForm`

### Example

~~~js
gantt.attachEvent("onTaskFormRender", function (taskId, api) {
    console.log(taskId, api.getActiveTab());
});
~~~

### Details

Erfordert das [erweiterte Aufgabenformular](guides/advanced-task-form.md). Wenn das Ereignis ausgelöst wird, ist das Formular geöffnet und mit Daten gefüllt. Das Ereignis wird auch ausgelöst, nachdem ein geöffnetes Formular neu aufgebaut wurde, zum Beispiel wenn der Benutzer den Aufgabentyp ändert.
