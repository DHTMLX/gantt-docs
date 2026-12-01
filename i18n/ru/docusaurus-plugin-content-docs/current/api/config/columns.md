---
sidebar_label: columns
title: columns config
description: "настраивает столбцы таблицы"
---

# columns

### Description

@short: Настраивает столбцы таблицы

@signature: columns: GridColumn[]

### Example

~~~jsx
// default columns definition
gantt.config.columns = [
    { name: "text",       label: "Task name",  width: "*", tree: true },
    { name: "start_date", label: "Start time", align: "center" },
    { name: "duration",   label: "Duration",   align: "center" },
    { name: "add",        label: "",           width: 44 }
];

gantt.init("gantt_here");
~~~

### Related samples
- [Progress lightbox](https://docs.dhtmlx.com/gantt/samples/05_lightbox/02_progress_lightbox.html)

### Details

Каждый объект в массиве задаёт один столбец. Объект может принимать следующие атрибуты:

- **align?** - (*string*) - задаёт горизонтальное выравнивание заголовка. Возможные значения: *'left'*, *'center'* или *'right'*;
- **hide?** - (*boolean*) - скрывает/показывает столбец (PRO);
- **label?** - (*string | number | any*) - задаёт заголовок столбца;
- **max_width?** - (*number*) - задаёт максимальную ширину столбца при изменении размера;
- **min_width?** - (*number*) - задаёт минимальную ширину столбца при изменении размера;
- **name?** - (*string | number*) - определяет идентификатор столбца. Имя 'add' позволяет добавить столбец со знаком '+';
- **default_formatter?** - (*boolean*) - форматирует значение в столбце с именем `duration`, если у столбца нет явного шаблона. По умолчанию `false`. Форматтер по умолчанию добавляет единицы измерения в платных редакциях и отображает число в редакции Community;
- **resize?** - (*boolean*) - включает возможность изменять размер столбца перетаскиванием его границы (PRO);
- **sort? (task1, task2): number** - (*boolean | string | Function*) - настройка сортировки после клика по заголовку столбца. Если свойство равно *false*, сортировка отключена. Также можно указать в строке другое свойство задачи, по которому будет сортироваться столбец, или использовать собственную функцию сортировки.
    - **_task1_** - (*Task*) - объект первой сортируемой задачи.
    - **_task2_** - (*Task*) - объект второй сортируемой задачи.
- **template? (task): any** - задаёт шаблон данных.
    - **_task_** - (*Task*) - объект задачи.
- **tree?** - (*boolean*) - указывает, что столбец должен отображать дерево;
- **width?** - (*number | string*) - определяет ширину столбца;
- **onrender? (task, node): any** - необязательный, функция обратного вызова для отрисовки ячейки в DOM. Функция принимает объект задачи и DOM-элемент ячейки таблицы в качестве параметров и может возвращать компонент фреймворка. Подробнее см. здесь;
    - **_task_** - (*Task*) - объект задачи.
    - **_node_** - (*HTMLElement*) - HTML-элемент ячейки таблицы.
- **editor?** - (*object*) - подключённый встроенный редактор.
    - **_type_** - (*string*) - тип встроенного редактора.
    - **_map_to_** - (*string*) - указывает, какое свойство задачи должно обновляться встроенным редактором.
    - **_min?_** - (*Date | number*) - минимальное значение для типов date и duration.
    - **_max?_** - (*Date | number*) - максимальное значение для типов date и duration.
    - **_options?_** - (*Array &lt;any&gt;*) - массив опций для типов select.
    - **_formatter?_** - (*DurationFormatter | LinkFormatter*) - форматтер для редакторов типов duration, predecessor и successor.

Столбцы с именами `predecessors` и `successors` получают шаблон и встроенный редактор по умолчанию, когда таблица считывает конфигурацию столбцов. Каждое значение по умолчанию применяется, только если соответствующее свойство равно `undefined`. Используйте `template: null`, чтобы отображать свойство задачи с тем же именем, и `editor: null`, чтобы отключить редактор по умолчанию. См. [Predecessor and successor columns](guides/specifying-columns.md#dependencycolumns).


Ширина столбцов таблицы зависит от двух атрибутов: **width** столбца и [grid_width](api/config/grid_width.md). Если сумма ширины столбцов не равна ширине таблицы, Gantt изменяет один из параметров.

- При инициализации диаграммы через [gantt.init()](api/method/init.md) приоритет имеет **width** столбца.

:::note
 [Приоритет ширины столбца над шириной таблицы при инициализации](https://snippet.dhtmlx.com/itnvg6z9)
:::
- При отрисовке диаграммы через [gantt.render()](api/method/render.md) приоритет имеет [grid_width](api/config/grid_width.md).

:::note
пример: [Приоритет ширины таблицы над шириной столбца при отрисовке](https://snippet.dhtmlx.com/4nb67z61)
:::
- При инициализации диаграммы через [gantt.init()](api/method/init.md), если ширина столбца не указана или равна **'*'**, приоритет имеет [grid_width](api/config/grid_width.md). 

:::note
пример: [Приоритет ширины таблицы, если ширина столбца не определена или равна '*' при инициализации](https://snippet.dhtmlx.com/qej8w5ix)
:::


Атрибут **template** - это функция, которая принимает объект элемента данных в качестве параметра и возвращает итоговый шаблон данных. Определение функции позволяет представить практически любое содержимое.

~~~js
gantt.config.columns = [
    { name: "text",        label: "Task name",  tree: true, width: "*" },
    { name: "start_date",  label: "Start time", align: "center" },
    { name: "staff",       label: "Holder(s)", template: (obj) => {
        return `${obj.holder} (${obj.progress})`;
    } }
];

gantt.init("gantt_here");
~~~

### Related Guides
- [Specifying Columns](guides/specifying-columns.md)
- [How-tos](guides/how-to.md#how-to-add-a-custom-column-in-the-grid) (как добавить собственный столбец в таблицу)
- [How-tos](guides/how-to.md#how-to-add-a-custom-add-button) (как добавить собственную кнопку добавления (+))

### Change log
- атрибут **onrender** добавлен в v7.1