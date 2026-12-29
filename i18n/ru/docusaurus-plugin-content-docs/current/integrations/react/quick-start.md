---
title: Быстрый старт с React Gantt
sidebar_label: Быстрый старт
description: "Пошаговый гид по использованию компонента React Gantt"
---

# Быстрый старт с React Gantt

:::note
Этот учебник использует пробную обёртку. Чтобы использовать редакцию Community (MIT), замените `@dhtmlx/trial-react-gantt` на `@dhtmlx/react-gantt-community` в команде установки и в импортах, включая путь к CSS. См. [таблицу доступности обёрток](guides/editions-comparison.md#wrappers).
Если вы используете устаревшую **GPL** версию (v9.x и ранее) или **Individual** версию, следуйте альтернативному руководству:
[Как начать с React](integrations/react/js-gantt-react.md).
:::

Компонент **React Gantt** является официальной оберткой для **DHTMLX Gantt**.
В этом руководстве пошагово показано, как создать небольшое приложение на React и вывести базовую диаграмму Ганта с помощью пробного пакета.

Если вы новичок в React, начните с официальной документации [React](https://react.dev/learn). См. [полностью работающий проект, следующий этому руководству, на GitHub](https://github.com/dhtmlx/react-gantt-quick-start).

## Требования к версии {#version-requirements}

- React **18 или новее**

## Создание нового проекта на React {#creating-a-new-react-project}

Чтобы создать проект на React и перейти в директорию проекта, выполните следующие команды:

~~~bash
npm create vite@latest react-gantt-quick-start -- --template react-ts
cd react-gantt-quick-start
~~~

### Установка React Gantt {#installing-react-gantt}

Установите React Gantt, как описано в [руководстве по установке React Gantt](integrations/react/installation.md).

В этом туториале мы используем пробный пакет:

~~~bash
npm install @dhtmlx/trial-react-gantt
~~~

или

~~~bash
yarn add @dhtmlx/trial-react-gantt
~~~

Чтобы использовать бесплатную редакцию Community (MIT), замените `@dhtmlx/trial-react-gantt` на `@dhtmlx/react-gantt-community` в командах и импортах.

Если вы уже используете Professional-пакет, замените `@dhtmlx/trial-react-gantt` на `@dhx/react-gantt` в командах и импортах.

## Добавление демонстрационных данных {#adding-demo-data}

Для этого примера мы будем использовать статические данные. Создайте файл `src/demoData.ts`:

При типизации начальных данных можно использовать `SerializedTask` для задач и `SerializedLink` для связей. Эти типы принимают даты в виде строк и не содержат внутренних свойств Gantt с префиксом `$`, поэтому они идеально подходят для данных, которые вы определяете вне Gantt (хранилища состояния, ответы API, файлы с начальными данными):

~~~ts
import type { Task, Link } from '@dhtmlx/trial-react-gantt';

export const tasks: Task[] = [
  { id: 1, text: "Office itinerancy", type: "project", start_date: new Date(2025, 3, 2), duration: 17, progress: 0.4, parent: 0, open: true },
  ...
];

export const links: Link[] = [
  { id: 2, source: 2, target: 3, type: "0" },
  ...
];
~~~

## Создание компонента Gantt {#creating-a-gantt-component}

Чтобы добавить компонент Gantt, создайте файл `src/components/Gantt/Gantt.tsx` со следующим содержимым:

~~~tsx
import Gantt, {
  ReactGanttRef,
  Task,
  Link,
  GanttConfig
} from '@dhtmlx/trial-react-gantt';

import '@dhtmlx/trial-react-gantt/dist/react-gantt.css';
import { useRef } from 'react';

export interface GanttProps {
  tasks: Task[];
  links: Link[];
}

export default function GanttChart({ tasks, links }: GanttProps) {
  const ganttRef = useRef<ReactGanttRef>(null);

  const config: GanttConfig = {
    grid_width: 500,
    scale_height: 90,
    scales: [
      { unit: "year", step: 1, date: "%Y" },
      { unit: "month", step: 1, date: "%M" },
      { unit: "day", step: 1, date: "%d %M" }
    ]
  };

  return (
    <Gantt
      ref={ganttRef}
      tasks={tasks}
      links={links}
      config={config}
      data={{
        save: (entity, action, data, id) => {
          console.log(`${entity} - ${action} - ${id}`, data);
        }
      }}
    />
  );
}
~~~


## Отображение Gantt в приложении {#rendering-gantt-in-the-app}

Чтобы отобразить Gantt, замените код `src/App.tsx` на следующий:

~~~tsx
import GanttChart from './components/Gantt/Gantt';
import { tasks, links } from './demoData';

export default function App() {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <GanttChart tasks={tasks} links={links} />
    </div>
  );
}
~~~

После этого запустите приложение командой ниже:

~~~bash
npm run dev
~~~

На данный момент у вас есть полностью работающее приложение на React + DHTMLX Gantt.

Эта настройка представляет собой **минимальную конфигурацию**, которая необходима для:

- отобразить диаграмму Ганта
- отображать задачи и связи
- применить базовую конфигурацию шкалы
- прикрепить экземпляр Gantt через React ref
- получать события через колбэк `data.save`

Это тот же минимальный пример, использованный в [демо-проекте на GitHub](https://github.com/dhtmlx/react-gantt-quick-start).

Далее вы можете продолжить, добавляя более продвинутые функции:

- синхронизацию данных с состоянием React
- загрузку/сохранение данных с вашего бэкэнда
- добавление шаблонов и собственных рендереров
- включение плагинов (автоматическое планирование, критический путь)
- добавление ресурсов, календарей или группировки

Следующие разделы поочередно знакомят с этими возможностями.


## Использование состояния React в качестве источника истины {#using-react-state-as-the-source-of-truth} 
_(рекомендуется для большинства приложений на React)_

В реальных приложениях задачи и связи обычно поступают из состояния React.
Ниже приведён полный пример, в котором Gantt **отправляет изменения обратно в React** через колбэк `data.save`.

~~~tsx
import { useState } from "react";
import Gantt from "@dhtmlx/trial-react-gantt";
import "@dhtmlx/trial-react-gantt/dist/react-gantt.css";
import { tasks as initialTasks, links as initialLinks } from "./demoData";

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [links, setLinks] = useState(initialLinks);

  return (
    <div style={{ height: "100vh" }}>
      <Gantt
        tasks={tasks}
        links={links}
        data={{
          save: (entity, action, item, id) => {
            if (entity === "task") {
              if (action === "create") setTasks(tasks => [...tasks, item]);
              if (action === "update") setTasks(tasks => tasks.map(x => x.id === id ? item : x));
              if (action === "delete") setTasks(tasks => tasks.filter(x => x.id !== id));
            }
            if (entity === "link") {
              if (action === "create") setLinks(links => [...links, item]);
              if (action === "update") setLinks(links => links.map(x => x.id === id ? item : x));
              if (action === "delete") setLinks(links => links.filter(x => x.id !== id));
            }
          }
        }}
      />
    </div>
  );
}
~~~

### Почему стоит выбрать этот режим {#why-choose-this-mode}

- React всегда видит те же данные, что и UI Gantt  
- Работает безупречно с Redux / Zustand / Jotai / MobX  
- Легко синхронизируется с backend API


## Альтернативный режим: Gantt как источник истины {#alternative-mode-gantt-as-the-source-of-truth} 
_(полезно для очень больших наборов данных или интенсивного автоматического планирования)_

В этом режиме React не владеет задачами/связями.

~~~tsx
<Gantt
  data={{
    load: "/api/gantt-data",
    save: "/api/gantt-data"
  }}
/>
~~~

### Когда предпочтительнее этот режим {#when-to-prefer-this-mode}

- Десятки тысяч задач  
- Много обновлений автоматического планирования  
- Вам нужны минимальные накладные расходы на рендеринг в React  


## Использование шаблонов {#using-templates} 
_(возврат элементов React из функций шаблонов)_

Шаблоны позволяют настраивать почти каждую часть диаграммы.

~~~tsx
const templates = {
  task_text: (start, end, task) => (
    <span style={{ color: "red" }}>#{task.id}: {task.text}</span>
  )
};

<Gantt templates={templates} />
~~~

### Дополнительная информация {#more-details}

См. полный раздел здесь: [Документация по шаблонам React Gantt](integrations/react/configuration-props.md).


## Демо-репозиторий GitHub {#github-demo-repository}

Полностью рабочий проект, следующий этому руководству, [доступен на GitHub](https://github.com/dhtmlx/react-gantt-quick-start).

## Дальнейшие шаги {#next-steps}

- Изучите все доступные [свойства React Gantt](integrations/react/configuration-props.md)
- Изучайте расширенные возможности Gantt в [Руководствах](guides.md)
