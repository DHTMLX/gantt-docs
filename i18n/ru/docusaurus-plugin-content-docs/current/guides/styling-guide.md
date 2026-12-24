---
title: "Работа со стилями Gantt"
sidebar_label: "Работа со стилями Gantt"
---

# Работа со стилями Gantt

dhtmlxGantt предлагает широкий спектр возможностей для настройки внешнего вида. Вы можете [применить одну из предустановленных тем для изменения общего вида диаграммы Gantt](guides/skins.md) или настроить стили отдельных элементов, таких как задачи, связи, шкала, грид и другие. 

В этом руководстве собраны общие инструкции по стилизации различных частей диаграммы Ганта, чтобы упростить навигацию по документации. Для получения подробной информации по каждому конкретному элементу обращайтесь к соответствующим статьям.


## Стилизация грида {#styling-grid}

Внешний вид области грида можно изменить с помощью соответствующих [шаблонов грида](guides/table-templates.md).

### Заголовки столбцов грида {#headers-of-the-grid-columns}

Существует шаблон [grid_header_class](api/template/grid_header_class.md), который позволяет применять собственные стили к заголовкам столбцов грида. Например, вы можете изменить цвет фона определённых заголовков следующим образом:

~~~jsx
<style>
    .gantt-grid__header--highlighted {
        background-color: #ffeb8a !important;
    }
</style>

gantt.templates.grid_header_class = (columnName) =>
    (columnName === 'duration' || columnName === 'text')
        ? 'gantt-grid__header--highlighted'
        : '';
~~~

![styling_columns_headers](/img/styling_columns_headers.png)

