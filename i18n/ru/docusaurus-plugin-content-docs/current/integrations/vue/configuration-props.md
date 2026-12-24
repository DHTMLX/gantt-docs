---
title: Использование свойств DHTMLX Gantt в VueGantt
sidebar_label: Конфигурация
description: "Справочник по пропсам VueGantt, контрактам по данным/жизненному циклу и экспортируемым вспомогательным функциям и композаблам Vue."
---

# Использование свойств DHTMLX Gantt в VueGantt

**Только PRO** (включая оценочные сборки) — пропсы `resources`, `resourceAssignments`, `baselines`, `resourceFilter`, `markers` и `groupTasks`. Смотрите [таблицу доступности в обёртках](guides/editions-comparison.md#wrappers).

Community игнорирует эти атрибуты в camelCase и kebab-case и выводит предупреждение один раз для каждой возможности. В Community `data.load` и `data.batchSave` поддерживают только задачи и связи. `useResourceAssignments`, `useEffortDriven`, `useWBS` и `useTaskForm` требуют PRO, как и `undo` и `redo` в `useGanttActions`. В Community `useWorkTime` игнорирует календари, а включение PRO-плагина не активирует эту функцию.

Эта страница документирует публичный интерфейс обёртки Vue для `@dhtmlx/trial-vue-gantt` и `@dhx/vue-gantt`.

Используйте её как справочник после разделов [Обзор](integrations/vue/overview.md) или [Быстрый старт](integrations/vue/quick-start.md).

## Доступные пропсы {#available-props}

<table>
  <thead>
    <tr>
      <th>Проп</th>
      <th>Тип</th>
      <th>Описание</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>tasks</td>
      <td>Task[]</td>
      <td>Коллекция задач, отображаемая в диаграмме/гриде.</td>
    </tr>
    <tr>
      <td>links</td>
      <td>Link[]</td>
      <td>Коллекция зависимостей.</td>
    </tr>
    <tr>
      <td>resources</td>
      <td>any[] | null</td>
      <td>Набор данных ресурсов для макетов ресурсов и методов API, связанных с ресурсами.</td>
    </tr>
    <tr>
      <td>resourceAssignments</td>
      <td>any[] | null</td>
      <td>Набор данных назначений ресурсов.</td>
    </tr>
    <tr>
      <td>baselines</td>
      <td>any[] | null</td>
      <td>Набор данных базовых линий.</td>
    </tr>
    <tr>
      <td>markers</td>
      <td>Marker[] | null</td>
      <td>Вертикальные маркеры на временной шкале.</td>
    </tr>
    <tr>
      <td>calendars</td>
      <td>(WrapperCalendar | CalendarConfig)[] | null</td>
      <td>Определения рабочих календарей (в формате WrapperCalendar или нативной конфигурации Gantt).</td>
    </tr>
    <tr>
      <td>data</td>
      <td>VueGanttDataConfig | null</td>
      <td>Колбэки передачи данных: <code>load</code>, <code>save</code>, <code>batchSave</code>.</td>
    </tr>
    <tr>
      <td>config</td>
      <td>Partial&lt;GanttConfigOptions&gt;</td>
      <td>Объединено в <code>gantt.config</code>.</td>
    </tr>
    <tr>
      <td>plugins</td>
      <td>GanttPlugins</td>
      <td>[Расширения Gantt](/guides/extensions-list/) для активации (например [auto_scheduling](/guides/auto-scheduling/)).</td>
    </tr>
    <tr>
      <td>templates</td>
      <td>Partial&lt;GanttTemplates&gt;</td>
      <td>Объединено в <code>gantt.templates</code>.</td>
    </tr>
    <tr>
      <td>locale</td>
      <td>string | Record&lt;string, any&gt;</td>
      <td>Имя локали или объект локали.</td>
    </tr>
    <tr>
      <td>theme</td>
      <td>string</td>
      <td>Название скина.</td>
    </tr>
    <tr>
      <td>filter</td>
      <td>((task: Task) =&gt; boolean) | null</td>
      <td>Предикат фильтрации задач.</td>
    </tr>
    <tr>
      <td>resourceFilter</td>
      <td>((resource: any) =&gt; boolean) | null</td>
      <td>Предикат фильтрации ресурсов.</td>
    </tr>
    <tr>
      <td>modals</td>
      <td>GanttModals | null</td>
      <td>Переопределяет встроенные диалоги подтверждения удаления.</td>
    </tr>
    <tr>
      <td>groupTasks</td>
      <td>any</td>
      <td>Конфигурация группировки, передаваемая в <code>gantt.groupBy</code>.</td>
    </tr>
    <tr>
      <td>inlineEditors</td>
      <td>Record&lt;string, Component&gt;</td>
      <td>Сопоставляет имена типов встроенных редакторов с компонентами Vue.</td>
    </tr>
    <tr>
      <td>customLightbox</td>
      <td>Component | null</td>
      <td>Пользовательский Vue-компонент редактора задачи.</td>
    </tr>
    <tr>
      <td>events</td>
      <td>VueGanttEvents</td>
      <td>Сопоставление имён событий с обработчиками.</td>
    </tr>
    <tr>
      <td>htmlTemplatePolicy</td>
      <td>HtmlTemplatePolicy</td>
      <td>Управляет тем, как рендерятся строковые значения, возвращаемые функциями шаблонов. <code>"basic-sanitize"</code> (значение по умолчанию) очищает возвращаемый HTML по списку разрешённых элементов: безопасное форматирование, классы, ограниченные встроенные стили, атрибуты <code>data-*</code> и <code>img</code> сохраняются, тогда как скрипты, обработчики событий и опасные URL-адреса удаляются. <code>"escape"</code> рендерит строку как текст; <code>"unsafe-html"</code> рендерит сырую строку (поведение до версии v10); пользовательский объект санитайзера (<code>mode: "sanitize"</code> с функцией <code>sanitize(html)</code>) позволяет подключить библиотеку, например DOMPurify. Для управления на уровне отдельных шаблонов оборачивайте нужные функции шаблонов экспортируемым помощником <code>allowRawHTML()</code>. Смотрите [примечания по миграции](/migration#91---100).</td>
    </tr>
  </tbody>
</table>

## Данные: коллекции и синхронизация {#data-collections-and-synchronization}

Используйте эти пропсы, когда состояние Vue является источником правды:

- `tasks`, `links`
- необязательные расширенные наборы данных: `resources`, `resourceAssignments`, `baselines`

~~~vue
<VueGantt
  :tasks="tasks"
  :links="links"
  :resources="resources"
  :resourceAssignments="resourceAssignments"
  :baselines="baselines"
/>
~~~

Сводка поведения синхронизации:

- обновления задач/связей обычно основаны на различиях (diff-based)
- при крупных изменениях обёртка может переходить к сбросу и повторному разбору данных
- расширенные наборы данных повторно разбираются через их хранилища данных

Для выбора модели и стратегии колбэков смотрите [Основы привязки данных и управления состоянием](integrations/vue/state/state-management-basics.md).

## Конфигурация, шаблоны, плагины, тема, локаль {#config-templates-plugins-theme-locale}

Используйте эти пропсы для повседневной настройки диаграммы без императивных вызовов API.

~~~vue
<script setup lang="ts">
const config = {
  scales: [
    { unit: "year", step: 1, format: "%Y" },
    { unit: "month", step: 1, format: "%F" }
  ],
  columns: [
    { name: "text", tree: true, width: "*" },
    { name: "start_date", align: "center" },
    { name: "duration", align: "center" },
    { name: "add", width: 44 }
  ]
};

const templates = {
  task_text: (_start, _end, task) => `#${task.id}: ${task.text}`
};
</script>

<template>
  <VueGantt
    :config="config"
    :templates="templates"
    :plugins="{ auto_scheduling: true }"
    theme="terrace"
    locale="en"
  />
</template>
~~~

### Уровни масштабирования {#zoom-levels}

Свойство `zoom` объекта `config` передаётся в [расширение Zoom](guides/zoom.md): `levels` определяет доступные шкалы, а `current` выбирает активную. Оба значения применяются при изменении, поэтому набор уровней масштабирования можно заменить во время выполнения:

~~~vue
<script setup lang="ts">
import { computed, ref } from "vue";
import type { ZoomLevel } from "@dhx/vue-gantt";

const zoomLevels = ref<ZoomLevel[]>(quarterlyLevels);
const config = computed(() => ({
  zoom: { levels: zoomLevels.value, current: "month" }
}));
</script>

<template>
  <button @click="zoomLevels = monthlyLevels">Monthly scales</button>
  <VueGantt :config="config" />
</template>
~~~

Замена уровней повторно инициализирует расширение, что сбрасывает активный уровень, — сохраняйте `current` в конфигурации, чтобы обёртка применяла его заново.

## События, жизненный цикл и доступ к экземпляру {#events-lifecycle-and-instance-access}

### `events` {#events}

Используйте одну карту `events` вместо отдельных пропсов обёртки для каждого события Gantt:

~~~ts
const events = {
  onTaskCreated: task => {
    console.log(task);
    return true;
  },
  onBeforeLightbox: id => {
    console.log(id);
    return true;
  }
};
~~~

Карта типизирована как `VueGanttEvents`. Обёртка объявляет следующие известные события с полными сигнатурами типов; любое другое имя события Gantt также принимается (пользовательские события типизированы как обработчики со строковым ключом).

| Событие | Сигнатура | Примечания |
|-------|-----------|-------|
| `onBeforeLightbox` | `(taskId: string \| number) => boolean \| void` | Верните `false`, чтобы подавить встроенный lightbox (например, чтобы перейти к внешнему редактору). |
| `onTaskCreated` | `(task: Task) => boolean \| void` | Верните `false`, чтобы отменить создание задачи. |
| `onAfterTaskAdd` | `(id: string \| number, task: Task) => void` | Вызывается после добавления задачи. |
| `onAfterTaskUpdate` | `(id: string \| number, task: Task) => void` | Вызывается после обновления задачи. |
| `onAfterTaskDelete` | `(id: string \| number, task: Task) => void` | Вызывается после удаления задачи. |
| `onAfterLinkAdd` | `(id: string \| number, link: Link) => void` | Вызывается после добавления связи зависимости. |
| `onAfterLinkUpdate` | `(id: string \| number, link: Link) => void` | Вызывается после обновления связи зависимости. |
| `onAfterLinkDelete` | `(id: string \| number, link: Link) => void` | Вызывается после удаления связи зависимости. |

Полный список событий Gantt (включая события, не перечисленные выше) смотрите в статье [Обзор событий Gantt](api/overview/events-overview.md). Используйте `defineGanttEvents(...)` для создания карты с автодополнением по этим известным событиям.

### `@ready` {#ready}

`ready(instance)` срабатывает один раз после инициализации и первой синхронизации:

~~~vue
<VueGantt :events="events" @ready="onReady" />
~~~

### `instance` через ссылку на компонент {#instance-via-component-ref}

~~~ts
import { ref } from "vue";
import type { VueGanttRef } from "@dhtmlx/trial-vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);

function showToday() {
  ganttRef.value?.instance?.showDate(new Date());
}
~~~

Используйте это для продвинутых операций, которые нецелесообразно выполнять через пропсы.

## Передача данных: `load`, `save`, `batchSave` {#data-transport-load-save-batchsave}

Форма пропса `data`:

~~~ts
interface VueGanttDataConfig {
  load?: string | ((gantt: GanttStatic) => DataSet | Promise<DataSet>);
  save?: string | RouterFunction;
  batchSave?: (changes: BatchChanges) => void;
}
~~~

### `load` {#load}

- URL-строка -> `gantt.load(url)`
- Функция -> возвращает синхронный или асинхронный набор данных

### `save` {#save}

Колбэк на каждое изменение или передача данных через маршрутизатор с помощью dataProcessor.

### `batchSave` {#batchsave}

Группированный колбэк для больших объёмов обновлений:

- `tasks`
- `links`
- `resources`
- `resourceAssignments`

~~~ts
const data = {
  batchSave: changes => {
    if (changes.tasks?.length) {
      console.log("task changes", changes.tasks);
    }
  }
};
~~~

Используйте `batchSave`, когда одно действие в диаграмме может вызвать множество обновлений (например, автоматическое планирование или массовое редактирование).

## Хуки настройки {#customization-hooks}

### `customLightbox` {#customlightbox}

Замените встроенный интерфейс формы задачи компонентом Vue.

### `inlineEditors` {#inlineeditors}

Сопоставьте имена типов встроенных редакторов Gantt с компонентами Vue.

### `modals` {#modals}

Переопределите подтверждения удаления и вызовите `callback()`, чтобы подтвердить удаление.

~~~ts
const modals = {
  onBeforeTaskDelete: ({ task, callback }) => {
    if (window.confirm(`Delete task ${task.text}?`)) callback();
  }
};
~~~

Для практических примеров смотрите [Паттерны настройки](integrations/vue/customization-patterns.md).

## Группировка, фильтрация, ресурсы, календари, маркеры {#grouping-filtering-resources-calendars-markers}

Эти пропсы часто используются вместе в продвинутых представлениях временной шкалы:

~~~vue
<VueGantt
  :groupTasks="groupConfig"
  :filter="taskFilter"
  :resourceFilter="resourceFilter"
  :calendars="calendars"
  :markers="markers"
  :resources="resources"
  :resourceAssignments="resourceAssignments"
/>
~~~

Обычное применение:

- `groupTasks` для представлений с группировкой
- `filter` и `resourceFilter` для сфокусированных срезов
- `calendars` и `markers` для правил расписания и подсветки временной шкалы

## Экспортируемые помощники и композаблы {#exported-helpers-and-composables}

Пакет экспортирует как компонент `VueGantt` по умолчанию, так и именованные экспорты.

Из `@dhtmlx/trial-vue-gantt` или `@dhx/vue-gantt`:

### Экспорт типов {#type-exports}

Импортируйте типы из установленной вами обёртки Vue. Она повторно экспортирует типы ядра наряду с Vue-специфичными типами. PRO-обёртка устанавливает `@dhx/gantt` как зависимость.

**Типы, принадлежащие обёртке**

| Экспорт | Описание |
|--------|------------|
| `SerializedTask` | Форма задачи на стороне пользователя с датами типа `Date \| string`. Используется для состояния хранилища, исходных данных и полезной нагрузки `save`/`batchSave`. |
| `SerializedLink` | Форма связи на стороне пользователя. Используется вместе с `SerializedTask` в состоянии хранилища и определениях данных. |
| `VueGanttRef` | Тип значения, доступного через ref компонента — `{ instance: GanttStatic \| null }`. |
| `VueGanttDataConfig` | Форма пропса `data` (`load`, `save`, `batchSave`). |
| `BatchChanges` | Аргумент, переданный в `data.batchSave` — сгруппированные изменения `tasks`/`links`/`resources`/`resourceAssignments`. |
| `DataCallbackChange` | Отдельная запись изменения внутри контейнера `BatchChanges` — `{ entity, action, data, id }`. |
| `Marker` | Форма элементов в пропе `markers`. |
| `WrapperCalendar` | Подходящая обёртке форма календаря, принимаемая пропом `calendars` (наряду с исходной `CalendarConfig`). |
| `GanttModals` | Форма пропса `modals` — сигнатуры колбэков `onBeforeTaskDelete` и `onBeforeLinkDelete`. |
| `CustomLightboxProps` | Пропсы, получаемые вашим компонентом `customLightbox` (`data`, `onSave`, `onCancel`, `onDelete`, `ganttInstance`). |
| `InlineEditorComponentProps` | Пропсы, получаемые вашими компонентами встроенных редакторов (`initialValue`, `task`, `save`, `cancel`, `ganttInstance`). |
| `VueGanttEvents` | Тип пропса `events` — известные события плюс события с произвольными строковыми ключами. |

**Часто используемые типы из движка Gantt**

Обёртка повторно экспортирует типы из движка Gantt. Ниже перечислены те, которые чаще всего встречаются в коде обёртки — каждая строка сопоставляет базовый тип с тем местом, где он встречается в Vue API.

| Экспорт | Где встречается в коде обёртки |
|--------|------------|
| `Task`, `Link` | Формы задач/связей во время выполнения (включая свойства с префиксом `$`). Используются внутри обработчиков событий, колбэков шаблонов и функций фильтрации. |
| `GanttStatic` | Тип `ganttRef.value?.instance` и аргумента `@ready`. |
| `GanttConfigOptions` | Форма объекта, передаваемого в проп `config`. |
| `GanttTemplates` | Форма объекта, передаваемого в проп `templates`. |
| `GanttPlugins` | Форма объекта, передаваемого в проп `plugins`. |
| `CalendarConfig` | Исходная форма календаря Gantt — альтернатива `WrapperCalendar` в пропе `calendars`. |

Все остальные типы из движка Gantt также экспортируются из обёртки — если имя можно импортировать из `@dhx/gantt` в автономной библиотеке, его можно импортировать и здесь из `@dhx/vue-gantt`.

Используйте `SerializedTask` и `SerializedLink` для данных, которыми владеете вы (состояние Pinia, `ref<>`, ответы API, начальные литералы). Используйте `Task` и `Link` для данных, которыми владеет gantt (внутри обработчиков событий, колбэков шаблонов, функций фильтрации), где объекты задач во время выполнения содержат внутренние свойства с префиксом `$`.

### Фабрики помощников {#helper-factories}

- `defineGanttConfig(config)` для типизированного написания конфигурации
- `defineGanttTemplates(templates)` для типизированных карт шаблонов
- `defineGanttEvents(events)` для типизированного создания карты событий
- `defineInlineEditors(inlineEditors)` для типизированных карт встроенных редакторов

Это **вспомогательные функции тождественности только для TypeScript** — на этапе выполнения `defineGanttTemplates(x)` возвращает `x` без изменений. Их можно вовсе пропустить без какого-либо изменения поведения. Их ценность — **сохранение типов на литералах объектов**: вы получаете автодополнение для `templates.task_text`, `config.scales[0].unit`, `events.onAfterTaskAdd` и т. д., без явной аннотации переменной.

Если вы пропускаете их в TypeScript, либо аннотируйте переменную сами, либо передайте литерал прямо в проп:

~~~ts
// Вариант 1: явная аннотация типа
const templates: Partial<GanttTemplates> = {
  task_text: (_s, _e, task) => task.text
};

// Вариант 2: помощник для автодополнения на литерале
const templates = defineGanttTemplates({
  task_text: (_s, _e, task) => task.text
});

// Вариант 3: inline-литерал - вывод делается через тип пропа
<VueGantt :templates="{ task_text: (_s, _e, task) => task.text }" />
~~~

### Композаблы {#composables}

Обёртка предоставляет композаблы, которые оборачивают часто используемые вызовы на стороне экземпляра. Каждый принимает `Ref<VueGanttRef | null>`, чтобы можно было дождаться доступности экземпляра.

#### `useGanttActions(ganttRef)` {#useganttactionsganttref}

Возвращает безопасные для обёртки императивные действия:

| Метод | Сигнатура | Примечания |
|--------|-----------|-------|
| `undo()` | `() => void` | Требуется `plugins: { undo: true }`. |
| `redo()` | `() => void` | Требуется `plugins: { undo: true }`. |
| `render()` | `() => void` | Принудительно перерисовывает диаграмму — используйте вместе с `instance.eachTask(...)` для массовых изменений. |
| `exportToPDF()` | `() => void` | Требуется `plugins: { export_api: true }`. |
| `exportToPNG()` | `() => void` | Требуется `plugins: { export_api: true }`. |
| `exportToExcel(config?)` | `(config?: object) => void` | Требуется `plugins: { export_api: true }`. Передайте опции экспорта через `config`. |
| `exportToMSProject()` | `() => void` | Требуется `plugins: { export_api: true }`. |

~~~ts
import { ref } from "vue";
import { useGanttActions, type VueGanttRef } from "@dhtmlx/trial-vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);
const actions = useGanttActions(ganttRef);

const exportPdf = () => actions.exportToPDF();
const exportExcel = () => actions.exportToExcel({ visual: "base-colors" });
~~~

#### `useWorkTime(ganttRef)` {#useworktimeganttref}

Возвращает вычисляемую обёртку над API рабочего времени Gantt. Полезно в шаблонах и при вычислениях ограничений.

| Метод | Сигнатура |
|--------|-----------|
| `isWorkTime({ date, task?, unit? })` | `(args) => boolean` |
| `calculateEndDate({ start, duration, unit?, task? })` | `(args) => Date` |
| `calculateDuration({ start, end, task? })` | `(args) => number` |
| `getClosestWorkTime({ date, task?, unit, dir? })` | `(args) => Date` |

~~~ts
import { useWorkTime, type VueGanttRef } from "@dhtmlx/trial-vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);
const workTime = useWorkTime(ganttRef);

const templates = {
  scale_cell_class: (date: Date) =>
    workTime.value.isWorkTime({ date }) ? "" : "weekend"
};
~~~

#### `useGanttDatastore<T>(ganttRef, storeName)` {#useganttdatastoreganttref-storename}

Возвращает вычисляемый объект для чтения любого хранилища данных Gantt (например, `"task"`, `"link"`, `"resource"`).

| Метод | Сигнатура |
|--------|-----------|
| `getItem(id)` | `(id: string \| number) => T \| null` |
| `getItems()` | `() => T[]` |
| `hasChild(id)` | `(id: string \| number) => boolean` |
| `getChildren(id)` | `(id: string \| number) => (string \| number)[]` |

~~~ts
import type { Task } from "@dhtmlx/trial-vue-gantt";
import { useGanttDatastore } from "@dhtmlx/trial-vue-gantt";

const taskStore = useGanttDatastore<Task>(ganttRef, "task");

const rootTasks = computed(() => taskStore.value.getChildren(0));
~~~

#### `useResourceAssignments(ganttRef)` {#useresourceassignmentsganttref}

Возвращает вычисляемый объект для чтения данных назначений ресурсов/задач.

| Метод | Сигнатура |
|--------|-----------|
| `getResourceAssignments(resourceId, taskId?)` | `(resourceId: string \| number, taskId?: string \| number) => any[]` |
| `getTaskResources(taskId)` | `(taskId: string \| number) => any[]` |

~~~ts
import { useResourceAssignments } from "@dhtmlx/trial-vue-gantt";

const assignments = useResourceAssignments(ganttRef);

const showAssignments = (resourceId: string | number) => {
  console.log(assignments.value.getResourceAssignments(resourceId));
};
~~~

#### `useGanttEvent(ganttRef, eventName, handler)` {#usegantteventganttref-eventname-handler}

Подключает обработчик одного события Gantt с учётом жизненного цикла. Обработчик автоматически отсоединяется при размонтировании компонента и повторно присоединяется, если изменяются `ganttRef`, `eventName` или `handler`. Возвращает `{ detach }` для ручного управления.

~~~ts
import { useGanttEvent } from "@dhtmlx/trial-vue-gantt";

const { detach } = useGanttEvent(ganttRef, "onTaskDblClick", id => {
  console.log("dbl-click", id);
});

// Опционально: отсоединить раньше
// detach();
~~~

Используйте это, когда разовые слушатели плохо вписываются в карту `events` (например, слушатели, которые нужно обновлять или отписывать в зависимости от локального состояния).

### Расширенная форма задачи {#advanced-task-form}

В платной обёртке передайте `task_form: true` через `:plugins`. Используйте `getDefaultTaskFormSections()`, чтобы скопировать встроенный макет перед монтированием. Используйте `useTaskForm`, чтобы получить состояние формы в виде рефов и проверять задачи перед сохранением.

~~~vue
<script setup lang="ts">
import { ref } from "vue";
import VueGantt, { getDefaultTaskFormSections, useTaskForm } from "@dhx/vue-gantt";
import type { VueGanttRef } from "@dhx/vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);
const { isOpen, taskId } = useTaskForm(ganttRef, {
    validate: task => task.text?.trim() ? null : { description: "Enter a task name" }
});

const plugins = { task_form: true };
const config = {
    lightbox: {
        sections: getDefaultTaskFormSections("task"),
        project_sections: getDefaultTaskFormSections("project"),
        milestone_sections: getDefaultTaskFormSections("milestone")
    }
};
</script>

<template>
    <p v-if="isOpen">Editing task {{ taskId }}</p>
    <VueGantt ref="ganttRef" :plugins="plugins" :config="config" />
</template>
~~~

Возвращайте ошибки по именам секций или `null`, чтобы разрешить сохранение. Чтобы выбрать классический lightbox, установите `config.lightbox.advanced` в `false`. Параметры макета и проверку см. в статье [Расширенная форма задачи](guides/advanced-task-form.md).

## Что читать дальше {#what-to-read-next}

- [Обзор Vue Gantt](integrations/vue/overview.md)
- [Паттерны настройки](integrations/vue/customization-patterns.md)
- [Основы привязки данных и управления состоянием](integrations/vue/state/state-management-basics.md)
- [Использование Vue Gantt с Pinia](integrations/vue/state/pinia.md)
