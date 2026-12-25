---
title: Обзор Vue Gantt
sidebar_label: Обзор
description: "Обзор на уровне архитектуры Vue Gantt: возможности, поток данных, события, жизненный цикл и точки расширения для настройки."
---

# Обзор Vue Gantt

Vue Gantt — официальная обёртка Vue для DHTMLX Gantt. Она объединяет композиционные паттерны, удобные для Vue, с полным доступом к базовому движку Gantt.

Если вам сначала нужны инструкции по настройке, начните с раздела [Быстрый старт с Vue Gantt](integrations/vue/quick-start.md).

## Ментальная модель {#mental-model}

Vue Gantt — обёртка вокруг движка DHTMLX Gantt. Обёртка предоставляет API Vue-компонента, но сам движок по-прежнему остаётся источником поведения диаграммы и низкоуровневых методов.

Уровень обёртки выполняет три основные задачи:

- инициализирует и уничтожает экземпляр Gantt с использованием жизненного цикла Vue
- синхронизирует выбранные props Vue с текущим экземпляром Gantt
- предоставляет точки расширения, специфичные для обёртки (`events`, `@ready`, `customLightbox`, `inlineEditors`, композаблы)

Это значит, что для большинства задач интеграции можно использовать декларативный подход и при необходимости переходить к `instance`.

## Основные возможности {#core-capabilities}

Обёртка покрывает как базовые, так и продвинутые сценарии интеграции:

- декларативная настройка через пропсы (`config`, `templates`, `plugins`, `theme`, `locale`)
- синхронизация данных для `tasks`, `links` и расширенных хранилищ (`resources`, `resourceAssignments`, `baselines`)
- подключение обработчиков событий через карту `events`
- одноразовый хук жизненного цикла через `@ready`
- хуки настройки на основе Vue (`customLightbox`, `inlineEditors`, `modals`)
- типизированные помощники и композаблы для повторно используемых паттернов

## Сценарий: Базовая настройка обёртки {#scenario-basic-wrapper-setup}

Используйте пропсы для конфигурации диаграммы и настройки шаблонов.

~~~vue
<script setup lang="ts">
import { ref } from "vue";
import VueGantt, {
  defineGanttConfig,
  defineGanttTemplates,
  type SerializedLink,
  type SerializedTask
} from "@dhtmlx/trial-vue-gantt";
import "@dhtmlx/trial-vue-gantt/dist/vue-gantt.css";

const tasks = ref<SerializedTask[]>([
  {
    id: 1,
    text: "Project",
    start_date: new Date(2026, 0, 5),
    duration: 5,
    open: true,
    parent: 0
  }
]);
const links = ref<SerializedLink[]>([]);

const config = defineGanttConfig({
  scales: [
    { unit: "month", step: 1, format: "%F, %Y" },
    { unit: "day", step: 1, format: "%d %M" }
  ]
});

const templates = defineGanttTemplates({
  task_text: (_start, _end, task) => `#${task.id}: ${task.text}`
});
</script>

<template>
  <div style="height: 520px;">
    <VueGantt :tasks="tasks" :links="links" :config="config" :templates="templates" />
  </div>
</template>
~~~

Для полного списка пропсов смотрите [Справочник по конфигурации](integrations/vue/configuration-props.md).

## Выбор модели владения данными {#choose-a-data-ownership-model}

Обёртка синхронизирует входящие props с текущим экземпляром. Основной вопрос — где ваше приложение считает данные авторитетными.

- **Vue state/store как источник правды**: колбэки обёртки (`data.save` / `data.batchSave`) обновляют ваше состояние, затем обновлённые props возвращаются в обёртку.
- **Gantt как источник правды**: Gantt и бэкенд управляют основным жизненным циклом данных; пропсы Vue используются реже для актуального состояния диаграммы.

Когда данные принадлежат Vue, предпочтительно использовать `SerializedTask[]` и `SerializedLink[]` для реактивного состояния и типизации полезной нагрузки.

Кратко о поведении синхронизации:

- обновления задач/связей обычно основаны на различиях (diff-based)
- при более крупных изменениях обёртка может переходить к сбросу и повторному разбору данных
- расширенные хранилища (`resources`, `resourceAssignments`, `baselines`) синхронизируются через соответствующие хранилища данных

Используйте [Основы привязки данных и управления состоянием](integrations/vue/state/state-management-basics.md) для понимания компромиссов и контрактов колбэков.

## Обработка событий и логика запуска {#handle-events-and-startup-logic}

Используйте карту `events` для событий Gantt и `@ready` для одноразовой настройки после инициализации.

~~~vue
<script setup lang="ts">
import { defineGanttEvents, type GanttStatic } from "@dhtmlx/trial-vue-gantt";

const events = defineGanttEvents({
  onTaskCreated: task => {
    console.log("task created", task);
    return true;
  },
  onBeforeLightbox: taskId => {
    console.log("before lightbox", taskId);
    return true;
  }
});

const onReady = (instance: GanttStatic) => {
  console.log("ready", instance);
};
</script>

