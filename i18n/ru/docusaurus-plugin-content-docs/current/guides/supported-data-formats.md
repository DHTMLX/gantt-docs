---
title: "Поддерживаемые форматы данных"
sidebar_label: "Поддерживаемые форматы данных"
---

# Поддерживаемые форматы данных

dhtmlxGantt поддерживает загрузку данных в следующих форматах:

1. [JSON](guides/supported-data-formats.md);
2. [XML (dhtmlxGantt 2.0+)](guides/supported-data-formats.md#xmldhtmlxgantt20).
3. [JSON с коллекциями](guides/supported-data-formats.md#jsonwithcollections)
4. [XML (dhtmlxGantt < 2.0)](guides/supported-data-formats.md#xmldhtmlxganttlt20)

Также возможно [добавлять любые пользовательские свойства в данные Gantt](guides/supported-data-formats.md#custom-properties-in-data).

Обзор структуры сериализованных данных по полям, включая ресурсы, назначения и базовые линии, см. в разделе [Модель данных](guides/data-model.md).


## JSON {#json}

В примерах ниже показаны сериализованные данные задач и связей. Поля `$...`, существующие только во время выполнения, относятся к состоянию объектов на стороне клиента и не входят в формат JSON.

### Задачи и связи {#tasks-and-links}

~~~js
{
    "tasks":[
        { "id": "1", "text": "Project #2", "start_date": "2026-04-01", "duration": 18,
            "progress": 0.4, "open": true },
        { "id": "2", "text": "Task #1", "start_date": "2026-04-02", "duration": 8,
            "progress": 0.6, "parent": "1" },
        { "id": "3", "text": "Task #2", "start_date": "2026-04-11", "duration": 8,
            "progress": 0.6, "parent": "1" }
    ],
    "links":[
        { "id": "1", "source": "1", "target": "2", "type": "1" },
        { "id": "2", "source": "2", "target": "3", "type": "0" },
        { "id": "3", "source": "3", "target": "4", "type": "0" },
        { "id": "4", "source": "2", "target": "5", "type": "2" }
    ]
}
~~~

### Задачи с ресурсами и назначениями ресурсов {#tasks-with-resources-and-resource-assignments}

~~~js
{
    tasks: [
        ...,
        {
            id: 5,
            text: "Interior office",
            type: "task",
            start_date: "2026-04-03T00:00:00",
            duration: 7,
            parent: "2",
            owner: [
                {
                    resource_id: "6",
                    value: 3,
                    start_date: "2026-04-03T00:00:00",
                    end_date: "2026-04-05T00:00:00",
                }
            ]
        },
        ...
    ],
    links: [],
    resources: [
        { id: 6, text: "John", unit: "hours/day" },
        { id: 7, text: "Mike", unit: "hours/day" },
        { id: 8, text: "Anna", unit: "hours/day" },
        { id: 9, text: "Bill", unit: "hours/day" },
        { id: 10, text: "Floe", unit: "hours/day" }
    ]
}
~~~

Назначения ресурсов можно передать в метод отдельно от задач:

~~~js
{
    tasks: [
        ...,
        {
            id: 5,
            text: "Interior office",
            type: "task",
            start_date: "2026-04-03T00:00:00",
            duration: 7,
            parent: "2",
            priority: 1
        },
        ...
    ],
    links: [],
    assignments: [
        {
            id: 1, task_id: 5, resource_id: 6, value: 3,
            start_date: "2026-04-03T00:00:00", 
            end_date: "2026-04-05T00:00:00"
        }
    ],
    resources: [
        { id: 6, text: "John", unit: "hours/day" },
        { id: 7, text: "Mike", unit: "hours/day" },
        { id: 8, text: "Anna", unit: "hours/day" },
        { id: 9, text: "Bill", unit: "hours/day" },
        { id: 10, text: "Floe", unit: "hours/day" }
    ]
}
~~~

## XML (dhtmlxGantt 2.0+) {#xmldhtmlxgantt20}

~~~xml
<data>
    <task id='1' parent='' start_date='2026-04-01' duration='18' open='true'
            progress='0.4' end_date='2026-04-19'>
        <![CDATA[Project #2]]>
    </task>
    <task id='2' parent='1' start_date='2026-04-02' duration='8' progress='0.6'
            end_date='2026-04-10'>
        <![CDATA[Task #1]]>
    </task>
    <task id='3' parent='1' start_date='2026-04-11' duration='8' progress='0.6'
            end_date='2026-04-19'>
        <![CDATA[Task #2]]>
    </task>
    <coll_options for='links'>
        <item id='1' source='1' target='2' type='1' />
        <item id='2' source='2' target='3' type='0' />
        <item id='3' source='3' target='4' type='0' />
        <item id='4' source='2' target='5' type='2' />
    </coll_options>
</data>
~~~

## Пользовательские свойства в данных {#custom-properties-in-data}

Рассмотрим приведённые выше примеры с двумя пользовательскими свойствами:

- **priority** - приоритет задачи.
- **holder**  - имя человека, назначенного на задачу.

#### JSON {#json-1}

~~~js
{
    "tasks":[
        { "id": "1", "text": "Project #2", "start_date": "2026-04-01", "duration": 18,
            "progress": 0.4, "open": true, "holder": "Mike", "priority": "High" },
        { "id": "2", "text": "Task #1", "start_date": "2026-04-02", "duration": 8,
            "progress": 0.6, "parent": 1, "holder": "John", "priority": "Medium" },
        { "id": "3", "text": "Task #2", "start_date": "2026-04-11", "duration": 8,
            "progress": 0.6, "parent": 1, "holder": "Alex", "priority": "Low" }
      ],
    "links":[
        { "id": "1", "source": "1", "target": "2", "type": "1" },
        { "id": "2", "source": "2", "target": "3", "type": "0" },
        { "id": "3", "source": "3", "target": "4", "type": "0" },
        { "id": "4", "source": "2", "target": "5", "type": "2" }
    ]
}
~~~

#### XML (dhtmlxGantt 2.0+) {#xml-dhtmlxgantt-20-1}

~~~xml
<data>
    <task id='1' parent='' start_date='2026-04-01' duration='18' open='true'
            progress='0.4' end_date='2026-04-19'>
        <holder><![CDATA[Mike]]></holder>
        <priority><![CDATA[High]]></priority>
        <![CDATA[Project #2]]>
    </task>
    <task id='2' parent='1' start_date='2026-04-02' duration='8' progress='0.6'
        end_date='2026-04-10'>
        <holder><![CDATA[John]]></holder>
        <priority><![CDATA[Medium]]></priority>
        <![CDATA[Task #1]]>
    </task>
    <task id='3' parent='1' start_date='2026-04-11' duration='8' progress='0.6'
        end_date='2026-04-19'>
        <holder><![CDATA[Alex]]></holder>
        <priority><![CDATA[Low]]></priority>
        <![CDATA[Task #2]]>
    </task>
    <coll_options for='links'>
        <item id='1' source='1' target='2' type='1' />
        <item id='2' source='2' target='3' type='0' />
        <item id='3' source='3' target='4' type='0' />
        <item id='4' source='2' target='5' type='2' />
    </coll_options>
</data>

~~~


## JSON с коллекциями {#jsonwithcollections}

JSON-данные могут содержать любое количество дополнительных массивов внутри свойства "collections" объекта *data*.

~~~js {16-22}
{
    "tasks":[
        { "id": "1", "text": "Project #2", "start_date": "2026-04-01", "duration": 18,
            "progress": 0.4, "open": true },
        { "id": "2", "text": "Task #1", "start_date": "2026-04-02", "duration": 8,
            "progress": 0.6, "parent": "1" },
        { "id": "3", "text": "Task #2", "start_date": "2026-04-11", "duration": 8,
            "progress": 0.6, "parent": "1" }
    ],
    "links":[
        { "id": "1", "source": "1", "target": "2", "type": "1" },
        { "id": "2", "source": "2", "target": "3", "type": "0" },
        { "id": "3", "source": "3", "target": "4", "type": "0" },
        { "id": "4", "source": "2", "target": "5", "type": "2" }
    ],
    "collections": { 
        "sections":[                            
            { "value":"1","label":"Simple" },        
            { "value":"2","label":"Complex" },   
            { "value":"3","label":"Unknown" }        
        ]                                       
    }                                           
}
~~~

Доступ к этим коллекциям можно получить по их именам с помощью метода [gantt.serverList](api/method/serverlist.md).

## XML (dhtmlxGantt < 2.0) {#xmldhtmlxganttlt20}

~~~xml
<?xml version="1.0" encoding="UTF-8"?>
<projects>
  <project id="1" name="project1" startdate="2006,12,14">
     <task id="1">
      <name>project1 task1</name>
    <est>2006,12,14</est>
    <duration>120</duration>
        <percentcompleted>60</percentcompleted>
    <predecessortasks></predecessortasks>
            <childtasks>
                  <task id="2">
                    <name>project1 task2</name>
                      <est>2006,12,14</est>
                <duration>100</duration>
                    <percentcompleted>20</percentcompleted>
                <predecessortasks></predecessortasks>
                    <childtasks></childtasks>
              </task>
                  <task id="6">
                    <name>project1 task6</name>
                <est>2006,12,15</est>
                    <duration>90</duration>
                <percentcompleted>10</percentcompleted>
                <predecessortasks>2</predecessortasks>
                    <childtasks></childtasks>
                  </task>
            </childtasks>
     </task>
  </project>
  <project id="2" name="project2" startdate="2006,12,20">
     <task id="12">
    <name>project2 task12</name>
    <est>2006,12,20</est>
    <duration>140</duration>
    <percentcompleted>60</percentcompleted>
    <predecessortasks></predecessortasks>
        <childtasks>
            <task id="14">
            <name>project2 task14</name>
               <est>2006,12,20</est>
               <duration>100</duration>
            <percentcompleted>20</percentcompleted>
               <predecessortasks></predecessortasks>
                <childtasks></childtasks>
            </task>
        </childtasks>
     </task>
  </project>
</projects>
~~~

