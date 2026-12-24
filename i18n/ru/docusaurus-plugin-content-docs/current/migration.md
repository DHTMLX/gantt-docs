---
title: "Миграция с более ранних версий"
sidebar_label: "Миграция с более ранних версий"
---

# Миграция с более ранних версий

## 10.1.1 -> 10.1.2 {#1011---1012}

### Зависимости обёрток {#wrapper-core-dependency}

PRO-обёртки и приватные оценочные обёртки для React, Vue и Angular теперь устанавливают соответствующий пакет ядра как зависимость. Сохраните существующие импорты JavaScript и CSS. Публичная пробная версия из npm по-прежнему включает ядро.

Если вы выполняете установку из [резервных архивов](guides/using-packages-after-subscription-expires.md), укажите соответствующий tarball `@dhx/gantt` вместе с tarball обёртки в `package.json`. При использовании pnpm также задайте override для `@dhx/gantt` в `pnpm-workspace.yaml`.

Выполните `npm ls @dhx/gantt @dhx/trial-gantt dhtmlx-gantt`, чтобы проверить наличие второй копии. Если ваше приложение также напрямую зависит от ядра, используйте ту же редакцию и версию, что и у обёртки.

## 10.0 -> 10.1 {#100---101}

### Удаление устаревшего движка планирования {#legacy-scheduling-engine}

В Gantt 10.1 удалены движки планирования и анализа v1 и их резервные настройки.
Если вы задавали `_engine` или `_analysis_engine`, удалите эти ключи и оставьте остальные
параметры планирования.

До:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    _engine: "v1",
    _analysis_engine: "v1"
};
~~~

После:

~~~js
gantt.config.auto_scheduling = { enabled: true };
~~~

Встроенный движок используется по умолчанию. О том, как зарегистрировать и выбрать дополнительный провайдер, читайте в статье [PlanningEngine](guides/planning-engine.md).

### Поля задач и связей с новым значением {#new-task-fields}

Gantt 10.1 считывает эти поля в любой диаграмме. Включать их с помощью плагина или настройки не нужно.

| Поле | Значение в 10.1 |
| --- | --- |
| `active` у задачи или связи | `false` делает элемент неактивным. Gantt применяет стиль неактивного элемента, исключает его из авто-планирования и критического пути, а неактивную задачу не учитывает при расчёте дат активной родительской summary-задачи и нагрузки на ресурсы. Значение `false` у задачи распространяется и на её потомков, и на связи, которые к ней подключены. |
| `pauses` у задачи | Записи о паузах в виде `{ at, length }`. Для обычных задач с единицами длительности «минута», «час» или «день» Gantt учитывает паузы при расчёте даты окончания и рисует полосу задачи сегментами. |
| `leveling_delay` у задачи | Задержка выравнивания ресурсов. Встроенный движок авто-планирования сдвигает задачу на эту величину. |

Если в ваших данных одно из этих имён уже используется для другой цели, переименуйте поле до загрузки данных
и используйте новое имя при сохранении. Иначе после обновления внешний вид, даты или планирование
существующих задач и связей могут измениться.

~~~js
data.tasks.forEach(task => {
    if ("active" in task) {
        task.enabled = task.active;
        delete task.active;
    }
});
gantt.parse(data);
~~~

Смотрите [Неактивные задачи и связи](guides/inactive-tasks-links.md) и
[Выравнивание ресурсов и приостановка задач](guides/resource-leveling.md).

### Колонки с именами predecessors и successors {#dependency-column-defaults}

Колонка с именем `predecessors` или `successors` теперь выводит зависимости и получает встроенный редактор,
если соответствующие свойства не заданы. Если раньше такая колонка показывала пользовательское свойство задачи
и не имела редактора, сохраните это поведение, отключив оба значения по умолчанию:

~~~js
{ name: "predecessors", label: "Predecessors", template: null, editor: null }
~~~

