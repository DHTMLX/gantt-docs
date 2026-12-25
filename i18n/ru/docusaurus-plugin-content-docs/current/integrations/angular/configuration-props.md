---
title: Использование свойств DHTMLX Gantt в Angular Gantt
sidebar_label: Конфигурация
description: "Полный справочник по входам, выходам, контрактам колбэков и специфичным для Angular вспомогательным средствам для шаблонов и настройки Angular Gantt."
---

# Использование свойств DHTMLX Gantt в Angular Gantt

**Только PRO** (включая сборки Evaluation) — входы `resources`, `resourceAssignments`, `baselines`, `resourceFilter`, `markers` и `groupTasks`. См. [таблицу доступности в обёртках](guides/editions-comparison.md#wrappers).

Компонент Community не содержит этих входов. Если в Angular включена проверка шаблонов, привязка к одному из них может вызвать `NG8002`. Удалите привязку или используйте PRO. `GanttTaskFormService` также требует PRO. В Community настройки календарей не действуют, а включение PRO-плагина не активирует его.

Эта страница документирует публичный интерфейс обёрток `@dhtmlx/trial-angular-gantt` и `@dhx/angular-gantt`.

## Доступные входные параметры {#available-inputs}

<table>
  <thead>
    <tr>
      <th>Вход</th>
      <th>Тип</th>
      <th>Описание</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>tasks</td>
      <td>any[]</td>
      <td>Коллекция задач, отображаемая в диаграмме/гриде. Обязательна.</td>
    </tr>
    <tr>
      <td>links</td>
      <td>any[]</td>
      <td>Коллекция зависимостей. Обязательна.</td>
    </tr>
    <tr>
      <td>resources</td>
      <td>any[] | null</td>
      <td>Набор данных ресурсов для макетов ресурсов и методов API ресурсов.</td>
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
      <td>config</td>
      <td>Partial&lt;GanttConfigOptions&gt; | null</td>
      <td>Объединяется с <code>gantt.config</code>.</td>
    </tr>
    <tr>
      <td>templates</td>
      <td>AngularGanttTemplates | null</td>
      <td>Объединяется с <code>gantt.templates</code>; функции шаблонов могут возвращать дескрипторы Angular-шаблонов.</td>
    </tr>
    <tr>
      <td>plugins</td>
      <td>Record&lt;string, any&gt; | null</td>
      <td>Карта активации плагинов (например: [critical_path](/guides/critical-path/), [auto_scheduling](/guides/auto-scheduling/)).</td>
    </tr>
    <tr>
      <td>calendars</td>
      <td>Calendar[] | null</td>
      <td>Определения рабочих календарей, синхронизируемые по <code>id</code>.</td>
    </tr>
    <tr>
      <td>markers</td>
      <td>Marker[] | null</td>
      <td>Вертикальные маркеры временной шкалы, синхронизируемые по <code>id</code>.</td>
    </tr>
    <tr>
      <td>locale</td>
      <td>string | null</td>
      <td>Имя локали, передаваемое в <code>gantt.i18n.setLocale(...)</code>.</td>
    </tr>
    <tr>
      <td>theme</td>
      <td>string | null</td>
      <td>Имя темы, передаваемое в <code>gantt.setSkin(...)</code>, если этот метод доступен.</td>
    </tr>
    <tr>
      <td>data</td>
      <td>AngularGanttDataConfig | null</td>
      <td>Транспортные колбэки: <code>load</code>, <code>save</code>, <code>batchSave</code>.</td>
    </tr>
    <tr>
      <td>events</td>
      <td>AngularGanttEvents | null</td>
      <td>Соответствие имён событий Gantt их обработчикам.</td>
    </tr>
    <tr>
      <td>customLightbox</td>
      <td>CustomLightboxConfig | null</td>
      <td>Заменяет встроенный lightbox на компонент Angular.</td>
    </tr>
    <tr>
      <td>groupTasks</td>
      <td>any</td>
      <td>Конфигурация группировки, передаваемая в <code>gantt.groupBy(...)</code>; используйте <code>false</code> для отключения.</td>
    </tr>
    <tr>
      <td>filter</td>
      <td>TaskFilter</td>
      <td>Функция, используемая для фильтрации задач Gantt.</td>
    </tr>
    <tr>
      <td>resourceFilter</td>
      <td>ResourceFilter</td>
      <td>Предикат для фильтрации строк в настроенном хранилище ресурсов.</td>
    </tr>
    <tr>
      <td>htmlTemplatePolicy</td>
      <td>HtmlTemplatePolicy</td>
      <td>Управляет тем, как отображаются строковые значения, возвращаемые функциями шаблонов. <code>"basic-sanitize"</code> (по умолчанию) очищает возвращаемый HTML по списку разрешённых элементов: безопасное форматирование, классы, ограниченный набор встроенных стилей, атрибуты <code>data-*</code> и <code>img</code> сохраняются, а скрипты, обработчики событий и опасные URL удаляются. <code>"escape"</code> выводит строку как текст; <code>"unsafe-html"</code> выводит исходную строку (поведение до v10); пользовательский объект санитайзера (<code>mode: "sanitize"</code> с функцией <code>sanitize(html)</code>) позволяет подключить библиотеку вроде DOMPurify. Для управления на уровне отдельных шаблонов оборачивайте их функции в экспортируемый помощник <code>allowRawHTML()</code>. См. [примечания по миграции](/migration#91---100).</td>
    </tr>
  </tbody>
</table>

## Выходы и доступ к экземпляру {#outputs-and-instance-access}

### `(ready)` {#ready}

Обёртка генерирует событие `ready` один раз после инициализации и начальной синхронизации.

Структура полезной нагрузки события:

~~~ts
{ instance: GanttStatic }
~~~

~~~html
<dhx-gantt [tasks]="tasks" [links]="links" (ready)="onReady($event)"></dhx-gantt>
~~~

### `instance` через `@ViewChild` {#instance-via-viewchild}

Используйте `@ViewChild(DhxGanttComponent)`, когда нужен прямой императивный доступ.

~~~ts
@ViewChild(DhxGanttComponent) ganttCmp?: DhxGanttComponent;

showToday(): void {
  this.ganttCmp?.instance?.showDate(new Date());
}
~~~

## Коллекции данных и синхронизация {#data-collections-and-synchronization}

Используйте эти входы, когда источником правды является состояние Angular или RxJS‑хранилище:

- `tasks`, `links`
- дополнительные продвинутые хранилища: `resources`, `resourceAssignments`, `baselines`

~~~html
<dhx-gantt
  [tasks]="tasks"
  [links]="links"
  [resources]="resources"
  [resourceAssignments]="resourceAssignments"
  [baselines]="baselines">
</dhx-gantt>
~~~

Краткое описание поведения синхронизации:

- обновления задач/связей при обычных изменениях выполняются на основе diff,
- обёртка может перейти к сбросу/перепарсированию, когда diff небезопасен/неэффективен,
- хранилища ресурсов/назначений/базовых линий обновляются через хранилища данных Gantt.

Используйте [Основы привязки данных и управления состоянием](integrations/angular/state/state-management-basics.md), чтобы сравнить преимущества и недостатки моделей.

## Конфигурация, шаблоны, плагины, тема, локализация {#config-templates-plugins-theme-locale}

Используйте эти входы для декларативной настройки диаграммы вместо императивных вызовов `instance`.

~~~ts
config = {
  scales: [
    { unit: 'year', step: 1, format: '%Y' },
    { unit: 'month', step: 1, format: '%F, %Y' },
    { unit: 'day', step: 1, format: '%d %M' },
  ],
  columns: [
    { name: 'text', tree: true, width: '*' },
    { name: 'start_date', align: 'center' },
    { name: 'duration', align: 'center' },
    { name: 'add', width: 44 },
  ],
};

templates = {
  task_text: (_start: Date, _end: Date, task: any) => `#${task.id}: ${task.text}`,
};
~~~

~~~html
<dhx-gantt
  [config]="config"
  [templates]="templates"
  [plugins]="{ auto_scheduling: true }"
  [locale]="locale"
  [theme]="theme">
</dhx-gantt>
~~~

### Поведение динамического обновления {#runtime-update-behavior}

- `locale`, `theme`, `config`, `templates` и `plugins` можно обновлять после инициализации.
- Если изменится структура `config.layout` (а не только вложенные значения), обёртка может заново инициализировать макет Gantt.
- Сохраняйте стабильность идентичности объектов, когда изменений нет, чтобы избежать ненужного повторного применения.

### Уровни масштабирования {#zoom-levels}

Свойство `zoom` объекта `config` передаётся в [расширение Zoom](guides/zoom.md): `levels` определяет доступные шкалы, а `current` выбирает активную. Оба применяются при изменении, поэтому набор уровней масштабирования можно заменить во время выполнения:

~~~ts
zoomLevels: ZoomLevel[] = quarterlyLevels;

config = { zoom: { levels: this.zoomLevels, current: "month" } };

switchLevels(): void {
  this.zoomLevels = monthlyLevels;
  // pass a new config object so the change is detected
  this.config = { zoom: { levels: this.zoomLevels, current: "month" } };
}
~~~

Замена уровней повторно инициализирует расширение, что сбрасывает активный уровень - оставьте `current` в конфигурации, чтобы обёртка применила его повторно.

## Вход `events` {#events-input}

Используйте одну карту событий вместо множества Angular-выходов.

~~~ts
import type { AngularGanttEvents } from '@dhtmlx/trial-angular-gantt';

events: AngularGanttEvents = {
  onTaskCreated: (task) => {
    console.log('created', task);
    return true;
  },
  onAfterTaskUpdate: (id, task) => {
    console.log('updated', id, task);
  },
  onBeforeLightbox: (taskId) => {
    console.log('before lightbox', taskId);
    return true;
  },
};
~~~

Обёртка принимает как типизированное подмножество общих событий, так и произвольные имена событий через одну и ту же карту.

## Передача данных: `load`, `save`, `batchSave` {#data-transport-load-save-batchsave}

Структура входа `data`:

~~~ts
interface AngularGanttDataConfig {
  load?: string | ((gantt: any) => any | Promise<any>);
  save?: string | ((entity: string, action: string, data: any, id: string | number) => any);
  batchSave?: (changes: BatchChanges) => void;
}
~~~

### `load` {#load}

- URL-строка -> обёртка вызывает `gantt.load(url)`.
- Функция -> обёртка вызывает её с экземпляром gantt и парсит возвращаемый синхронный/асинхронный набор данных.

~~~ts
dataConfig = {
  load: async (gantt) => {
    const response = await fetch('/api/gantt');
    const dataset = await response.json();
    return dataset;
  },
};
~~~

`load` предназначен для первоначальной загрузки. Обёртка применяет его один раз за жизненный цикл компонента.

### `save` {#save}

Колбэк на изменение или транспорт (подключён через `gantt.createDataProcessor(save)`).

~~~ts
dataConfig = {
  save: (entity, action, data, id) => {
    console.log(entity, action, data, id);
  },
};
~~~

### `batchSave` {#batchsave}

Группированный колбэк для изменений большого объёма (автоматическое планирование, массовые правки, цепные обновления).

~~~ts
import type { BatchChanges } from '@dhtmlx/trial-angular-gantt';

dataConfig = {
  batchSave: (changes: BatchChanges) => {
    if (changes.tasks?.length) {
      console.log('task changes', changes.tasks);
    }
  },
};
~~~

Краткое описание поведения очереди:

- пакетная обработка близких по времени изменений (небольшое окно debounce),
- объединение `create` + `update` в одну запись `create` с последней полезной нагрузкой,
- удаление пар `create` + `delete`,
- удаление внутреннего `!nativeeditor_status` из полезной нагрузки.

## Расширенная форма задачи {#advanced-task-form}

В платной обёртке передайте `task_form: true` через `[plugins]`. Используйте `getDefaultTaskFormSections()`, чтобы скопировать встроенный макет перед монтированием. Предоставьте `GanttTaskFormService` в компоненте и подключите его, когда обёртка сгенерирует событие `ready`. Сервис предоставляет состояние формы в виде сигналов и может проверять задачи перед сохранением.

~~~ts
import { Component, inject } from "@angular/core";
import {
    DhxGanttComponent,
    GanttTaskFormService,
    getDefaultTaskFormSections,
    type GanttStatic
} from "@dhx/angular-gantt";

@Component({
    selector: "app-task-chart",
    standalone: true,
    imports: [DhxGanttComponent],
    providers: [GanttTaskFormService],
    template: `
        <dhx-gantt [plugins]="plugins" [config]="config" (ready)="onReady($event)"></dhx-gantt>
    `
})
export class TaskChartComponent {
    readonly form = inject(GanttTaskFormService);
    readonly plugins = { task_form: true };
    readonly config = {
        lightbox: {
            sections: getDefaultTaskFormSections("task"),
            project_sections: getDefaultTaskFormSections("project"),
            milestone_sections: getDefaultTaskFormSections("milestone")
        }
    };

    onReady({ instance }: { instance: GanttStatic }) {
        this.form.connect(instance, {
            validate: task => task.text?.trim() ? null : { description: "Enter a task name" }
        });
    }
}
~~~

Читайте `form.isOpen()`, чтобы узнать, открыта ли форма. Возвращайте ошибки по именам секций или `null`, чтобы разрешить сохранение. Чтобы выбрать классический lightbox, установите `config.lightbox.advanced` в `false`. Параметры макета и проверку см. в статье [Расширенная форма задачи](guides/advanced-task-form.md).

## Вход `customLightbox` {#customlightbox-input}

Используйте `customLightbox` для замены встроенного lightbox Gantt на компонент Angular.

~~~ts
import type { CustomLightboxConfig } from '@dhtmlx/trial-angular-gantt';

customLightbox: CustomLightboxConfig = {
  component: TaskEditorComponent,
  onSave: ({ id, task }) => console.log('saved', id, task),
  onCancel: () => console.log('cancel'),
  onDelete: (id) => console.log('delete', id),
};
~~~

Экземпляр пользовательского компонента получает от обёртки следующие входы:

- `data` (`{ id, task }`)
- `onSave(updatedTask)`
- `onCancel()`
- `onDelete()`

## Шаблоны и Angular-компоненты {#templates-and-angular-components}

Функции шаблонов могут возвращать обычные строки/HTML (нативное поведение Gantt) или дескрипторы Angular-компонентов, создаваемые через `templateComponent(...)`.

~~~ts
import { templateComponent } from '@dhtmlx/trial-angular-gantt';

templates = {
  task_text: (_start: Date, _end: Date, task: any) =>
    templateComponent(TaskBadgeTemplateComponent, { task }),
};

config = {
  columns: [
    {
      name: 'status',
      label: templateComponent(HeaderFilterComponent, {
        currentFilter: this.currentFilter,
      }),
      template: (task: any) => templateComponent(StatusCellComponent, { task }),
    },
  ],
};
~~~

Используйте это для заголовков/ячеек грида, текста задачи, шкал и других поверхностей, поддерживающих шаблоны в Gantt.

## Группировка, ресурсы, фильтры, календари, маркеры {#grouping-resources-filters-calendars-markers}

Эти входы обычно используются в продвинутых временных шкалах и представлениях ресурсов.

~~~html
<dhx-gantt
  [tasks]="tasks"
  [links]="links"
  [resources]="resources"
  [resourceAssignments]="resourceAssignments"
  [groupTasks]="groupConfig"
  [filter]="taskFilter"
  [resourceFilter]="resourceFilter"
  [calendars]="calendars"
  [markers]="markers"
  [config]="config">
</dhx-gantt>
~~~

Заметки:

- `filter` принимает функцию `(task: any) => boolean` или `null`. При установке отображаются только задачи, для которых функция возвращает `true`. Установите `null`, чтобы показать все задачи.
- `resourceFilter` работает с хранилищем данных ресурсов, заданным через `config.resource_store`.
- `groupTasks` можно включать/выключать с помощью `false` или объекта конфигурации группировки.
- `calendars` и `markers` синхронизируются по `id`, поэтому сохраняйте идентификаторы неизменными.

### Фильтрация задач {#task-filtering}

Используйте вход `filter`, чтобы управлять видимостью задач. Обёртка под капотом добавляет слушатель `onBeforeTaskDisplay` и запускает повторную отрисовку при изменении ссылки на фильтр.

~~~ts
import type { TaskFilter } from '@dhtmlx/trial-angular-gantt';

taskFilter: TaskFilter = null;

showCompleted(): void {
  this.taskFilter = (task) => !!task.completed;
}

resetFilter(): void {
  this.taskFilter = null;
}
~~~

~~~html
<dhx-gantt
  [tasks]="tasks"
  [links]="links"
  [filter]="taskFilter">
</dhx-gantt>
~~~

Держите стабильную ссылку, когда логика фильтра не изменилась — обёртка сравнивает по идентичности и повторно рендерит только при изменении ссылки.

## Экспортируемые типы и помощники {#exported-types-and-helpers}

Полезные публичные экспортируемые элементы из пакета-обёртки:

- `DhxGanttComponent`
- `DhxGanttModule`
- `templateComponent(...)`
- `isAngularTemplateRenderable(...)`
- `AngularGanttDataConfig`
- `AngularGanttEvents`
- `BatchChanges`, `DataCallbackChange`
- `SerializedTask`, `SerializedLink`
- `TaskFilter`
- `ResourceFilter`
- `GanttStatic`
- `CustomLightboxConfig`
- `Calendar`, `Marker`
- `WBSConfig`, `WBSRequest`, `WBSResult`, `WBSOperationPlan` и связанные типы WBS

Чтобы работать с [сохранёнными кодами WBS](guides/wbs-and-task-numbering.md), передайте `[plugins]="{ wbs: true }"` и вызывайте `instance.ext.wbs` у готового экземпляра Gantt.

### `SerializedTask` и `Task` {#serializedtask-vs-task}

Обёртка экспортирует два типа, связанных с задачами:

- **`SerializedTask`** — используйте для данных, которыми вы владеете: состояние хранилища, ответы API, исходные литералы, полезные нагрузки `batchSave`. Даты могут быть объектами `Date` или строками, соответствующими `date_format`.
- **`Task`** (реэкспортирован из `@dhx/gantt`) — для данных, которыми владеет Gantt: внутри обработчиков событий, после того как Gantt разберёт данные. Даты — объекты `Date`. Имеет системные свойства с префиксом `$`.

`SerializedLink` — аналог `SerializedTask` для связей.

## Дальнейшие шаги {#continue-with}

- [Обзор Angular Gantt](integrations/angular/overview.md)
- [Основы привязки данных и управления состоянием](integrations/angular/state/state-management-basics.md)
- [Учебник по управлению состоянием с RxJS](integrations/angular/state/rxjs.md)
- [dhtmlxGantt с Angular (низкоуровневая интеграция)](integrations/angular/js-gantt-angular.md)
