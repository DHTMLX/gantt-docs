---
sidebar_label: isTaskActive
title: isTaskActive Methode
description: "Prüft, ob eine Aufgabe tatsächlich aktiv ist"
---

# isTaskActive

### Description

@short: Prüft, ob eine Aufgabe tatsächlich aktiv ist

@signature: isTaskActive: (task: Task | string | number) =\> boolean

### Parameters

- `task` - (erforderlich) *Task | string | number* - das Task-Objekt oder die ID

### Returns

`true`, wenn weder die Aufgabe noch eines ihrer übergeordneten Elemente `active: false` hat. Wenn Sie
eine unbekannte ID übergeben, liefert die Methode `false`.

### Example

~~~js
const active = gantt.isTaskActive(taskId);
~~~

### Related Guides

- [Inactive Tasks and Links](guides/inactive-tasks-links.md)

### Change log

- Hinzugefügt in v10.1
