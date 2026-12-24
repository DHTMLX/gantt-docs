---
title: Обзор React Gantt
sidebar_label: Обзор
description: "Обзор официальной обёртки React: возможности, пропсы, темизация, события и доступ к базовому API Gantt"

---

# Обзор React Gantt

:::note
PRO-обёртка доступна по лицензиям [Commercial, Enterprise и Ultimate](https://dhtmlx.com/docs/products/licenses.shtml).
Для Community (MIT) см. [таблицу доступности в обёртках](guides/editions-comparison.md#wrappers). Если вы используете устаревшую GPL-версию (v9.x и ранее) или редакцию Individual Gantt, пожалуйста, ознакомьтесь со статьёй [Как начать](integrations/react/js-gantt-react.md) для React.
:::

## Обзор {#overview}

DHTMLX Gantt — это чистый JS-компонент, который может работать в любой браузерной среде. Редакции Gantt уровня Commercial и выше включают компонент **React Gantt**, который инкапсулирует DHTMLX Gantt и позволяет использовать его нативно в React.

Обёртка позволяет создать полноценно функционирующую диаграмму Ганта в ваших React-приложениях, используя знакомую модель props/state. Под капотом она управляет обычным экземпляром DHTMLX Gantt, преобразуя ваши React-пропсы (такие как задачи и конфигурацию) в соответствующую инициализацию Gantt и структуры данных.

**Ключевые возможности**

- Декларативная обработка данных: передавайте массивы задач, связей, ресурсов и т. д. как пропсы.
- Настройка: сопоставляйте React-пропсы с базовыми *gantt.config*, *gantt.templates*, *gantt.plugins* и т. д.
- Доступ к полному API Gantt: используйте ref для вызова методов вроде [getTask](api/method/gettask.md), [updateTask](api/method/updatetask.md) или [addTaskLayer](api/method/addtasklayer.md).
- Простая настройка: используйте React-компоненты в качестве шаблонов, форм Lightbox или встроенных редакторов.

Если вы новичок в DHTMLX Gantt, ознакомьтесь с [документацией DHTMLX Gantt](guides.md) для обзора возможностей, таких как [расчёт рабочего времени](guides/working-time.md), [автоматическое планирование](guides/auto-scheduling.md), [управление ресурсами](guides/resource-management.md) и многое другое.


:::tip Разработка с поддержкой ИИ
Если вы используете ИИ-ассистент для написания кода, [навык агента DHTMLX React Gantt](integrations/ai-tools/agent-skills.md#available-skills) может помочь ему следовать корректным паттернам интеграции и избегать распространённых ошибок. Для справки по API в реальном времени подключите [сервер DHTMLX MCP](integrations/ai-tools/mcp-server.md). О генерации с помощью Lovable см. [руководство по Lovable AI](integrations/ai-tools/lovable-ai.md) и [React Gantt Lovable Starter](https://github.com/DHTMLX/react-gantt-lovable-starter).
:::


## Установка и доступ к NPM {#installation-and-npm-access}

Актуальные инструкции по установке сборок Community, Evaluation и Professional, включая конфигурацию npm-репозитория и офлайн-примеры, смотрите в [Руководстве по установке](integrations/react/installation.md).

Пакет Community (`@dhtmlx/react-gantt-community`) устанавливает `dhtmlx-gantt`. PRO-обёртка устанавливает `@dhx/gantt`. Публичная пробная версия в npm включает ядро.

После установки пакета вы можете импортировать обёртку в вашем React-коде следующим образом:

~~~ts
// Evaluation-сборка (публичный npm)
import ReactGantt from '@dhtmlx/trial-react-gantt';
import '@dhtmlx/trial-react-gantt/dist/react-gantt.css';

// Professional-сборка (приватный npm)
import ReactGantt from '@dhx/react-gantt';
import '@dhx/react-gantt/dist/react-gantt.css';
~~~

## Требования к версии {#version-requirements}

- React `v18.0.0` или новее

## Базовое использование {#basic-usage}

Вот минимальный фрагмент, показывающий, как импортировать и отрендерить диаграмму Ганта:

~~~jsx
import { useState } from 'react';
import ReactGantt from '@dhx/react-gantt';
import '@dhx/react-gantt/dist/react-gantt.css';
import { demoData } from './DemoData'

export default function BasicGantt() {
  const [theme, setTheme] = useState("terrace");
  const [tasks, setTasks] = useState(demoData.tasks);
  const [links, setLinks] = useState(demoData.links);

  return (
    <div style={ { height: '500px' }}>
      <ReactGantt
        tasks={tasks}
        links={links}
        theme={theme}
      />
    </div>
  );
}
~~~

Обратите внимание, что вышеуказанный фрагмент демонстрирует включение коммерческой версии Gantt. Чтобы использовать исходный код пробной версии, добавьте пакет следующим образом:

~~~js
import ReactGantt from '@dhtmlx/trial-react-gantt';
import '@dhtmlx/trial-react-gantt/dist/react-gantt.css';
~~~

Где **demoData** имеет следующий [формат](guides/loading.md):

~~~js
export const demoData = {
  tasks: [
    { id: 1, text: "Product Launch", type: "project", open: true, parent: 0},
    { id: 2, text: "Planning Phase", type: "project", open: true, parent: 1},
   	{ id: 3, text: "Requirement Gathering", type: "task", progress: 0.2, 
      start_date: "01-06-2025", duration: 3, parent: 2},
    { id: 4, text: "Technical Feasibility", type: "task", progress: 0.4, 
      start_date: "04-06-2025", duration: 2, parent: 2},
    { id: 5, text: "Implementation Phase", type: "project", progress: 0.1, 
      open: true, start_date: "08-06-2025", duration: 10, parent: 1},
    { id: 6, text: "Prototype Development", type: "task", progress: 0.0, 
     start_date: "08-06-2025", duration: 4, parent: 5},
    { id: 7, text: "Feature Testing", type: "task", progress: 0.0, 
     start_date: "12-06-2025", duration: 4, parent: 5},
    { id: 8, text: "Go-Live Milestone", type: "milestone", progress: 0, 
     start_date: "18-06-2025", duration: 0, parent: 1}
  ],
  links: [
    { id: 1, source: 3, target: 4, type: "0" },
    { id: 2, source: 4, target: 5, type: "0" },
    { id: 3, source: 6, target: 7, type: "0" },
    { id: 4, source: 7, target: 8, type: "0" }
  ]
};
export {demoData};
~~~


## Привязка данных {#bindingdata}

Обёртка **React Gantt** предлагает гибкие способы загрузки и сохранения данных. В концептуальном плане существует два основных подхода к управлению изменениями в ваших данных Gantt:

- **React (или менеджер состояния) — источник истины**
- **Gantt как источник истины**

Оба подхода валидны, но следует выбрать один и придерживаться его последовательно, чтобы избежать непредвиденного поведения.

При типизации данных, которыми владеет внешний код (состояние хранилища, ответы API, начальные данные), используйте `SerializedTask` для задач и `SerializedLink` для связей. Эти типы принимают даты в виде строк и не содержат внутренних свойств Gantt. Используйте `Task` и `Link` только для данных внутри обработчиков событий Gantt, где Gantt уже разобрал значения.

:::info Ищете более подробное объяснение?

Этот раздел даёт общий обзор двух моделей связывания.
Более подробное руководство с полными примерами смотрите в [](integrations/react/state/state-management-basics.md).
:::

### React (или менеджер состояния) — источник истины {#react-or-a-state-manager-as-the-source-of-truth}

В этом шаблоне **ReactGantt** получает все данные задач/связей через пропсы (из `useState`, Redux, Zustand и т. д.). Когда пользователь изменяет задачи или связи в диаграмме, Gantt вызывает колбэк `data.save`. В этом колбэке вы обновляете состояние вашего приложения. Когда состояние меняется, React повторно рендерит **ReactGantt**, и экземпляр Gantt синхронизируется с последними данными.

~~~tsx
import { useMemo, useState } from 'react';
import ReactGantt, { type Task, type Link } from '@dhtmlx/trial-react-gantt';
import '@dhtmlx/trial-react-gantt/dist/react-gantt.css';

export function MyGanttApp({ initialTasks, initialLinks }: {
  initialTasks: Task[];
  initialLinks: Link[];
}) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [links, setLinks] = useState<Link[]>(initialLinks);

  const data = useMemo(
    () => ({
      save: (entity: string, action: string, item: any, id: string | number) => {
        if (entity === 'task') {
          setTasks((prev) => {
            if (action === 'create') return [...prev, item as Task];
            if (action === 'update') return prev.map((task) =>
              task.id === id ? (item as Task) : task
            );
            if (action === 'delete') return prev.filter((task) => task.id !== id);
            return prev;
          });
        }

        if (entity === 'link') {
          setLinks((prev) => {
            if (action === 'create') return [...prev, item as Link];
            if (action === 'update') return prev.map((link) =>
              link.id === id ? (item as Link) : link
            );
            if (action === 'delete') return prev.filter((link) => link.id !== id);
            return prev;
          });
        }
      },
    }),
    []
  );

  return (
    <ReactGantt
      tasks={tasks}
      links={links}
      data={data}
    />
  );
}
~~~

Этот подход делает ваше состояние в React (или глобальное состояние) единственным источником истины. Он естественно работает с менеджерами состояния, такими как Redux Toolkit, Zustand, MobX, Jotai, XState или Valtio, — вы просто заменяете `useState` на хуки/селекторы вашего хранилища и переносите логику обновления в хранилище.

Дополнительные примеры (включая интеграции с конкретными менеджерами) смотрите в разделе [React как источник истины](integrations/react/state/state-management-basics.md#reactstateasthesourceoftruth).

#### Порядок строк массива tasks {#taskorder}

Проп `syncTaskOrder` определяет, как порядок строк массива `tasks` попадает в диаграмму:

| Значение | Поведение |
|---|---|
| `"changes"` | Значение по умолчанию. Ветка принимает порядок массива `tasks`, если порядок этой ветки изменил сам массив. Задача, которую добавляет приложение или которую оно помещает под другого родителя, чем показывает диаграмма, занимает позицию из массива. |
| `"never"` | React Gantt не изменяет порядок строк, а новая задача попадает в конец своей ветки. |

~~~tsx
<ReactGantt tasks={tasks} links={links} syncTaskOrder="never" />
~~~

При значении `"changes"` новая задача попадает перед следующей задачей той же ветки в массиве `tasks`. Задача, после которой в её ветке нет других задач, попадает в конец ветки. Поэтому задача, получившая новый id, сохраняет свою позицию, задача, вставленная в середину массива, занимает эту позицию, а задача, добавленная в конец массива, попадает в конец своей ветки.

Задача, которую пользователь перетащил в другую ветку, остаётся там, куда её поместил пользователь, при любом значении, если приложение записывает нового родителя обратно, не меняя порядок массива.

Учитывайте следующее:

- Пока активен проп `groupTasks`, порядок строк определяет группировка. Порядок массива применяется после отключения группировки.
- Порядок строк, который пользователь задал в диаграмме и который приложение не внесло в свой массив, сохраняется, пока приложение не изменит порядок этой ветки в своём массиве. Например, это перетаскивание с конфигурацией [order_branch](api/config/order_branch.md) или сортировка с помощью [sort()](api/method/sort.md) либо клик по заголовку столбца грида. Перетаскивание с `order_branch` работает при значении по умолчанию. Используйте `"never"` только когда порядок строк определяет диаграмма, а не массив.
- React Gantt применяет порядок с помощью [sort()](api/method/sort.md), поэтому при изменении порядка срабатывает событие [onAfterSort](api/event/onaftersort.md). Изменение порядка не вызывает события [onBeforeTaskMove](api/event/onbeforetaskmove.md) и [onAfterTaskMove](api/event/onaftertaskmove.md), не отправляется через `data.save` или `data.batchSave` и не добавляется в историю отмены.

### Gantt как источник истины {#gantt-as-the-source-of-truth}

В этом подходе **сам Gantt** хранит авторитетную копию данных. Вы всё ещё инициализируете или загружаете задачи и связи (через пропсы или URL), но как только диаграмма запущена, Gantt обрабатывает изменения внутри и перенаправляет обновления на ваш бэкенд или обработчик, не проходя через React-состояние при каждом редактировании.

~~~tsx
import ReactGantt from '@dhtmlx/trial-react-gantt';
import '@dhtmlx/trial-react-gantt/dist/react-gantt.css';

export function GanttTransportExample() {
  return (
    <ReactGantt
      data={{
        load: '/api/gantt/data',  // Gantt загружает задачи/связи с этого эндпойнта
        save: '/api/gantt/data',  // Gantt отправляет изменения обратно сюда
      }}
    />
  );
}
~~~

В этом режиме:

- локальный экземпляр Gantt остаётся основным держателем текущих данных
- React не перерисовывается при каждом изменении задачи/связи
- пакетные операции, такие как Auto Scheduling, дешевле, поскольку не вызывают повторных обновлений React.

Если у вас всё ещё есть представление о задачах/связях в состоянии React, будьте внимательны, чтобы не перезаписать внутреннее состояние Gantt устаревшими данными.

Подробнее см. в разделе [Gantt как источник истины](integrations/react/state/state-management-basics.md#ganttasthesourceoftruth).

## Конфигурация и пропсы {#configuration--props}

Обёртка React принимает проп `config` (сопоставляется с [gantt.config](api/overview/properties-overview.md)) и проп `templates` (сопоставляется с [gantt.templates](api/overview/templates-overview.md)).


~~~js
<ReactGantt
  tasks={tasks}
  links={links}
  config= {{
    scales: [
      { unit: "year", step: 1, format: "%Y" },
      { unit: "month", step: 1, format: "%F, %Y" },
      { unit: "day", step: 1, format: "%d %M" },
    ],
    columns: [
      { name: "text", tree: true, width: "*", resize: true },
      { name: "start_date", align: "center", resize: true },
      { name: "duration", align: "center", resize: true },
      {
        name: "custom",
        align: "center",
        template: (task) => <AlertButton task={task} onClick={handleButtonClick} />,
        resize: true,
      },
      { name: "add", width: 44 },
    ],
  }}
  templates= {{
    task_text: (start, end, task) => `#${task.id}: ${task.text}`,
    task_class: (start, end, task) => {
      return task.priority === 'high' ? 'highlight-task' : '';
    },
  }}
/>
~~~

ReactGantt передаёт Gantt собственную копию каждого значения `config`. Поэтому проп `config` может приходить напрямую из замороженного состояния (например, снимка Valtio или состояния Immer и Redux Toolkit в режиме разработки), а Gantt не записывает ничего в ваши объекты. Функции (шаблоны, форматы шкал), экземпляры классов, значения `Date` и React-элементы в `config` работают как обычно. Учитывайте следующее:

- Чтобы изменить конфигурацию, передайте новое значение `config`. Если вы изменяете переданный объект на месте и вызываете `render()`, изменение не попадёт в Gantt.
- Читайте значения времени выполнения из экземпляра Gantt, а не из вашего объекта конфигурации. Например, после изменения пользователем размера столбца его ширина находится в `ref.current.instance.config.columns` (или приходит с событием [onColumnResizeEnd](api/event/oncolumnresizeend.md)). Объект, переданный в `config`, сохраняет ширину, заданную приложением.
- При изменении `config` применяются только изменившиеся значения. Значения, изменённые во время выполнения, сохраняются: ширина столбца после изменения размера, шкалы текущего уровня масштаба или значение, заданное через `ref.current.instance.config`. Чтобы сбросить такое значение, задайте его в экземпляре или передайте изменённое значение.
- Замороженный экземпляр класса в `config` ячейки макета (например, `formatter` редактора столбца в `config.columns` ячейки грида) по-прежнему приводит к ошибке. Помещайте такие столбцы в `config.columns` или не замораживайте экземпляр (в Valtio оберните его в `ref()`).

### Использование React-компонентов в шаблонах {#using-react-components-in-templates} 

При указании шаблонов в пропсах вы можете возвращать React-элементы из функций шаблонов:

~~~js
function PriorityBadge({ priority }) {
  return <span style={{color: 'red' }}>{priority}</span>;
}

<ReactGantt
  templates={{
    task_text: (start, end, task) => {
      return <PriorityBadge priority={task.priority} />;
    }
  }}
/>
~~~

:::note
Внутри DHTMLX Gantt манипулирует DOM не так, как это делает React. Когда вы возвращаете React-компоненты из шаблонов, они внедряются в HTML Gantt через порталы. Имейте в виду, что при больших наборах данных рендеринг сложных React-компонентов может повлиять на производительность.
:::

Вы можете переопределить многие аспекты с помощью шаблонов:

- [task_text](api/template/task_text.md), [task_class](api/template/task_class.md) для полос задач
- [форматирование шкалы](guides/configuring-time-scale.md#dateformat) для заголовков временной шкалы
- [шаблоны столбцов](guides/specifying-columns.md#datamappingandtemplates) для ячеек грида в левой части
- и многое другое. Обратитесь к [доступным руководствам](guides.md) по Gantt

Полный список пропсов, поддерживаемых React Gantt, смотрите в следующей статье: [](integrations/react/configuration-props.md)

## Темы и стили {#themes--styling}

Gantt поставляется с несколькими встроенными темами, которые можно активировать через проп **theme** и динамически менять:

~~~jsx
import { useEffect, useRef } from 'react';
import ReactGantt from "@dhx/react-gantt";
import "@dhx/react-gantt/dist/react-gantt.css";

export default function BasicInitDemo() {
  const [theme, setTheme] = useState("terrace"); 
  const tasks = [...];
  const links = [...];

  const switchTheme = () => {
    setTheme((prevTheme) => (prevTheme === "terrace" ? "dark" : "terrace"));
  };


  return (
    <div style={{height: '600px'}}>
      <div>
        <button onClick={switchTheme}>Switch Theme</button>
      </div>
      <ReactGantt
        tasks={tasks}
        links={links}
        theme={theme}  /*!*/
      />
    </div>
  );
}
~~~

Подробные описания существующих тем можно найти в [этой статье](guides/skins.md).

Темы можно дополнительно настраивать с помощью пользовательских стилей и переопределения CSS-переменных:

~~~css
:root {
    --dhx-gantt-task-background: #d96c49;
    --dhx-gantt-task-color: #fff;
    --dhx-gantt-task-border-radius: 8px;
}
~~~

Для дополнительной настройки ознакомьтесь с руководством по [Настройке тем](guides/custom-skins.md).

## Замена Lightbox {#replacing-the-lightbox}

DHTMLX Gantt поставляется со встроенным конфигурируемым редактором задач, называемым [Lightbox](guides/default-edit-form.md).

Если нужно, вы можете заменить его на модальное окно на базе React или любой другой компонент одним из следующих способов:

### Передача пользовательского компонента через проп `customLightbox` {#by-providing-a-custom-component-via-the-customlightbox-prop}

Чтобы сделать это, передайте компонент через проп **customLightbox**:

~~~js
import React, { useState } from 'react';

export interface CustomLightboxProps {
  data: any;
  gantt: any;
  onSave: (task: any) => void;
  onCancel: () => void;
  onDelete: () => void;
}

const CustomLightbox: React.FC<CustomLightboxProps> = ({
  data,
  gantt,
  onSave,
  onCancel,
  onDelete
}) => {
  const [description, setDescription] = useState<string>(data.text || '');

  const handleSaveClick = () => {
    onSave({ ...data, text: description });
  };

  const modalStyles = {
   ...
  };

  return (
    <div>
      <div style={modalStyles.overlay} onClick={onCancel} />
      <div style={modalStyles.content}>
        <h3>Edit Task</h3>
        <div>
          <label>Description:</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{width: '100%', padding: '8px', marginTop: '10px' }}
          />
        </div>
        <div style={modalStyles.buttonGroup}>
          <button onClick={handleSaveClick}>Save</button>
          <button onClick={onCancel}>Cancel</button>
          <button onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default CustomLightbox;
~~~

После этого вы можете использовать добавленный компонент следующим образом:

~~~js
import { useEffect, useRef } from 'react';
import ReactGantt from "@dhx/react-gantt";
import "@dhx/react-gantt/dist/react-gantt.css";
import CustomLightbox from "./EditorModal";

export default function BasicInitDemo() {
  const ganttRef = useRef(null);

  const tasks = [...];
  const links = [...];

  useEffect(() => {
    //const gantt = ganttRef.current?.instance;
    
  }, []);

  return (
    <ReactGantt 
      ref={ganttRef}
      tasks={tasks}
      links={links}
      customLightbox={<CustomLightbox />} />
  );
}
~~~

### Через обработчик события onBeforeLightbox {#by-using-onbeforelightbox-event-prop}

Для более сложных сценариев можно перехватить событие [onBeforeLightbox](api/event/onbeforelightbox.md) (вызывается, когда Lightbox активируется) и переопределить поведение по умолчанию:

~~~js
import { useEffect, useRef } from 'react';
import ReactGantt from "@dhx/react-gantt";
import "@dhx/react-gantt/dist/react-gantt.css";
import { useNavigate } from 'react-router-dom';


export default function BasicInitDemo() {
  const ganttRef = useRef<any>(null);

  const tasks = [...];
  const links = [...];
  const navigate = useNavigate();

  const handleTaskEdit = (id: any) => {
    const ganttInstance = ganttRef.current?.instance;
    navigate(`/editor/${id}`, { state: { task: ganttInstance.getTask(id) } });
  };

  return (
    <ReactGantt 
      ref={ganttRef}
      tasks={tasks}
      links={links}
      onBeforeLightbox={handleTaskEdit} />
  );
}
~~~

### С помощью JS Gantt API {#by-using-js-gantt-api}

Подробнее о переопределении или расширении встроенного Lightbox см. в статье [Пользовательский Lightbox](guides/custom-edit-form.md).

## Замена встроенных модальных окон {#replacing-built-in-modals}

По умолчанию UI включает два модальных попапа:

- диалог подтверждения, который появляется перед удалением задачи
- диалог подтверждения, который появляется перед удалением связи

Оба можно переопределить с помощью пропа `modals` у ReactGantt:

~~~js
<ReactGantt
  ...
  modals={{
    onBeforeTaskDelete: ({
      task,
      callback,
      ganttInstance,
    }: {
      task: Task;
      callback: () => void;
      ganttInstance: GanttStatic;
    }) => void,
    onBeforeLinkDelete: ({
      link,
      callback,
      ganttInstance,
    }: {
      link: Link;
      callback: () => void;
      ganttInstance: GanttStatic;
    }) => void,
  }}
  ...
/>

~~~

Эти пропсы можно использовать для активации ваших кастомных модальных окон, когда Gantt вызывает диалог подтверждения. Вызов `callback()` из переданных аргументов завершит удаление соответствующей задачи или связи. Чтобы отменить удаление, просто закройте модальное окно, не вызывая колбэк.

## Использование React-компонентов в гриде {#using-react-components-in-grid}

### В заголовках {#in-headers}

Свойство **label** у столбца грида может быть либо `string`, либо `ReactElement`. Это позволяет встроить фильтры на React, кнопки или другие UI-элементы напрямую в заголовок столбца:

~~~js
const config: GanttConfig = {
  columns: [
    { name: "text", label: "Name", tree: true, width: 180, 
        resize: true },
    // Встраивание React-элемента напрямую
    { name: "start_date", label: <DateFilter />, width: 150, 
        align: "center", resize: true },
    // Либо функция, возвращающая React-элемент:
    { name: "end_date", label: () => <DateFilter />, width: 150, 
        align: "center", resize: true },
    ...
  ],
  row_height: 40,
  grid_width: 550,
};
~~~

Когда обёртка обнаруживает React-элемент в свойстве label или любом другом свойстве шаблона, она отрисует этот элемент через портал в ячейке заголовка грида.

### В ячейках {#in-cells}

Ячейки грида определяются свойством **template** столбца. Эта функция-шаблон принимает объект задачи и должна возвращать либо обычный `string`, либо `ReactElement`:

~~~jsx
import { useRef } from 'react';

function AlertButton({ task, onClick }) {
  return <button onClick={onClick}>{`Task ID: ${task.id}`}</button>;
}

export default function GanttWithGridCells({ handleButtonClick, ganttRef }) {
  const config = {
    columns: [
      { name: "text", tree: true, width: 180, resize: true },
      { name: "start_date", width: 150, align: "center", resize: true },
      { name: "duration", width: 80, align: "center", resize: true },
      {
        name: "custom",
        align: "center",
        label: <span>My Column</span>,
        width: 140,
        // Возвращение React-элемента
        template: (task) => (
          <AlertButton
            task={task}
            onClick={() => {
              handleButtonClick(task);
              // Принудительно перерисовать задачу при необходимости
              ganttRef.current?.instance.updateTask(task.id);
            }}
          />
        ),
        resize: true,
      },
      { name: "add", width: 44 },
    ],
    row_height: 40,
    grid_width: 550,
  };

  return <ReactGantt ref={ganttRef} config={config} /* ...other props */ />;
}
~~~

Возвращая React-элемент из шаблона столбца, вы можете создавать полностью интерактивный контент (кнопки, выпадающие списки, бейджи и т. д.) в каждой ячейке грида. Внутренний код обёртки вставляет эти элементы через порталы в DOM-узлы, которыми управляет Gantt.

### Во встроенных редакторах {#in-inline-editors}

DHTMLX Gantt поддерживает [встроенное редактирование для ячеек грида](guides/inline-editing.md). В этой React-обёртке вы можете предоставить собственные редакторы на React, указав объект редактора в конфигурации **column** и затем сопоставив имя редактора React-компоненту в пропе `inlineEditors`. См. пример ниже.


Определите компонент встроенного редактора на React:

~~~jsx
import React, {
    useState,
    forwardRef,
    useImperativeHandle
} from 'react';
import { InlineEditorMethods, InlineEditorProps } from '@dhx/react-gantt';


const MyInlineEditor = forwardRef<InlineEditorMethods, InlineEditorProps>(
    ({ initialValue, task, save, cancel, ganttInstance }, ref) => {
        const [value, setValue] = useState(initialValue || "");

        useImperativeHandle(ref, (): InlineEditorMethods => ({
            getValue: () => value,
            setValue: (val: any) => setValue(val),
            isValid: () => true, 
            focus: () => {

            },
            isChanged: (originalValue: any) => {
                return originalValue !== value;
            },

            save: () => {  }
        }));

        return (
            <input
                type="text"
                value={value}
                onChange={e => setValue(e.target.value)}
                autoFocus
            />
        );
    }
);

export default MyInlineEditor;
~~~

Используйте пользовательский редактор в вашей конфигурации Gantt:

~~~jsx
import ReactGantt from "@dhx/react-gantt";
import MyInlineEditor from "./CustomInlineEditor";

function Demo() {
  const config = {
    columns: [
      { name: "text", tree: true, width: 180, resize: true },
      {
        name: "duration",
        width: 80,
        align: "center",
        editor: { type: "customInputEditor", map_to: "text" }, /*!*/
        resize: true
      },
      { name: "start_date", width: 150 },
      { name: "add", width: 44 }
    ]
  };

  return (
    <ReactGantt
      config={config}
      inlineEditors={{
        customInputEditor: MyInlineEditor  /*!*/
      } }
      tasks={[/*...*/]}
      links={[/*...*/]}
    />
  );
}
~~~

Когда пользователь дважды кликнет по ячейке столбца, Gantt отобразит ваш редактор непосредственно на месте. Внутренний код обёртки вызывает методы (getValue, setValue и т. д.), которые вы экспортируете через `useImperativeHandle(ref, ...)`, обеспечивая синхронизацию экземпляра Gantt с изменениями в вашем компоненте.

Значение свойства `type` объекта редактора должно соответствовать ключу в `inlineEditors`. 

Свойство `map_to` задаёт свойство объекта Task, из которого редактор будет считывать и записывать значения. Подробнее см. в статье про [встроенное редактирование](guides/inline-editing.md).

Если вы реализуете редактор, который делает что-то более сложное, чем простая запись значения в свойство задачи, — вам нужно реализовать необходимую логику в функции **save** и указать опцию ввода `map_to` как **"auto"**. В таком случае gantt не будет изменять сам объект задачи, а вызовет функцию **save** в момент, когда нужно применить изменения, сделанные в редакторе. Значение `initialValue` редактора будет передано как `null`.

:::note
Обратите внимание, вы можете определить встроенные редакторы не на React, используя свойство [editor_types](guides/inline-editing.md#custominlineeditor) свойства **config**.
:::

#### Свойства компонента редактора {#editor-component-properties}

- <span class="subproperty">**initialValue**</span> - (*any*) - исходное значение редактора
- <span class="subproperty">**task**</span> - (*Task*) - задача, которая редактируется
- <span class="subproperty">**save**</span> - (*function*) - сообщает gantt сохранить и закрыть редактор
- <span class="subproperty">**cancel**</span> - (*function*) - сообщает gantt закрыть редактор без сохранения
- <span class="subproperty">**ganttInstance**</span> - (*GanttStatic*) - текущий экземпляр базового объекта Gantt


## Фильтрация {#filtering}

Используйте проп `filter`, чтобы задать фильтр для задач, которые должны отображаться:

~~~jsx
const [filter, setFilter] = useState<((task: Task) => boolean) | null>(null);

function showCompleted() {
  setFilter(() => (task: Task) => task.progress === 1);
}
function resetFilter() {
  setFilter(null);
}

return (
  <ReactGantt
    ...
    filter={filter}
    ...
  />
);

~~~

Чтобы фильтровать ресурсы в [панели ресурсов](guides/resource-management.md), используйте проп `resourceFilter`:

~~~js
function handleResourceSelectChange(resourceId: string | null) {
  setSelectedResource(resourceId);
  if (resourceId === null) {
    setResourceFilter(null);
  } else {
    setResourceFilter(
      () => (resource: ResourceItem) => String(resource.id) === String(resourceId)
    );
  }
}

return (
  <ReactGantt
    ref={ganttRef}
    tasks={tasks}
    links={links}
    resources={resources}
    resourceFilter={resourceFilter}
    config={config}
    templates={templates}
    plugins={{auto_scheduling: true }}
  />
);

~~~

## Рабочие календари {#working-calendars}

Чтобы включить расчеты рабочего времени в **ReactGantt**, убедитесь, что включено [work_time](api/config/work_time.md):

~~~js
  const config: GanttConfig = {
    ...
    work_time: true
  };
~~~

Рабочие календари могут передаваться в **ReactGantt** через проп `calendars`:

~~~jsx
const calendars: Calendar[] = [
  {
    id: "global",
    hours: ["8:00-12:00", "13:00-17:00"], // глобальные рабочие часы для будних дней
    days: {
      weekdays: {
        0: false, // 0 = Sunday, 6 = Saturday
        1: true,
        2: true,
        3: true,
        4: true,
        5: true,
        6: false
      },
      dates: {
        "2025-04-06": true,  // переопределение рабочих часов для конкретной даты
        "2025-04-08": false
      }
    }
  }
];

return (
  <div style={{height: '100%', display: 'flex', flexDirection: 'column' }}>
    <ReactGantt
      ...
      calendars={calendars}
      ...
    />
  </div>
);

~~~

Чтобы подсветить рабочее время на временной шкале или выполнить расчеты рабочего времени, вы можете использовать предоставляемый хук `useWorkTime`:

~~~jsx
import ReactGantt, { useWorkTime, Calendar } from "@dhx/react-gantt";

export default function GanttTemplatesDemo() {
  const ganttRef = useRef<ReactGanttRef>(null);

  const { isWorkTime } = useWorkTime(ganttRef);
  const templates: GanttTemplates = {
    timeline_cell_class: (task: Task, date: Date) => {
      return isWorkTime({ date, task }) ? "" : "weekend";
    }
  };

  const calendars: Calendar[] = [
    {
      id: "global",
      hours: ["8:00-12:00", "13:00-17:00"], // глобальные часы работы на будни
      days: {
        weekdays: {
          0: false, // 0 = Sunday, 6 = Saturday
          1: true,
          2: true,
          3: true,
          4: true,
          5: true,
          6: false
        },
        dates: {
          "2025-04-06": true,  // переопределение рабочих часов для конкретной даты
          "2025-04-08": false
        }
      }
    }
  ];

  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column' }}>
      <ReactGantt
        ...
        calendars={calendars}
        templates={templates}
        config={config}
        ref={ganttRef}
      />
    </div>
  );
};

~~~

Кроме того, можно получить доступ к [внутреннему объекту Gantt](#accessingtheunderlyingganttapi) и использовать методы [рабочего времени](guides/working-time.md) напрямую.

## Группировка задач {#groupingtasks}

Используйте проп `groupTasks` для [группировки задач](guides/grouping.md) по любому свойству задачи:

~~~js
  const [grouping, setGrouping] = useState<GroupConfig | boolean>({
    relation_property: 'status',
    groups:[
      {id: 1, name: "New"},
      {id: 2, name: "In Progress"},
      {id: 3, name: "Done"}
    ],
    group_id: "key",
    group_text: "label"
  });

  return (
  <ReactGantt
    ref={ganttRef}
    tasks={tasks}
    links={links}
    groupTasks={grouping}
  />
);
~~~

Чтобы отключить группировку, установите `groupTasks` в `false`:

~~~js
setGrouping(false);
~~~


## Вертикальные маркеры в области временной шкалы {#vertical-markers-in-timeline-area}

[Вертикальные маркеры](guides/markers.md) можно добавить в **ReactGantt** через свойство `markers`:

~~~jsx
  const projectStartMarker = {
    id: "marker1",
    start_date: new Date(2025, 3, 2),
    text: "Project start!",
    css: "project-start"
  };
  const projectEndMarker = {
    id: "marker2",
    start_date: new Date(2025, 3, 16),
    text: "Project end",
    css: "project-end"
  };

  const [markers, setMarkers] = useState<Marker[]>([
    projectStartMarker,
    projectEndMarker
  ]);

  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column' }}>
      <ReactGantt
        ...
        markers={markers}
        ...
      />
    </div>
  );
~~~

:::note
Примечание: свойство **text** маркера принимает либо HTML-строку, либо React-элемент
:::

## Доступ к базовому API Gantt {#accessingtheunderlyingganttapi}

В большинстве случаев пропсов ReactGantt достаточно для настройки вашей диаграммы. Однако иногда вам понадобится прямой доступ к API DHTMLX Gantt для продвинутых операций (например, расчёты рабочего времени, gantt.showDate, gantt.unselectTask или пользовательское масштабирование).

### Использование встроенных хуков {#using-built-in-hooks}

ReactGantt предоставляет хуки для подписки на события, управления ресурсами, отмены и повтора действий, масштабирования, выделения, доступа к хранилищам данных и расчётов рабочего времени. Полное описание API см. в **[справочнике по хукам](integrations/react/hooks.md)**.

### Использование Ref {#using-a-ref}

Когда декларативных пропсов и встроенных хуков недостаточно, обёртка позволяет получить доступ к внутреннему экземпляру Gantt через `ref`:

~~~js
import React, { useRef, useEffect } from 'react';
import ReactGantt, { ReactGanttRef } from '@dhx/react-gantt';

export function DirectRefExample({ tasks, links }) {
  const ganttRef = useRef<ReactGanttRef>(null);

  useEffect(() => {
    const gantt = ganttRef.current?.instance;
    if (!gantt) return;

    // здесь можно вызвать ЛЮБОЙ метод API Gantt
    console.log('All tasks:', gantt.getTaskByTime());
    gantt.showDate(new Date());
  }, []);

  return (
    <ReactGantt
      ref={ganttRef}
      tasks={tasks}
      links={links}
    />
  );
}
~~~


Полный список методов см. в [справочнике по API](api/overview/methods-overview.md) DHTMLX Gantt.

#### Избегайте конфликтов с пропсами React {#avoid-conflicts-with-react-props}

- Если вы вручную вызываете `gantt.parse({ tasks, links })` или `gantt.addTask()` из вашего кода, имейте в виду, что может потребоваться поддерживать синхронность с пропсами React. Иначе при следующем рендере React может перезаписать ваши ручные изменения.
- Рекомендуется полагаться на пропсы обёртки для задач и связей или управлять ими через ваше состояние в React. Затем позвольте обёртке заново распарсить данные.


## Совместимость с SSR-фреймворками (Next.js, Remix) {#compatibility-with-ssr-frameworks-nextjs-remix}

:::note
Начиная с ReactGantt v9.0.12 обёртка готова к SSR. Вы можете импортировать её в Next.js или Remix без отключения SSR. Если используете более старые версии — необходимо отключить или отложить серверный рендеринг для любого маршрута или компонента, который использует ReactGantt.
:::

:::note
Во время серверного рендеринга компонент выводит лишь заполнитель `<div>`, фактическая разметка Gantt создаётся во время гидратации на стороне браузера.
:::

#### Next.js {#nextjs}

ReactGantt совместим с SSR, однако ваш собственный компонент в большинстве реальных сценариев должен быть клиентским компонентом.

Вам нужно будет добавить `"use client"` в начале вашего компонента всякий раз, когда вы используете `ref` для доступа к экземпляру Gantt, передаёте обработчики событий или колбэки, возвращаете React-элементы из шаблонов, 

Это типичная конфигурация:

~~~jsx
'use client';

import "@dhx/react-gantt/dist/react-gantt.css";
import ReactGantt from '@dhx/react-gantt';

export default function GanttPage() {
  return (
    <div style={{ height: '100vh' }}>
      <ReactGantt tasks={/* ... */} links={/* ... */} />
    </div>
  );
}
~~~

Если вы используете устаревшие версии (v9.0.11 или старше), вам нужно динамически импортировать ваш компонент ReactGantt с отключённым SSR:

~~~jsx
import dynamic from 'next/dynamic';

const GanttDemo = dynamic(() => import('../components/GanttDemo'), {
  ssr: false
});

export default function GanttPage() {
  return (
    <div style={{ height: '100vh' }}>
      <GanttDemo />
    </div>
  );
}
~~~


#### Remix {#remix}

Начиная с v9.0.12 обёртка `<ClientOnly>` не требуется:

~~~js

import "@dhx/react-gantt/dist/react-gantt.css";
import ReactGantt from '@dhx/react-gantt';

export default function GanttPage() {
  return (
    <div style={{ height: '100vh' }}>
      <ReactGantt tasks={/* ... */} links={/* ... */} />
    </div>
  );
}
~~~


Если вы используете устаревшие версии (v9.0.11 или старше), вам нужно условно отрисовывать компонент Gantt только на клиенте:

~~~jsx
import { ClientOnly } from 'remix-utils/client-only';
import ReactGantt from '@dhx/react-gantt';

export default function GanttPage() {

  return (
    <div style={{height: '100vh' }}>
      <ClientOnly fallback={<p>Loading...</p>}>
        {() => <ReactGantt
          tasks={/* ... */}
          links={/* ... */}
        />}
      </ClientOnly>
    </div>
  );
}
~~~

## Следующие шаги {#next-steps}

- Для дополнительной информации о том, как настроить ReactGantt, смотрите [эту статью](integrations/react/configuration-props.md)
- Для продвинутого использования смотрите [документацию DHTMLX Gantt](guides.md)
