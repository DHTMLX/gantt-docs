---
title: "Хуки React Gantt"
sidebar_label: "Хуки"
description: "Встроенные хуки React для DHTMLX Gantt — подписки на события, назначения ресурсов, отмена/повтор, масштабирование, выбор, хранилища данных и расчёты рабочего времени."
---

# Хуки React Gantt

**Только PRO** — `useResourceAssignments`, `useEffortDriven`, `useWBS` и `useTaskForm`, а также `useUndoRedo` и вспомогательная функция `getDefaultTaskFormSections`. В Community используйте `useGanttDatastore` только для задач и связей. `useWorkTime` считает всё время рабочим. См. [таблицу доступности в обёртках](guides/editions-comparison.md#wrappers).

Обёртка `@dhx/react-gantt` предоставляет набор хуков React, которые соединяют ваши компоненты с внутренними API Gantt, не требуя прямого доступа к экземпляру Gantt. Эти хуки автоматически управляют жизненным циклом — подписки создаются при монтировании и удаляются при размонтировании.

Все хуки принимают параметр `ganttRef` — ссылку React на компонент `ReactGantt`:

~~~tsx
import { useRef } from 'react';
import ReactGantt, { ReactGanttRef } from '@dhx/react-gantt';

function MyGanttApp() {
  const ganttRef = useRef<ReactGanttRef>(null);

  // pass ganttRef to any hook
  return <ReactGantt ref={ganttRef} tasks={tasks} links={links} />;
}
~~~

## useGanttEvent {#useganttevent}

Подписка на событие Gantt с автоматическим управлением жизненным циклом. Обработчик подключается при монтировании и отключается при размонтировании.

~~~ts
import { useGanttEvent } from '@dhx/react-gantt';
~~~

**Сигнатура:**
~~~ts
useGanttEvent(ganttRef, eventName, handler, options?)
~~~

**Параметры:**

- `ganttRef` - ссылка на компонент ReactGantt
- `eventName` - имя события Gantt (например, `'onAfterTaskUpdate'`, `'onStoreUpdated'`)
- `handler` - функция-колбэк
- `options.target` - *(необязательно)* функция доступа, которая определяет источник события по экземпляру Gantt. Если опция не указана, события привязываются к самому экземпляру Gantt.

Работает с любым объектом, который реализует `attachEvent`/`detachEvent` — экземпляром Gantt, расширениями, хранилищами данных и модулями UI:

~~~tsx
import { useGanttEvent } from '@dhx/react-gantt';

function MyComponent({ ganttRef }) {
  // События экземпляра Gantt (целевой объект по умолчанию)
  useGanttEvent(ganttRef, 'onAfterTaskUpdate', (id, task) => {
    console.log('Task updated:', id);
  });

  // События расширения - передайте целевой accessor
  useGanttEvent(ganttRef, 'onAfterZoom', (level) => {
    console.log('Zoomed to level:', level);
  }, { target: (gantt) => gantt.ext.zoom });

  // События datastore
  useGanttEvent(ganttRef, 'onStoreUpdated', () => {
    console.log('Resource store changed');
  }, { target: (gantt) => gantt.getDatastore('resource') });

  return null;
}
~~~

Если событие или целевой объект недоступны (например, плагин не включён), хук молча ничего не делает.

## useResourceAssignments {#useresourceassignments}

**Только PRO.**

Доступ к методам назначения ресурсов и управления ресурсами Gantt.

~~~ts
import { useResourceAssignments } from '@dhx/react-gantt';
~~~

**Возвращает:**

- `getResourceAssignments(resourceId, taskId?)` - мост к [](api/method/getresourceassignments.md). Возвращает назначения для ресурса, при необходимости с фильтрацией по задаче.
- `getTaskResources(taskId)` - мост к [](api/method/gettaskresources.md). Возвращает уникальные ресурсы, назначенные на задачу.
- `getTaskAssignments(taskId)` - мост к [](api/method/gettaskassignments.md). Возвращает все назначения для задачи.
- `getAllResources()` - возвращает все элементы из хранилища данных ресурсов.
- `setTaskAssignments(taskId, assignments)` - заменяет все назначения для задачи. Каждое назначение должно содержать `resource_id` и при желании `value`.

~~~tsx
import { useResourceAssignments } from '@dhx/react-gantt';

function ResourcePanel({ ganttRef, taskId }) {
  const { getTaskAssignments, getAllResources, setTaskAssignments } = 
    useResourceAssignments(ganttRef);

  const assignments = getTaskAssignments(taskId);
  const resources = getAllResources();

  function reassign() {
    setTaskAssignments(taskId, [
      { resource_id: 1, value: 8 },
      { resource_id: 3, value: 4 }
    ]);
  }

  return (
    <div>
      <p>Assigned: {assignments.map(a => a.resource_id).join(', ')}</p>
      <p>Available: {resources.map(r => r.text).join(', ')}</p>
      <button onClick={reassign}>Reassign</button>
    </div>
  );
}
~~~

## useGanttDatastore {#useganttdatastore}

Доступ только для чтения к любому хранилищу данных Gantt — задачам, связям, ресурсам, назначениям, базовым линиям или пользовательским хранилищам.

~~~ts
import { useGanttDatastore } from '@dhx/react-gantt';
~~~

**Сигнатура:**
~~~ts
const store = useGanttDatastore<T>(ganttRef, storeName)
~~~

**Возвращает:**

- `getItem(id)` - возвращает элемент по ID
- `getItems()` - возвращает все элементы
- `hasChild(id)` - проверяет, есть ли у элемента дочерние элементы (древовидные хранилища)
- `getChildren(id)` - возвращает ID дочерних элементов (древовидные хранилища)
- `eachItem(callback)` - перебирает все элементы хранилища
- `find(filter)` - возвращает элементы, удовлетворяющие предикату
- `count()` - возвращает общее количество элементов
- `exists(id)` - проверяет, существует ли элемент

~~~tsx
import { useGanttDatastore, ResourceItem } from '@dhx/react-gantt';

function ResourceList({ ganttRef }) {
  const store = useGanttDatastore<ResourceItem>(ganttRef, 'resource');

  // Найти все листовые (не групповые) ресурсы
  const individuals = store.find(r => !store.hasChild(r.id));

  // Итерация по всем ресурсам
  store.eachItem(resource => {
    console.log(resource.text, store.hasChild(resource.id) ? '(group)' : '');
  });

  return (
    <ul>
      {individuals.map(r => <li key={r.id}>{r.text}</li>)}
    </ul>
  );
}
~~~

## useUndoRedo {#useundoredo}

**Только PRO.**

Отслеживание состояния стека отмены/возврата и предоставление действий. Хук автоматически подписывается на события изменения задач и связей, чтобы состояние оставалось актуальным.

~~~ts
import { useUndoRedo } from '@dhx/react-gantt';
~~~

**Возвращает:**

- `canUndo` — `boolean`, true, когда стек отмены не пустой
- `canRedo` — `boolean`, true, когда стек повторов не пустой
- `undo()` - выполняет операцию отмены
- `redo()` - выполняет операцию повторения

Возвращает отключённое состояние (`canUndo: false, canRedo: false`), если плагин undo не включён.

~~~tsx
import { useUndoRedo } from '@dhx/react-gantt';

function UndoRedoButtons({ ganttRef }) {
  const { canUndo, canRedo, undo, redo } = useUndoRedo(ganttRef);

  return (
    <div>
      <button onClick={undo} disabled={!canUndo}>Undo</button>
      <button onClick={redo} disabled={!canRedo}>Redo</button>
    </div>
  );
}
~~~

:::note
Плагин undo должен быть включён в свойстве `plugins` для работы этого хука:
~~~tsx
<ReactGantt plugins={{ undo: true }} ... />
~~~
:::

## useZoom {#usezoom}

Управление уровнями масштабирования временной шкалы и отслеживание текущего состояния масштабирования. Хук автоматически инициализирует расширение масштабирования.

~~~ts
import { useZoom } from '@dhx/react-gantt';
~~~

**Сигнатура:**
~~~ts
const zoom = useZoom(ganttRef, levels?)
~~~

**Параметры:**

- `ganttRef` - ссылка на компонент ReactGantt
- `levels` - *(необязательно)* массив конфигураций `ZoomLevel`. По умолчанию заданы 5 встроенных уровней: Day, Week, Month, Quarter, Year.

**Возвращает:**

- `currentLevel` - имя активного уровня масштабирования
- `levels` - конфигурации уровней масштабирования
- `zoomIn()` - увеличить масштаб до более детального уровня
- `zoomOut()` - уменьшить масштаб до менее детального уровня
- `setLevel(name)` - перейти к конкретному уровню масштабирования по имени

~~~tsx
import { useZoom } from '@dhx/react-gantt';

function ZoomControls({ ganttRef }) {
  const { currentLevel, levels, zoomIn, zoomOut, setLevel } = useZoom(ganttRef);

  return (
    <div>
      <button onClick={zoomOut}>-</button>
      <select value={currentLevel} onChange={e => setLevel(e.target.value)}>
        {levels.map(l => (
          <option key={l.name} value={l.name}>{l.label || l.name}</option>
        ))}
      </select>
      <button onClick={zoomIn}>+</button>
    </div>
  );
}
~~~

Вы можете задать собственные уровни масштабирования:

~~~tsx
const customLevels = [
  {
    name: 'sprint',
    label: 'Sprint (2 weeks)',
    scale_height: 60,
    min_column_width: 70,
    scales: [
      { unit: 'month', step: 1, format: '%F %Y' },
      { unit: 'week', step: 2, format: 'Sprint %W' },
    ],
  },
  // ...другие уровни
];

const zoom = useZoom(ganttRef, customLevels);
~~~

Аргумент `levels` реактивен: когда вы передаёте другой набор уровней, хук повторно применяет его к диаграмме. Активный в данный момент уровень сохраняется, если новый набор содержит уровень с тем же `name`, иначе используется ближайшая глубина масштабирования:

~~~tsx
const [zoomLevels, setZoomLevels] = useState(quarterlyLevels);

const { currentLevel, levels, setLevel } = useZoom(ganttRef, zoomLevels);

// the chart switches to the new scales, "month" stays active if both sets define it
<button onClick={() => setZoomLevels(monthlyLevels)}>Monthly scales</button>
~~~

:::tip
Пересоздавать массив прямо в коде при каждом рендеринге безопасно - хук сравнивает определения уровней по значению, поэтому расширение сбрасывается только при их фактическом изменении.
:::

:::info
`ZoomLevel` — это тот же тип, который использует [конфигурация `zoom`](guides/zoom.md#zoom-levels), поэтому массив уровней можно использовать совместно в `useZoom` и `config.zoom`:

~~~tsx
import type { ZoomLevel } from '@dhx/react-gantt';
~~~
:::

## useSelection {#useselection}

Отслеживание того, какая задача в данный момент выбрана на диаграмме Ганта.

~~~ts
import { useSelection } from '@dhx/react-gantt';
~~~

**Возвращает:**

- `selectedId` - ID текущей выбранной задачи, или `null`, если ничего не выбрано

~~~tsx
import { useSelection } from '@dhx/react-gantt';

function TaskDetails({ ganttRef }) {
  const { selectedId } = useSelection(ganttRef);

  if (!selectedId) return <p>Select a task to see details.</p>;

  return <p>Selected task: {selectedId}</p>;
}
~~~

## useWBS {#usewbs}

**Только PRO.**

Используйте `useWBS(ganttRef)`, чтобы читать и редактировать [сохранённые коды WBS](guides/wbs-and-task-numbering.md) в обёртке React. Включите расширение через `plugins={{ wbs: true }}`.

~~~tsx
import { useRef } from "react";
import ReactGantt, { useWBS, type ReactGanttRef } from "@dhx/react-gantt";

export function ProjectGantt() {
  const ganttRef = useRef<ReactGanttRef | null>(null);
  const { available, generate } = useWBS(ganttRef);

  return (
    <>
      <button disabled={!available} onClick={() => generate({ mode: "assignMissing" })}>
        Assign missing codes
      </button>
      <ReactGantt ref={ganttRef} plugins={{ wbs: true }} />
    </>
  );
}
~~~

Хук предоставляет операции с сохранёнными кодами, получение номеров структуры (outline) и `lastOperation`, который обновляется, когда применённая операция WBS изменяет коды. Чтобы прочитать номера строк, используйте экземпляр Gantt.

## useWorkTime {#useworktime}

Мост к встроенным функциям расчета рабочего времени в Gantt. Используйте это для подсветки нерабочего времени и для арифметики дат, учитывающей рабочие календари.

~~~ts
import { useWorkTime } from '@dhx/react-gantt';
~~~

**Возвращает:**

- `isWorkTime({ date, unit?, task? })` - мост к [](api/method/isworktime.md)
- `calculateEndDate({ start, duration, unit?, task? })` - мост к [](api/method/calculateenddate.md)
- `calculateDuration({ start, end, task? })` - мост к [](api/method/calculateduration.md)
- `getClosestWorkTime({ date, unit, task?, dir? })` - мост к [](api/method/getclosestworktime.md)

~~~tsx
import ReactGantt, { GanttTemplates, ReactGanttRef, useWorkTime } from '@dhx/react-gantt';

function GanttWithWeekends() {
  const ganttRef = useRef<ReactGanttRef>(null);
  const { isWorkTime } = useWorkTime(ganttRef);

  const templates: GanttTemplates = {
    timeline_cell_class: (task, date) => {
      return isWorkTime({ date, task }) ? '' : 'weekend';
    }
  };

  return <ReactGantt ref={ganttRef} templates={templates} tasks={tasks} />;
}
~~~

## useEffortDriven {#useeffortdriven}

**Только PRO.**

Используйте `useEffortDriven(ganttRef)` с диаграммой, настроенной для [задач, управляемых трудозатратами](guides/effort-driven-tasks.md). Вызывайте возвращаемые вспомогательные функции из колбэков после монтирования диаграммы.

| Вспомогательная функция | Действие |
| --- | --- |
| `isEnabled()` | Возвращает, включены ли расчёты трудозатрат. |
| `getTaskWork(id)`, `setWork(id, work)` | Читает или задаёт трудозатраты задачи в настроенной единице работы. |
| `getSchedulingMode(id)`, `setSchedulingMode(id, mode)` | Читает или задаёт `SchedulingMode` задачи (`"fixed_duration"`, `"fixed_units"` или `"fixed_work"`). |
| `isEffortDriven(id)`, `setEffortDriven(id, enabled)` | Читает или задаёт флаг effort-driven задачи. |

Передавайте ID задачи диаграммы в виде строки или числа. Сеттеры вызывают `updateTask()` и ничего не делают, если диаграмма или задача недоступна. Изменение только режима или флага не пересчитывает трудозатраты. В `getTaskWork()` передавайте ID существующей задачи.

~~~tsx
import { useRef } from "react";
import ReactGantt, {
    useEffortDriven,
    type ReactGanttProps,
    type ReactGanttRef
} from "@dhx/react-gantt";

function EffortChart({ config, tasks, resources }: Pick<ReactGanttProps, "config" | "tasks" | "resources">) {
    const ganttRef = useRef<ReactGanttRef>(null);
    const effort = useEffortDriven(ganttRef);

    return (
        <>
            <button onClick={() => effort.setWork(1, 40)}>Set work to 40 hours</button>
            <ReactGantt ref={ganttRef} config={config} tasks={tasks} resources={resources} />
        </>
    );
}
~~~

В этом примере предполагается, что задача `1` существует, а `config.effort` включает расчёты трудозатрат в часах.

## Комбинирование хуков {#composing-hooks}

Собирайте доменно-ориентированные хуки путем композиции встроенных хуков. Например, хук для гистограммы ресурсов:

~~~ts
import { useMemo, useCallback } from 'react';
import { useGanttDatastore, useResourceAssignments, useWorkTime } from '@dhx/react-gantt';

export function useResourceHistogram(ganttRef) {
  const resourceStore = useGanttDatastore(ganttRef, 'resource');
  const { getResourceAssignments } = useResourceAssignments(ganttRef);
  const { isWorkTime } = useWorkTime(ganttRef);

  const isGroupResource = useCallback((resource) => {
    return resourceStore.hasChild(resource.id);
  }, [resourceStore]);

  const getAllocatedValue = useCallback((tasks, resource) => {
    return tasks.reduce((sum, task) => {
      const assignments = getResourceAssignments(resource.id, task.id);
      return sum + assignments.reduce((acc, a) => acc + Number(a.value), 0);
    }, 0);
  }, [getResourceAssignments]);

  const getCapacity = useCallback((date, resource) => {
    if (isGroupResource(resource)) return -1;
    return isWorkTime({ date }) ? 8 : 0;
  }, [isGroupResource, isWorkTime]);

  return { getAllocatedValue, getCapacity, isGroupResource };
}
~~~

## Прямой доступ к экземпляру Gantt {#direct-access-to-gantt-instance}

Хотя хуки покрывают большинство сложных сценариев, вы всё ещё можете получить доступ ко всему экземпляру Gantt напрямую через ref:

~~~tsx
import { useRef, useEffect } from 'react';
import ReactGantt, { ReactGanttRef } from '@dhx/react-gantt';

function DirectRefExample({ tasks, links }) {
  const ganttRef = useRef<ReactGanttRef>(null);

  useEffect(() => {
    const gantt = ganttRef.current?.instance;
    if (!gantt) return;
    gantt.showDate(new Date());
  }, []);

  return <ReactGantt ref={ganttRef} tasks={tasks} links={links} />;
}
~~~

:::note
Если вы изменяете задачи или связи напрямую через экземпляр Gantt, одновременно передавая их как пропсы React, держите их синхронизированными. В противном случае следующий повторный рендер React может перезаписать ваши ручные изменения.
:::
