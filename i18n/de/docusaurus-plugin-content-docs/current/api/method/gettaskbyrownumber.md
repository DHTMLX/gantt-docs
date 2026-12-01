---
sidebar_label: getTaskByRowNumber
title: getTaskByRowNumber Methode
description: "sucht eine Aufgabe anhand ihrer Zeilennummer"
---

# getTaskByRowNumber

### Description

@short: Sucht eine Aufgabe anhand ihrer Zeilennummer

@signature: getTaskByRowNumber: (rowNumber: number) =\> Task | null

### Parameters

- `rowNumber` - (erforderlich) *number* - eine positive Ganzzahl

### Returns

Die passende geladene Aufgabe oder `null`, wenn die Nummer ungültig ist oder keiner Aufgabe entspricht.

### Example

~~~js
const task = gantt.getTaskByRowNumber(5);
~~~

### Details

Übergeben Sie die von [getRowNumber](api/method/getrownumber.md) zurückgegebene Nummer, um eine Aufgabe zu finden.

Diese Methode ist in den kostenpflichtigen Editionen verfügbar.

### Related API

- [getRowNumber](api/method/getrownumber.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
