---
sidebar_label: getOutlineNumber
title: getOutlineNumber Methode
description: "liefert die Outline-Nummer einer Aufgabe"
---

# getOutlineNumber

### Description

@short: Liefert die Outline-Nummer einer Aufgabe

@signature: getOutlineNumber: (task: Task) =\> string

### Parameters

- `task` - (erforderlich) *Task* - das Task-Objekt

### Returns

Eine Outline-Nummer mit Punkten, zum Beispiel `"2.1"`, oder ein leerer String für eine Aufgabe ohne Outline-Nummer.

### Example

~~~js
const number = gantt.getOutlineNumber(gantt.getTask(taskId));
~~~

### Details

Gantt leitet die Outline-Nummer aus der Position der Aufgabe in der Hierarchie ab. Sortieren, Filtern und Einklappen des Grids ändern sie nicht. Wenn die Gruppierung aktiv ist, folgt die Nummer der gruppierten Hierarchie.

Diese Methode ist in den kostenpflichtigen Editionen verfügbar.

### Related API

- [getTaskByOutlineNumber](api/method/gettaskbyoutlinenumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
