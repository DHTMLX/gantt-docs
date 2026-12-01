---
sidebar_label: serialize
title: serialize method
description: "将数据序列化为 JSON 或 XML 格式"
---

# serialize

### Description

@short: 将数据序列化为 JSON 或 XML 格式

@signature: serialize: (type?: string, options?: \{ order?: "display" | "canonical" \}) =\> any

### Parameters

- `type` - (optional) *string* - 将数据序列化为的格式。<br/> 可能的取值：'json' (<i>default</i> ), 'xml'. 
- `options` - (optional) *object* - 将 `order` 设置为 `"display"` 或 `"canonical"`，以选择 JSON 中的任务顺序。

### Returns
- ` data` - (object) - 一个甘ett图数据对象

### Example

~~~jsx
gantt.serialize('xml');
~~~

### Details

JSON 通常遵循当前的显示顺序。启用 [wbs 扩展](guides/wbs-and-task-numbering.md)后，默认遵循规范的层级和同级顺序。无论哪种情况，传入 `gantt.serialize("json", { order: "display" })` 都可按显示顺序序列化。

### Related API
- [parse](api/method/parse.md)

### Related Guides
- [将数据序列化为 JSON 与 XML](guides/serialization.md)
- [支持的数据格式](guides/supported-data-formats.md)