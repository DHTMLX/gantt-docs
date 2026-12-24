---
title: "Свойства связей"
sidebar_label: "Свойства связей"
---

# Свойства связей 

На этой странице представлен полный список свойств, которые может содержать объект связи.

В этой статье описывается клиентский объект связи времени выполнения, используемый внутри Gantt после загрузки данных. Сериализованную JSON-форму, используемую в [gantt.parse()](api/method/parse.md), [gantt.load()](api/method/load.md) и при обмене данными с бэкендом, см. в разделе [Модель данных](guides/data-model.md).

Полный список свойств объекта задачи приведён в статье [Свойства задачи](guides/task-properties.md).

## Краткий обзор структуры времени выполнения {#runtime-shape-at-a-glance}

~~~ts
// Exported from @dhx/gantt as "Link"
interface Link {
    id: string | number;
    source: string | number;
    target: string | number;
    type: string;
    lag?: number;
    readonly?: boolean;
    editable?: boolean;
    [customProperty: string]: any;
}
~~~

Объекты связей времени выполнения имеют ту же структуру, что и сериализованные связи, — это клиентские объекты, возвращаемые методами вроде `gantt.getLink()`. Сериализованную форму см. в разделе [Модель данных — SerializedLink](guides/data-model.md#serializedlink).


## Обязательные свойства {#required-properties}

<table>
  <tbody>
  <tr>
  <th>Имя</th><th>Тип</th><th>Описание</th>
  </tr>
  <tr>
  <td><b class="subproperty">id</b></td>
  <td><i>string | number</i></td>
  <td>идентификатор связи</td>
  </tr>
  <tr>
  <td><b class="subproperty">source</b></td>
  <td><i>string | number</i></td>
  <td>идентификатор задачи, с которой начинается зависимость</td>
  </tr>
  <tr>
  <td><b class="subproperty">target</b></td>
  <td><i>string | number</i></td>
  <td>идентификатор задачи, на которой заканчивается зависимость.</td>
  </tr>
  <tr>
  <td><b class="subproperty">type</b></td>
  <td><i>string</i></td>
  <td>тип зависимости. Доступные значения хранятся в объекте [links](api/config/links.md). По умолчанию они: <ul> <li><b>"0"</b> - 'finish_to_start'.</li> <li><b>"1"</b> - 'start_to_start'.</li> <li><b>"2"</b> - 'finish_to_finish'.</li> <li><b>"3"</b> - 'start_to_finish'.</li> </ul></td>
  </tr>
  </tbody>
</table>

Если вы хотите хранить типы зависимостей иным способом, чем значения по умолчанию ('0','1','2'), вы можете поменять значения соответствующих свойств объекта [links](api/config/links.md). Например:

~~~js
gantt.config.links.start_to_start = "start2start";
~~~

Обратите внимание: эти значения влияют только на способ хранения типа зависимости, а не на поведение визуализации. 

## Необязательные свойства {#optional-properties}

<table>
  <tbody>
  <tr>
  <th>Имя</th><th>Тип</th><th>Описание</th>
  </tr>
  <tr>
  <td><b class="subproperty">active</b></td>
  <td><i>boolean</i></td>
  <td>Установите <i>false</i>, чтобы сделать связь [неактивной](guides/inactive-tasks-links.md). Связь также неактивна, если неактивна задача на любом из её концов.</td>
  </tr>
  <tr>
  <td><b class="subproperty">lag</b></td>
  <td><i>number</i></td>
  <td>[задержка задачи](guides/auto-scheduling.md#settinglagandleadtimesbetweentasks)</td>
  </tr>
  <tr>
  <td><b class="subproperty">readonly</b></td>
  <td><i>boolean</i></td>
  <td>можно пометить связь как [readonly](guides/readonly-mode.md)</td>
  </tr>
  <tr>
  <td><b class="subproperty">editable</b></td>
  <td><i>boolean</i></td>
  <td>можно пометить связь как [editable](guides/readonly-mode.md#details-of-the-editable_property-config-option)</td>
  </tr>
  </tbody>
</table>

## Пример {#example}

~~~js
gantt.parse({
    tasks: [
        { id: 1, text: "Project #1", start_date: "2026-04-01", duration: 18 },
        { id: 2, text: "Task #1", start_date: "2026-04-02", duration: 8, parent: 1 }
    ],
    links: [
        { id: 1, source: 1, target: 2, type: "0" }
    ]
});

const link = gantt.getLink(1);

console.log(link.type); // "0"
console.log(link.source); // 1
~~~

