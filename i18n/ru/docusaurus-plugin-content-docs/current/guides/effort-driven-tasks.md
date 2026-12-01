---
sidebar_label: "Задачи, зависящие от трудозатрат"
title: "Задачи, зависящие от трудозатрат"
description: "Управление изменением трудозатрат, длительности и назначений ресурсов задачи при редактировании расписания."
---

# Задачи, зависящие от трудозатрат

Используйте планирование, зависящее от трудозатрат, чтобы управлять тем, как Gantt корректирует трудозатраты задачи, рабочую длительность и распределение ресурсов при изменении одного из этих значений. Описанный ниже процесс использует [назначения ресурсов](guides/resource-management.md#assigningresources) в Gantt PRO.

## Включение расчета трудозатрат

Установите [effort.enabled](api/config/effort.md) до инициализации Gantt и задайте значения назначений для задач. `value` каждого назначения - это нагрузка на полный рабочий день в настроенной единице работы. При значениях по умолчанию 8 означает полную нагрузку, а 4 - половину.

Gantt вычисляет трудозатраты как рабочий интервал задачи, умноженный на суммарное значение назначений и деленный на `hours_per_day`. Рабочий интервал и трудозатраты измеряются в `effort.work_unit`. Параметр `duration` задачи сохраняет собственную [единицу длительности](api/config/duration_unit.md).

~~~js
gantt.config.work_time = true;
gantt.config.effort = {
    enabled: true,
    mode: "fixed_work",
    effort_driven: false,
    work_unit: "hour",
    hours_per_day: 8
};

gantt.init("gantt_here");
gantt.parse({
    resources: [{ id: 2, text: "Maya" }, { id: 3, text: "Noah" }],
    tasks: [{
        id: 1,
        text: "Prepare design",
        start_date: new Date(2027, 3, 5),
        duration: 5,
        owner_id: [{ resource_id: 2, value: 8 }]
    }]
});

const task = gantt.getTask(1);
task.owner_id = [
    { resource_id: 2, value: 8 },
    { resource_id: 3, value: 8 }
];
gantt.updateTask(1);
const work = gantt.getTaskWork(1);
~~~

При рабочем календаре по умолчанию добавление второго полного назначения сокращает интервал с 40 до 20 рабочих часов, при этом остается 40 часов трудозатрат. Если вы задали другое [resource_property](api/config/resource_property.md), используйте это свойство вместо `owner_id`.

## Выбор режима планирования

Используйте `task.scheduling_mode` или настроенный режим по умолчанию. В режиме Fixed duration изменение нагрузки назначения пересчитывает трудозатраты. В режимах Fixed units и Fixed work оно пересчитывает длительность. Когда меняется количество назначений, значение флага `effort_driven` задачи также имеет значение.

| Изменение | Fixed duration | Fixed units | Fixed work |
| --- | --- | --- | --- |
| Изменение длительности | Пересчет трудозатрат | Пересчет трудозатрат | Перераспределение нагрузки |
| Изменение трудозатрат | Перераспределение нагрузки | Пересчет длительности | Пересчет длительности |
| Изменение существующей нагрузки | Пересчет трудозатрат | Пересчет длительности | Пересчет длительности |
| Добавление или удаление назначения, `effort_driven: false` | Пересчет трудозатрат | Пересчет трудозатрат | Пересчет длительности |
| Добавление или удаление назначения, `effort_driven: true` | Перераспределение нагрузки | Пересчет длительности | Пересчет длительности |

Нагрузка перераспределяется пропорционально или поровну, если все текущие значения нагрузки равны нулю. При вычислении новой длительности Gantt сохраняет дату начала. Округление и минимальная длительность могут влиять на итоговые трудозатраты. При нулевой суммарной нагрузке Gantt не может вычислить длительность по трудозатратам.

Для задач, у которых не указаны `scheduling_mode` или `effort_driven`, Gantt использует настроенные значения по умолчанию. Переданные трудозатраты (`work`) листовой задачи сохраняются при загрузке. Если трудозатраты не переданы, Gantt вычисляет их по рабочему интервалу задачи и назначениям. Трудозатраты суммарной задачи вычисляются по трудозатратам дочерних задач. Для их чтения используйте [getTaskWork](api/method/gettaskwork.md).

Расчет трудозатрат также применяется к изменениям назначений, отправленным через расширенную форму задачи или через обновления задач внутри [batchUpdate](api/method/batchupdate.md). Он не поддерживает [приостановленные задачи](guides/resource-leveling.md).

## Редактирование полей трудозатрат {#editing-effort-fields}

Добавьте столбец Work с помощью [task_work](api/template/task_work.md). Используйте числовой редактор для обычных задач и отображайте суммарные трудозатраты в строках суммарных задач. Чтобы редактировать режим задачи, сопоставьте редактор select с `scheduling_mode` и передайте значения режимов в качестве опций. В классическом лайтбоксе используйте поле, сопоставленное с `work`, select, сопоставленный с `scheduling_mode`, и чекбокс, сопоставленный с `effort_driven`.

~~~js
const labels = gantt.locale.labels;
const modes = [
    { key: "fixed_duration", label: labels.fixed_duration },
    { key: "fixed_units", label: labels.fixed_units },
    { key: "fixed_work", label: labels.fixed_work }
];

gantt.config.columns = [
    { name: "text", tree: true, width: "*" },
    {
        name: "work",
        label: labels.column_work,
        template: task => gantt.templates.task_work(task),
        editor: { type: "number", map_to: "work" }
    },
    {
        name: "scheduling_mode",
        label: labels.section_scheduling_mode,
        template: task => task.scheduling_mode ? labels[task.scheduling_mode] : "",
        editor: { type: "select", map_to: "scheduling_mode", options: modes }
    }
];

gantt.ext.inlineEditors.attachEvent("onBeforeEditStart", ({ id, columnName }) => {
    return columnName !== "work" || !gantt.isSummaryTask(gantt.getTask(id));
});
~~~

Для пользовательских локалей задайте `column_work`, `section_work`, `section_scheduling_mode`, `fixed_duration`, `fixed_units` и `fixed_work`. Подпись для пользовательского чекбокса effort-driven укажите в конфигурации поля или в локали вашего приложения.

## Интеграция с фреймворками

- [Хук useEffortDriven для React](integrations/react/hooks.md#useeffortdriven) читает и обновляет поля трудозатрат через ref обертки.
- [Composable useEffortDriven для Vue](integrations/vue/overview.md#effort-driven-tasks) предоставляет те же вспомогательные методы в виде вычисляемого значения.
- [Angular](integrations/angular/overview.md#effort-driven-tasks) использует экземпляр Gantt, полученный через событие `ready`.
