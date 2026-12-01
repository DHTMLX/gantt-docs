---
sidebar_label: serialize
title: serialize method
description: "Сериализует данные в формат JSON или XML"
---

# serialize

### Description

@short: Сериализует данные в формат JSON или XML

@signature: serialize: (type?: string, options?: \{ order?: "display" | "canonical" \}) =\> any

### Parameters

- `type` -	(optional) *string*   - 	формат, в который будут сериализованы данные. <br/> Возможные значения: 'json' (<i>default</i> ), 'xml'. 
- `options` - (optional) *object* - задайте `order` равным `"display"` или `"canonical"`, чтобы выбрать порядок задач в JSON.

### Returns
- `data` - (object) - объект данных диаграммы Ганта

### Example

~~~jsx
gantt.serialize('xml');
~~~

### Details

JSON обычно следует текущему порядку отображения. При активном [расширении wbs](guides/wbs-and-task-numbering.md) по умолчанию используется канонический порядок иерархии и соседних элементов. Передайте `gantt.serialize("json", { order: "display" })`, чтобы сериализовать данные в порядке отображения в обоих случаях.

### Related API
- [parse](api/method/parse.md)

### Related Guides
- [Сериализация данных в JSON и XML](guides/serialization.md)
- [Поддерживаемые форматы данных](guides/supported-data-formats.md)