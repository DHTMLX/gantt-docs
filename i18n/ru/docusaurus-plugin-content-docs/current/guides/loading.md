---
title: "Загрузка данных"
sidebar_label: "Загрузка данных"
---

# Загрузка данных 

dhtmlxGantt может принимать данные в двух форматах:


- [XML](guides/supported-data-formats.md#xmldhtmlxgantt20);
- [JSON](guides/supported-data-formats.md).

Чтобы загрузить данные в диаграмму Ганта, используйте метод [parse](api/method/parse.md) или [load](api/method/load.md).

Сериализованную JSON-форму задач и связей, используемую при загрузке данных и обмене с сервером, см. в разделе [Модель данных](guides/data-model.md).

~~~js
gantt.init("gantt_here");
gantt.load("tasks.json"); 
~~~


**Связанный пример**: [Базовая инициализация](https://docs.dhtmlx.com/gantt/samples/01_initialization/01_basic_init.html)


:::note
Если вы передадите неверные данные в Gantt, его древовидная структура станет циклической, что вызовет [ошибку циклической ссылки](faq.md#cyclic-reference-error).
:::

## Загрузка из объекта {#loading-from-object}

Чтобы загрузить данные из объекта, используйте метод [parse](api/method/parse.md):

~~~jsx title="Loading from an inline data source"
const data = {
    tasks: [
        { id: 1, text: "Project #1", start_date: "2026-04-01", duration: 18 },
        { id: 2, text: "Task #1",    start_date: "2026-04-02", duration: 8, parent: 1 },
        { id: 3, text: "Task #2",    start_date: "2026-04-11", duration: 8, parent: 1 }
    ]
};

gantt.init("gantt_here");
gantt.parse(data); /*!*/ 
~~~

Объект `data` выше содержит сериализованные задачи. Если вы создаёте объект непосредственно в JavaScript, `gantt.parse()` также может принимать объекты `Date` в полях дат. После загрузки Gantt хранит даты задач в объектах времени выполнения как `Date`. Загружаемую структуру данных см. в разделе [Модель данных](guides/data-model.md), а клиентский объект времени выполнения — в разделе [Свойства задачи](guides/task-properties.md).


**Связанный пример**: [Базовая инициализация](https://docs.dhtmlx.com/gantt/samples/01_initialization/01_basic_init.html)


:::note
Если ваши объекты данных содержат как значения "start_date", так и "end_date" и даты содержат только часть даты (т.е. `2026-04-01`, а не `2026-04-01T00:00:00`) — может потребоваться дополнительная настройка. Обязательно ознакомьтесь со статьей [Отображение конечной даты задачи и инклюзивная конечная дата](guides/loading.md#taskenddatedisplayampinclusiveenddates).
:::

## Загрузка с сервера {#loading-from-server}

### Клиентская сторона {#client-side}

Чтобы загрузить данные с сервера, используйте метод [](api/method/load.md):

~~~jsx title="gantt.html"
gantt.init("gantt_here");
gantt.load("data.json"); /*!*/   
~~~

Метод *load* отправит AJAX-запрос на указанный URL и будет ожидать ответ с данными в [одном из поддерживаемых форматов](guides/supported-data-formats.md).
Например:

~~~jsx title="data.json"
{
    "tasks": [
        { "id": 1, "text": "Project #1", "start_date": "2026-04-01", "duration": 18 },
        { "id": 2, "text": "Task #1", "start_date": "2026-04-02", "duration": 8, "parent": 1 },
        { "id": 3, "text": "Task #2", "start_date": "2026-04-11", "duration": 8, "parent": 1 }
    ],
    "links": [
        { "id": 1, "source": 1, "target": 2, "type": "1" },
        { "id": 2, "source": 2, "target": 3, "type": "0" }
    ]
}
~~~

Этот ответ содержит сериализованные объекты задач и связей. Свойства `$...`, существующие только во время выполнения, не входят в формат ответа сервера.

Формат задаётся вторым аргументом метода: "json", "xml" или "oldxml".

~~~js
gantt.load("data.xml", "xml");
~~~

### Серверная сторона {#server-side}

На сервере вы можете иметь либо статический файл с данными, либо скрипт, который будет собирать данные из источника данных и записывать их в ответ.
Реализация на стороне сервера зависит от выбранного вами фреймворка. 

:::note
Смотрите подробные инструкции и примеры кода для различных платформ в статье [](guides/server-side.md#loadserverside).
:::

Например, в случае Node.js следует добавить маршрут сервера для URL, по которому Gantt будет отправлять AJAX-запрос за данными.

~~~js
gantt.load("/data"); 
~~~

Он сгенерирует соответствующий ответ в формате JSON. 

~~~js
app.get("/data", (req, res) => {
    db.query("SELECT * FROM gantt_tasks", (err, tasks) => {
        if (err) console.log(err);

        db.query("SELECT * FROM gantt_links", (err, links) => {
            if (err) console.log(err);

            tasks.forEach((task) => {
                task.start_date = task.start_date.format("YYYY-MM-DD");
                task.open = true;
            });

            res.send({ tasks, links });
        });
    });
});
~~~

:::note
См. все поддерживаемые форматы данных в статье [Поддерживаемые форматы данных](guides/supported-data-formats.md).
::: 


## Загрузка дат задач {#loadingtaskdates}

### Установка графика задачи {#setting-task-schedule}

Существует три способа задать график задачи в наборе данных:

- start_date + duration
- start_date + end_date
- duration + end_date

Свойство, которое не указано, будет вычислено на основе тех свойств, которые заданы в объекте данных.


**Связанный пример**: [Backward planning](https://docs.dhtmlx.com/gantt/samples/01_initialization/18_backward_planning.html)


Параметр end_date имеет более высокий приоритет, чем параметр duration. Если в задаче указаны три параметра, Gantt проигнорирует параметр duration и задача загрузится с другим значением длительности. Например:

~~~js
{
    "id": "20", "text": "Project #2",
    "start_date": "2026-04-01",
    "duration": 3, 
    "end_date": "2026-04-05",
}

// задача выше будет загружена с длительностью, вычисленной в соответствии
// с указанными 'start_date' и 'end_date'
{
    "id": "20", "text": "Project #2",
    "start_date": "2026-04-01",
    "duration": 4, 
    "end_date": "2026-04-05",
}
~~~

## Загрузка дат в ISO-формате {#loading-dates-in-iso-format}

С версии 9.1.3 Gantt автоматически распознаёт и парсит даты ISO 8601. Конфигурация не требуется.

Поддерживаемые форматы:

- `2026-01-06` - только дата
- `2026-01-06T10:30:00` - дата и время
- `2026-01-06T10:30:00.000` - дата и время с миллисекундами
- `2026-01-06T10:30:00.000Z` - UTC
- `2026-01-06T10:30:00+02:00` - со смещением часового пояса

~~~js
gantt.parse({
    tasks: [
        { id: 2, text: "Task #1", start_date: "2026-01-06T10:30:00Z", duration: 3 }
    ],
    links: []
});
// ISO-даты распознаются автоматически — переопределять шаблоны не нужно
~~~

Если на входе обнаружены ISO-даты, то при передаче в [DataProcessor](guides/server-side.md) они автоматически сериализуются обратно в ISO-строки. Строки только с датой (например, `"2026-01-06"`) сериализуются обратно как строки только с датой, сохраняя исходный формат. Если входные данные содержат и строки только с датой, и строки с датой и временем, все даты сериализуются в полном формате даты и времени.

:::note
Строки, содержащие только дату (например, `"2026-01-06"`), парсятся как локальная полночь, когда `server_utc` установлен в `false` (значение по умолчанию).
:::

:::note
Если вы явно переопределите `gantt.templates.parse_date` или `gantt.templates.format_date`, ваши функции получают приоритет над автоматическим обнаружением ISO и автоматической сериализацией.
:::

:::tip Gantt v9.1.2 и ранее
В версиях до v9.1.3 ISO-даты не распознавались автоматически. Если вы используете более старую версию, вам нужно переопределить шаблоны `parse_date` и `format_date`, чтобы обрабатывать ISO-строки:

~~~js
gantt.templates.parse_date = (date) => {
    return new Date(date);
};

gantt.templates.format_date = (date) => {
    return date.toISOString();
};
~~~

В версиях 9.1.3+ эти шаблоны всё ещё используются как запасной вариант для не-ISO строк дат. Полный процесс разбора описан в разделе [gantt.date.parseDate()](api/other/date.md#parsedatedate-format).
:::

## Динамическое изменение формата даты {#changing-the-date-format-dynamically}

Если вам нужно динамически изменить [формат даты](api/config/date_format.md), необходимо изменить шаблон [parse_date](api/template/parse_date.md) следующим образом:

~~~js
const cfg = gantt.config;
const strToDate = gantt.date.str_to_date(cfg.date_format, cfg.server_utc);

gantt.templates.parse_date = (date) => {
    return strToDate(date);
};
~~~

## Отображение конечной даты задачи и инклюзивная конечная дата {#taskenddatedisplayampinclusiveenddates}

Этот раздел ответит на вопрос: «Как правильно сохранить и отобразить конечную дату задачи?».

Во-первых, рассмотрим два возможных сценария, с которыми вы можете столкнуться при работе с датами задач:

#### Сценарий 1 {#scenario-1}

- Когда продолжительность задачи измеряется целыми днями (duration_unit="day")
- Когда объекты данных задачи содержат начальные и конечные даты в формате "%Y-%m-%d" или "%d-%m-%Y" (то есть без части с часами и минутами)

Из-за нюансов того, как dhtmlxGantt интерпретирует и сохраняет конечные даты задач, результат может оказаться неожиданным.

Посмотрите следующий пример:

~~~js
gantt.parse({
    tasks: [
        { 
            id: 1,
            text: "Task 1",
            start_date: "22-12-2025",
            end_date: "22-12-2025"
        }
    ],
    links: []
});

console.log(gantt.getTask(1).end_date);
// 22 December 2025 00:00:00

console.log(gantt.getTask(1).duration);
// 0
~~~

В этом примере и начальная, и конечная даты относятся к одной точке времени, и длительность задачи будет равна 0.

#### Сценарий 2 {#scenario-2}

- Когда конечная дата задачи отображается в гриде
- И формат конечной даты не включает часы и минуты

~~~js
gantt.config.columns = [
    { name: "text", label: "Name", tree: true, width: 200, resize: true },
    { name: "duration", label: "Duration", width: 80, align: "center", resize: true },
    { name: "start_date", label: "Start", width: 80, align: "center", resize: true },
    { name: "end_date", label: "Finish", width: 80, align: "center", resize: true }
];

gantt.init("gantt_here");

gantt.parse({
    tasks: [
        { 
            id: 1,
            text: "Task 1",
            start_date: "22-12-2025",
            end_date: "23-12-2025"
        }
    ],
    links: []
});
~~~

В этом примере дата окончания (end_date) указана как 23 декабря, тогда как задача заканчивается в конце 22 декабря.

![end_date](/img/end_date.png)

Далее мы поясним, как Gantt хранит конечные даты.

### Как Gantt хранит конечные даты {#how-gantt-stores-end-dates}

Даже если не задавать часы и минуты для даты задачи (duration_unit = "day"), dhtmlxGantt на клиентской стороне всегда сохраняет её как JS Date, который содержит часы, минуты, секунды и миллисекунды. 

Текущий формат конечных дат следующий:

- секунды и миллисекунды даты всегда равны 0; Gantt не поддерживает единицы менее минуты
- дата окончания задачи задаётся как начало дня ("day-hour-minute"), следующего за последним занятым днём ("day-hour-minute"). То есть:
  - задача, которая начинается 22 декабря и длится 1 день, будет иметь следующие даты начала и окончания: "22-12-2025 00:00:00 - 23-12-2025 00:00:00". Конечная дата совпадает с началом следующего дня после 22 декабря
  - задача, которая начинается 22 декабря в 13:00 и длится 1 час, будет иметь начало и конец: "22-12-2025 13:00:00 - 22-12-2025 14:00:00". Конечная дата совпадает с началом следующего часа

Если показывать конечную дату на экране без указания часов и минут, результат может ввести в заблуждение. В примере из **сценария 2** начальная и конечная даты будут выглядеть как *"22-12-2025 - 23-12-2025"*. Это может заставить подумать, что задача длится не 1 день, а 2 (с 22 по 23 декабря).

Это поведение по умолчанию, и оно может вас запутать, но есть возможность исправить его через конфигурацию. В следующей части мы покажем несколько способов решения.

### Как изменить поведение по умолчанию {#how-to-change-the-default-behavior}

**1)** Первое, что вы *не должны делать*, — изменять фактические даты задач, которые хранятся в Gantt.

Также можно изменить даты задач, которые загружаются в диаграмму Ганта, например, задать даты окончания в виде 22-12-2025 23:59:59. Но *лучше так не делать*, потому что такие решения могут конфликтовать с вычислением длительности задач и автоматическим планированием.

**Вместо этого рекомендуем использовать следующие методы:**

**2a)** Чтобы изменить формат конечных дат задач в диаграмме Ганта (то есть включать конечную дату в длительность задач), вы можете переопределить шаблон [task_end_date](api/template/task_end_date.md).

Возьмём задачу, которая начинается 22 декабря 2025 года и длится один день, и рассмотрим, как шаблон может изменить конечную дату.

По умолчанию конечная дата этой задачи должна отображаться как 23 декабря 2025 года (`23-12-2025 00:00:00`):

- [Live demo: Default format](https://snippet.dhtmlx.com/kht2sx3z)

![task_end_date_template_default](/img/task_end_date_template_default.png)

Но если вы примените шаблоны [task_end_date](api/template/task_end_date.md) и [grid_date_format](api/template/grid_date_format.md), та же задача будет завершена 22 декабря 2025 года:

- [Демо: Формат инклюзивной даты окончания](https://snippet.dhtmlx.com/t1k1rwo7)

![task_end_date_template](/img/task_end_date_template.png)

Код выглядит так:

~~~js
// Переопределение шаблона
gantt.templates.task_end_date = (date) => {
    return gantt.templates.task_date(new Date(date.valueOf() - 1));
};

const gridDateToStr = gantt.date.date_to_str("%Y-%m-%d");

gantt.templates.grid_date_format = (date, column) =>  {
    if (column === "end_date") {
        return gridDateToStr(new Date(date.valueOf() - 1));
    } else {
        return gridDateToStr(date);
    }
};

gantt.init("gantt_here");
~~~

Такой подход позволяет изменить дату окончания задачи, отображаемую в гриде, заголовке лайтбокса и в любых других местах, где нужно показывать конечную дату.

Если вы используете [формат инклюзивных конечных дат](api/template/task_end_date.md) для задач и хотите, чтобы он корректно работал со [встроенным редактированием](guides/inline-editing.md) в гриде, вам нужно создать специальный редактор для редактирования инклюзивных конечных дат задач, например:

~~~js
// Inclusive editor for end dates
// Use the default editor, but override the set_value/get_value methods
const dateEditor = gantt.config.editor_types.date;

gantt.config.editor_types.end_date = gantt.mixin(
    {
        set_value: (value, id, column, node) => {
            const correctedValue = gantt.date.add(value, -1, "day");
            return dateEditor.set_value.apply(this, [correctedValue, id, column, node]);
        },
        get_value: (id, column, node) => {
            const selectedValue = dateEditor.get_value.apply(this, [id, column, node]);
            return gantt.date.add(selectedValue, 1, "day");
        },
    },
    dateEditor
);

const textEditor = { type: "text", map_to: "text" };
const startDateEditor = { type: "date", map_to: "start_date" };
const endDateEditor = { type: "end_date", map_to: "end_date" };
const durationEditor = { type: "number", map_to: "duration", min: 0, max: 100 };

gantt.config.columns = [
    { name: "text", label: "Name", tree: true, width: 200, editor: textEditor, resize: true },
    { name: "duration", label: "Duration", width: 80, align: "center", editor: durationEditor, resize: true },
    { name: "start_date", label: "Start", width: 140, align: "center", editor: startDateEditor, resize: true },
    { name: "end_date", label: "Finish", width: 140, align: "center", editor: endDateEditor, resize: true }
];

// Change lightbox and grid templates to display dates of tasks in an inclusive format
gantt.templates.task_end_date = (date) => {
    return gantt.templates.task_date(new Date(date.valueOf() - 1));
};

const gridDateToStr = gantt.date.date_to_str("%Y-%m-%d");

gantt.templates.grid_date_format = (date, column) => {
    if (column === "end_date") {
        return gridDateToStr(new Date(date.valueOf() - 1));
    } else {
        return gridDateToStr(date);
    }
};
~~~

**Связанный пример**: [Редактор инклюзивной конечной даты](https://snippet.dhtmlx.com/ds28tk3c)

**2b)** Если другие части приложения требуют хранения конечных дат в формате "inclusive" — т.е. задача, начинающаяся 22 декабря 2025 года и длящаяся 1 день, должна храниться как start_date: "22-12-2025", end_date: "22-12-2025" — вам необходимо реализовать дополнительную обработку конечных дат, а именно:

- прибавлять один день к конечным датам перед загрузкой данных в Gantt
- вычитать один день из конечных дат перед сохранением изменений, полученных из Gantt, обратно в хранилище данных

## Свойства данных {#dataproperties}

Источник данных для диаграммы Ганта — это объект, который хранит 2 типа информации:

- **tasks** - элементы задач.
- **links** - элементы связей зависимостей.


### Свойства объекта задачи {#task_properties}

Ссылки задач на родителей должны образовывать ациклическую иерархию. Начиная с v10.1, циклическая иерархия
также вызывает ошибку недопустимого дерева при повторной загрузке задач через `gantt.parse()`.

:::note
Полный список свойств объекта задачи приведён в статье [Свойства задачи](guides/task-properties.md).
:::

Формат даты по умолчанию для данных JSON и XML — **"%d-%m-%Y %H:%i"** (см. [спецификацию формата даты](/guides/date-format/)).


Чтобы изменить его, используйте опцию конфигурации [date_format](api/config/date_format.md).

~~~js
gantt.config.date_format="%Y-%m-%d";
gantt.init("gantt_here");
~~~

После загрузки в Gantt свойства **start_date** и **end_date** будут разобраны как тип Date. 

Форматы дат, не поддерживаемые конфигурацией [date_format](api/config/date_format.md), можно разобрать вручную через шаблон [parse_date](api/template/parse_date.md).

### Свойства объекта связи {#link_properties}

:::note
Полный перечень свойств объекта связи приведён в статье [Свойства связей](guides/link-properties.md).
:::

### Пользовательские свойства {#custom-properties}

Вы не ограничены обязательными свойствами, указанными выше, и можете добавлять любые пользовательские свойства к элементам данных. 
Дополнительные свойства данных будут разобраны как строки и загружены на клиентскую сторону, где вы сможете использовать их по мере необходимости.

См. примеры данных с пользовательскими свойствами [здесь](/guides/supported-data-formats#custom-properties-in-data).


## Структура базы данных {#databasestructure}

Если вы используете базу данных, рекомендуется иметь 2 отдельные таблицы для хранения данных: одну для задач и одну для связей. 

![tutorial_db_tables](/img/tutorial_db_tables.png)

Структура стандартной базы данных для загрузки задач и связей в диаграмму Ганта:

<ul>
  <li>таблица <b>gantt_tasks</b> - содержит задачи диаграммы Ганта</li>
  <ul>
  <li><b>id</b> - (<i>string,number</i>) идентификатор события.</li>
  <li><b>start_date</b> - (<i>Date</i>) дата, когда задача должна начаться. </li>
  <li><b>text</b> - (<i>string</i>) описание задачи.</li>
  <li><b>progress</b> - (<i>number</i>) число от 0 до 1, показывающее, какой процент задачи закончен. </li>
  <li><b>duration</b> - (<i>number</i>) длительность задачи в единицах текущей временной шкалы. </li>
  <li><b>parent</b> - (<i>number</i>) идентификатор родительской задачи. </li>
  <li><b>type</b> - (<i>string</i>) необязателен, [тип задачи](guides/task-types.md). </li>
  <li><b>readonly</b> - (<i>boolean</i>) необязателен, можно пометить задачу как [readonly](guides/readonly-mode.md#readonlymodeforspecifictaskslinks). </li>
  <li><b>editable</b> - (<i>boolean</i>) необязателен, можно пометить задачу как [editable](guides/readonly-mode.md#readonlymodeforspecifictaskslinks). </li>
  </ul>
  <li>таблица <b>gantt_links</b> - задаёт связи зависимостей диаграммы Ганта</li>
  <ul>
  <li><b>id</b> - (<i>string,number</i>) идентификатор события.</li>
  <li><b>source</b> - (<i>number</i>) идентификатор исходной задачи. </li>
  <li><b>target</b> - (<i>number</i>) идентификатор целевой задачи. </li>
  <li><b>type</b> - (<i>string</i>) тип зависимости:<ul><li>0 - 'finish_to_start'</li><li>1 - 'start_to_start'</li> <li>2 - 'finish_to_finish'</li><li>3 - 'start_to_finish'</li></ul> </li> 
  <li><b>lag</b> - (<i>number</i>) необязателен, [задержка задачи](/guides/auto-scheduling#settinglagandleadtimesbetweentasks). </li>
  <li><b>readonly</b> - (<i>boolean</i>) необязателен, можно пометить связь как [readonly](guides/readonly-mode.md). </li>
  <li><b>editable</b> - (<i>boolean</i>) необязателен, можно пометить связь как [editable](guides/readonly-mode.md). </li>
  </ul>
</ul> 

Используйте следующий SQL-запрос для создания базы данных с двумя упомянутыми таблицами:

~~~js
CREATE TABLE `gantt_links` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `source` int(11) NOT NULL,
  `target` int(11) NOT NULL,
  `type` varchar(1) NOT NULL,
  PRIMARY KEY (`id`)
)
CREATE TABLE `gantt_tasks` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `text` varchar(255) NOT NULL,
  `start_date` datetime NOT NULL,
  `duration` int(11) NOT NULL,
  `progress` float NOT NULL,
  `sortorder` int(11) NOT NULL,
  `parent` int(11) NOT NULL,
  PRIMARY KEY (`id`)
)
~~~

Столбец `sortorder` хранит позицию отображения каждой задачи. Gantt отрисовывает задачи в том порядке, в котором они поступают в массиве данных, поэтому бэкенд должен сортировать по этому столбцу при выдаче данных. Когда пользователи [изменяют порядок задач](guides/reordering-tasks.md) перетаскиванием, обновлённая позиция отправляется на сервер для сохранения. Полный шаблон реализации см. в разделе [Сохранение порядка задач](guides/server-side.md#storingtheorderoftasks).


## Потоки событий {#eventsflow}

Методы загрузки имеют следующий поток событий:


#### [gantt.parse()](api/method/parse.md): {#ganttparseapimethodparsemd}

- [onBeforeParse](api/event/onbeforeparse.md)
- [onTaskLoading](api/event/ontaskloading.md)
- [onParse](api/event/onparse.md)
- [render](api/method/render.md)

#### [gantt.load()](api/method/load.md): {#ganttloadapimethodloadmd}

- [onLoadStart](api/event/onloadstart.md)
- [parse](api/method/parse.md)
- [onLoadEnd](api/event/onloadend.md)

#### [gantt.refreshData()](api/method/refreshdata.md): {#ganttrefreshdataapimethodrefreshdatamd}

- [onBeforeDataRender](api/event/onbeforedatarender.md)
- [onBeforeTaskDisplay](api/event/onbeforetaskdisplay.md)
- [onDataRender](api/event/ondatarender.md)

#### [gantt.render()](api/method/render.md): {#ganttrenderapimethodrendermd}

- [onBeforeGanttRender](api/event/onbeforeganttrender.md)
- [refreshData](api/method/refreshdata.md)
- [onGanttRender](api/event/onganttrender.md)