<template>
  <VueGantt :events="events" @ready="onReady" />
</template>
~~~

Используйте `events` для управления поведением при взаимодействии. Используйте `@ready` для инициализационной логики, которая требует живого экземпляра.

## Преодоление императивной границы {#cross-the-imperative-boundary}

Используйте реф компонента, когда нужны методы, которые неудобно моделировать через пропсы.

~~~vue
<script setup lang="ts">
import { onMounted, ref } from "vue";
import VueGantt, { type VueGanttRef } from "@dhtmlx/trial-vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);

onMounted(() => {
  const gantt = ganttRef.value?.instance;
  if (!gantt) return;
  gantt.showDate(new Date());
});
</script>

<template>
  <VueGantt ref="ganttRef" />
</template>
~~~

Если вы изменяете данные задач/связей через `instance`, поддерживайте синхронность внешнего состояния. В противном случае следующее обновление пропсов может перезаписать эти изменения.

## Продвинутые точки расширения {#advanced-extension-points}

### Компонент настраиваемого lightbox {#custom-lightbox-component}

Замените встроенную форму задачи на компонент Vue:

~~~vue
<VueGantt :tasks="tasks" :links="links" :customLightbox="CustomLightbox" :data="data" />
~~~

### Пользовательские встроенные редакторы {#custom-inline-editors}

Сопоставьте имена встроенных редакторов Gantt с компонентами Vue:

~~~vue
<VueGantt :config="config" :inlineEditors="inlineEditors" :data="data" />
~~~

### Пользовательный поток подтверждения удаления {#custom-delete-confirmation-flow}

Переопределите подтверждения удаления с помощью `modals`:

~~~ts
const modals = {
  onBeforeTaskDelete: ({ task, callback }) => {
    if (window.confirm(`Delete ${task.text}?`)) callback();
  }
};
~~~

### Фильтрация задач и ресурсов {#task-and-resource-filtering}

Используйте `filter` для фильтрации задач и `resourceFilter` для фильтрации панели ресурсов.

## Задачи, управляемые трудозатратами {#effort-driven-tasks}

Настройте [расчёты задач, управляемых трудозатратами](guides/effort-driven-tasks.md), через проп `config` и передайте назначения задач и ресурсы. Используйте `useEffortDriven(ganttRef)`, чтобы читать и редактировать трудозатраты, режимы планирования и флаг effort-driven. Он возвращает вычисляемое значение, поэтому обращайтесь к помощникам в скрипте через `.value`.

~~~vue
<script setup lang="ts">
import { ref } from "vue";
import VueGantt, {
    defineGanttConfig,
    useEffortDriven,
    type SerializedTask,
    type VueGanttRef
} from "@dhx/vue-gantt";

const config = defineGanttConfig({
    date_format: "%Y-%m-%d",
    work_time: true,
    effort: {
        enabled: true,
        mode: "fixed_work",
        effort_driven: false,
        work_unit: "hour",
        hours_per_day: 8
    }
});
const resources = [{ id: 2, text: "Maya" }];
const tasks = ref<SerializedTask[]>([{
    id: 1,
    text: "Review design",
    start_date: "2027-04-05",
    duration: 3,
    owner_id: [{ resource_id: 2, value: 8 }]
}]);

const ganttRef = ref<VueGanttRef | null>(null);
const effort = useEffortDriven(ganttRef);

function setReviewWork() {
    effort.value.setWork(1, 40);
}
</script>

<template>
    <button @click="setReviewWork">Set work to 40 hours</button>
    <VueGantt ref="ganttRef" :config="config" :tasks="tasks" :resources="resources" />
</template>
~~~

## Карта сценариев публичных примеров {#public-sample-scenario-map}

Эти возможности обёртки представлены в публичных маршрутах с примерами. Запустите их локально из [`vue-gantt-examples` на GitHub](https://github.com/DHTMLX/vue-gantt-examples) или попробуйте [живое демо](https://dhtmlx.github.io/vue-gantt-examples/).

- `basic-init`: базовые пропсы, конфигурация и шаблоны
- `templates`: переключение темы и локали, шаблоны столбцов на основе Vue `h()`, фильтрация на стороне грида, разворачивание и сворачивание через экземпляр
- `custom-form`: `customLightbox`
- `custom-edit-view`: сценарий с внешним редактором на основе событий
- `inline-editors`: сопоставление встроенных редакторов Vue
- `auto-scheduling`: `plugins.auto_scheduling` + `critical_path` с `useWorkTime`
- `resource-panel`: ресурсы + `resourceFilter`
- `state-management`: обновления, управляемые хранилищем Pinia
- `export-data`: императивные действия с плагином экспорта

## Связанные статьи {#related-articles}

- [Справочник по конфигурации](integrations/vue/configuration-props.md)
- [Паттерны настройки](integrations/vue/customization-patterns.md)
- [Основы привязки данных и управления состоянием](integrations/vue/state/state-management-basics.md)
- [Использование Vue Gantt с Pinia](integrations/vue/state/pinia.md)
- [Руководства по DHTMLX Gantt](guides.md)
