---
sidebar_label: Расширенная форма задачи
title: Расширенная форма задачи
description: "Настройка вкладок, полей, редактирования зависимостей и валидации в расширенной форме задачи."
---

# Расширенная форма задачи

:::info
Эта функциональность доступна только в издании PRO.
:::

Расширенная форма задачи поддерживает вкладки, строки и столбцы, встроенное редактирование зависимостей, назначение ресурсов и валидацию на уровне полей.

## Включение формы

Включите [плагин `task_form`](api/method/plugins.md) до инициализации Gantt.

~~~js
gantt.plugins({ task_form: true });
gantt.init("gantt_here");
~~~

Дважды щелкните по задаче или вызовите [`gantt.showLightbox(id)`](api/method/showlightbox.md), чтобы открыть форму. Установите [`gantt.config.lightbox.advanced`](api/config/lightbox.md) в `false`, чтобы использовать классический лайтбокс при включенном плагине. Изменяйте эту настройку, пока форма закрыта.

Встроенная раскладка зависит от типа задачи.

| Тип задачи | Встроенная раскладка |
| --- | --- |
| Задача | General, Predecessors, Successors, Resources и Advanced |
| Проект | General и Advanced, с полем длительности только для чтения |
| Веха | General, Predecessors, Successors и Advanced, с полем длительности для одной даты |

Gantt пропускает поля, функции которых недоступны, и не отображает вкладки без полей, доступных для отрисовки.

## Полная конфигурация по умолчанию {#default-configuration}

Это встроенные раскладки для задач, проектов и вех. Плагин использует их автоматически.
Скопируйте эту конфигурацию, если хотите заменить значения по умолчанию и изменить отдельные поля или вкладки.
Чтобы получить свежую копию значений по умолчанию из установленной версии, используйте `getDefaultSections(type)`.

~~~js
gantt.plugins({ task_form: true });

gantt.config.lightbox.sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                {
                    cols: [
                        { name: "type", type: "typeselect", map_to: "type" },
                        { name: "progress", type: "progress", map_to: "progress" }
                    ]
                },
                { name: "time", type: "duration", map_to: "auto" }
            ]
        },
        {
            name: "predecessors",
            children: [
                { name: "predecessors", type: "predecessors" }
            ]
        },
        {
            name: "successors",
            children: [
                { name: "successors", type: "successors" }
            ]
        },
        {
            name: "resources",
            children: [
                { name: "resources", type: "resource_selector", map_to: "auto" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                {
                    cols: [
                        { name: "work", type: "work" },
                        { name: "scheduling_mode", type: "scheduling_mode" }
                    ]
                },
                { name: "effort_driven", type: "effort_driven" },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                },
                {
                    cols: [
                        { name: "hide_bar", type: "switch", map_to: "hide_bar" },
                        { name: "rollup", type: "switch", map_to: "rollup" }
                    ]
                }
            ]
        }
    ]
};

gantt.config.lightbox.project_sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                { name: "type", type: "typeselect", map_to: "type" },
                { name: "time", type: "duration", readonly: true, map_to: "auto" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                { name: "work", type: "work", readonly: true },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                }
            ]
        }
    ]
};

gantt.config.lightbox.milestone_sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                { name: "type", type: "typeselect", map_to: "type" },
                { name: "time", type: "duration", single_date: true, map_to: "auto" }
            ]
        },
        {
            name: "predecessors",
            children: [
                { name: "predecessors", type: "predecessors" }
            ]
        },
        {
            name: "successors",
            children: [
                { name: "successors", type: "successors" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                },
                {
                    cols: [
                        { name: "hide_bar", type: "switch", map_to: "hide_bar" },
                        { name: "rollup", type: "switch", map_to: "rollup" }
                    ]
                }
            ]
        }
    ]
};

gantt.init("gantt_here");
~~~

## Настройка раскладки {#layout}

Задайте для [`lightbox.sections`](api/config/lightbox.md) массив элементов для одной панели или `{ tabs: [...] }` для формы с вкладками. Форма использует вашу раскладку для текущего типа задачи, затем вашу общую раскладку `sections`, затем встроенную раскладку для этого типа. Для пользовательских типов задач используется встроенная раскладка задачи, если не применима ни одна раскладка приложения. Используйте `project_sections`, `milestone_sections` или `<type>_sections`, чтобы хранить отдельную раскладку для типа.

Каждая вкладка может определять `name` или `id`, `label`, `hidden` и `children`. Используйте `children` для перечисления элементов секций. Элементом секции может быть:

- Поле, например `{ name: "ticket", type: "text", map_to: "ticket" }`.
- Группа элементов, расположенных рядом, например `{ cols: [fieldA, fieldB] }`.
- Группа элементов, расположенных друг под другом, например `{ rows: [fieldA, fieldB] }`.