Также можно переименовать колонку и выводить прежнее значение через шаблон. Смотрите
[Настройка колонок](guides/specifying-columns.md#dependencycolumns).

### Порядок сериализации при сохранённых WBS-кодах {#wbs-serialization-order}

Если включён плагин `wbs`, `gantt.serialize()` возвращает задачи в каноническом порядке дерева,
даже после сортировки в отображении. Если ваш код полагается на прежний порядок отображения, запросите его
явно:

~~~js
gantt.serialize("json", { order: "display" });
~~~

Данные задач, по умолчанию формируемые для экспорта в iCal, MS Project, Primavera P6, JSON, а также для экспорта в PDF/PNG не в raw-режиме,
при включённом WBS тоже используют канонический порядок. Эти экспорты вызывают `serialize()` внутри.
Указанная выше опция действует только для вашего прямого вызова сериализации. Экспорт в Excel по умолчанию явно использует
порядок отображения, а raw-экспорт в PDF/PNG захватывает отрисованную диаграмму.

Смотрите [WBS-коды и нумерация задач](guides/wbs-and-task-numbering.md).

### Порядок перехода по Tab в макетах Gantt {#keyboard-layout-tab-order}

При включённой навигации с клавиатуры клавиша Tab может переходить между несколькими отдельными остановками внутри Gantt. Макеты
могут включать таблицу задач, пользовательские элементы управления, таблицу ресурсов и временную шкалу ресурсов. Если ваша
страница-хост обрабатывает Tab в расчёте на то, что одно нажатие выводит фокус из диаграммы, позвольте фокусу перемещаться по
макету в естественном порядке. Смотрите [Навигация с клавиатуры](guides/keyboard-navigation.md#focus-on-gantt).

### Кнопка добавления и горячие клавиши для задач только для чтения {#readonly-task-add-button}

В 10.0 кнопка «+» у задачи с `readonly: true` добавляла подзадачу. Enter, Ctrl+Enter,
Shift+Left и Shift+Right тоже действовали на такую задачу. В 10.1 кнопка остаётся на месте, но
отключена, а эти действия для задачи только для чтения ничего не делают. Если в вашем приложении пользователи могут добавлять
подзадачи к задаче только для чтения, предусмотрите собственный элемент управления, который вызывает API. Чтобы скрыть
отключённую кнопку, используйте этот CSS:

~~~css
.gantt_add_disabled {
    display: none;
}
~~~

Смотрите [Режим только для чтения](guides/readonly-mode.md#readonlymodeforspecifictaskslinks).

### Конфигурация секций lightbox в TypeScript {#lightbox-section-types}

Стандартные настройки секций lightbox теперь принимают `LightboxSectionEntry[] | LightboxTabSections`.
Массив может содержать макеты строк или столбцов, а также поля. Этот тип также применяется к
приложениям, которые используют классический lightbox. Перед вызовом методов массива сузьте тип значения.

До:

~~~ts
gantt.config.lightbox.sections!.push(section);
~~~

После:

~~~ts
const sections = gantt.config.lightbox.sections;
if (Array.isArray(sections)) {
    sections.push(section);
}
~~~

Чтобы прочитать свойства полей в массиве, используйте `"name" in entry`, чтобы сузить элемент до
поля. При чтении из конфигурации lightbox ключа пользовательского типа задачи сузьте значение
перед тем, как использовать его как список секций, поскольку индексная сигнатура допускает также булевы значения и
`undefined`. Примеры макетов смотрите в статье [Расширенная форма задачи](guides/advanced-task-form.md).

## 10.0.3 -> 10.0.4 {#1003---1004}

### React Gantt использует собственную копию свойства config {#react-config-copy}

До v10.0.4 [React Gantt](integrations/react.md) напрямую использовал объекты свойства `config` и записывал в них данные. Начиная с v10.0.4, Gantt получает собственную копию каждого значения `config` (смотрите [Конфигурация и свойства](integrations/react/overview.md#configuration--props)). Обновите приложение, если оно делает что-либо из следующего:

1. Считывает значения, которые Gantt записывает обратно, из вашего собственного объекта config, например ширину колонки после изменения размера. Вместо этого считывайте их из экземпляра Gantt или получайте из соответствующего события:

~~~js
// before v10.0.4
const width = config.columns[0].width;

// from v10.0.4
const width = ganttRef.current.instance.config.columns[0].width;
// or use the onColumnResizeEnd event
~~~

2. Изменяет переданный объект на месте и вызывает `render()`. Вместо этого передавайте новое значение `config`:

~~~js
// before v10.0.4
config.columns[0].label = "Name";
ganttRef.current.instance.render();

// from v10.0.4
setConfig({
  ...config,
  columns: config.columns.map((column) =>
    column.name === "text" ? { ...column, label: "Name" } : column
  ),
});
~~~

3. Помещает массив [serverList()](api/method/serverlist.md) в `config`, например, как `options` секции lightbox или редактора колонки. [updateCollection()](api/method/updatecollection.md) и `collections` загруженных данных заполняют server list на месте, поэтому копия, которую использует Gantt, не получает новые опции. Храните опции в состоянии приложения и передавайте новое значение `config`, когда они меняются.

## 9.1 -> 10.0 {#91---100}

### Миграция с GPL-редакции на редакцию Community (MIT) {#gpl-to-mit}

Начиная с v10, бесплатная редакция DHTMLX Gantt — это **Community edition**, распространяемая под лицензией **MIT**. Она заменяет прежнее бесплатное распространение того же пакета `dhtmlx-gantt` под лицензией **GPL**. GPL v2 всё ещё применяется к предыдущим бесплатным версиям (v9.x и ранее), которые остаются доступными в отдельной ветке [основного репозитория на GitHub](https://github.com/DHTMLX/gantt), но больше активно не поддерживаются.

Чтобы перенести существующий проект из GPL-редакции в Community edition:

- **Проверьте версию пакета.** `dhtmlx-gantt` v10 и выше — это редакция Community (MIT); v9.x и ниже — редакция GPL.
- **Обновите уведомления о лицензии** в вашем проекте, если вы где-либо упоминаете лицензию Gantt — бесплатная редакция теперь распространяется под MIT, а не под GPL.
- **Проверьте значение лицензии во время выполнения** - [`gantt.license`](api/other/license.md) возвращает `"mit"` для Community edition (для предыдущей бесплатной редакции возвращалось `"gpl"`).
- **Проверьте поведение экспорта.** Онлайн-сервис экспорта по-прежнему добавляет водяной знак при бесплатном экспорте; это не изменилось и больше не связано с лицензией GPL (сервис экспорта — отдельный продукт).
- **Изучите различия в функциях.** Community edition не является строгим надмножеством старой GPL-редакции. Она **добавляет** проекты (summary tasks), milestones, пользовательские типы задач и поддержку нескольких экземпляров Gantt на одной странице, но **убирает** отмену и повтор действий (undo/redo), маркеры, множественный выбор, незапланированные задачи, строку-заглушку для новой задачи, календари рабочего времени и WBS-коды. Полное сравнение функций см. в статье [Версии библиотеки Community и PRO](guides/editions-comparison.md).

### Защита от XSS в обертках фреймворков {#xss-protection-in-framework-wrappers}

Начиная с v10.0, обёртки [React Gantt](integrations/react.md), [Vue Gantt](integrations/vue.md) и [Angular Gantt](integrations/angular.md) по умолчанию очищают строковые значения, возвращаемые пользовательскими шаблонными функциями, вместо того чтобы вставлять их как сырый HTML. Это предотвращает уязвимости XSS, вызванные несанитизированными данными, выводимыми через шаблоны.

Это относится к:

- функциям, переданным через свойство `templates`
- функциям `config.columns[].template`
- функциям `config.scales[].format`

По умолчанию (`htmlTemplatePolicy="basic-sanitize"`) возвращаемый HTML проходит санитизацию по белому списку: сохраняется обычное форматирование (`<b>`, `<span>`, `<div>`, ...), `class`, ограниченный набор встроенных стилей, атрибуты `data-*` и `<img>` с безопасным `src`, в то время как `<script>`, встроенные обработчики событий и опасные URL удаляются. Шаблоны, возвращающие простую разметку, продолжают работать; удаляются только опасные конструкции.

#### Восстановление прежнего поведения raw-HTML {#restoring-the-previous-raw-html-behavior}

Установите свойство `htmlTemplatePolicy` в значение `"unsafe-html"`, чтобы рендерить строки шаблонов точно так же, как и раньше, без обработки:

~~~jsx
<ReactGantt htmlTemplatePolicy="unsafe-html" /* ... */ />
~~~

~~~vue
<VueGantt htmlTemplatePolicy="unsafe-html" /* ... */ />
~~~

~~~html
<dhx-gantt htmlTemplatePolicy="unsafe-html" /* ... */></dhx-gantt>
~~~

#### Сырой HTML для отдельного шаблона {#per-template-raw-html}

Оберните отдельный шаблон в `allowRawHTML`, чтобы отключить санитизацию только для этого шаблона, — при этом очищайте любые пользовательские данные самостоятельно с помощью экспортируемого хелпера `escapeHTML`:

~~~jsx
import { allowRawHTML, escapeHTML } from "@dhx/react-gantt";
// или "@dhx/vue-gantt" / "@dhx/angular-gantt"

<ReactGantt
    templates={{
        task_text: allowRawHTML((start, end, task) => `<b>${escapeHTML(task.text)}</b>`)
    }}
/>
~~~

#### Собственный санитайзер или вывод текста {#custom-sanitizer-or-text-rendering}

Используйте `htmlTemplatePolicy={{ mode: "sanitize", sanitize }}` для подключения санитайзера, например DOMPurify, или `"escape"` для вывода строк шаблонов как обычного текста. Подробности смотрите в статье [Безопасность приложения](guides/app-security.md#framework-wrapper-xss-protection).


### Обновление движка авто-планирования {#auto-scheduling-v2}

v10.0 включает переработанный движок авто-планирования. Он исправляет ряд давних ошибок, в основном связанных с расчётом slack и планированием проектов (summary tasks) при включённой опции [move_projects](api/config/auto_scheduling.md#move_projects).

Публичный API и видимое поведение остаются без изменений, за исключением случаев, когда ранее всё работало неправильно. Ниже приведены изменения, которые могут повлиять на существующий код.

В v10.0 новый движок использовался по умолчанию. Следующие флаги opt-out были доступны в v10.0 для приложений, которым на время перехода требовался предыдущий движок:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    _engine: "v1",          // предыдущий движок планирования
    _analysis_engine: "v1"  // прежний расчёт slack / критического пути
};
~~~

Эти флаги были [удалены в v10.1](#legacy-scheduling-engine).

#### Изменения в поведении {#behavior-changes}

| Область | Раньше (v9.x) | С v10.0 | Что делать |
|---|---|---|---|
| Повторяющиеся вызовы `gantt.autoSchedule()` | Задачи могли смещаться вперед на проектах, где задействованы несколько календарей | Повторный запуск авто-планирования на неизменённых данных сохраняет те же даты | Действий не требуется |
| Значения slack и критического пути | Могли изменяться при изменении `move_projects` / `gap_behavior` | Зависят только от данных, а не от настроек режима планирования | Действий не требуется |
| `getTotalSlack()` / `getFreeSlack()` для задач, исключённых из расчёта (цикл зависимостей, завершённые задачи) | Могли возвращать `undefined` | Возвращают `0` | Обновите код, который по-разному обрабатывает `undefined` и `0` |
| `getSlack(task1, task2)` | Точность — только для напрямую связанных задач | Более точные значения для связанных задач; значения для несвязанных пар остаются без изменений | Предпочитайте `getTotalSlack` / `getFreeSlack` |
| Аргументы `onBeforeTaskAutoSchedule` / `onAfterTaskAutoSchedule` для перемещений, управляемых ограничениями и предпочтениями | Аргументы `link` и исходной задачи могли быть заданы | Эти аргументы равны `null` для таких перемещений | Добавьте проверку на null в обработчиках, которые предполагали, что аргумент `link` всегда задан |
| Связи Start-to-Finish со значением `gap_behavior: "preserve"` | Последующая задача всегда планировалась как можно раньше (как при `"compress"`) | Опция `gap_behavior` учитывается | Действий не требуется — это исправленное поведение |
| Перемещение проекта с `move_projects: true` | Собственное ограничение потомка могло без каких-либо уведомлений удерживать весь проект на месте | Весь проект перемещается вместе; о потомке с конфликтующим ограничением сообщается через `onAutoScheduleConflict` | При желании слушайте `onAutoScheduleConflict`, чтобы выявлять конфликты |

#### Новые события и конфигурация {#new-events-and-config}

- [onAutoScheduleConflict](api/event/onautoscheduleconflict.md) - срабатывает для каждого найденного во время планирования конфликта.
- [onAutoScheduleNoConverge](api/event/onautoschedulenoconverge.md) - срабатывает, когда планирование не может прийти к устойчивому результату.
- [strict_calendar](api/config/auto_scheduling.md#strict_calendar) - опциональная настройка (по умолчанию `false`), которая сообщает, когда задача попадает на своё нерабочее время.

#### Известные ограничения {#known-limitations}

- Когда дата ограничения (например, **must-finish-on** или **start-no-later-than**) попадает в нерабочее время пользовательского календаря, задача получает корректную по ограничению дату, но её сохранённая `end_date` (вычисляемая как start + duration) может не совпадать точно с датой ограничения. Событие [onAutoScheduleConflict](api/event/onautoscheduleconflict.md) срабатывает, чтобы вы могли отреагировать на несоответствие. Чтобы ограничение было учтено точно, используйте календарь, чьё рабочее время включает дату ограничения.
- Тип ограничения, заданный для проекта (summary task) напрямую в коде сразу после парсинга данных, может быть перезаписан во время парсинга. Задавайте такие ограничения в загруженных данных или через lightbox / встроенный редактор.

### Изменения в хелперах дат {#date-helpers}

#### Хелперы начала интервала теперь чистые (pure) {#interval-start-helpers-are-now-pure}

Хелперы начала интервала [`gantt.date`](api/other/date.md) - `day_start`, `week_start`, `month_start`, `quarter_start`, `year_start`, `hour_start`, `minute_start` и `date_part` - теперь возвращают новый объект `Date` и больше не изменяют переданный им объект даты.

Возвращаемое значение не изменилось, поэтому потребуется обновить только код, который полагался на изменение объекта на месте и игнорировал возвращаемое значение:

~~~js
// до v10.0 - полагались на мутирование `date` через day_start
gantt.date.day_start(date);

// с v10.0 - используйте возвращаемую дату
date = gantt.date.day_start(date);
~~~

#### Единый парсер дат и устаревшая конфигурация `csp` {#single-date-parser-and-the-deprecated-csp-config}

Gantt больше не поставляет быстрый парсер даты на основе `new Function`. Безопасный парсер, соответствующий [CSP](api/config/csp.md), теперь единственная реализация, и конфигурация [csp](api/config/csp.md) больше не влияет на форматирование дат.

Эта опция сохранена и по-прежнему читается lightbox как подсказка безопасной среды, поэтому существующие конфигурации продолжают работать. Миграция не требуется — код, устанавливавший `gantt.config.csp` только для форматирования дат, можно удалить.

### TypeScript: `SerializedTask` теперь строго сериализуется {#serialized-task-types}

Типы `SerializedTask` и `SerializedLink` теперь описывают только **JSON-форму**:

- поля дат (`start_date`, `end_date`, `constraint_date`, `deadline`, …) имеют тип `string`. В 9.x они были `Date | string`.
- `SerializedTask.id` теперь необязателен.

Если вы определяли данные приложения — хранилище, стартовый массив, демонстрацию — как `SerializedTask[]`, но заполняли их объектами `Date`, компилятор теперь сообщает об ошибках вроде *"Type 'Date' is not assignable to type 'string'"*.

Выберите тип, который соответствует тому, что реально хранится в данных:

- **`Task` / `Link`** — объекты среды выполнения с датами типа `Date` и полями с префиксом `$` (то, что возвращает `gantt.getTask()`).
- **`SerializedTask` / `SerializedLink`** — JSON с датами в виде `string` (серверный обмен, сохранённый JSON).
- **`TaskInput`** — данные, которые вы *передаёте* в Gantt; даты могут быть `Date` или `string`, и каждое поле (включая `id`) является необязательным. Это обычно правильный тип для состояния, принадлежащего приложению.

~~~ts
// до v10 - SerializedTask принимал Date, поэтому этот пример компилировался
const tasks: SerializedTask[] = [
    { id: 1, text: "Task #1", start_date: new Date(2026, 3, 1), duration: 5 }
];

// с v10 - используйте Task (даты типа Date), или TaskInput, когда форма даты может варьироваться
const tasks: TaskInput[] = [
    { id: 1, text: "Task #1", start_date: new Date(2026, 3, 1), duration: 5 }
];
~~~

`TaskInput` — канонический входной тип и заменяет ранее устаревший псевдоним `NewTask` (всё ещё экспортируется для обратной совместимости). Полную картину см. в статье [Модель данных](guides/data-model.md#taskinput).

## 9.0 -> 9.1 {#90---91}

Gantt 9.1 не вводит разрушающих изменений, но несколько опций конфигурации устарели, и рекомендуется [перейти к новому единому формату](#autoscheduling).
Также стоит учесть, что ранее устаревшая конфигурационная опция [`subscales`](#subscales) была удалена.

### Единая конфигурация автоматического планирования {#autoscheduling}

Несколько свойств, которые ранее управляли поведением [автоматического планирования](guides/auto-scheduling.md), устарели в пользу единого объекта конфигурации [`auto_scheduling`](api/config/auto_scheduling.md).

~~~js
// before v9.1
gantt.config.auto_scheduling = true;
gantt.config.auto_scheduling_compatibility = true;
gantt.config.auto_scheduling_strict = true;
gantt.config.auto_scheduling_initial = false;

// since v9.1
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false,
    gap_behavior: "compress",
    schedule_on_parse: false
};
~~~

Устаревшие свойства продолжают работать ради обратной совместимости, но рекомендуется перейти к новому формату объекта.

Следующие опции устарели:

- [auto_scheduling_initial](api/config/auto_scheduling_initial.md)
- [auto_scheduling_compatibility](api/config/auto_scheduling_compatibility.md)
- [auto_scheduling_descendant_links](api/config/auto_scheduling_descendant_links.md)
- [auto_scheduling_move_projects](api/config/auto_scheduling_move_projects.md)
- [auto_scheduling_project_constraint](api/config/auto_scheduling_project_constraint.md)
- [auto_scheduling_strict](api/config/auto_scheduling_strict.md)
- [auto_scheduling_use_progress](api/config/auto_scheduling_use_progress.md)

**Сопоставление устаревших конфигураций с единым объектом**


- `gantt.config.auto_scheduling_initial` -> `schedule_on_parse`
- `gantt.config.auto_scheduling_descendant_links` -> `descendant_links`
- `gantt.config.auto_scheduling_move_projects` -> `move_projects`
- `gantt.config.auto_scheduling_project_constraint` -> `project_constraint`
- `gantt.config.auto_scheduling_use_progress` -> `use_progress`
- `gantt.config.auto_scheduling_compatibility = true` -> `apply_constraints: false`
- `gantt.config.auto_scheduling_compatibility = false` -> `apply_constraints: true`
- `gantt.config.auto_scheduling_strict = true` -> `gap_behavior: "compress"`
- `gantt.config.auto_scheduling_strict = false` -> `gap_behavior: "preserve"`

### Устаревшая конфигурационная опция `subscales` удалена {#subscales}

Обратите внимание, что конфигурационная опция `subscales`, [устаревшая в версии v6.2](#timescalesettings), удалена в версии v9.1.

## 8.0 -> 9.0 {#80---90}

Обновление до версии 9.0 вводит несколько разрушающих изменений.
### Переход скинов на CSS-переменные {#skins-switched-to-css-variables}

CSS-скины (темы) полностью переработаны и теперь используют CSS-переменные. Хотя HTML-структура компонента и классы CSS в основном остались без изменений, стили CSS, написанные для более старых версий Gantt, могут больше не работать как задумано в версии 9.0.

Например, следующий стиль использовался для раскраски задач в зависимости от их приоритета:

~~~html
<style>
    /* общие стили для переопределения цвета границ/прогресса */
    .gantt_task_line {
        border-color: rgba(0, 0, 0, 0.25);
    }
    .gantt_task_line .gantt_task_progress {
        background-color: rgba(0, 0, 0, 0.25);
    }

    /* high */
    .gantt_task_line.high {
        background-color: #03A9F4;
    }
    .gantt_task_line.high .gantt_task_content {
        color: #fff;
    }

    /* medium */
    .gantt_task_line.medium {
        background-color: #f57730;
    }
    .gantt_task_line.medium .gantt_task_content {
        color: #fff;
    }

    /* low */
    .gantt_task_line.low {
        background-color: #e157de;
    }
    .gantt_task_line.low .gantt_task_content {
        color: #fff;
    }
</style>
~~~

Начиная с v9.0, тот же эффект достигается с помощью следующего стиля:

~~~html
<style>
    /* high */
    .gantt_task_line.high {
        --dhx-gantt-task-background: #d96c49;
        --dhx-gantt-task-color: #fff;
    }

    /* medium */
    .gantt_task_line.medium {
        --dhx-gantt-task-background: #f57730;
        --dhx-gantt-task-color: #fff;
    }

    /* low */
    .gantt_task_line.low {
        --dhx-gantt-task-background: #fff;
        --dhx-gantt-task-color: #fff;
    }
</style>
~~~

Проверьте доступные переменные на странице [Настройка скинов](guides/custom-skins.md).

:::note
Миграция, вероятно, потребует обновления существующего CSS для достижения требуемого дизайна.
:::

### Единый CSS-файл {#single-css-file}

Все темы теперь встроены в один файл `dhtmlxgantt.css`.

Чтобы активировать конкретный скин, используйте свойство `gantt.skin`:

~~~js
gantt.skin = "material";
~~~

Или метод [`setSkin()`](api/method/setskin.md):

~~~js
gantt.setSkin("material");
~~~

:::note
Обратите внимание, что `gantt.setSkin()` выполнит перерисовку Gantt.
:::

Если вы используете скин, отличный от `terrace`, потребуются следующие шаги миграции:

1) Замените CSS-файл скина на файл `dhtmlxgantt.css`:

~~~html
<!-- OLD -->
<link rel="stylesheet" href="./codebase/dhtmlxgantt_material.css" type="text/css">
<!-- NEW -->
<link rel="stylesheet" href="./codebase/dhtmlxgantt.css" type="text/css">
~~~

2) Включите требуемый скин из JavaScript:

~~~js
gantt.setSkin("material");
gantt.init("gantt_here");
~~~

### Встроенная поддержка базовых линий, дедлайнов и ограничений {#built-in-support-for-baselines-deadlines-and-constraints}

Ранее добавление базовых линий требовало ручного программирования через API [`addTaskLayer()`](api/method/addtasklayer.md). В Gantt 9.0 мы добавили встроенную поддержку сущностей базовых линий, а также дедлайнов и ограничений задач.

Если вы хотите отключить настройки по умолчанию и прорисовывать базовые линии и дедлайны вручную, можно использовать соответствующие конфигурационные опции: [`baselines`](api/config/baselines.md) и [`deadlines`](api/config/deadlines.md):

~~~js
// отключение встроенной функциональности базовых линий
gantt.config.baselines = false;

// отключение встроенной функциональности крайних сроков
gantt.config.deadlines = false;
~~~

Встроенное отображение ограничений задач можно также отключить с помощью расширенной конфигурации [`auto_scheduling`](api/config/auto_scheduling.md):

~~~js {3}
gantt.config.auto_scheduling = {
    enabled: true,
    show_constraints: false
};
~~~

Это отключит отображение ограничений задач по умолчанию, сохранив при этом функциональность авто-планирования включенной.

### Фиксированные метки (sticky labels) на временной шкале {#sticky-labels-in-the-timeline}

Начиная с v9.0 метки шкалы времени по умолчанию являются фиксированными. Это означает, что метки остаются видимыми на экране при прокрутке, следуя за областью просмотра, пока не окажутся за её пределами. В предыдущих версиях метки были центрированы в своих ячейках и не оставались видимыми при прокрутке.

Если нужно вернуть старое поведение и отключить фиксированные метки, можно установить свойство `sticky` объекта [scale](guides/configuring-time-scale.md) в значение false:

~~~js
gantt.config.scales = [
    { unit: "year", step: 1, format: "%Y", sticky: false },
    { unit: "month", step: 1, format: "%F", sticky: false },
    { unit: "day", step: 1, format: "%j", sticky: false }
];
~~~

### Реализация промисов {#promise-implementation}

Библиотека **Bluebird** больше не входит в пакет Gantt. [`promise()`](api/method/promise.md) теперь использует встроенную реализацию `Promise`.

### Изменение размера Lightbox {#lightbox-resizing}

С версии 9.0 метод [`resizeLightbox()`](api/method/resizelightbox.md) устарел и удалён из кода Gantt. Он больше не нужен, так как изменение размера lightbox теперь работает автоматически.
Если в вашей конфигурации всё ещё есть `resizeLightbox()`, удалите его, чтобы избежать ошибок.

## 7.1 -> 8.0 {#71---80}

### Назначения ресурсов {#resource-assignments}

В предыдущих версиях DHTMLX Gantt изменения в назначениях ресурсов отправлялись на бэкенд как свойства объектов задач, что в некоторых случаях усложняло интеграцию с backend API.

Начиная с DHTMLX Gantt v8.0, изменения в ресурсах и назначениях ресурсов можно направлять через dataProcessor. См. раздел [Маршрутизация CRUD действий ресурсов и назначений ресурсов](guides/server-side.md#resources_crud).

### Сервис экспорта {#export-service}

С версии 8.0 функциональность импорта/экспорта включена в библиотеку gantt.

Поэтому, если вы уже подключили на своей странице файл `https://export.dhtmlx.com/gantt/api.js`, чтобы включить сервис онлайн-экспорта, например:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~

Тогда необходимо удалить этот файл и включить расширение `export_api` с помощью `plugins()`:

~~~js
gantt.plugins({
    export_api: true
});
~~~

### Устаревшие имена классов {#deprecated-class-names}

С версии 8.0 следующие устаревшие имена классов удалены и заменены на новые:

- `".dhtmlx-info"` -> `".gantt-info"`
- `".dhtmlx-error"` -> `".gantt-info"`
- `".dhtmlx_popup_title"` -> `".gantt_popup_title"`
- `".dhtmlx_popup_text"` -> `".gantt_popup_text"`
- `".dhtmlx_popup_controls"` -> `".gantt_popup_controls"`
- `".dhtmlx_ok_button"` -> `".gantt_ok_button"`
- `".dhtmlx_click_me_button"` -> `".gantt_click_me_button"`
- `".dhtmlx_popup_button"` -> `".gantt_popup_button"`
- `".dhtmlx_modal_box"` -> `".gantt_modal_box"`
- `".dhtmlx-" + config.type` -> `".gantt-" + config.type`
- `".dhtmlx_" + btn.label.toLowerCase() + "_button"` -> `".gantt_" + btn.label.toLowerCase() + "_button"`

## 7.0 -> 7.1 {#70---71}

Версия 7.1 не вводит никаких разрушающих изменений, требующих модификации существующего кода.

Есть незначительное визуальное изменение в способе отрисовки вех (milestones), которое можно отменить кодом, если нужно. Большие проекты, использующие панель ресурсов, могут столкнуться с возможным снижением производительности из-за новой логики назначения ресурсов; это можно снизить, отключив ненужную логику.

### Вехи {#milestones}

Размер элементов milestone изменился по сравнению с предыдущими версиями, чтобы их высота была такой же, как у обычных полос.

Если вы хотите, чтобы вехи выглядели так же, как в предыдущих версиях, можно настроить высоту элементов milestone с помощью свойства `bar_height`:

~~~js
const milestoneTask = {
    id: 23, text: "Mediate milestone", start_date: "2027-04-13",
    type: "milestone", parent: "15", bar_height: 35
};
~~~

### Назначения ресурсов {#resource-assignments-1}

Версия 7.1 добавляет логику назначения ресурсов, которая позволяет задавать даты назначений ресурсов и работать с ними через DataStore.
Это не должно влиять на существующий код, но изменения могут заметно увеличить накладные расходы при расчётах ресурсов.

Если вам не нужно назначать ресурсы на конкретные даты задач, можно отключить новую функциональность через конфигурацию `process_resource_assignments` для повышения производительности:

~~~js
gantt.config.process_resource_assignments = false;
~~~

### Новые необязательные свойства объектов задач {#new-optional-properties-of-task-objects}

Следующие свойства объекта задачи теперь обрабатываются Gantt и влияют на отображение задач:

- `task.row_height`
- `task.bar_height`
- `task.hide_bar`
- `task.rollup`
  
Если у вас есть пользовательские свойства с такими же именами, переименуйте их, чтобы избежать конфликтов.

### Глубокое копирование при разборе данных {#deep-copy-on-data-parsing}

Gantt выполнял глубокое копирование объектов данных при разборе данных с версии [v6.3.2](whats-new.md#632) до версии v7.1.

Начиная с v7.1 эта функциональность отключена по умолчанию.

Вы можете включить старое поведение, установив [`deepcopy_on_parse`](api/config/deepcopy_on_parse.md) в значение `true`:

~~~js
gantt.config.deepcopy_on_parse = true;
~~~

### Устаревшая конфигурация {#deprecated-config}

Свойство `gantt.config.task_height` является устаревшим с v7.1. Хотя оно продолжает работать и конфигурация `task_height` по-прежнему используется, если она указана, вместо него рекомендуется использовать [`bar_height`](api/config/bar_height.md):

~~~js
gantt.config.bar_height = 50;
~~~


## 6.3 -> 7.0 {#63---70}

### Расширения и локализационные файлы {#extensions-and-locale-files}

Обновление v7.0 вводит два крупных изменения в структуру пакета Gantt:

1. Все файлы расширений теперь включены в файл *dhtmlxgantt.js*. Поэтому, чтобы активировать любое из дополнительных расширений, предоставляемых dhtmlxGantt, нужно использовать вызов API.

- Если вы уже подключили какие-либо файлы расширений из встроенного пакета на страницу, например:

~~~html
<script src="../codebase/dhtmlxgantt.js"></script>
<script src="../codebase/ext/dhtmlxgantt_auto_scheduling.js"></script>
~~~

или

~~~js
import "dhtmlx-gantt";
import "dhtmlx-gantt/ext/dhtmlxgantt_auto_scheduling";
~~~

Тогда необходимо удалить файл расширения и включить расширение с помощью `plugins()`:

~~~js
gantt.plugins({
    auto_scheduling: true
});
~~~

См. полный список расширений [здесь](guides/extensions-list.md).

- Если вы используете модифицированные версии файлов расширений или создали собственные, включайте их как файлы на странице — они будут работать. 

- Обратите внимание, что расширения `dhtmlxgantt_smart_rendering.js` и `dhtmlxgantt_csp.js` полностью удалены и не требуют ручного включения.


2. Все локали теперь встроены в файл *dhtmlxgantt.js*. Чтобы активировать их, используйте вызов API.

- Если на странице была подключена любая локаль, удалите её со страницы и включите требуемую локаль с помощью `gantt.i18n.setLocale()`:

~~~js
gantt.i18n.setLocale("de");
~~~

- Если вы используете пользовательский файл локали, его можно подключить как раньше.

### Значения рабочего времени по умолчанию изменены {#default-settings-of-the-working-time-are-changed}

Во всех версиях до v7.0 рабочие часы по умолчанию были с 8:00 до 17:00, то есть 9 часов в день.

Начиная с v7.0 рабочие часы составляют 8 часов в день: 8:00-12:00, 13:00-17:00.

Если вы хотите вернуть предыдущие настройки, задайте их вручную:

~~~js
gantt.setWorkTime({ hours: [8, 17] });
~~~

### Политика безопасности контента (Content Security Policy) {#content-security-policy}

Расширение **ext/dhtmlxgantt_csp.js** больше не требуется, так как удалено и заменено конфигурацией [`csp`](api/config/csp.md), которая включена по умолчанию; расширение следует удалить из Gantt.

Поскольку свойство `csp` добавлено в библиотеку dhtmlxGantt, валидные HTML5-атрибуты, поддерживаемые браузерами с HTML5-доктайпом, будут назначаться всем элементам Gantt.


Поэтому рекомендуется обновить существующие атрибуты на новые:

- `task_id` -> [`data-task-id`](api/config/task_attribute.md)
- `link_id` -> [`data-link-id`](api/config/link_attribute.md)
- `resource_id` -> [`data-resource-id`](api/config/resource_attribute.md)
- `column_index` -> [`data-column-index`](api/config/grid_resizer_column_attribute.md)

Однако старые атрибуты остаются в разметке, поэтому, если вы не измените названия атрибутов, ваш код продолжит работать.

### Стилизация ячеек грида (grid) {#styling-grid-cells}

Ранее выравнивание ячеек грида осуществлялось через `display:inline-block`. Начиная с v7.0 используется `display:flex`, и ячейки размещаются внутри flex-контейнера.

Это изменение не влияет на UI с точки зрения пользователя (интерфейс останется 100% идентичным) и не должно вызывать миграционных проблем. Тем не менее некоторые регрессии в стилизации ячеек грида могут быть связаны с этим обновлением.

### Конфигурация и шаблон "xml_date", а также шаблоны "xml_format" удалены {#xml_date-config-and-template-and-xml_format-templates-are-removed}

Устаревшие в v6.2 конфигурации и шаблоны удалены в v7.0 и заменены на новые:

- `gantt.config.xml_date` → [`gantt.config.date_format`](api/config/date_format.md)
- `gantt.templates.xml_date` → [`gantt.templates.parse_date`](api/template/parse_date.md)
- `gantt.templates.xml_format` → [`gantt.templates.format_date`](api/template/format_date.md)

Если вы уже определили старые имена в своём коде, они продолжат работать. В противном случае используйте более новую версию API.

## 6.2 -> 6.3 {#62---63}

### Множественный выбор задач (Multi-task selection) {#multi-task-selection}

Начиная с версии 6.3, расширение `ext/dhtmlxgantt_multiselect.js` автоматически позволяет перетаскивать несколько одновременно выбранных задач по горизонтали.
Если вы хотите отключить эту функциональность, используйте [`drag_multiple`](api/config/drag_multiple.md) и установите значение `false` (по умолчанию включено).

~~~js
gantt.config.drag_multiple = false;
~~~

### Шрифт Google Roboto больше не включён в скин Material {#google-roboto-font-is-no-longer-included-into-material-skin}

До версии 6.3 шрифт Google [Roboto](https://fonts.google.com/specimen/Roboto) был включён в [скин 'Material'](guides/skins.md#materialskin) dhtmlxGantt через выражение `import`.
Начиная с версии 6.3, этот импорт был удалён, поэтому вам нужно добавить шрифт `Roboto` вручную:

~~~html
<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans|Roboto:regular,medium,thin,bold">
~~~

### Использование с Require.JS {#usage-with-requirejs}

Ранее вы могли использовать произвольные имена для различных файлов библиотеки dhtmlxGantt, подключаемых в приложении на основе RequireJS:

~~~js
requirejs.config({
    paths: {
        "gantt": "../../codebase/dhtmlxgantt",
        "tooltip": "../../codebase/ext/dhtmlxgantt_tooltip",
        "marker": "../../codebase/ext/dhtmlxgantt_marker",
        "locale_de": "../../codebase/locale/locale_de"
    },
    shim: {
        "tooltip": ["gantt"],
        "marker": ["gantt"],
        "locale_de": ["gantt"]
    }
});
requirejs(["gantt", "tooltip", "marker", "locale_de"], (dhx) => {
    const gantt = dhx.gantt;
    ...
});
~~~

Начиная с версии 6.3, имена модулей должны быть зафиксированы в соответствии со структурой папок библиотеки dhtmlxGantt:

~~~js
requirejs.config({
    paths: {
        "dhtmlxgantt": "../../codebase/dhtmlxgantt",
        "ext/dhtmlxgantt_tooltip": "../../codebase/ext/dhtmlxgantt_tooltip",
        "ext/dhtmlxgantt_critical_path": "../../codebase/ext/dhtmlxgantt_critical_path",
        "locale/locale_de": "../../codebase/locale/locale_de"
    },
    shim: {
        "ext/dhtmlxgantt_tooltip": ["dhtmlxgantt"],
        "ext/dhtmlxgantt_critical_path": ["dhtmlxgantt"],
        "locale/locale_de": ["dhtmlxgantt"]
    }
});

requirejs([
    "dhtmlxgantt",
    "ext/dhtmlxgantt_tooltip",
    "ext/dhtmlxgantt_critical_path",
    "locale/locale_de"
], (dhx) => {
    const gantt = dhx.gantt;
    ...
});
~~~

Убедитесь, что имя модуля для любого файла внутри пакета указано как *относительный путь внутри папки `codebase` пакета* плюс *имя файла*, например:

**основная библиотека:**

- `"dhtmlxgantt": "./vendor/dhtmlxgantt/dhtmlxgantt"`

**расширения:**

- `"ext/dhtmlxgantt_critical_path": "./vendor/dhtmlxgantt/ext/dhtmlxgantt_critical_path"`
- `"ext/dhtmlxgantt_tooltip": "./vendor/dhtmlxgantt/ext/dhtmlxgantt_tooltip"`

**локали:**

- `"locale/locale_de": "./vendor/dhtmlxgantt/locale/locale_de"`
- `"locale/locale_be": "./vendor/dhtmlxgantt/locale/locale_be"`

### Встроенные редакторы {#inline_editors}

До версии 6.3 минимальные и максимальные значения [встроенного редактора](guides/inline-editing.md#types-of-editors) `date` ограничивались датами, видимыми на временной шкале, если не были заданы собственные значения `min` или `max`.

Начиная с версии 6.3, для редакторов дат больше нет ограничений по умолчанию для минимальных и максимальных значений.

Чтобы восстановить прежнее поведение, вы можете задать динамические значения `min` и `max`:

~~~js
const dateEditor = {
    type: "date",
    map_to: "start_date",
    min: (taskId) => gantt.getState().min_date,
    max: (taskId) => gantt.getState().max_date
};
~~~

## 6.1 -> 6.2 {#61---62}

Обновление до v6.2 в целом совместимо с v6.1 и не должно требовать изменений в коде. Однако некоторые особенности поведения компонента изменились, прежнее поведение можно восстановить через конфигурацию, а некоторые API были признаны устаревшими.

### Smart rendering и статичный фон {#smart-rendering-and-static-background}

Функциональность smart rendering была обновлена и теперь встроена в компонент. Она должна работать как в основной области временной шкалы, так и в панелях ресурсов. Отныне все временные шкалы должны отрисовывать только строки и ячейки, которые в данный момент видимы.

Smart rendering можно отключить через конфигурацию `smart_rendering`, что вернёт gantt к поведению по умолчанию из v6.1:

~~~js
gantt.config.smart_rendering = false;
~~~

Расширение `dhtmlxgantt_smart_rendering` больше не требуется и должно быть удалено из gantt. Само расширение по-прежнему доступно в пакете на случай проблем с совместимостью.
Если расширение добавлено на страницу, gantt вернётся к режиму smart rendering из v6.1.

Поведение [`static_background`](api/config/static_background.md) также было обновлено. Начиная с v6.2, оно отрисовывает PNG-фон и любые ячейки, к которым через функцию-шаблон прикреплён CSS-класс.

Если вам нужно вернуться к поведению v6.1, используйте конфигурацию `static_background_cells`:

~~~js
gantt.config.static_background_cells = false;
~~~


### Настройки временной шкалы {#timescalesettings}

Конфигурация временной шкалы была упрощена. Вместо указания нескольких настроек шкалы отдельно для каждой шкалы теперь следует использовать единую конфигурационную опцию [`scales`](api/config/scales.md), содержащую объекты шкал с их настройками.

В целом устарели следующие API временной шкалы:

- `gantt.config.scale_unit`
- `gantt.config.step`
- `gantt.config.date_scale`
- `gantt.templates.date_scale`
- `gantt.config.subscales`

Например, приведённый ниже код:

~~~js
gantt.config.scale_unit = "day";
gantt.config.step = 1;
gantt.config.date_scale = "%d %M";
gantt.templates.date_scale = null;
gantt.config.subscales = [];
~~~

Теперь выглядит так:

~~~js
gantt.config.scales = [{ unit: "day", step: 1, format: "%d %M" }];
~~~

#### Шаблон task_cell_class переименован {#task_cell_class-template-renamed}

Шаблон, используемый для определения CSS-класса, применяемого к ячейкам области временной шкалы, переименован следующим образом:

- `gantt.templates.task_cell_class` → [`gantt.templates.timeline_cell_class`](api/template/timeline_cell_class.md)

Пример использования переименованного шаблона:

~~~html
<style>
    .weekend { background: #f4f7f4 !important; }
</style>

<script>
    gantt.templates.timeline_cell_class = (task, date) => {
        if (date.getDay() === 0 || date.getDay() === 6) {
            return "weekend";
        }

        return "";
    };
</script>
~~~

### Конфигурация и шаблон `xml_date`, а также шаблоны `xml_format` переименованы {#xml_date-config-and-template-and-xml_format-templates-are-renamed}

Ниже приведена схема замены ранее использовавшегося API:

- `gantt.config.xml_date` → [`gantt.config.date_format`](api/config/date_format.md)
- `gantt.templates.xml_date` → [`gantt.templates.parse_date`](api/template/parse_date.md)
- `gantt.templates.xml_format` → [`gantt.templates.format_date`](api/template/format_date.md)


Начиная с v6.2 значения по умолчанию для конфигурации `xml_date` и шаблонов `xml_date` и `xml_format` — *undefined*. Таким образом, если вы не назначали им никаких значений, они не будут работать.

Однако Gantt продолжит использовать старые имена конфигурации и шаблонов, поэтому если вы переопределили эти API в своём коде, они будут работать как прежде. Например:

~~~js
// будет работать корректно
gantt.templates.xml_date = (dateString) => new Date(dateString);
~~~


### Неиспользуемые API удалены {#unused-api-removed}

Конфигурация `gantt.config.api_date` и шаблон `gantt.templates.api_date` удалены из API, так как они не использовались внутри кода Gantt. Если вы использовали их в своем коде, необходимо объявить их заново.

~~~js
gantt.config.api_date = "%d-%m-%Y %H:%i";
gantt.templates.api_date = gantt.date.date_to_str(gantt.config.api_date);
~~~

## 6.0 -> 6.1 {#60---61} 

### Временные ограничения и автоматическое планирование {#time-constraints-and-auto-scheduling}

Расширение `dhtmlxgantt_auto_scheduling.js` дополнено функциональностью [ограничений задач](guides/auto-scheduling.md#timeconstraintsfortasks). Так как эта возможность изменяет поведение автоматического планирования по умолчанию,
Gantt поддерживает режим совместимости, который позволяет вернуть предыдущее поведение и не учитывать ограничения задач при автоматическом планировании.

Чтобы перейти в режим совместимости, используйте следующую опцию конфигурации:

~~~js
gantt.config.auto_scheduling_compatibility = true;
~~~

### Область отображения тултипов {#tooltips-displaying-area}

До версии 6.1 [тултипы](guides/tooltips.md) отображались только внутри области временной шкалы. После выпуска v6.1 отображение тултипов не ограничено, и тултип следует за указателем мыши.

При необходимости можно вернуть предыдущее поведение, используя следующий код до инициализации Gantt:

~~~js
gantt.attachEvent("onGanttReady", () => {
    const tooltips = gantt.ext.tooltips;
    tooltips.tooltip.setViewport(gantt.$task_data);
});

gantt.init("gantt_here");
gantt.parse(demo_tasks);
~~~

## 5.2 -> 6.0 {#52---60}

В версии 6.0 метод `getSlack()` устарел. Вместо него добавлены два метода:

- [`getFreeSlack()`](api/method/getfreeslack.md) - возвращает свободный запас времени задачи
- [`getTotalSlack()`](api/method/gettotalslack.md) - возвращает общий запас времени задачи

Методы, помеченные как устаревшие в v[4.0](#3x---40), перестали работать в v6.0. Определение объекта `dhtmlx` было удалено из *dhtmlxgantt.js*.

Если вы используете какие-либо устаревшие методы, их нужно заменить на поддерживаемые реализации согласно таблице ниже. В аргументах или поведении методов изменений не вносилось.

<table class="my_table">

<tr><td class="version_info">Устаревшие методы</td><td class="version_info">Работающие методы</td></tr>

<tr><td>dhtmlx.alert</td><td>gantt.alert</td></tr>
<tr><td>dhtmlx.confirm</td><td>gantt.confirm</td></tr>
<tr><td>dhtmlx.modalbox</td><td>gantt.modalbox</td></tr>
<tr><td>dhtmlx.uid</td><td>gantt.uid</td></tr>
<tr><td>dhtmlx.copy</td><td>gantt.copy</td></tr>
<tr><td>dhtmlx.mixin</td><td>gantt.mixin</td></tr>
<tr><td>dhtmlx.defined</td><td>gantt.defined</td></tr>
<tr><td>dhtmlx.bind</td><td>gantt.bind</td></tr>
<tr><td>dhtmlx.assert</td><td>gantt.assert</td></tr>
<tr><td>window.dataProcessor</td><td>gantt.dataProcessor</td></tr>
</table>


## 3.x -> 4.0 {#3x---40}

Версия 4.0 вводит некоторые изменения в публичном API, а именно:

- устаревшие модули, а также модули, пересекающиеся с модулями dhtmlxSuite, больше не определяются библиотекой dhtmlxGantt
- часто используемые модули, такие как `dhtmlxMessage`, `dataProcessor` и `Ajax`, перемещены в пространство имен `window.gantt` и стали частью публичного API dhtmlxGantt

В v4.x включена обратная совместимость со старым API, поэтому код, написанный для v3.3 и ранее, продолжит работать. Однако в некоторых случаях требуются изменения.
Как правило, все глобальные декларации, за исключением `window.gantt` и `window.Gantt` (только в версии enterprise), устарели и будут удалены в версии 5.0.

### Устаревший API {#deprecated-api}

Есть методы, которые устарели. Они будут работать в v4.x, но будут вызывать предупреждение в консоли (не видно конечным пользователям) каждый раз, когда вызываются.

Обзор:

- `dhtmlxMessage` перенесён из объекта `window.dhtmlx` в объект `window.gantt`. Подробнее о Message Boxes читайте [здесь](guides/message-boxes.md)
- `dhtmlxDataProcessor` перенесён из `window.dataProcessor` в `window.gantt.dataProcessor`
- Вспомогательные методы, такие как `dhtmlx.copy`, `dhtmlx.uid` и `dhtmlx.mixin`, перенесены в объект `window.gantt`

Если вы используете эти методы, ваше приложение будет работать после обновления до v4.0 без каких-либо немедленных изменений. В будущем рекомендуется обновить их до более новой версии API.

Полный список устаревших методов включает:

<table class="my_table">

<tr><td class="version_info">До версии 3.3</td><td class="version_info">С версии 4.0</td></tr>

<tr><td>dhtmlx.alert</td><td>gantt.alert</td></tr>
<tr><td>dhtmlx.confirm</td><td>gantt.confirm</td></tr>
<tr><td>dhtmlx.modalbox</td><td>gantt.modalbox</td></tr>
<tr><td>dhtmlx.uid</td><td>gantt.uid</td></tr>
<tr><td>dhtmlx.copy</td><td>gantt.copy</td></tr>
<tr><td>dhtmlx.mixin</td><td>gantt.mixin</td></tr>
<tr><td>dhtmlx.defined</td><td>gantt.defined</td></tr>
<tr><td>dhtmlx.bind</td><td>gantt.bind</td></tr>
<tr><td>dhtmlx.assert</td><td>gantt.assert</td></tr>
<tr><td>window.dataProcessor</td><td>gantt.dataProcessor</td></tr>
</table>

### Устаревший (неиспользуемый) API {#obsolete-api}

Некоторые методы стали неактуальными и больше не будут использоваться в v4.x.
Если вы всё ещё используете эти методы или объекты, вам нужно либо изменить код приложения, либо подключить на странице файл `dhtmlxgantt_deprecated.js`.

Обзор:

- `window.dhx4` больше не определяется файлом `dhtmlxgantt.js`
- Переменные окружения, ранее определённые в `window.dhx4`, теперь доступны в объекте `gantt.env`
- Модуль Ajax перемещён из `dhx4.ajax` в `gantt.ajax`
- Вместо `dhtmlxEvent`/`dhtmlxDetachEvent` следует использовать `gantt.event` и `gantt.eventRemove`

Полный список устаревшего API приведён ниже:

<table class="my_table">

<tr><td class="version_info">До версии 3.3</td><td class="version_info">С версии 4.0</td></tr>
<tr><td>window.dhtmlxEvent</td><td>gantt.event</td></tr>
<tr><td>window.dhtmlxDetachEvent</td><td>gantt.eventRemove</td></tr>
<tr><td>window.dhx4.isIE</td><td>gantt.env.isIE</td></tr>
<tr><td>window.dhx4.isIE6</td><td>gantt.env.isIE6</td></tr>
<tr><td>window.dhx4.isIE7</td><td>gantt.env.isIE7</td></tr>
<tr><td>window.dhx4.isIE8</td><td>gantt.env.isIE8</td></tr>
<tr><td>window.dhx4.isOpera</td><td>gantt.env.isOpera</td></tr>
<tr><td>window.dhx4.isChrome</td><td>gantt.env.isChrome</td></tr>
<tr><td>window.dhx4.isKHTML</td><td>gantt.env.isKHTML</td></tr>
<tr><td>window.dhx4.isFF</td><td>gantt.env.isFF</td></tr>
<tr><td>window.dhx4.isIPad</td><td>gantt.env.isIPad</td></tr>
</table>


## 2.0 -> 3.0 {#20---30}

1. Чтобы предотвратить конфликты CSS с dhtmlxScheduler, имена классов, которые использовались обоими компонентами, были переименованы в dhtmlxGantt (все эти классы связаны с блоком lightbox).
Если вы настраивали стили lightbox, миграция будет заключаться в переименовании в соответствующие CSS-классы.

Есть 2 шаблона переименования:

- Замените `'.dhx_gantt_'` на `'.gantt_'` (`.dhx_gantt_duration` -> `.gantt_duration`)
- Замените префикс `'.dhx_'` на `'.gantt_'` (`.dhx_custom_button` -> `.gantt_custom_button`)

*Если у вас возникают проблемы с миграцией CSS-классов, см. полный список переименованных классов [здесь](guides/migrating-renamedcss.md)*.


2. Значения по умолчанию конфигураций [`buttons_right`](api/config/buttons_right.md) и [`buttons_left`](api/config/buttons_left.md) изменены следующим образом:

~~~js
// Before
gantt.config.buttons_left = [
    "dhx_save_btn",
    "dhx_cancel_btn"
];
gantt.config.buttons_right = [
    "dhx_delete_btn"
];

// After
gantt.config.buttons_left = [
    "gantt_save_btn",
    "gantt_cancel_btn"
];
gantt.config.buttons_right = [
    "gantt_delete_btn"
];
~~~

Старые конфигурации (`"dhx_save_btn"`, `"dhx_cancel_btn"`, `"gantt_delete_btn"`) всё ещё будут работать. Эти изменения не ломают существующее поведение.

3. Следующие функции теперь доступны только в коммерческой или корпоративной версии компонента (недоступны в GPL-версии dhtmlxGantt):

- Возможность скрывать дни в представлениях недели, месяца и временной шкалы
- Проекты, вехи и другие пользовательские типы

## 1.0 -> 2.0 {#10---20}

1. Различные объекты (`GanttProjectInfo`, `GanttTaskInfo`, `GanttChart`, `GanttProject`, `GanttTask`) заменены единым статическим объектом - `gantt`.

Объект `gantt` содержит набор методов и 2 главных свойства: [`config`](api/overview/properties-overview.md) и [`templates`](api/overview/templates-overview.md).

- [`gantt.config`](api/overview/properties-overview.md) - параметры конфигурации для дат, шкалы, контролов и т. д.
- [`gantt.templates`](api/overview/templates-overview.md) - шаблоны форматирования дат и меток, используемых на диаграмме Ганта


2. dhtmlxGantt инициализируется через метод [`init()`](api/method/init.md).

`const gantt = new GanttChart()` -> `gantt.init("gantt_div")`.


3. Вместо GanttProject и GanttTask данные хранятся как [массив простых объектов с набором обязательных свойств и любыми пользовательскими свойствами](guides/loading.md#dataproperties):

~~~js
const taskData = {
    data: [
        { id: "1", text: "Project #2", start_date: "2027-04-01", duration: 18, open: true },
        { id: "2", text: "Task #1", start_date: "2027-04-02", duration: 8, parent: "1" },
        { id: "3", text: "Task #2", start_date: "2027-04-11", duration: 8, parent: "1" }
    ],
    links: [
        { id: "1", source: "1", target: "2", type: "1" },
        { id: "2", source: "2", target: "3", type: "0" },
        { id: "3", source: "3", target: "4", type: "0" },
        { id: "4", source: "2", target: "5", type: "2" }
    ]
};
~~~

4. [Формат XML](guides/supported-data-formats.md#xmldhtmlxgantt20) был изменён, но [старый XML-формат](guides/supported-data-formats.md#xmldhtmlxganttlt20) по-прежнему можно загрузить с помощью [`load()`](api/method/load.md).

~~~js
gantt.load("tasks.xml", "oldxml");
~~~

5. **Объекты времени разработки**:

- Методы объекта *GanttProjectInfo* заменены на:
- `addTask` -> [`gantt.addTask()`](api/method/addtask.md)
- `deleteTask` -> [`gantt.deleteTask()`](api/method/deletetask.md)
- `getTaskById` -> [`gantt.getTask()`](api/method/gettask.md)
- Методы объекта *GanttTaskInfo* заменены на:
- `addChildTask` -> [`gantt.addTask()`](api/method/addtask.md) (свойство `parent` объекта задачи устанавливает родителя для задачи)


6. **Объекты времени выполнения**:

dhtmlxGantt 2.0 не использует разные типы для объектов проекта и задачи. Вместо этого любой объект задачи может иметь один родительский объект и любое количество дочерних задач.

- *GanttProject*
- Вместо `getDuration()`, `getId()`, `getName()`, `getPercentCompleted()` и `getStartDate()` свойства проекта доступны через `gantt.getTask(projectTaskId).propertyName`.
- *GanttTask*
- Вместо `getDuration()`, `getId()`, `getName()`, `getParentTaskId()`, `getPercentCompleted()`, `getPredecessorTaskId()` и `setDuration()` свойства задачи доступны через `gantt.getTask(taskId).propertyName`.
  
Список методов для получения родительских/дочерних объектов:

- [`getTask()`](api/method/gettask.md)
- [`hasChild()`](api/method/haschild.md)
- [`getChildren()`](api/method/getchildren.md)

:::note
Идентификатор родительской задачи можно получить как `gantt.getTask(task_id).parent`. Корневой элемент не имеет свойства `parent`.
:::
