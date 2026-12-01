---
sidebar_label: serialize
title: serialize 메서드
description: "데이터를 JSON 또는 XML 형식으로 직렬화합니다"
---

# serialize

### Description

@short: 데이터를 JSON 또는 XML 형식으로 직렬화합니다

@signature: serialize: (type?: string, options?: \{ order?: "display" | "canonical" \}) =\> any

### Parameters

- `type` -	(optional) *string*   - 	데이터가 직렬화될 형식. <br/> 가능한 값: 'json' (<i>기본값</i> ), 'xml'. 
- `options` - (optional) *object* - `order`를 `"display"` 또는 `"canonical"`로 설정하여 JSON의 작업 순서를 선택합니다.

### Returns
- ` data` - (object) - gantt 데이터 객체

### Example

~~~jsx
gantt.serialize('xml');
~~~

### Details

JSON은 일반적으로 현재 표시 순서를 따릅니다. [wbs 확장](guides/wbs-and-task-numbering.md)이 활성화되어 있으면 기본적으로 정식 계층 구조와 형제 순서를 따릅니다. 어느 경우든 표시 순서로 직렬화하려면 `gantt.serialize("json", { order: "display" })`를 전달하십시오.

### Related API
- [parse](api/method/parse.md)

### Related Guides
- [JSON 및 XML로 데이터 직렬화](guides/serialization.md)
- [지원 가능한 데이터 포맷](guides/supported-data-formats.md)