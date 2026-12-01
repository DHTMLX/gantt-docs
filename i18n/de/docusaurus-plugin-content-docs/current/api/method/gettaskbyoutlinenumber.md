---
sidebar_label: getTaskByOutlineNumber
title: getTaskByOutlineNumber Methode
description: "sucht eine Aufgabe anhand ihrer Outline-Nummer"
---

# getTaskByOutlineNumber

### Description

@short: Sucht eine Aufgabe anhand ihrer Outline-Nummer

@signature: getTaskByOutlineNumber: (code: string) =\> Task | null

### Parameters

- `code` - (erforderlich) *string* - eine Outline-Nummer mit Punkten, zum Beispiel `"2.1"`

### Returns

Die passende geladene Aufgabe oder `null`, wenn die Nummer ungültig ist oder keiner Aufgabe entspricht.

### Example

~~~js
const task = gantt.getTaskByOutlineNumber("2.1");
~~~

### Details

Jeder Teil der Outline-Nummer muss eine positive Ganzzahl ohne führende Nullen sein. Übergeben Sie den Wert von [getOutlineNumber](api/method/getoutlinenumber.md), um eine Aufgabe zu finden.

Diese Methode ist in den kostenpflichtigen Editionen verfügbar.

### Related API

- [getOutlineNumber](api/method/getoutlinenumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