**Связанный пример**: [Styling Headers of Grid Columns](https://snippet.dhtmlx.com/j01gqhtj)

### Пользовательские элементы в заголовке грида {#custom-elements-in-the-grid-header}

Вы можете добавить пользовательские элементы, такие как кнопки, иконки или поля ввода, в заголовок грида. Для этого задайте HTML-элемент в качестве значения свойства **label** в опции конфигурации [**gantt.config.columns**](api/config/columns.md):

~~~jsx
gantt.config.columns = [
    {
        name: "text",
        label: `<div class="gantt-grid__header-search-wrapper">Task name
                    <input id="task-search" type="text" placeholder="Search tasks...">
                </div>`, 
        width: 250, tree: true
    },
    // другие столбцы
];
~~~

Вот как реализован поиск:

~~~jsx 
const taskSearchInput = document.getElementById('task-search');

taskSearchInput.addEventListener('input', () => {
    gantt.refreshData();
});

function hasSubstring(parentId, searchValue) {
    const task = gantt.getTask(parentId);
    if (!task) return false;

    if (task.text.toLowerCase().includes(searchValue)) {
        return true;
    }

    const children = gantt.getChildren(parentId);
    for (let i = 0; i < children.length; i++) {
        if (hasSubstring(children[i], searchValue)) {
            return true;
        }
    }

    return false;
}

gantt.attachEvent('onBeforeTaskDisplay', (id) => {
    const searchValue = taskSearchInput.value.toLowerCase().trim();
    if (!searchValue) return true;
    return hasSubstring(id, searchValue);
});
~~~

![custom_elements_grid_header](/img/custom_elements_grid_header.png)

**Связанный пример**: [Custom Elements in Grid Header](https://snippet.dhtmlx.com/8jilpcrg)

#### Иконки и изображения в заголовке грида {#icons-and-images-in-the-grid-header}

Чтобы добавить изображение или иконку в заголовок, вставьте их во внутренний HTML ячейки с помощью свойства **label**:

~~~jsx
const textLabel = `
    <div class="gantt-grid__header-label">
        <img src="http://docs.dhtmlx.com/scheduler/assets/index/icon1.png" alt="icon">
        <span>Text</span>
    </div>
`;

gantt.config.columns = [
    { name: "text", label: textLabel, tree: true, width: "*", resize: true },
    { name: "start_date", align: "center", resize: true },
    { name: "duration", align: "center" },
    { name: "add", width: 44 }
];
~~~

**Связанный пример**: [Изображения в заголовке грида: конфигурация колонок](https://snippet.dhtmlx.com/10y58pbv)

В качестве альтернативы можно стилизовать ячейку заголовка с помощью CSS-селектора **.gantt_grid_head_\<columnName\>**:

~~~css
.gantt_grid_head_text {
    background-image: url("http://docs.dhtmlx.com/scheduler/assets/index/icon1.png");
    background-repeat: no-repeat;
}
~~~

![custom_elements_grid_header_image](/img/custom_elements_grid_header_image.png)

**Связанный пример**: [Изображения в заголовке грида: CSS](https://snippet.dhtmlx.com/gvcsrpmb)

### Многострочный текст в заголовке грида {#multiline-text-in-the-grid-header}

См. пример в разделе [Как отобразить несколько строк в ячейке/заголовке грида](guides/how-to.md#how-to-display-several-lines-in-the-grid-cellheader).

### Цвет фона строк грида {#background-color-of-the-grid-rows} 

Вы можете задать индивидуальный цвет фона для всех или отдельных строк грида, содержащих задачи, с помощью шаблона [grid_row_class](api/template/grid_row_class.md). Например, чтобы изменить цвет фона определённой строки:

~~~jsx
<style>
    .gantt-grid__row--highlight {
        background-color: #ffeb8a !important;
    }
</style>

gantt.templates.grid_row_class = (start, end, task) =>
    task.id === 3 ? "gantt-grid__row--highlight" : "";
~~~

![grid_row_bg](/img/grid_row_bg.png)

**Связанный пример**: [Coloring Grid Rows](https://snippet.dhtmlx.com/y0dbph4x)

### Цвет строки грида при наведении {#color-of-the-grid-rows-on-hover}

Чтобы подсветить строку грида при наведении, примените следующие правила стилей:

~~~css
.gantt_grid_data .gantt_row.odd:hover, .gantt_grid_data .gantt_row:hover,
.gantt_grid_data .gantt_row.gantt_selected,
.gantt_grid_data .gantt_row.odd.gantt_selected,
.gantt_task_row.gantt_selected {
    background-color: cyan; 
}
~~~

![grid_row_hover_color](/img/grid_row_hover_color.png)

**Связанный пример**: [Coloring Grid Rows on Hover](https://snippet.dhtmlx.com/730ig4ck)

### Настройка столбцов грида {#customizationgridcolumns}

dhtmlxGantt позволяет настраивать внешний вид столбцов грида с помощью атрибута **template** в опции конфигурации [**gantt.config.columns**](api/config/columns.md).

Атрибут **template** - это функция, которая получает объект данных и возвращает итоговое содержимое. Определение функции позволяет отображать практически любое содержимое. Например, вы можете изменить цвет текста в строках грида или использовать пользовательские элементы в столбцах грида.

#### Цвет текста в строках грида {#text-color-in-the-grid-rows}

Чтобы задать определённый цвет текста для задач в зависимости от их приоритета, выполните следующее:

~~~jsx
gantt.config.columns = [
    { name: "text", label: "Task name", tree: true, width: 230,
        template: gridTaskTextTemplate 
    },
    { name: "start_date", label: "Start time", align: "center" },
    { name: "duration", label: "Duration", align: "center" }
];

function gridTaskTextTemplate (task) {
    const text = `${task.text} (${task.users})`;
    if (task.priority === 1) {
        return `<div class="gantt-grid__text--important">${text}</div>`;
    }
    return text;
}
~~~

![columns_text_color](/img/columns_text_color.png)


**Связанный пример**: [Шаблон для узлов дерева](https://docs.dhtmlx.com/gantt/samples/04_customization/05_tree_template.html)

#### Пользовательские элементы в столбцах грида {#custom-elements-in-the-grid-columns}

Чтобы добавить пользовательский элемент, например кнопку или поле ввода, в столбцы грида, задайте HTML-код элемента в качестве значения атрибута **template** столбца:

~~~jsx
function gridColumnTemplate (task) {
    return `
        <i class="fa fa-pencil" onclick="clickGridButton(${task.id}, 'edit')"></i>
        <i class="fa fa-plus" onclick="clickGridButton(${task.id}, 'add')"></i>
        <i class="fa fa-times" onclick="clickGridButton(${task.id}, 'delete')"></i>
    `;
}

gantt.config.columns = [
    { name: "text", tree: true, width: "*", resize: true },
    { name: "start_date", align: "center", resize: true },
    { name: "duration", align: "center" },
    { name: "buttons", width: 75, label: gridColumnHeaderTemplate,
        template: gridColumnTemplate /*!*/
    }
];
~~~

![custom_elements_grid_columns](/img/custom_elements_grid_columns.png)


**Связанный пример**: [Пользовательские кнопки в гриде](https://docs.dhtmlx.com/gantt/samples/07_grid/07_custom_buttons.html)


#### Многострочный текст в ячейках грида {#multiline-text-in-grid-cells}

См. примеры в разделе [Как отобразить несколько строк в ячейке/заголовке грида](guides/how-to.md#how-to-display-several-lines-in-the-grid-cellheader).

## Стилизация шкалы {#styling-scale}

Внешний вид шкалы управляется с помощью соответствующих [шаблонов области временной шкалы](guides/timeline-templates.md).

### Строка шкалы {#scale-row}

Вы можете стилизовать строку шкалы с помощью шаблона **scale_row_class**. Например, чтобы задать цвет фона:

~~~jsx
<style>
    .gantt-scale__row--highlight {
        background-color: #ffeb8a !important;
    }
</style>
~~~

~~~jsx
gantt.templates.scale_row_class = (scale) => "gantt-scale__row--highlight";
~~~

![color_scale_row](/img/color_scale_row.png)
 
**Связанный пример**: [Styling Row of the Scale](https://snippet.dhtmlx.com/7ngm6yzk)

### Ячейки шкалы {#scale-cells} 

Также можно стилизовать отдельные ячейки шкалы с помощью шаблона **scale_cell_class**. Например, можно выделить цветом определённые дни в области временной шкалы:

~~~jsx
gantt.templates.scale_cell_class = date =>
    date.getDay() === 0 || date.getDay() === 6 ? "gantt-scale__cell--highlight" : "";
~~~

![styling_scale_cells](/img/styling_scale_cells.png)

**Связанный пример**: [Styling Separate Cells on the Scale](https://snippet.dhtmlx.com/emdjgwln)

Подробнее см. в статьях [Настройка шкалы](guides/configuring-time-scale.md#styling) и [Выделение временных слотов](guides/highlighting-time-slots.md).

### Подшкала {#subscale}

Новый стиль можно назначить шкале через атрибут **css** свойства [scales](api/config/scales.md). Например, чтобы выделить выходные другим цветом:

~~~jsx
<style type="text/css">
    .weekend{
        background: #F0DFE5 !important;
    }
</style>
~~~

~~~jsx
const isWeekendStyle = (date) => {
    const day = gantt.date.day_start(date).getDay();
    return (day === 0 || day === 6) ? "gantt-scale__cell--weekend" : "";
};

gantt.config.scales = [
    // other scales
    { unit: "day", format: "%D", css: isWeekendStyle }
];
~~~

![styling_subscale](/img/styling_subscale.png)


**Связанный пример**: [Несколько шкал](https://docs.dhtmlx.com/gantt/samples/03_scales/01_multiple_scales.html)


## Стилизация задач {#styling-tasks}

Стилизация задач настраивается с помощью соответствующих [шаблонов области временной шкалы](guides/timeline-templates.md).

### Полоса задачи {#task-bar}

Вы можете переопределить шаблон [task_class](api/template/task_class.md) для изменения стилей задач. Подробнее см. в статье [Окрашивание задач](guides/colouring-tasks.md#redefiningthetaskstemplate).

~~~jsx
gantt.templates.task_class = (start, end, task) => "";
~~~

![coloring_tasks](/img/coloring_tasks.png)


**Связанный пример**: [Task styles](https://docs.dhtmlx.com/gantt/samples/04_customization/04_task_styles.html)


Шаблоны поддерживают динамическую стилизацию. Например, можно менять цвета в зависимости от прогресса задачи:

~~~jsx
gantt.templates.task_class = (start, end, task) =>
    task.progress > 0.5 ? "" : "task--low-progress";
~~~

![dynamic_styling](/img/dynamic_styling.png)


**Связанный пример**: [Styling task bars with events](https://docs.dhtmlx.com/gantt/samples/04_customization/08_templates.html)


### Текст на полосе задачи {#task-bar-text}

Шаблон [task_text](api/template/task_text.md) позволяет применять инлайн-стилизацию к тексту на полосе задачи:

~~~jsx
gantt.templates.task_text = (start, end, task) =>
    task.id === 12 ? `<span style="color:red">${task.text}</span>` : task.text;
~~~

![inline_styling_task_text](/img/inline_styling_task_text.png)

**Связанный пример**: [Inline Styling of the Task Text](https://snippet.dhtmlx.com/us1g45wg)

#### Многострочный текст {#multiline-text}

См. [пример](https://snippet.dhtmlx.com/55uy7ibo) в разделе [Как отобразить несколько строк в ячейке/заголовке грида](guides/how-to.md#how-to-display-several-lines-in-the-grid-cellheader).

### Пользовательские элементы в полосах задач {#custom-elements-in-task-bars}

Можно также добавить пользовательские элементы внутрь полос задач с помощью шаблона [task_text](api/template/task_text.md). Например, так можно вставить кнопки:

~~~jsx
gantt.templates.task_text = (start, end, task) => `${task.text} <button>Text</button>`;  
~~~

![custom_elements_task_bars](/img/custom_elements_task_bars.png)

**Связанный пример**: [Custom Elements in Task Bars](https://snippet.dhtmlx.com/fahpyr58)

### Задание стиля через свойства объекта задачи {#setting-style-via-properties-of-a-task-object}

Вы можете настроить цвет задачи, добавив дополнительные свойства в конфигурацию объекта задачи. Доступные свойства: **color**, **textColor** и **progressColor**.

~~~jsx
const data = {
    tasks: [
        { id: 1, text: "Task #1", start_date: "01-04-2026", duration: 2, color:"red" },
        { id: 2, text: "Task #2", start_date: "02-04-2026", duration: 3, color:"blue" }
    ]
};

gantt.init("gantt_here");
gantt.parse(data);

const task = gantt.getTask(2);
task.color = "red";
~~~

Подробнее смотрите в соответствующем разделе статьи [Окрашивание задач](guides/colouring-tasks.md#specifyingstyleinthepropertiesofataskobject).

### Стилизация полос задач через lightbox {#styling-task-bars-via-the-lightbox}

Вы можете задать список предопределённых цветов и добавить их в качестве опций в конфигурацию lightbox. Это позволит назначать цвет текста или фона для задач:

~~~jsx
const colors = [
    { key: "", label: "Default" },
    { key: "#4B0082", label: "Indigo" },
    { key: "#FFFFF0", label: "Ivory" },
    { key: "#F0E68C", label: "Khaki" }
    // more colors
];

gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "priority", height: 22, map_to: "color", type: "select", options: colors },
    { name: "textColor", height: 22, map_to: "textColor", type: "select",
        options: colors
    },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

![task_style_property](/img/task_style_property.png)


**Связанный пример**: [Specify inline colors for Tasks and Links](https://docs.dhtmlx.com/gantt/samples/04_customization/16_inline_task_colors.html)


### Строки области временной шкалы {#rows-of-the-timeline-area}

Шаблон [task_row_class](api/template/task_row_class.md) позволяет изменять цвет строк области временной шкалы (расположенных позади задач Gantt).

~~~jsx
<style>
    .gantt-timeline__row--highlight {
        background-color: #ffeb8a !important;
    }
</style>

gantt.templates.task_row_class = (start, end, task) =>
    task.id === 3 ? "gantt-timeline__row--highlight" : "";
~~~

![styling_timeline_row](/img/styling_timeline_row.png)

**Связанный пример**: [Styling Rows of the Timeline Area](https://snippet.dhtmlx.com/33jfmwsp)


**Связанный пример**: [Пользовательское форматирование дерева](https://docs.dhtmlx.com/gantt/samples/04_customization/02_custom_tree.html)


### Подсветка ячеек временной шкалы {#highlighting-timeline-cells}

Вы можете выделять определённые ячейки временной шкалы в зависимости от дня недели с помощью шаблона **timeline_cell_class**. Эта функция перебирает ячейки и применяет CSS-класс к выбранным. Например, так можно подсветить выходные:

~~~jsx
<style>
    .gantt-timeline__cell--weekend {
        background-color: #f4f7f4;
    }
</style>

gantt.templates.timeline_cell_class = (task, date) =>
    (date.getDay() === 0 || date.getDay() === 6) ? "gantt-timeline__cell--weekend" :"";
~~~

![styling_timeline_cells](/img/styling_timeline_cells.png)


**Связанный пример**: [Выделение выходных дней](https://docs.dhtmlx.com/gantt/samples/04_customization/06_highlight_weekend.html)


Подробнее см. в статье [Выделение временных слотов](guides/highlighting-time-slots.md).

### Отображение внешних элементов (базовые линии, дедлайны и др.) {#showing-external-elements-baselines-deadlines-etc}

:::note
Эта функциональность доступна только в PRO-редакции.
:::


Вы можете добавить дополнительные элементы, такие как базовые линии или маркеры дедлайна, на диаграмму Gantt. Для этого создайте новый слой отображения с помощью метода [addTaskLayer](api/method/addtasklayer.md) и добавьте туда свои элементы. Метод принимает функцию, которая получает объект задачи и возвращает DOM-элемент для отображения или *false*, чтобы скрыть элемент для данной задачи:

~~~jsx
gantt.addTaskLayer(function createTaskLayerElement(task) {
    const layerElement = document.createElement('div');
    // your code here
    return layerElement;
});
~~~

Примеры таких внешних элементов:

- базовые линии

![show_baselines](/img/show_baselines.png)


**Связанный пример**: [Отображение базовых линий](https://docs.dhtmlx.com/gantt/samples/04_customization/15_baselines.html)


- дедлайны

![show_deadlines](/img/show_deadlines.png)


**Связанный пример**: [Отображение дедлайнов](https://docs.dhtmlx.com/gantt/samples/04_customization/14_deadline.html)


Подробнее об отображении внешних элементов в Gantt читайте в статье [Пользовательские элементы в области временной шкалы](guides/baselines.md).

### Тултипы для задач {#tooltips-for-tasks}

Тултипы позволяют компактно отображать детали задачи.

![default_task_tooltip](/img/default_task_tooltip.png)

По умолчанию тултипы появляются для задач при включении плагина [tooltip](guides/extensions-list.md#tooltip). 

#### Пользовательский текст тултипа {#custom-text-for-tooltips}

Для настройки текста тултипа используйте шаблон [tooltip_text](api/template/tooltip_text.md):

~~~jsx
gantt.templates.tooltip_text = (start, end, task) =>
    `<b>Task:</b> ${task.text}<br/><b>Duration:</b> ${task.duration}`;
~~~

Подробнее о тултипах читайте в статье [Тултипы для элементов Gantt](guides/tooltips.md).

## Стилизация связей {#styling-links}

Вы можете настроить внешний вид связей зависимостей с помощью соответствующих [шаблонов связей зависимостей](guides/dependency-templates.md).

### Линии связей {#lines-of-dependency-links}

Шаблон [link_class](api/template/link_class.md) позволяет изменять цвет линий связей.

~~~jsx
gantt.templates.link_class = (link) => "";
~~~

![coloring_links](/img/coloring_links.png)


**Связанный пример**: [Стили связей](https://docs.dhtmlx.com/gantt/samples/04_customization/03_link_styles.html)


Дополнительная информация - в статье [Окрашивание и стилизация связей](guides/colouring-lines.md).

### Цвет связей через свойство объекта связи {#coloring-links-via-the-property-of-a-link-object}

Можно определить пользовательский цвет для связи, добавив свойство **color** к объекту связи:

~~~jsx
const data = {
    tasks: [
        // tasks configuration
    ],
    links: [
        { id: 1, source: 1, target: 2, type: "1", color: "red" },
        { id: 2, source: 2, target: 3, type: "0", color: "blue" }
    ]
};

gantt.init("gantt_here");
gantt.parse(data);

gantt.getLink(2).color = "blue";
~~~

Подробнее см. в разделе [Окрашивание и стилизация связей](guides/colouring-lines.md#specifyingcolorinthepropertiesofthelinkobject).

### Цвет связи при наведении {#link-color-on-hover}

Вы можете изменить цвет связи при наведении с помощью CSS:

~~~css
.gantt_task_link:hover .gantt_line_wrapper div {
    box-shadow: 0 0 5px 0 yellowgreen;
    background: yellowgreen
}

.gantt_task_link:hover .gantt_link_arrow_left,
.gantt_task_link:hover .gantt_link_arrow_right {
    border-left-color: yellowgreen !important;
    border-right-color: yellowgreen !important;
}
~~~

**Связанный пример**: [Link color on hover](https://snippet.dhtmlx.com/z3friavt)

![link_hover_color](/img/link_hover_color.png)

Подробнее - в статье [Окрашивание и стилизация связей](guides/colouring-lines.md).

### Всплывающие окна связей {#popups-of-dependency-links}

Шаблон [drag_link_class](api/template/drag_link_class.md) позволяет стилизовать всплывающее окно, отображаемое при перетаскивании линии связи между задачами. Например, можно изменить фон и цвет текста всплывающего окна:

~~~jsx
<style>
    .gantt_link_tooltip {
        color: red;
        background-color: yellow;
    }
</style>

gantt.templates.drag_link_class = (from, from_start, to, to_start) =>
    `gantt_link_tooltip`;
~~~

![styling_link_popup](/img/styling_link_popup.png)

**Связанный пример**: [Styling the Popup of Dependency Link](https://snippet.dhtmlx.com/7o5f261z)

Подробнее - в статье [Шаблоны связей зависимостей](guides/dependency-templates.md).

### Редактирование значений связей из интерфейса {#editing-link-values-from-ui}

Хотя для редактирования и стилизации полос задач доступны lightbox-формы, встроенного интерфейса для редактирования связей нет. Однако вы можете создать свой собственный интерфейс, следуя подходу, описанному в 
[отдельной статье](guides/crud-dependency.md#editing-link-values-from-ui).

![link_edit_ui](/img/link_edit_ui.png)

**Связанный пример**: [Custom UI for Editing Link Values](https://snippet.dhtmlx.com/2208ic0t)

## Стилизация всплывающего окна Quick Info {#styling-quick-info-popup}

Стилизация всплывающего окна Quick Info определяется с помощью шаблонов из раздела [Шаблоны расширения 'Quick Info' (Поддержка Touch)](guides/touch-templates.md).

Вы можете применить стили ко всплывающей форме редактирования с помощью шаблона [quick_info_class](api/template/quick_info_class.md). Например, чтобы стилизовать всплывающие окна Quick Info для определённых задач:

~~~jsx
<style>
    .quick-info-highlight {
        background-color: #ffeb8a !important;
    }
    .quick-info-highlight .gantt_cal_qi_title {
        background-color: #ffeb8a !important;
    }
</style>

gantt.templates.quick_info_class = (start, end, task) =>
    task.id === "2" ? "quick-info-highlight" : "";
~~~

![styling_quick_info](/img/styling_quick_info.png)

**Связанный пример**: [Styling Quick Info Popup](https://snippet.dhtmlx.com/b92gyqwu)

