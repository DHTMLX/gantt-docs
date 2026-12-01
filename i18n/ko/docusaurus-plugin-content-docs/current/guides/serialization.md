---
title: "JSON 및 XML로 데이터 직렬화"
sidebar_label: "JSON 및 XML"
---

# JSON 및 XML로 데이터 직렬화

## JSON 형식

간트 차트의 데이터를 JSON 객체로 직렬화하려면 [serialize](api/method/serialize.md) 메서드를 아래와 같이 사용합니다:

~~~js
const json = gantt.serialize();
~~~

결과적으로 위 코드의 **json** 변수는 다음과 같이 보일 것입니다:

~~~js
{
    "data": [{ "id": "1", "text": "Project #1", "start_date": "01-04-2026 00:00", ...}, ...], 
    "links":[{ "id": "1", "source": "1", "target": "2", "type": "1" }, ...]
}
~~~

`serialize()`의 두 번째 인자로 JSON 작업 순서를 명시적으로 지정할 수 있습니다:

~~~js
const canonical = gantt.serialize("json", { order: "canonical" });
const display = gantt.serialize("json", { order: "display" });
~~~

canonical 순서는 현재 작업 계층 구조와 형제 순서를 따릅니다. display 순서는 그리드를 따릅니다. JSON은 [저장된 WBS 코드 확장 기능](guides/wbs-and-task-numbering.md)이 활성화되어 있으면 기본적으로 canonical 순서를 사용하고, 그렇지 않으면 display 순서를 사용합니다.

## XML 형식

간트 차트의 데이터를 XML 문자열로 직렬화하려면 [serialize](api/method/serialize.md) 메서드를 아래와 같이 사용합니다:

~~~js
const xml = gantt.serialize("xml");
~~~

결과적으로 위 코드의 **xml** 변수는 다음과 같이 보일 것입니다:

~~~html
<data>
    <task id='11' parent=''   start_date='01-04-2026 00:00' duration='11' 
     open='true' progress='0.6' end_date='12-04-2026 00:00'>
        <![CDATA[Project #1]]>
    </task>
    <task id='12' parent='11' start_date='03-04-2026 00:00' duration='5' 
     open='true' progress='1' end_date='08-04-2026 00:00'>
        <![CDATA[Task #1]]>
    </task>
</data>
~~~

:::note
구 버전(dhtmlxGantt \<2.0)의 XML 형식으로의 직렬화는 사용할 수 없습니다
:::