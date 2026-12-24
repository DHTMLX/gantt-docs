---
title: "dhtmlxGantt с Svelte"
sidebar_label: "Svelte"
---

# dhtmlxGantt с Svelte

Вы должны быть знакомы с базовыми концепциями и паттернами Svelte, чтобы использовать эту документацию. Если нет, обратитесь к [документации Svelte](https://svelte.dev/), где есть вводное руководство.

DHTMLX Gantt совместим с Svelte. Вы можете проверить соответствующий пример на GitHub: [DHTMLX Gantt with Svelte Demo](https://github.com/DHTMLX/svelte-gantt-demo).

## Создание проекта {#creating-a-project}

Прежде чем начать создание нового проекта, установите [Vite](https://vite.dev/) (опционально) и [Node.js](https://nodejs.org/en/).

Чтобы создать проект на Svelte, мы будем использовать Svelte с Vite и выполним следующую команду:

~~~
npm create vite@latest
~~~

Подробнее см. в [соответствующей статье](https://svelte.dev/docs/svelte/overview).

### Установка зависимостей {#installation-of-dependencies}

Далее нужно перейти в директорию приложения. Назовем наш проект **gantt-svelte** и выберем опцию **svelte**, затем запустим:

~~~
cd gantt-svelte
~~~

После этого следует установить зависимости и запустить приложение. Для этого нужно воспользоваться менеджером пакетов:

- если вы используете **yarn**, выполните следующие команды:

~~~
yarn install
yarn dev
~~~

- если вы используете **npm**, выполните следующие команды:

~~~
npm install
npm run dev
~~~

Теперь ваш Svelte-проект должен запуститься по адресу **http://localhost:5173**.

![Запущенное приложение Gantt на Svelte](/img/gantt_svelte_app_run.png)

## Создание Gantt {#creating-gantt}

Теперь нам нужно получить код DHTMLX Gantt. Сначала нужно остановить приложение, нажав **Ctrl+C** в командной строке. Затем можно приступить к установке пакета Gantt.

## Шаг 1. Установка пакета {#step-1-package-installation}

PRO-версии библиотеки доступны для установки через **npm/yarn** из нашего частного репозитория, пожалуйста, следуйте
[этой инструкции](guides/installation.md#npmevaluationandproversions), чтобы получить доступ к нему.

После того как вы получите Evaluation-версию Gantt, вы можете установить её следующими командами:

- для npm:

~~~
npm install @dhx/trial-gantt
~~~

- для yarn:

~~~
yarn add @dhx/trial-gantt
~~~

Кроме того, поскольку zip-пакет библиотеки структурирован как модуль **npm**, вы можете 
[установить его из локальной папки](guides/installation.md#installfromlocalfolder).

## Шаг 2. Создание компонента {#step-2-component-creation}

Теперь следует создать компонент Svelte, чтобы добавить Gantt в приложение. Давайте создадим новый файл в директории ***src/*** и назовем его ***Gantt.svelte***.

### Импорт исходных файлов {#importing-source-files}

Откройте только что созданный ***Gantt.svelte*** и импортируйте исходники Gantt. Обратите внимание:

- если вы установили пакет Gantt из локальной папки, ваши пути импорта будут выглядеть так:


~~~js title="Gantt.svelte"
import { Gantt} from "dhtmlx-gantt";
import "dhtmlx-gantt/codebase/dhtmlxgantt.css";
~~~

- если вы выбрали установку тестовой версии, пути импорта должны быть такими же, как в:

~~~js title="Gantt.svelte"
import { Gantt} from "@dhx/trial-gantt";
import "@dhx/trial-gantt/codebase/dhtmlxgantt.css";
~~~

В этом руководстве мы будем использовать **trial**-версию Gantt.

### Установка контейнера и добавление Gantt {#setting-the-container-and-adding-gantt}

Чтобы отобразить Gantt на странице, нужно задать контейнер для рендеринга компонента внутри. Ниже приведён код:

~~~html title="Gantt.svelte"
<script>
    import "@dhx/trial-gantt/codebase/dhtmlxgantt.css";
    import { onMount } from "svelte";
    import { Gantt } from "@dhx/trial-gantt";
      
    let container;
    onMount(() => {
        let gantt = Gantt.getGanttInstance();
        gantt.init(container);

        return () => {
            gantt.destructor();
        };
    });
</script>

<div bind:this="{container}" style="width: 100%; height: 100%;"></div>
~~~

Чтобы контейнер Gantt занимал всё пространство body, необходимо удалить стандартные стили из файла ***app.css***, расположенного в папке ***src/***, и добавить следующий стиль:


~~~css title="src/app.css"
body, #app {
  margin: 0;
  padding: 0;
  height: 100vh;
  width: 100%;
}
~~~

## Шаг 3. Добавление Gantt в приложение {#step-3-adding-gantt-into-the-app}

Теперь пришло время добавить компонент в наше приложение. Откройте ***src/App.svelte*** и используйте компонент Gantt вместо контента по умолчанию, вставив следующий код:


~~~js title="src/App.svelte"
<script>
  import Gantt from "./Gantt.svelte";
</script>

<Gantt/>
~~~

После этого при запуске приложения вы увидите пустой Gantt на странице:

![Инициализация Gantt в Svelte](/img/gantt_init.png)

## Шаг 4. Предоставление данных {#step-4-providing-data}

Чтобы добавить данные в Gantt, нужно предоставить набор данных. Давайте создадим файл ***data.js*** в директории ***src/*** и добавим в него данные:


~~~js title="src/data.js"
export function getData() {
  const tasks = {
    data: [
      {
        id: "10",
        text: "Project #1",
        start_date: "01-04-2025",
        duration: 3,
        order: 10,
        progress: 0.4,
        open: true,
      },
      {
        id: "1",
        text: "Task #1",
        start_date: "01-04-2025",
        duration: 1,
        order: 10,
        progress: 0.6,
        parent: "10",
      },
      {
        id: "2",
        text: "Task #2",
        start_date: "02-04-2025",
        duration: 2,
        order: 20,
        progress: 0.6,
        parent: "10",
      },
    ],
    links: [{ id: 1, source: 1, target: 2, type: "0" }],
  };
  return tasks;
}
~~~

Нам нужно [передать пропсы (наши данные)](https://svelte.dev/tutorial/svelte/declaring-props) в компонент Gantt в файле **App.svelte**:


~~~html title="App.svelte"
<script>
  import Gantt from "./Gantt.svelte";
  import { getData } from "./data.js";
</script>

<Gantt tasks="{getData()}" />
~~~

И использовать пропсы в методе **gantt.parse()** внутри компонента Gantt:

~~~html title="Gantt.svelte"
<script>
    import "@dhx/trial-gantt/codebase/dhtmlxgantt.css";
    import { onMount } from "svelte";
    import { Gantt } from "@dhx/trial-gantt";
    
    export let tasks;
    
    let container;
    onMount(() => {
        let gantt = Gantt.getGanttInstance();
        gantt.init(container);
        gantt.parse(tasks);

        return () => {
            gantt.destructor();
        };
    });
</script>

<div bind:this="{container}" style="width: 100%; height: 100%;"></div>
~~~

Теперь, если вы заново откроете страницу приложения, вы должны увидеть Gantt с задачами:

![Задачи Gantt](/img/gantt_tasks.png)

## Шаг 5. Сохранение данных {#step-5-saving-data}

Чтобы зафиксировать изменения, внесённые в Gantt, вы можете использовать обработчик [dataProcessor](api/method/dataprocessor.md), который позволяет "общаться" с серверной частью бэкенда. Обработчик может быть объявлен как в виде функции, так и в виде объекта-роутера. dhtmlxGantt принимает ответ Promise от обработчика, поэтому ваш Gantt корректно обработает завершение действия. 

Вы можете создать DataProcessor через API-метод **createDataProcessor()** и фиксировать изменения вот так:

~~~
gantt.createDataProcessor(function(entity, action, data, id) {​
    gantt.message(`${​entity} ${​action}`);
});
~~~

Если ваш сервис после создания новой записи изменяет id задачи (что обычно и происходит), убедитесь, что ваш Promise возвращает объект с **(id: databaseId)** или **(tid: databaseId)** в качестве результата, чтобы Gantt мог применить новый идентификатор базы данных к записи. Узнайте [больше о серверной стороне](guides/server-side.md).

Итак, Svelte Gantt готов, и вы можете [посмотреть полное демо на GitHub](https://github.com/DHTMLX/svelte-gantt-demo).

## XSS, CSRF и SQL-инъекции {#xss-csrf-and-sql-injection-attacks}

Обратите внимание, что Gantt не предоставляет никаких средств для защиты приложения от различных угроз, таких как SQL-инъекции или XSS- и CSRF-атаки. Важно понимать, что ответственность за безопасность приложения лежит на разработчиках, реализующих бэкенд.

Ознакомьтесь со статьей [Безопасность приложения](guides/app-security.md), чтобы узнать самые уязвимые точки компонента и меры, которые можно принять для повышения безопасности вашего приложения.