Вкладывайте `cols` и `rows` друг в друга, чтобы комбинировать оба направления. Свойство `width` поля или группы принимает число в пикселях, CSS-строку в пикселях, например `"120px"`, процент от доступной ширины строки или долю, например `"2fr"`, от оставшегося пространства. Значение по умолчанию: `"1fr"`. Чтобы изменить расстояние между полями, задайте `--dhx-gantt-task-form-gutter`.

Скопируйте встроенную раскладку, чтобы сохранить ее поля и добавить собственные. В этом примере на вкладку General добавляются два поля, а отдельные раскладки проектов и вех сохраняются.

~~~js
gantt.plugins({ task_form: true });

const form = gantt.ext.taskForm;
const layout = form.getDefaultSections("task");
const general = layout.tabs.find(tab => tab.name === "general");

if (general?.children) {
    general.children.push({
        cols: [
            { name: "ticket", label: "Ticket", type: "text", map_to: "ticket" },
            { name: "billable", label: "Billable", type: "switch", map_to: "billable", width: "30%" }
        ]
    });
}

gantt.config.lightbox.sections = layout;
gantt.config.lightbox.project_sections = form.getDefaultSections("project");
gantt.config.lightbox.milestone_sections = form.getDefaultSections("milestone");
gantt.init("gantt_here");
~~~

Настройте раскладку и флаги функций до открытия формы. Чтобы применить более поздние изменения раскладки или включенных функций, откройте форму заново.

## Выбор полей {#fields}

