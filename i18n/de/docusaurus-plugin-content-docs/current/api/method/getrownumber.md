---
sidebar_label: getRowNumber
title: getRowNumber Methode
description: "liefert die Zeilennummer einer Aufgabe"
---

# getRowNumber

### Description

@short: Liefert die Zeilennummer einer Aufgabe

@signature: getRowNumber: (task: Task) =\> number

### Parameters

- `task` - (erforderlich) *Task* - das Task-Objekt

### Returns

Die einsbasierte Zeilennummer oder `0` für eine Aufgabe ohne Zeilennummer.

### Example

~~~js
const number = gantt.getRowNumber(gantt.getTask(taskId));
~~~

### Details

Bei den Zeilennummern wird jede Aufgabe vor ihren Unteraufgaben gezählt. Sortieren, Filtern und Einklappen des Grids ändern sie nicht. Strukturelle Änderungen können zu einer Neunummerierung der Aufgaben führen. Wenn die Gruppierung aktiv ist, folgt die Nummerierung der gruppierten Hierarchie und überspringt die generierten Gruppenzeilen.

Diese Methode ist in den kostenpflichtigen Editionen verfügbar.

### Related API

- [getTaskByRowNumber](api/method/gettaskbyrownumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
