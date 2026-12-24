---
title: "Управление ресурсами"
sidebar_label: "Управление ресурсами"
---

# Управление ресурсами

:::info
Эта функциональность доступна только в издании PRO.
:::

Gantt предоставляет предопределённые представления ресурсов для отображения загрузки ресурсов, методы разбиения проекта по ресурсу для балансировки нагрузки,
а также рабочие календари задач и ресурсов.

![resource_panel](/img/resource_panel.png)

:::note
Хотя сам Gantt не рассчитывает загрузку ресурсов и не имеет готовых методов «из коробки», Gantt предоставляет вам публичный API для реализации любого пользовательского поведения.
:::

## Панель просмотра ресурсов {#resourceviewpanel}

dhtmlxGantt имеет два типа предопределённых макетов для отображения загрузки ресурсов в Gantt: диаграмму загрузки ресурсов и гистограмму ресурсов.

### Диаграмма загрузки ресурсов {#resourceloaddiagram}

Она включает соответствующие представления для грида и временной шкалы: "resourceGrid" и "resourceTimeline".

![resource_panel](/img/resource_panel.png)

:::info Примечание
Вам нужно передать отдельную [конфигурацию](guides/layout-config.md#configs-and-templates-of-views) для представлений "resourceGrid" (для отображения столбцов ресурсов, а не задач) и "resourceTimeline", а также [шаблоны](guides/layout-config.md#configs-and-templates-of-views) для настройки отображения назначений ресурсов в панели.
:::

~~~js
gantt.config.layout = {
    css: "gantt_container",
    rows: [
        {
            // layout for default Grid and Timeline
            cols: [
                { view: "grid", group: "grids", scrollY: "scrollVer" },
                { resizer: true, width: 1 },
                { view: "timeline", scrollX: "scrollHor", scrollY: "scrollVer" },
                { view: "scrollbar", id: "scrollVer", group: "vertical" }
            ],
            gravity: 2
        },
        { resizer: true, width: 1 },
        {
            // layout for Grid and Timeline of resource panel
            config: resourceConfig, // config for Grid and Timeline
            cols: [
                { view: "resourceGrid", group: "grids", width: 435,
                    scrollY: "resourceVScroll"
                },
                { resizer: true, width: 1 },
                { view: "resourceTimeline", scrollX: "scrollHor",
                    scrollY: "resourceVScroll"
                },
                { view: "scrollbar", id: "resourceVScroll", group: "vertical" }
            ],
            gravity: 1
        },
        { view: "scrollbar", id: "scrollHor" }
    ]
};
~~~


**Связанный пример**: [Диаграмма загрузки ресурсов](https://docs.dhtmlx.com/gantt/samples/11_resources/04_resource_usage_diagram.html)

После инициализации *resourceGrid* будет работать так же, как и представление по умолчанию для грида, но только в режиме чтения. *resourceTimeline* унаследует конфигурацию шкалы от временной шкалы по умолчанию и будет иметь два слоя:

- фоновые строки, которые наследуют [task_row_class](api/template/task_row_class.md) и [timeline_cell_class](api/template/timeline_cell_class.md). Шаблоны *resourceTimeline* могут быть переопределены на уровне макета.
- слой ресурсов - слой, специфичный для *resourceTimeline*. Он будет отображать блоки в ячейках, где ресурс имеет назначенные задачи. Стиль блока и содержимое можно шаблонизировать с использованием шаблонов
[resource_cell_class](api/template/resource_cell_class.md) и [resource_cell_value](api/template/resource_cell_value.md):

~~~js
gantt.templates.resource_cell_value = function (start_date, end_date, resource, tasks) {
    let result = 0;
    // iterate all tasks
    tasks.forEach(function (item) {
        const assignments = gantt.getResourceAssignments(resource.id, item.id);
        // add values from all assignments
        assignments.forEach(function (assignment) {
            const task = gantt.getTask(assignment.task_id);
            result += assignment.value * 1;
        });
    });

    if (result % 1) {
        result = Math.round(result * 10) / 10;
    }
    return "<div>" + result + "</div>";
};
~~~

В этом примере суммируются значения всех назначений, найденных для ресурса по каждой задаче в ячейке. Поскольку `getResourceAssignments` не ограничен диапазоном дат ячейки, итог отражает общее назначенное значение ресурса для задачи, а не значение, распределённое по ячейкам, которые охватывает задача, поэтому один и тот же итог отображается в каждой ячейке, которую затрагивает задача.

Тот же шаблон можно использовать и для отрисовки полностью пользовательской разметки вместо числового значения, как показано ниже:

~~~js
gantt.templates.resource_cell_value = function (start_date, end_date, resource, tasks) {
    // random bar heights, replace with real values in a production template
    const capacity1 = `height: ${Math.round(Math.random(100) * 44)}px;`;
    const capacity2 = `height: ${Math.round(Math.random(100) * 44)}px;`;

    // half of the cell width so both bars fit side by side
    const barWidth = `width: ${gantt.getScale().col_width / 2}px;`;

    // two bars rendered inside the cell
    var html = `
        <div style="height:44px; display:flex; align-items: flex-end;">
        <div style="background: plum; ${capacity1} ${barWidth}"></div>
        <div style="background: orange; ${capacity2} ${barWidth}"></div>
        </div>
    `
    return html;
};
~~~

Если вы используете более раннюю версию Gantt, не поддерживающую назначения ресурсов, или просто хотите визуализировать загрузку ресурсов, не полагаясь на назначения ресурсов, можно использовать следующий подход:

~~~js
// assume each task takes 8 hours
gantt.templates.resource_cell_value = (start_date, end_date, resource, tasks, assignments) => 
    `<div>${tasks.length * 8}h</div>`;
~~~

В этом примере загрузка ресурса оценивается только по количеству задач в ячейке из расчёта фиксированной нагрузки 8 часов на задачу, без чтения фактических значений назначений.


**Связанный пример**: [Шаблоны диаграммы ресурсов](https://docs.dhtmlx.com/gantt/samples/11_resources/05_resource_usage_templates.html)


### Гистограмма ресурсов {#resource-histogram}

Этот тип макета для отображения загрузки ресурсов в Gantt включает представления "resourceGrid" и "resourceHistogram" для грида и временной шкалы соответственно.

![Гистограмма ресурсов](/img/resource_histogram.png)

:::info Примечание
Вам нужно передать отдельную [конфигурацию](guides/layout-config.md#configs-and-templates-of-views) для представлений "resourceGrid" (для отображения столбцов ресурсов, а не задач) и "resourceHistogram" и [шаблоны](guides/layout-config.md#configs-and-templates-of-views) для настройки отображения назначений ресурсов в панели.
:::


~~~js
gantt.config.layout = { 
    css: "gantt_container",
    rows: [
        {
            // layout for default Grid and Timeline
            gravity: 2,
            cols: [
                { view: "grid", group: "grids", scrollY: "scrollVer" },
                { resizer: true, width: 1 },
                { view: "timeline", scrollX: "scrollHor", scrollY: "scrollVer" },
                { view: "scrollbar", id: "scrollVer", group: "vertical" }
            ]
        },
        { resizer: true, width: 1, next: "resources" },
        {
            // layout for Grid and Timeline of resource panel
            gravity: 1,
            id: "resources",
            config: resourceConfig, // config for Grid and Timeline
            templates: resourceTemplates, // templates for Grid and Timeline
            cols: [
                { view: "resourceGrid", group: "grids", scrollY: "resourceVScroll" },
                { resizer: true, width: 1 },
                { 
                    view: "resourceHistogram", 
                    capacity: 24, 
                    scrollX: "scrollHor", 
                    scrollY: "resourceVScroll" 
                },
                { view: "scrollbar", id: "resourceVScroll", group: "vertical" }
            ]
        },
        { view: "scrollbar", id: "scrollHor" }
    ]
};
~~~


**Связанный пример**: [Гистограмма ресурсов](https://docs.dhtmlx.com/gantt/samples/11_resources/09_resource_histogram.html)


Как и в диаграмме загрузки ресурсов, *resourceGrid* работает так же, как и стандартное представление грида, но в режиме только для чтения. *resourceHistogram* имеет следующие дополнительные шаблоны:

- *histogram_cell_class* - CSS-класс, применяемый к ячейке панели ресурсов

~~~js
gantt.templates.histogram_cell_class = function (start_date, end_date, resource, tasks) {
    // total hours assigned to the resource within this cell
    let result = 0;
    tasks.forEach(function (item) {
        const assignments = gantt.getResourceAssignments(resource.id, item.id);
        assignments.forEach(function (assignment) {
            result += assignment.value * 1;
        });
    });

    return result > 8 ? "column_overload" : "";
};
~~~

Если ваша версия Gantt не поддерживает назначения ресурсов или вы предпочитаете не полагаться на них, можно использовать этот более простой шаблон:

~~~js
// assume each task takes 8 hours per day
gantt.templates.histogram_cell_class = (start_date, end_date, resource, tasks, assignments) =>
    tasks.length * 8 > 8 ? "column_overload" : "";
~~~

Этот вариант определяет то же состояние перегрузки только по количеству задач, предполагая, что каждая задача занимает 8 часов в день, вместо использования фактических значений назначений.

- *histogram_cell_label* - метка внутри ячейки

~~~js
gantt.templates.histogram_cell_label =
    function (start_date, end_date, resource, tasks, assignments) {
        // total hours assigned to the resource within this cell
        const hours = assignments.reduce((sum, assignment) => sum + assignment.value * 1, 0);
        return `${hours}h`;
    };
~~~

Если вы работаете с более ранней версией Gantt, не поддерживающей назначения ресурсов, или просто хотите более простой расчёт, используйте этот подход:

~~~js
// assume each task takes 8 hours
gantt.templates.histogram_cell_label = (start_date, end_date, resource, tasks, assignments) => tasks.length * 8;
~~~

При этом подходе метка вычисляется только по количеству задач, где каждая задача считается блоком в 8 часов, без получения фактических значений назначений.

- *histogram_cell_allocated* - высота заполненной области в гистограмме. Значение может быть от 0 до *maxCapacity* *.

~~~js
gantt.templates.histogram_cell_allocated =
    function (start_date, end_date, resource, tasks, assignments) {
        // height of the filled area matches the resource's total assigned hours for the cell
        return assignments.reduce((sum, assignment) => sum + assignment.value * 1, 0);
    };
~~~

Если ваша версия Gantt слишком старая и не поддерживает назначения ресурсов или вы предпочитаете не зависеть от них, высоту заполненной области можно приближённо вычислить так:

~~~js
// assume each task takes 8 hours
gantt.templates.histogram_cell_allocated = (start_date, end_date, resource, tasks, assignments) => tasks.length * 8;
~~~

Этот альтернативный вариант определяет размер заполненной области исключительно по количеству задач, считая каждую задачу блоком в 8 часов независимо от того, что фактически назначено ресурсу.

- *histogram_cell_capacity* - высота линии, определяющей доступную ёмкость ресурса. Значение может быть от -1 до *maxCapacity* *. При значениях меньше 0 линия не отрисовывается.

~~~js
gantt.templates.histogram_cell_capacity = (start_date, end_date, resource, tasks, assignments) => 24;
~~~

**Что такое maxCapacity**

Если рассматривать каждую строку гистограммы как столбчатую диаграмму, maxCapacity — высота шкалы Y этой диаграммы. На изображении ниже maxCapacity = 24:


![maxCapacity](/img/maxcapacity.png)

Таким образом, если для шаблонов *histogram_cell_allocated* или *histogram_cell_capacity* задано значение 24, это соответствует самой верхней точке строки.

По умолчанию **maxCapacity** равен 24 для всех ресурсов. Это означает, что если вы вернёте значение больше 24 в шаблоне *histogram_cell_capacity*, числа будут рассчитаны корректно, но площадь ячеек панели ресурсов может заполниться не так, как вы ожидали.

![filled_capacity](/img/filled_capacity.png)

Но есть возможность задать **maxCapacity** сразу для всей гистограммы и отдельно для каждого ресурса. Пример ниже:

**Связанный пример**: [Настройка maxCapacity](https://snippet.dhtmlx.com/glnqcsgq)

**maxCapacity** можно определить либо на уровне гистограммы:

~~~js
{ view: "resourceHistogram", capacity: 24, scrollX: "scrollHor", scrollY: "resourceVScroll" }
~~~

или индивидуально для каждого ресурса:

~~~js
resourcesStore.parse([
    { id: 1, text: "John", capacity: 8 },
    { id: 2, text: "Mike", capacity: 4 },
    { id: 3, text: "Anna", capacity: 8 },
    { id: 4, text: "Bill", capacity: 8 },
    { id: 5, text: "Floe", capacity: 8 }
]);
~~~

:::note
Ёмкость, заданная на уровне ресурса, переопределяет общую ёмкость гистограммы для этого ресурса.
:::

## Работа с панелью просмотра ресурсов {#working-with-resource-view-panel}

По умолчанию оба представления (или "resourceGrid" и "resourceTimeline", или "resourceGrid" и "resourceHistogram") будут привязаны к хранилищу данных, указанному в опции конфигурации
[gantt.config.resource_store](api/config/resource_store.md).

### Автогенерация хранилища данных {#auto-creation-of-data-store}

С версии v8.0 хранилище данных ресурсов будет создаваться автоматически во время инициализации Gantt и будет доступно к моменту вызова "onGanttReady". Чтобы использовать хранилище данных, созданное Gantt, применяйте метод [gantt.getDatastore](api/method/getdatastore.md).

Если вам нужно предоставить дополнительную конфигурацию для хранилища ресурсов, вы можете использовать новую опцию [gantt.config.resources](api/config/resources.md):

~~~js
gantt.config.resources = {
    resource_store: {
        type: "treeDataStore",
        fetchTasks: true,
        initItem: item => {
            item.parent = item.parent || gantt.config.root_id;
            item[gantt.config.resource_property] = item.parent;
            item.open = true;
            return item;
        }
    }
};
~~~

Настройки, переданные в **resource_store**, будут использоваться Gantt для создания хранилища ресурсов по умолчанию. Если вы уже создали хранилище ресурсов в вашем коде, Gantt будет использовать ваше хранилище.

Чтобы загрузить ресурсы, можно либо передать ресурсы в методы **gantt.parse()**/**gantt.load()**, как описано [здесь](guides/resource-management.md#loading-resources-and-resource-assignments), либо можно получить доступ к хранилищу данных и заполнить его с помощью метода **datastore.parse()**:

~~~js
gantt.attachEvent("onGanttReady", () => {
    const store = gantt.getDatastore(gantt.config.resource_store);
    store.parse([
        { id: 6, text: "John" },
        { id: 7, text: "Mike" },
        { id: 8, text: "Anna" },
        { id: 9, text: "Bill" }
    ]);
});
~~~

Контрол ресурсов в lightbox будет автоматически связан со списком ресурсов:

~~~js
gantt.config.lightbox = {
    sections: [
        ...,
        { name: "resource_selector", label: "Resources", type: "resource_selector", map_to: "auto" } 
    ]
};
~~~


### Ручная инициализация хранилища данных {#manual-creation-of-data-store}

Также возможно вручную инициализировать хранилище данных с помощью метода [createDatastore](api/method/createdatastore.md):

~~~js
const resourcesStore = gantt.createDatastore({
    name: gantt.config.resource_store,
    // Используйте treeDatastore, если ресурсы иерархические (например, работники/отделы),
    // пропустите поле "type", если структура плоская и вы не используете назначения или отрисовываете всё вручную
    type: "treeDatastore",
    initItem: item => {
        item.parent = item.parent || gantt.config.root_id;
        item[gantt.config.resource_property] = item.parent;
        item.open = true;
        return item;
    }
});
~~~

Чтобы заполнить хранилище данных, используйте метод **datastore.parse**:

~~~js
resourcesStore.parse([
    { id: 1, text: "QA", parent: null },
    { id: 2, text: "Development", parent: null },
    { id: 3, text: "Sales", parent: null },
    { id: 4, text: "Other", parent: null },
    { id: 5, text: "Unassigned", parent: 4 },
    { id: 6, text: "John", parent: 1 },
    { id: 7, text: "Mike", parent: 2 },
    { id: 8, text: "Anna", parent: 2 },
    { id: 9, text: "Bill", parent: 3 },
    { id: 10, text: "Floe", parent: 3 }
]);
~~~

Если вы хотите использовать ресурсы в lightbox, может быть полезно сделать это через метод [serverList](api/method/serverlist.md) из события onParse хранилища данных:

~~~js
resourcesStore.attachEvent("onParse", () => {
    const people = [];
    resourcesStore.eachItem(res => {
        if (!resourcesStore.hasChild(res.id)) {
            const copy = gantt.copy(res);
            copy.key = res.id;
            copy.label = res.text;
            people.push(copy);
        }
    });
    gantt.updateCollection("resourceOptions", people);
});
~~~

### Расширение панели ресурсов {#expanding-resources-panel}

Можно расширить панель ресурсов, чтобы отображать все задачи, назначенные конкретному ресурсу, включив свойство **fetchTasks** во время инициализации хранилища данных:

![Развёрнутая панель ресурсов](/img/expanded_resource_panel.png)

~~~js
gantt.config.resources = {
    resource_store: {
        type: "treeDataStore",
        fetchTasks: true, /*!*/
        initItem: item => {
            item.parent = item.parent || gantt.config.root_id;
            item[gantt.config.resource_property] = item.parent;
            item.open = !item.parent;
            return item;
        }
    }
};
~~~

или

~~~js
gantt.$resourcesStore = gantt.createDatastore({
    name: gantt.config.resource_store,
    type: "treeDatastore",
    fetchTasks: true, /*!*/
    initItem: item => {
        item.parent = item.parent || gantt.config.root_id;
        item[gantt.config.resource_property] = item.parent;
        item.open = !item.parent;
        return item;
    }
});
~~~


**Связанный пример**: [Отображение всех назначенных задач в панели ресурсов](https://docs.dhtmlx.com/gantt/samples/11_resources/11_resource_histogram_display_tasks.html)


Если свойству **fetchTasks** задано значение *true*, Gantt отрисует все задачи, назначенные определённому ресурсу, в панели просмотра ресурса. Эта функциональность работает как для макета с диаграммой ресурсов, так и для макета с гистограммой ресурсов.

Существует сокращённый способ получить все задачи, назначенные ресурсу, — [getResourceAssignments](api/method/getresourceassignments.md).

~~~js
gantt.getResourceAssignments("6");
~~~

## Назначение ресурсов {#assigningresources}

### Связывание ресурсов с задачами {#connecting-resources-to-tasks}

При включённых [расчётах на основе трудозатрат](guides/effort-driven-tasks.md) значение `value` назначения задаёт распределение на полный рабочий день в настроенной единице работы, по умолчанию в часах в день.

Связь с ресурсом определяется опцией конфигурации [resource_property](api/config/resource_property.md):

~~~js
gantt.config.resource_property = "user_id";
// task.user_id <-> resource.id
~~~

Ресурсы можно связывать с задачами через свойства объекта задачи одним из следующих способов:

- назначение одного ресурса одной задаче

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2018", duration: 8, progress: 0.6, 
    user_id: 5 // 5 is the id of the resource 
}
~~~

- назначение нескольких ресурсов одной задаче

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2018", duration: 8, progress: 0.6, 
    users: [2, 3] // 2 and 3 are the ids of resources
}
~~~

Вы можете использовать этот формат с [пользовательским мультиселектом](guides/custom-editor.md#customthirdpartyeditor). 

- назначение нескольких ресурсов с указанием их количества

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [{resource_id: 2, value: 8}, {resource_id: 3, value: 4}]
}
~~~

Ресурсы назначаются задаче Task #1 следующим образом: ресурс с id="2" — в количестве 8 единиц, а ресурс с id="3" — в количестве 4 единиц.
Этот формат поддерживается элементами lightbox [Контрол ресурсов](guides/resources.md) и [Контрол назначения ресурсов](guides/resource-assignments.md).

Начиная с v8.0 вы также можете загружать назначения ресурсов отдельным списком, и Gantt автоматически свяжет их с задачами:

~~~js
gantt.parse({
    tasks: [...],
    links: [...],
    resources: [...],
    assignments: [{id: 1, resource_id: 2, task_id: 5, value: 8}, ...]
});
~~~

Подробнее о форматах данных можно прочитать [здесь](guides/resource-management.md#loading-resources-and-resource-assignments).

При отправке данных на сервер DataProcessor сериализует значения описанных свойств в JSON. Для удобной обработки таких записей на сервере используйте режим ["REST_JSON"](guides/server-side.md#restjson) dataprocessor.

В некоторых случаях может потребоваться сохранять изменения в назначениях ресурсов отдельно от объектов задач. В этом случае можно включить следующую конфигурацию:

~~~js
gantt.config.resources = {
    dataprocessor_assignments: true,
    dataprocessor_resources: true,
};
~~~

Подробнее об этом читайте в [отдельной статье](guides/server-side.md#resources_crud).


### Установка времени назначений ресурсов {#resourceassignmenttime}

По умолчанию считается, что ресурс назначен на всю продолжительность задачи.

На [приостановленной задаче](guides/resource-leveling.md#assignments-and-resource-load) задержка и фиксированная длительность назначения учитывают рабочее время, пропуская паузы. Неактивные задачи исключаются из расчётов загрузки ресурсов. См. [Неактивные задачи и связи](guides/inactive-tasks-links.md#how-gantt-determines-activity).

Начиная с v7.1, объект назначения ресурса может принимать дополнительные необязательные параметры, позволяющие указывать даты назначения в пределах задачи. 

Дополнительные свойства:

- **id** - (*string|number*) id назначения
- **start_date** - (*Date|string*) дата, на которую запланировано начало назначения
- **end_date** - (*Date|string*) дата, на которую запланировано завершение назначения
- **delay** - (*number*) разница между датой начала назначения и датой начала задачи
- **duration** - (*number*) продолжительность назначения
- **mode** - (*string*) режим расчёта времени назначения ресурса: "default"|"fixedDates"|"fixedDuration"

~~~js {8,13-15,20-22}
{
    id: 5, text: "Interior office", type: "task", start_date: "03-04-2025 00:00",
    duration: 7, parent: "2", progress: 0.6, priority: 1,
    users: [
        {
            resource_id: "3",
            value: 8,
            delay: 1 
        },
        {
            resource_id: "6",
            value: 3,
            start_date: "03-04-2025 00:00", 
            end_date: "05-04-2025 00:00", 
            mode: "fixedDates" 
        },
        {
            resource_id: "7",
            value: 3,
            delay: 1, 
            duration: 2, 
            mode: "fixedDuration" 
        }
    ]
}
~~~


**Связанный пример**: [Assign resource values to specific days](https://docs.dhtmlx.com/gantt/samples/11_resources/13_resource_assignments_for_days.html)


1. *Даты начала и окончания* назначения ресурса будут отражены в гистограмме и диаграмме ресурсов.

2. Необязательное свойство *id* назначения можно добавить к объекту назначения ресурса:

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [{
        id: 5, 
        resource_id: 2,
        value: 8, 
        delay: 1
    }]
}
~~~

Объект назначения будет доступен через API gantt по этому id:

~~~js
const assignment = gantt.getDatastore("resourceAssignments").getItem(5);
~~~

:::info Примечание
Хранилище данных [«resourceAssignments»](api/config/resource_assignment_store.md) доступно только при включённой конфигурации [process_resource_assignments](api/config/process_resource_assignments.md).
:::


3. Работа остальных свойств определяется значением свойства **mode**:

- **_режим "default"_**

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [
        { resource_id: 2, value: 8, delay: 1},
        { resource_id: 3, value: 6},
    ]
}
~~~

Если *mode* не указан или установлен в значение "default", *start_date* и *end_date* назначения вычисляются на основе дат задачи. По умолчанию дата начала назначения совпадает с датой начала задачи. Такой же подход применяется к дате окончания.

Свойство *delay* работает аналогично свойству *Delay* в <a href="https://support.microsoft.com/en-us/office/assignment-delay-fields-427ac799-225c-4e10-9dcb-f58e524c8173">MS Project</a>. 

Если указан delay, *start_date* назначения вычисляется как 

`gantt.calculateEndDate({start_date:task.start_date, duration:assignment.delay, task:task})`.

Назначение ресурса начнётся с указанной задержкой от начала задачи. Дата окончания назначения будет совпадать с датой окончания задачи.


При обновлении объекта задачи даты начала/окончания назначения будут обновляться соответствующим образом.

- **_режим "fixedDuration"_**

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [
        { resource_id: 2, value: 8, duration: 1, delay: 0, mode: "fixedDuration" },
        { resource_id: 2, value: 2, duration: 1, delay: 1, mode: "fixedDuration" },
        { resource_id: 2, value: 3, delay: 2, mode: "default" }
    ]
}
~~~

*start_date* назначения вычисляется так же, как и в режиме *"default"*.

*end_date* больше не привязан к дате окончания задачи. Вместо этого он вычисляется как

 `gantt.calculateEndDate({start_date:assignment.start_date, duration:assignment.delay, task:task})`.

При обновлении объекта задачи даты назначений пересчитываются, а продолжительности назначений остаются неизменными.

- **_режим "fixedDates"_**

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [{
        resource_id: 2, value: 8,
        start_date: "03-04-2025", end_date: "11-04-2025", mode: "fixedDates"
    }]
}
~~~

В этом режиме даты назначения ресурса имеют ровно те значения, которые указаны в данных, и не изменяются при изменении задачи.

Поле *delay* не влияет на даты назначения при использовании режима *"fixedDates"*.


Ниже приведена краткая сводка того, как вычисляются даты назначения в каждом режиме:

- **default**

  - assignment.start_date = task.start_date + assignment.delay
  - assignment.end_date = task.end_date

- **fixedDuration**

  - assignment.start_date = task.start_date + assignment.delay
  - assignment.end_date = assignment.start_date + assignment.duration

- **fixedDates**

  - assignment.start_date = assignment.start_date
  - assignment.end_date = assignment.end_date


### Получение задач, назначенных ресурсу {#getting-tasks-a-resource-is-assigned-to} 

Существует сокращённый способ получить все задачи, назначенные ресурсу, — [getResourceAssignments](api/method/getresourceassignments.md).

~~~js
gantt.getResourceAssignments("6"); 
~~~

Метод принимает в качестве параметра id ресурса и возвращает массив объектов с задачами, назначенными ресурсу:

~~~js
[ 
    { task_id: 5, resource_id: "6", value: 5, delay: 0, duration: 7, 
        start_date: "03-04-2025 00:00", end_date: "12-04-2025 00:00", 
        id: 1617258553240, mode: "default" },
    { task_id: 18, resource_id: "6", value: 2, delay: 0, duration: 2, 
        start_date: "05-04-2025 00:00", end_date: "09-04-2025 00:00", 
        id: 1617258553250, mode: "default" },
    { task_id: 19, resource_id: "6", value: 3, delay: 0, duration: 4, 
        start_date: "09-04-2025 00:00", end_date: "13-04-2025 00:00", 
        id: 1617258553251, mode: "default" },
    { task_id: 21, resource_id: "6", value: 5, delay: 0, duration: 4, 
        start_date: "03-04-2025 00:00", end_date: "09-04-2025 00:00", 
        id: 1617258553254, mode: "default" }
]
~~~

Каждый объект содержит следующие свойства:

- *task_id* - id задачи
- *resource_id* - id ресурса
- *value* - количество ресурса, назначенного задаче
- *delay* - разница между датой начала назначения и датой начала задачи
- *duration* - продолжительность назначения
- *start_date* - дата, на которую запланировано начало назначения
- *end_date* - дата, на которую запланировано завершение назначения
- *id* - id назначения
- *mode* - режим расчёта времени назначения ресурса: "default"|"fixedDates"|"fixedDuration"


### Получение назначений ресурсов задачи {#getting-resource-assignments-of-a-task}

Метод [getTaskAssignments](api/method/gettaskassignments.md) позволяет получить разобранные назначения ресурсов конкретной задачи из хранилища:

~~~js
gantt.getTaskAssignments(5);
~~~

Метод принимает в качестве параметра id задачи и возвращает массив объектов с назначениями ресурсов задачи:

~~~js
[
    { task_id: 5, id: 1617254693938, delay: 0, duration: 2, 
        start_date: "03-04-2025 00:00", end_date: "05-04-2025 00:00", 
        mode: "fixedDuration", resource_id: 6, value: 3 },
    { task_id: 5, id: 1617254693946, delay: 3, duration: 1, 
        start_date: "06-04-2025 00:00", end_date: "07-04-2025 00:00", 
        mode: "fixedDuration", resource_id: 6, value: 6 }
]
~~~

Возвращаемый объект содержит тот же набор свойств, что и возвращаемые объекты метода [getResourceAssignments](api/method/getresourceassignments.md).

### Настройка связи через lightbox {#setting-connection-via-lightbox}

Ресурсы можно назначать на любое свойство объекта задачи с использованием встроенного lightbox.

~~~js
gantt.serverList("people", [
    { key: 1, label: "John" },
    { key: 2, label: "Mike" },
    { key: 3, label: "Anna" },
    { key: 4, label: "Bill" },
    { key: 7, label: "Floe" }
]);

gantt.locale.labels.section_owner = "Owner";

gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "owner", map_to: "owner_id", type: "select",
        options: gantt.serverList("people") },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

Читайте о том, как настроить контрол ресурсов в lightbox, в статьях [Контрол ресурсов](guides/resources.md) и [Контрол назначения ресурсов](guides/resource-assignments.md).

### Загрузка коллекций {#loading-collections}

Коллекции, указанные как серверные списки, можно загружать и обновлять динамически после инициализации Gantt:

~~~js
// инициализация lightbox с пустой коллекцией 
gantt.locale.labels.section_owner = "Owner";

gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "owner", map_to: "owner_id", type: "select",
        options: gantt.serverList("people") },
    { name: "time", type: "duration", map_to: "auto" }
];

// после загрузки опций 
gantt.updateCollection("people", [
    { key: 1, label: "John" },
    { key: 2, label: "Mike" },
    { key: 3, label: "Anna" },
    { key: 4, label: "Bill" },
    { key: 7, label: "Floe" }
]);
~~~

![resource_management](/img/resource_management.png)


**Связанный пример**: [Assigning owners to tasks](https://docs.dhtmlx.com/gantt/samples/11_resources/01_assigning_resources.html)


Если вы определяете ресурсы через коллекцию *serverList*, их можно [загрузить вместе с остальными данными](guides/supported-data-formats.md#jsonwithcollections), в противном случае их придётся загружать вручную.

Читайте о том, как настроить контрол ресурсов в lightbox, в статьях [Контрол ресурсов](guides/resources.md) и [Контрол назначения ресурсов](guides/resource-assignments.md).

## Загрузка ресурсов и назначений ресурсов {#loading-resources-and-resource-assignments}

С версии v8.0 ресурсы и назначения ресурсов можно загружать в Gantt с помощью методов [gantt.parse()](api/method/parse.md) или [gantt.load()](api/method/load.md):

~~~js
gantt.parse({
    tasks: [
        ...,
        {
            id: 5,
            text: "Interior office",
            type: "task",
            start_date: "03-04-2025 00:00",
            duration: 7,
            parent: "2",
            owner: [
                {
                    resource_id: "6",
                    value: 3,
                    start_date: "03-04-2025 00:00",
                    end_date: "05-04-2025 00:00",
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
});
~~~

Назначения ресурсов можно передавать в метод отдельно от задач:

~~~js
gantt.parse({
    tasks: [
        ...,
        {
            id: 5,
            text: "Interior office",
            type: "task",
            start_date: "03-04-2025 00:00",
            duration: 7,
            parent: "2",
            priority: 1
        },
        ...
    ],
    links: [],
    assignments: [
        {
            id: 1,
            task_id: 5,
            resource_id: 6,
            value: 3,
            start_date: "03-04-2025 00:00",
            end_date: "05-04-2025 00:00"
        }
    ],
    resources: [
        { id: 6, text: "John", unit: "hours/day" },
        { id: 7, text: "Mike", unit: "hours/day" },
        { id: 8, text: "Anna", unit: "hours/day" },
        { id: 9, text: "Bill", unit: "hours/day" },
        { id: 10, text: "Floe", unit: "hours/day" }
    ]
});
~~~

## Управление назначениями ресурсов {#managingresourceassignments}

### Разбор назначений ресурсов {#parsing-resource-assignments}

Начиная с версии v7.1, вы можете работать с [назначениями ресурсов](guides/resource-management.md#resourceassignmenttime) как с объектами хранилища данных. 

Новое свойство [process_resource_assignments](api/config/process_resource_assignments.md) включает разбор значений свойства [gantt.config.resource_property](api/config/resource_property.md) из задач во внутренние объекты назначений ресурсов.
В результате вы сможете управлять назначениями через объект DataStore. Например, можно получить необходимый объект назначения или обновить его.

**Обратите внимание**, что эта функциональность необходима, если вы хотите [задать желаемую продолжительность и время для ресурсов](guides/resource-management.md#resourceassignmenttime) при построении диаграммы и гистограммы ресурсов.

Этот процесс может создавать заметные накладные расходы по производительности, и большие проекты могут начать работать медленнее.
Поэтому, если вам не нужно задавать время или продолжительность назначения, можно отключить разбор назначений ресурсов с помощью конфигурации:

~~~js
gantt.config.process_resource_assignments = false;
~~~

Когда конфигурация отключена, хранилище данных `gantt.getDatastore("resourceAssignments")` будет недоступно, а объекты назначений не будут иметь каких-либо динамических свойств. Диаграмма и гистограмма ресурсов будут считать, что ресурсы назначены на всю продолжительность задачи.

### Обновление назначений ресурсов {#updating-resource-assignments}

Назначения ресурсов хранятся в [хранилище данных](api/config/resource_assignment_store.md), которое создаётся автоматически. 

По умолчанию хранилище назначений заполняется данными задач. Это значит, что если вы изменяете свойство ресурсов задачи (например, task.users), изменения автоматически отражаются в хранилище.

~~~js
task[gantt.config.resource_property] = [
    {
        resource_id: "6",
        value: 3,
        start_date: "03-04-2025 00:00",
        end_date: "05-04-2025 00:00",
    }
];

gantt.updateTask(taskId);
~~~

Но может понадобиться обновлять данные назначений в обратном направлении. А именно — применить изменения к объекту задачи после того, как назначения ресурсов были изменены через API хранилища. В таком случае нужно обновить свойство ресурса задачи значениями из хранилища, вызвав метод [gantt.updateTaskAssignments()](api/method/updatetaskassignments.md):

~~~js
const assignmentStore = gantt.getDatastore(gantt.config.resource_assignment_store);

assignmentStore.addItem({
    resource_id: 5,
    task_id: 2,
    value: 4
});

assignmentStore.removeItem(assignment.id);
assignmentStore.updateItem(assignment.id);

// после обновления назначений в хранилище, 
// нужно вызвать `updateTaskAssignments`, чтобы записать изменения в объект задачи:
gantt.updateTaskAssignments(taskId);
~~~

### Повторная отрисовка назначений ресурсов во время перетаскивания задачи {#re-rendering-resource-assignments-during-task-drag}

Когда задача перетаскивается, панель ресурсов перерисовывается, но назначения ресурсов не изменяются. Перерисовываются только те ячейки панели ресурсов, которые затрагиваются перемещением задачи (по умолчанию — только внутри дат задачи). 

Чтобы обновлять назначения во всех ячейках, необходимо либо отключить опцию [process_resource_assignments](api/config/process_resource_assignments.md), либо вручную обновить все назначения задачи, как показано в примере ниже: 

~~~js
gantt.attachEvent("onTaskDrag", (id, mode, task, original) => {
    const assignments = gantt.getTaskAssignments(id);
    assignments.forEach(assignment => {
        if (assignment.mode === "default") {
            assignment.start_date = task.start_date;
            assignment.end_date = task.end_date;
        }
    });
});
~~~

## Отображение ресурса задачи {#showing-task-resource}

Имя ресурса можно выводить как часть описания задачи или как метку одной из ячеек грида.
Gantt не предоставляет готовый метод получения элемента серверного списка по его id, поэтому нужно реализовать небольшую вспомогательную функцию:

~~~js
const byId = (list, id) => {
    const item = list.find(item => item.key === id);
    return item ? item.label || "" : "";
};
~~~

После этого вы можете использовать имя ресурса в шаблонах:

~~~js
gantt.config.columns = [
    { name: "owner", width: 80, align: "center",
        template: (item) => byId(gantt.serverList('people'), item.owner_id) },
    { name: "text", label: "Task name", tree: true, width: '*' },
    { name: "add", width: 40 }
];

gantt.templates.rightside_text =
    (start, end, task) => byId(gantt.serverList('people'), task.owner_id);
~~~


**Связанный пример**: [Assigning owners to tasks](https://docs.dhtmlx.com/gantt/samples/11_resources/01_assigning_resources.html)


## Редактируемая диаграмма ресурсов {#editable-resource-diagram}

Чтобы сделать назначения ресурсов редактируемыми на диаграмме ресурсов, можно использовать следующую конфигурацию:

~~~js
gantt.config.resources = {
    editable_resource_diagram: true
};
~~~


**Связанный пример**: [Назначение значений ресурсов на конкретные дни](https://docs.dhtmlx.com/gantt/samples/11_resources/13_resource_assignments_for_days.html)


Когда свойство **editable_resource_diagram** включено, Gantt автоматически назначит шаблоны [gantt.templates.resource_cell_value](api/template/resource_cell_value.md) и [gantt.templates.resource_cell_class](api/template/resource_cell_class.md), чтобы обеспечить возможность редактирования назначений ресурсов в gantt.

Если вы назначите собственные функции этим шаблонам, Gantt будет использовать именно ваши шаблоны.

Стандартная реализация шаблонов доступна в объекте **gantt.ext.resources**.

~~~js
gantt.templates.resource_cell_value = gantt.ext.resources.editableResourceCellTemplate;
gantt.templates.resource_cell_class = gantt.ext.resources.editableResourceCellClass;
~~~

Обычно не нужно вручную присваивать эти шаблоны для редактируемой диаграммы — это должно обрабатываться Gantt.

В примере ниже приведён шаблон с редактируемыми ячейками. При необходимости его можно доработать:

**Связанный пример**: [Настраиваемый шаблон диаграммы ресурсов](https://snippet.dhtmlx.com/libwuna4?tag="gantt")

## Пользовательское оформление ресурсов {#custom-styling-of-resources}

Для окраски обычно понадобятся следующие шаблоны:

- [gantt.templates.grid_row_class](api/template/grid_row_class.md) - CSS-стиль строки левого грида
- [gantt.templates.task_row_class](api/template/task_row_class.md) - фоновая строка на временной шкале (не вызывается, если включён [smart_rendering](api/config/smart_rendering.md))
- [gantt.templates.task_class](api/template/task_class.md) - CSS-класс элемента полосы задачи


В зависимости от контекста вы можете 

- либо использовать [предопределённые классы для каждого ресурса](guides/colouring-tasks.md#redefiningthetaskstemplate)
- либо загружать стили, например настройки фона и цвета текста, вместе с ресурсами. В таком случае вам потребуется [динамически сгенерировать CSS на странице](guides/colouring-tasks.md#loadingcolorswithdata)


**Связанный пример**: [Assigning owners to tasks](https://docs.dhtmlx.com/gantt/samples/11_resources/01_assigning_resources.html)


## Календари ресурсов {#resource-calendars}

Gantt поддерживает возможность использования пользовательских рабочих календарей. Рабочие календари могут быть привязаны к конкретным ресурсам.

![resource_calendars](/img/resource_calendars.png)

Они сопоставляются с задачами по значению свойства в отношении «один к одному»:

~~~js
// значение ресурса будет взято из свойства `task.resource_id`
gantt.config.resource_property = "resource_id";

gantt.config.resource_calendars = {
    "resource1" : "calendarId1",
    "resource2" : "calendarId2",
    "resource3" : "calendarId3"
};
~~~

Вы можете использовать любое свойство для назначения календарей ресурсам. Если свойство ресурса меняется динамически, Gantt автоматически пересчитает время задач с использованием нового календаря.


**Связанный пример**: [Календари ресурсов](https://docs.dhtmlx.com/gantt/samples/11_resources/02_resource_calendars.html)


Если несколько ресурсов могут быть назначены одной задаче, Gantt может [автоматически сгенерировать общий календарь](api/config/dynamic_resource_calendars.md) для всех назначенных ресурсов.

Вы можете [получить больше информации в соответствующей статье](guides/working-time.md#assigningcalendartoresource).


## Балансировка загрузки ресурсов {#balancingresourceload}

Чтобы рассчитать выровненное расписание, уменьшающее перегрузки, используйте [провайдер планирования с выравниванием ресурсов](guides/planning-engine.md#resource-scheduling). О том, как Gantt хранит и отображает получающиеся задержки и паузы, читайте в статье [Выравнивание ресурсов и приостановленные задачи](guides/resource-leveling.md).

Вы можете использовать расширение [grouping](guides/extensions-list.md#grouping), чтобы разбить весь проект по свойству **resource**. 

![resource_break_down](/img/resource_break_down.png)

Эта функция может использоваться для балансировки загрузки ресурсов в календаре.


**Связанный пример**: [Разбивка по ресурсам](https://docs.dhtmlx.com/gantt/samples/11_resources/03_break_down_by_resource.html)


Подробнее о группировке задач читайте в [соответствующей статье](guides/grouping.md). 

### Группировка задач по нескольким ресурсам {#grouping-tasks-by-multiple-resources} 

Если вы назначаете на задачу несколько ресурсов, задачи будут сгруппированы по назначенным ресурсам. Это означает, что задача, назначенная двум людям, не будет продублирована для каждого из них. Вместо этого она будет отрисована один раз с обоими назначенными на неё людьми. Обратите внимание, что сгруппированные задачи будут отсортированы по дате начала.

![Группировка ресурсов](/img/grouping_resources.png)


**Связанный пример**: [Группировка по нескольким ресурсам](https://docs.dhtmlx.com/gantt/samples/11_resources/08_resource_usage_groups.html)


- Если в загруженном наборе данных задача имеет несколько ресурсов, Gantt автоматически создаст для них группы. 
- Для задач без назначенных ресурсов Gantt создаст группу по умолчанию "Not assigned". Если такая группа уже есть в наборе данных, передаваемом в метод groupBy(), у неё должна быть задана конфигурация *default:true*, чтобы предотвратить автоматическое создание такой группы.

:::note
Пожалуйста, учтите, что перетаскивание задач, сгруппированных по нескольким ресурсам, невозможно.
:::

