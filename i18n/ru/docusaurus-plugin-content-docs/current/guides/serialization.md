---
title: "Сериализация данных в JSON и XML"
sidebar_label: "JSON и XML"
---

# Сериализация данных в JSON и XML

## Формат JSON

Чтобы сериализовать данные из Gantt-графика в объект JSON, используйте метод [serialize](api/method/serialize.md) как показано:

~~~js
const json = gantt.serialize();
~~~

В результате переменная **json** из приведенного выше кода будет выглядеть примерно так:

~~~js
{
    "data": [{ "id": "1", "text": "Project #1", "start_date": "01-04-2026 00:00", ...}, ...], 
    "links":[{ "id": "1", "source": "1", "target": "2", "type": "1" }, ...]
}
~~~

Порядок задач в JSON можно задать явно вторым аргументом `serialize()`:

~~~js
const canonical = gantt.serialize("json", { order: "canonical" });
const display = gantt.serialize("json", { order: "display" });
~~~

Канонический порядок следует текущей иерархии задач и порядку соседних элементов. Порядок отображения следует гриду. JSON по умолчанию использует канонический порядок, когда активно [расширение сохранённых кодов WBS](guides/wbs-and-task-numbering.md), и порядок отображения в остальных случаях.

## Формат XML

Чтобы сериализовать данные из Gantt-графика в XML-строку, используйте метод [serialize](api/method/serialize.md) как показано:

~~~js
const xml = gantt.serialize("xml");
~~~

В результате переменная **xml** из приведенного выше кода будет выглядеть примерно так:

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
Сериализация в старый (dhtmlxGantt \<2.0) XML-формат недоступна
:::