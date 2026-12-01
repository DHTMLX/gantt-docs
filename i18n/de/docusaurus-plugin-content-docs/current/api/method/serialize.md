---
sidebar_label: serialize
title: serialize method
description: "Serialisiert die Daten in JSON- oder XML-Format"
---

# serialize

### Description

@short: Serializes the data into JSON or XML format

@signature: serialize: (type?: string, options?: \{ order?: "display" | "canonical" \}) =\> any

### Parameters

- `type` - (optional) *string* - das Format, in das die Daten serialisiert werden. <br/> Mögliche Werte: 'json' (<i>Standard</i> ), 'xml'. 
- `options` - (optional) *object* - setzen Sie `order` auf `"display"` oder `"canonical"`, um die Reihenfolge der Aufgaben im JSON festzulegen.

### Returns
- ` data` - (object) - ein Gantt-Datenobjekt

### Example

~~~jsx
gantt.serialize('xml');
~~~

### Details

JSON folgt normalerweise der aktuellen Anzeigereihenfolge. Bei aktiver [wbs-Erweiterung](guides/wbs-and-task-numbering.md) folgt es standardmäßig der kanonischen Hierarchie und der Reihenfolge der Geschwisteraufgaben. Übergeben Sie `gantt.serialize("json", { order: "display" })`, um in beiden Fällen in der Anzeigereihenfolge zu serialisieren.

### Related API
- [parse](api/method/parse.md)

### Related Guides
- [Daten in JSON und XML serialisieren](guides/serialization.md)
- [Supported Data Formats](guides/supported-data-formats.md)