Для обычных полей используйте [элементы секций лайтбокса](guides/default-edit-form.md#lightboxcontrols). Распространенные опции: `name`, `type`, `map_to`, `label`, `focus` и `readonly` (там, где их поддерживает элемент). Форма читает и сохраняет поля с `hidden`, в том числе поля на скрытой вкладке. Недоступные поля пропускаются при отрисовке и сохранении.

| Тип поля | Значение и конфигурация |
| --- | --- |
| `text` | Однострочное строковое поле с необязательным `placeholder`. |
| `switch` | Логическое поле. Используйте `default_value`, если свойство задачи может быть не задано, и `switch_label` для текста рядом с переключателем. |
| `progress` | Редактирует процент и сохраняет долю, например `0.5` для 50%. По умолчанию значение изменяется от 0 до 100 с шагом 5. |
| `combo` | Выбирает элемент из `options` в виде объектов `{ key, label }`. |
| `stepper` | Редактирует число. Поддерживает `min`, `max` и `step`. |
| `datepicker` | Редактирует одну дату и сохраняет ее как `Date`. Читает `Date` или строку в формате даты данных диаграммы. Используйте `format`, чтобы задать формат отображения поля. |
| `calendar` | Выбирает календарь задачи. Очистка поля восстанавливает автоматический выбор календаря. Задайте `options`, чтобы предоставить собственные варианты. По умолчанию использует настроенное [свойство календаря](api/config/calendar_property.md). |
| `resource_selector` | Редактирует [назначения ресурсов](guides/resource-assignments.md). |
| `predecessors`, `successors` | Редактируют входящие и исходящие зависимости. См. [Редактирование зависимостей](#edit-dependencies). |

Для некоторых типов полей требуется включенная функция.

| Тип | Требование |
| --- | --- |
| `constraint` | Плагин `auto_scheduling` |
| `calendar` | Хотя бы один календарь приложения |
| `work`, `scheduling_mode`, `effort_driven` | [Планирование, зависящее от трудозатрат](guides/effort-driven-tasks.md#editing-effort-fields) |
| `auto_scheduling` | Автоматическое планирование включено в конфигурации Gantt |
| `unscheduled` | Включена опция [`show_unscheduled`](api/config/show_unscheduled.md) |

Типы полей для трудозатрат и планирования по умолчанию используют соответствующие свойства задачи. Используйте универсальный элемент и его опцию `map_to`, чтобы редактировать отдельное свойство приложения.

### Редактирование зависимостей {#edit-dependencies}

Секция `predecessors` или `successors` позволяет пользователям менять связанную задачу, тип зависимости и запаздывание. Новые строки создаются с типом "окончание-начало" и нулевым запаздыванием. Используйте `link_types`, чтобы ограничить доступные идентификаторы типов зависимостей, `hide_lag: true`, чтобы скрыть поле ввода и сохранить существующее запаздывание, или `readonly: true`, чтобы показывать зависимости без редактирования.

~~~js
gantt.config.lightbox.sections = {
    tabs: [
        {
            name: "general",
            children: [{ name: "description", type: "textarea", map_to: "text" }]
        },
        {
            name: "predecessors",
            children: [{ name: "predecessors", type: "predecessors", hide_lag: true }]
        }
    ]
};
~~~

Перед сохранением изменений связей форма проверяет наличие циклических зависимостей через редактируемую задачу. Если проверка не пройдена, форма остается открытой и показывает ошибку в видимой редактируемой секции связей или в сводке формы.

## Валидация задачи {#validation}

Подключите обработчик `onSave` к `gantt.ext.taskForm`. Верните `true`, чтобы разрешить сохранение. Чтобы оставить форму открытой, покажите ошибку и верните `false`.

~~~js
gantt.ext.taskForm.attachEvent("onSave", function (taskId, task) {
    if (task.text?.trim()) {
        gantt.ext.taskForm.setSectionError("description", null);
        return true;
    }

    gantt.ext.taskForm.setActiveTab("general");
    gantt.ext.taskForm.setSectionError("description", "Enter a task name");
    return false;
});
~~~

Сообщение появляется под видимым полем или в сводке ошибок, если у поля нет видимой ячейки.

## API формы {#api}

После включения плагина используйте `gantt.ext.taskForm` для следующих операций.

| Метод | Результат |
| --- | --- |
| `isOpen()` | Сообщает, открыта ли расширенная форма для задачи. |
| `getTabs()` | Возвращает `{ id, label, hidden }` для вкладок с полями, доступными для отрисовки. Включает вкладки, помеченные как скрытые, или вкладки, у которых все такие поля скрыты. |
| `getActiveTab()`, `setActiveTab(id)` | Читают или задают активную вкладку. Геттер может вернуть `null`. Сеттер игнорирует неизвестные или скрытые вкладки. |
| `getSectionTab(name)` | Возвращает идентификатор вкладки для секции или `null`. |
| `getControl(name)` | Возвращает смонтированный элемент управления, нативный элемент или узел секции, либо `null`. |
| `setSectionError(name, message)` | Показывает и озвучивает ошибку. Передайте `null`, чтобы очистить ее. |
| `getDefaultSections(type?)` | Возвращает свежую копию раскладки для `"task"`, `"project"` или `"milestone"`. По умолчанию `"task"`. |
| `findSection(sections, name)` | Возвращает соответствующий объект конфигурации или `null`. Ищет в плоских раскладках и раскладках с вкладками, включая вложенные группы и скрытые поля. |
| `attachEvent(name, handler, settings?)`, `detachEvent(id)`, `checkEvent(name)` | Подписываются на события формы, удаляют подписку или проверяют, есть ли у события обработчик. |

Вспомогательные методы раскладки работают, пока форма закрыта. Используйте [`getLightboxSection(name)`](api/method/getlightboxsection.md), чтобы получить доступ к состоянию смонтированной секции. Отсутствующая или пропущенная секция возвращает `null` во время выполнения.

| Событие формы | Когда срабатывает |
| --- | --- |
| `onRender(taskId, api)` | После открытия и заполнения формы или при перестроении открытой формы. Gantt также вызывает [onTaskFormRender](api/event/ontaskformrender.md). |
| `onTabChange(tabId, previousTabId)` | При смене активной вкладки. Gantt также вызывает [onTaskFormTabChange](api/event/ontaskformtabchange.md). |
| `onSave(taskId, task, isNew)` | Перед сохранением. Верните истинное значение, чтобы продолжить. |
| `onDelete(taskId)` | Перед удалением. Верните истинное значение, чтобы продолжить. |
| `onCancel(taskId, isNew)` | Когда пользователь отменяет действие или нажимает Escape. |
| `onHide()` | После закрытия формы. |

Существующие методы и события лайтбокса также применимы к расширенной форме.

## Локализация формы

Задайте `label` вкладки или определите `gantt.locale.labels.tab_<id>`. Задайте `label` поля или определите `gantt.locale.labels.section_<name>`. Редактирование зависимостей использует подписи `task_form_*`. Поле календаря использует `calendar_none` для варианта наследуемого календаря.

При навигации с клавиатуры поля обходятся в настроенном порядке. Нажмите Escape, чтобы закрыть форму и вернуть фокус исходному элементу управления.

## Использование с обертками для фреймворков

Постройте раскладку по умолчанию перед монтированием с помощью именованного экспорта `getDefaultTaskFormSections(type?)` из `@dhx/gantt` или пакета вашей обертки. Обертки также предоставляют состояние формы, колбэк валидации и вспомогательные методы API. См. [хук React](integrations/react/configuration-props.md#advanced-task-form), [composable Vue](integrations/vue/configuration-props.md#advanced-task-form) или [сервис Angular](integrations/angular/configuration-props.md#advanced-task-form).

Пример расширенной формы доступен в примерах платного пакета: `samples/05_lightbox/16_advanced_task_form.html`.
