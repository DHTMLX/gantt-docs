---
sidebar_label: getTaskWork
title: getTaskWork Methode
description: "Liefert den Arbeitsaufwand einer Aufgabe."
---

# getTaskWork

### Description

@short: Liefert den Arbeitsaufwand einer Aufgabe in der konfigurierten Aufwandseinheit

@signature: getTaskWork: (taskId: string | number) =\> number;

### Parameters

- `taskId` ist die ID einer vorhandenen Aufgabe.

### Returns

Der Arbeitsaufwand in der [konfigurierten Aufwandseinheit](api/config/effort.md). Wenn Aufwandsberechnungen aktiviert sind, liefert eine Sammelaufgabe den gesamten Arbeitsaufwand ihrer Unteraufgaben. Für andere Aufgaben liefert die Methode den gespeicherten Aufwand, sofern vorhanden. Gibt es keinen gespeicherten Wert, leitet Gantt den Aufwand aus den Aufgabendaten und Zuweisungen ab, wenn Aufwandsberechnungen aktiviert sind, oder liefert `0`, wenn sie deaktiviert sind.

### Example

~~~js
const work = gantt.getTaskWork(1);
~~~

### Related API

- [effort](api/config/effort.md)
- [task_work](api/template/task_work.md)

### Related guides

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- Hinzugefügt in v10.1.
