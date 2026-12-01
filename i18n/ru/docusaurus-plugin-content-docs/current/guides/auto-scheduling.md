---
title: "Автоматическое планирование" 
sidebar_label: "Автоматическое планирование" 
--- 

# Автоматическое планирование

:::info
Эта функциональность доступна только в PRO-версии.
:::

Библиотека предоставляет расширение **auto_scheduling**, которое позволяет Gantt автоматически планировать задачи в зависимости от зависимостей между ними.

![auto_scheduling](/img/auto_scheduling.png)

Например, у вас есть две задачи, связанные зависимостью: вторая задача начинается после окончания первой, и вам нужно изменить расписание первой задачи, переместив её на новую дату.

Автоматическое планирование обновляет дату начала второй задачи в соответствии с датой окончания первой задачи каждый раз, когда она изменяется. Эта функция позволяет генерировать и поддерживать расписание проекта, указывая зависимости между задачами, без необходимости вручную задавать даты каждой задачи.

## Как использовать

Чтобы использовать функциональность auto_scheduling, включите плагин [auto_scheduling](guides/extensions-list.md#autoscheduling) с помощью метода [gantt.plugins](api/method/plugins.md):

~~~js
gantt.plugins({
    auto_scheduling: true
});
~~~

И установите свойство **enabled** в конфигурации **auto_scheduling** в значение *true*:

~~~js
gantt.config.auto_scheduling = {
    enabled: true
};
~~~

[Auto Scheduling extension](https://docs.dhtmlx.com/gantt/samples/02_extensions/12_auto_scheduling.html)

При включённом авто-распределении задачи можно по-прежнему планировать вручную.

## Прямое/обратное планирование {#forwardbackwardplanning}

### Стратегии планирования проектов

Существует две стратегии планирования задач в рамках проекта: прямое и обратное планирование. Они определяются комбинацией настроек конфигурации:

- [gantt.config.auto_scheduling.schedule_from_end](api/config/auto_scheduling.md#schedule_from_end) - (*boolean*) задаёт тип стратегии планирования
- [project_start](api/config/project_start.md) - (*Date*) дата начала проекта; по умолчанию используется в качестве даты начала задач, если применяется прямое планирование, *null* по умолчанию
- [project_end](api/config/project_end.md) - (*Date*) дата окончания проекта; по умолчанию используется как конечная дата задач, если применяется обратное планирование, *null* по умолчанию

### Прямое планирование

Прямое планирование задач используется по умолчанию, т.е. **gantt.config.auto_scheduling.schedule_from_end** устанавливается в *false*.

~~~js
// прямое планирование задач используется
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_from_end: false
};
~~~

В этом случае планирование задач реализуется с даты начала или с даты самой ранней задачи. Задачи планируются *как можно раньше*, если к ним не применяются другие ограничения.

Дату начала проекта можно опционально задать через конфигурацию **gantt.config.project_start**:

~~~js
gantt.config.project_start = new Date(2025, 2, 1);
~~~

[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)

### Обратное планирование {#backwardscheduling}

Также возможно планировать задачи с конца проекта, т.е. применить обратное планирование. Для этого нужно установить свойство **gantt.config.auto_scheduling.schedule_from_end** в *true* и задать конечную дату проекта через конфигурацию **gantt.config.project_end**:

~~~js
gantt.config.project_end = new Date(2025, 10, 1);
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_from_end: true
};
~~~

В этом случае задачи планируются как можно позже. Последняя задача должна завершиться на конце проекта.

[Auto-Schedule From Project End (backward)](https://docs.dhtmlx.com/gantt/samples/02_extensions/20_backwards_scheduling.html)

## Временные ограничения для задач {#timeconstraintsfortasks}

dhtmlxGantt предоставляет возможность устанавливать дополнительные временные ограничения для задач.

:::note
Временные ограничения применяются только к задачам и [milestones](guides/milestones.md). К проектам они не применяются.
::: 

### Установка ограничений через lightbox

Вы можете задать ограничения для задачи через элемент управления **Constraint** в lightbox задачи.

![Inbuilt datepicker for constraints](/img/inbuilt_constraint_datepicker.png)

~~~js
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true},
    { name: "constraint", type: "constraint" }, /*!*/
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

### Установка ограничений через встроенные редакторы

Также можно [указать отдельные столбцы для типа ограничения и его даты в гриде](guides/specifying-columns.md#timeconstraintsfortasks) и использовать встроенные редакторы для определения ограничений для задач.

![Constraints columns](/img/constraints_columns.png)

Используйте имена столбцов **constraint_type** и **constraint_date** соответственно.

~~~js
const constraintTypeEditor = {
    type: "select", map_to: "constraint_type", options: [
        { key: "asap", label: gantt.locale.labels.asap },
        { key: "alap", label: gantt.locale.labels.alap },
        { key: "snet", label: gantt.locale.labels.snet },
        // more options
    ]
};

const constraintDateEditor = {
    type: "date",
    map_to: "constraint_date",
    min: new Date(2025, 0, 1),
    max: new Date(2026, 0, 1)
};

gantt.config.columns = [
    { /* previous column */ },
    {
        name: "constraint_type", align: "center", width: 100,
        template: task => gantt.locale.labels[gantt.getConstraintType(task)],
        resize: true, editor: constraintTypeEditor
    },
    {
        name: "constraint_date", align: "center", width: 120, template: (task) => {
            // template logic
        },
        resize: true, editor: constraintDateEditor
    },
    { name: "add", width: 44 }
];
~~~

[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)

### Типы ограничений

Существуют несколько типов временных ограничений:

1. **As soon as possible** - Если это ограничение задано для независимой задачи и включён режим strict, задача начинается в то же время, что и проект. Если режим strict отключён, задача начинается в указанную дату.

Если это ограничение задано для зависимой задачи, задача начинается сразу после окончания её предшествующих задач.

2. **As late as possible** - Если это ограничение задано для независимой задачи, задача завершается в то же время, что и проект. Если это ограничение задано для зависимой задачи, конец задачи совпадает с началом следующей за ней задачи.

Другие типы ограничений влияют на задачи вне зависимости от типа (зависимые или независимые):

3. **Start no earlier than** - задача должна начать в указанную дату или позже.

4. **Start no later than** - задача должна начать в указанную дату или раньше.

5. **Finish no earlier than** - задача должна закончиться в указанную дату или позже.

6. **Finish no later than** - задача должна закончиться в указанную дату или раньше.

7. **Must start on** - задача должна начать точно в указанную дату.

8. **Must finish on** - задача должна завершиться точно в указанную дату.

:::note
Под независимыми задачами здесь мы подразумеваем задачи, у которых нет ни successors, ни predecessors. Иными словами, это задачи, у которых нет связей/зависимостей с другими задачами или их родителями.
:::

## Разрешение конфликтов ограничений {#resolving-constraint-conflicts}

Зависимость может требовать дату, которая выходит за рамки ограничения задачи. Gantt может сохранить ограничение, скорректировать его или спросить пользователя, как разрешить новый конфликт. Чтобы включить диалог, включите авто-распределение и `apply_constraints` в [конфигурации auto_scheduling](api/config/auto_scheduling.md#resolve_constraint_conflicts).

~~~js
gantt.plugins({ auto_scheduling: true, undo: true });
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: true,
    resolve_constraint_conflicts: "prompt"
};
gantt.init("gantt_here");
~~~

| Режим | Поведение |
| --- | --- |
| `"keep"` (по умолчанию) | Сохраняет ограничение, даже если зависимость остаётся невыполненной. |
| `"adjust"` | Автоматически сдвигает дату ограничения и сохраняет тип ограничения. |
| `"prompt"` | Показывает конфликты и просит пользователя выбрать способ разрешения. |

Gantt проверяет новые конфликты после перемещения и изменения размера задач, сохранения в lightbox и редактирования в ячейках. Также проверяются программные изменения, явно выполняемые как пользовательские. Разбор данных, добавление или удаление связи и вызов `gantt.autoSchedule()` этот диалог не открывают. Создание связи, которая приведёт к циклу, может показать отдельное [уведомление о циклической связи](api/event/oncircularlinkerror.md).

В диалоге описаны затронутые задачи и даты. Кнопка Apply становится доступной, когда пользователь выбирает способ разрешения. Выбор применяется ко всем конфликтам в диалоге.

- **Move constraint date** сохраняет тип ограничения.
- **Deactivate dependency** оставляет связи в проекте и [помечает их неактивными](guides/inactive-tasks-links.md#how-gantt-determines-activity). Gantt предлагает этот вариант, когда известные зависимости можно деактивировать, чтобы разрешить все новые конфликты.
- **Remove constraint** очищает дату ограничения и восстанавливает ASAP при прямом планировании или ALAP при обратном.
- **Keep constraint** оставляет зависимость невыполненной.

Cancel, Escape или щелчок за пределами диалога отменяют изменение. Включите плагин Undo, чтобы принятое изменение и его разрешение объединялись в один шаг отмены. В режимах `"adjust"` и `"prompt"` известные невыполненные связи получают класс `gantt_link_conflict` и по умолчанию отображаются красным пунктиром. Провайдер, который не передаёт идентификаторы связей, вызвавших конфликт, не может обеспечить эту отметку и предложить деактивацию зависимости для такого конфликта.

### Сохранение пользовательской формы {#saving-a-custom-form}

Используйте [asUserEdit](api/other/autoscheduling-ext.md), когда пользовательская форма редактирует существующую задачу и вызывает `updateTask()`. Передайте колбэк синхронно и обновите в нём указанную задачу.

~~~js
function saveTask(id, text, startDate) {
    return gantt.ext.autoScheduling.asUserEdit(id, () => {
        const task = gantt.getTask(id);
        task.text = text;
        task.start_date = startDate;
        task.end_date = gantt.calculateEndDate({
            start_date: startDate,
            duration: task.duration,
            task
        });
        gantt.updateTask(id);
    });
}
~~~

Для обновлений задач, описанных в виде набора изменений, используйте `apply(changes, { interactive: true })`. Если любой из методов возвращает `resolution: "pending"`, дождитесь [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md), чтобы обработать итоговый результат.

Чтобы показать собственный диалог, верните `false` из [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md) и используйте его массив `resolutions` как варианты выбора для пользователя. Вызовите переданный колбэк `resolve` с выбранным вариантом или `"cancel"`. Чтобы изменить встроенный текст, переопределите ключи `as_conflict_*` в [gantt.locale.labels](guides/localization.md#creating-a-custom-locale).

## Установка задержек (lag) и опережения (lead) между задачами {#settinglagandleadtimesbetweentasks}

Lag и lead — это специальные значения, используемые для создания сложных отношений между задачами.

Lag — задержка между задачами, связанных зависимостью. Lead — перекрытие между задачами, связанных зависимостью.

Существуют два типа последующих задач:

- задача, которая может начаться до окончания своей предшествующей задачи (задача B начинается до того, как задача A закончится)

Напр., если задать lead равным 1 дню для зависимости, задача B начнется за один день до окончания задачи A;

- задача, которая не может начать до истечения некоторой задержки после завершения её предшественника (задача B начинается через некоторое время после того, как задача A завершилась)

Напр., если задать lag равным 1 дню для зависимости, задача B начнется через один день после окончания задачи A.

Значения lag и lead устанавливаются во внутреннем свойстве связи — **link.lag**:

- lag — любое целое положительное значение,
- lead — отрицательное значение лага.

По умолчанию предполагается, что значение lag для каждой связки равно 0.

### Редактирование значений связи в UI

Gantt не предоставляет встроенного UI для редактирования лага или любых других свойств связи. Однако вы можете реализовать это вручную, следуя рекомендациям из
[соответствующей главы](guides/crud-dependency.md#editing-link-values-from-ui).

**Связанный пример**  [Edit-lag Popup]

## Отключение авто-распределения для конкретных задач {#disabling-auto-scheduling-for-specific-tasks}

Чтобы исключить задачу, ветку проекта или зависимость из планирования, оставив их на диаграмме, используйте [неактивные задачи и связи](guides/inactive-tasks-links.md#how-gantt-determines-activity).

Чтобы отключить авто-распределение для конкретной задачи и сделать её ручной, задайте свойство **auto_scheduling** объекта задачи значением *false*:

~~~js
const task = gantt.getTask(id);
task.auto_scheduling = false;
~~~

Вы также можете запретить авто-распределение конкретной задачи с помощью обработчика [onBeforeTaskAutoSchedule]:

~~~js
gantt.attachEvent("onBeforeTaskAutoSchedule", (task, start, link, predecessor) => {
    return !task.completed;
});
~~~

## Планирование выполненных задач

По умолчанию различий в том, как алгоритм авто-распределения обрабатывает завершённые задачи (задачи с прогрессом 1) и незавершённые задачи, нет.

Опционально можно включить конфигурацию [auto_scheduling.use_progress](api/config/auto_scheduling.md#use_progress), чтобы изменить это поведение:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    use_progress: true
};
 
gantt.init("gantt_here");
~~~

Когда конфигурация включена, завершённые задачи будут исключены из критического пути и авто-распределения.

Подробнее смотрите на [странице API](api/config/auto_scheduling_use_progress.md).

## Обзор API

Список доступных методов и свойств:

- [auto_scheduling](api/config/auto_scheduling.md)
- [project_start](api/config/project_start.md)
- [project_end](api/config/project_end.md)
- [autoSchedule](api/method/autoschedule.md)
- [isUnscheduledTask](api/method/isunscheduledtask.md)
- [findCycles](api/method/findcycles.md)
- [isCircularLink](api/method/iscircularlink.md)
- [getConnectedGroup](api/method/getconnectedgroup.md)
- [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md)

### Активация

Чтобы включить авто-распределение в диаграмме Gantt, установите свойство **enabled** конфигурации **auto_scheduling** в значение *true*:

~~~js
gantt.config.auto_scheduling = {
    enabled: true
};
~~~

### Режим строгой привязки

По умолчанию задачи перераспределяются только в том случае, если новая дата нарушает ограничение. Чтобы всегда перераспределять задачи на максимально раннюю дату, используйте свойство [auto_scheduling.gap_behavior](api/config/auto_scheduling.md#gap_behavior):

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false,
    gap_behavior: "compress"
};
~~~

:::note
Обратите внимание, что в версиях 6.1.0 — 7.1.3 конфигурация работает только тогда, когда включен вариант [auto_scheduling_compatibility](api/config/auto_scheduling_compatibility.md).
:::

### Начальное авто-распределение

Свойство [auto_scheduling.schedule_on_parse](api/config/auto_scheduling.md#schedule_on_parse) задаёт, будет ли Gantt выполнять авто-распределение при загрузке данных. По умолчанию установлено в *true*:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_on_parse: true
};
~~~

### Наследование ограничения проекта

Свойство [auto_scheduling.project_constraint](api/config/auto_scheduling.md#project_constraint) определяет, должны ли задачи без указанного типа ограничения наследовать тип ограничения от родительского проекта:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    project_constraint: true
};
~~~

### Пересчёт расписания проекта

Чтобы пересчитать расписание всего проекта, используйте метод [autoSchedule](api/method/autoschedule.md):

~~~js
gantt.autoSchedule();
~~~

Если нужно пересчитать расписание, начиная с конкретной задачи, передайте её идентификатор как аргумент метода [autoSchedule](api/method/autoschedule.md):

~~~js
gantt.autoSchedule(taskId);
~~~

### Проверка того, что задача не запланирована

Если необходимо проверить, запланирована ли задача, используйте метод [isUnscheduledTask](api/method/isunscheduledtask.md) с объектом задачи в качестве аргумента:

~~~js
const isUnscheduled = gantt.isUnscheduledTask(task);
~~~

### Поиск круговых зависимостей

Чтобы найти все круговые ссылки в диаграмме, воспользуйтесь методом [findCycles](api/method/findcycles.md):

~~~js
gantt.findCycles();
~~~

### Проверка и на циклическую связь

Если нужно проверить, является ли связь циклической, применяйте метод [isCircularLink](api/method/iscircularlink.md):

~~~js
const isCircular = gantt.isCircularLink(link);
~~~

### Получение связанных задач и связей

Чтобы получить список задач и связей, с которыми связана задача, используйте метод [getConnectedGroup](api/method/getconnectedgroup.md):

~~~js
gantt.getConnectedGroup(18);
// => {links:["16", "17", "18"], tasks:[18, 17, 19, 20]}
~~~

## Scheduling API {#scheduling-api}

Используйте [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md) вместе с плагином `auto_scheduling`, чтобы получать расписание в виде данных, просматривать изменения заранее или применять их. Параметр `enabled` управляет автоматическим планированием. Вызывайте методы планирования явно, когда ваше приложение само определяет, когда их запускать.

| Метод | Изменяет диаграмму? | Назначение |
| --- | --- | --- |
| `preview()` | Нет | Предварительный просмотр эффектов планирования для предлагаемых изменений. |
| `analyze()` | Нет | Чтение запаса, критического пути и циклов для принятой диаграммы. |
| `solve()` | Да | Пересчёт так же, как это делает `gantt.autoSchedule()`, с возвратом результата. |
| `apply()` | Да | Запись набора изменений с последующим планированием диаграммы (по выбору). |

Для выравнивания ресурсов, отчётов о загрузке, сравнения вариантов и подбора персонала используйте [провайдер планирования, поддерживающий эти возможности](guides/planning-engine.md).

### Пересчёт и чтение результата

Метод `solve()` возвращает даты, конфликты и циклы. Он возвращает `null`, если запуск отменён или планирование уже выполняется.

~~~js
const result = gantt.ext.autoScheduling.solve({ subtree: { task: 5 } });
if (result) {
    for (const update of result.updates) {
        console.log(update.id, update.start_date, update.end_date);
    }
}
~~~

### Предварительный просмотр изменения {#previewing-a-change}

Опишите свои изменения в виде [набора изменений](api/other/autoscheduling-ext.md#scheduling-changes). Предварительный просмотр сообщает об изменениях расписания, которые следуют из этих правок. Сами входные правки в `updates` как изменения не отображаются.

~~~js
const changes = {
    tasks: { update: [{ id: 5, start_date: new Date(2027, 3, 5) }] },
    links: { add: [{ source: 2, target: 7, type: gantt.config.links.finish_to_start }] }
};
const preview = gantt.ext.autoScheduling.preview(changes, {
    analytics: { criticalPath: true }
});
const newConflicts = preview.conflicts.filter(conflict => conflict.isNew);
~~~

Перед применением изменения проверьте `preview.cycles` и `newConflicts`. Используйте `summary.finishBefore` и `summary.finishAfter`, чтобы показать влияние изменения на завершение проекта. Вызовите `preview(null)`, чтобы увидеть, как текущая диаграмма была бы спланирована без добавления правки.

Предварительный просмотр описывает данные на момент вызова. Запускайте его снова после принятия или отмены правки, перезагрузки данных или изменения календарей либо параметров планирования.

### Чтение запаса и критического пути

Используйте `analyze()`, чтобы изучить текущее принятое расписание. По умолчанию метод рассчитывает и запас, и критический путь. Циклы могут сделать аналитику недоступной.

~~~js
const { analytics } = gantt.ext.autoScheduling.analyze();
if (analytics.status === "available") {
    console.log(analytics.criticalPath?.tasks, analytics.slack);
}
~~~

### Применение набора изменений

Запишите принятый набор изменений с помощью `apply(changes)`. Передайте `{ solve: true }`, чтобы пересчитать расписание после записи. Gantt проверяет входные данные перед записью, использует обычные события обновления и объединяет изменения в один шаг отмены, если включён плагин Undo. Обработчик события может остановить запись. Проверьте `status: "stopped"` и изучите `applied` и `stoppedAt`, прежде чем решать, как действовать дальше.

~~~js
const result = gantt.ext.autoScheduling.apply(changes, { solve: true });
if (result.status === "stopped") {
    console.log(result.stoppedAt, result.applied);
}
~~~

### Предварительный просмотр перетаскивания задачи

Во время перетаскивания `preview()` и `analyze()` читают расписание, существовавшее до начала перетаскивания. Передайте в `preview()` даты и длительность, которые запишет отпускание задачи, вместе с `{ interactive: true }`. Это моделирует поведение пользовательской правки, включая ограничения, применяемые при перемещении. Когда вместе перемещается несколько задач, включите все затронутые задачи. Ограничивайте частоту обновлений или запускайте предварительный просмотр не чаще одного раза за кадр анимации.

### Предварительный просмотр новой связи {#previewing-a-new-link}

Используйте [onLinkDragStart](api/event/onlinkdragstart.md), чтобы подготовить предварительный просмотр, и [onLinkDragMove](api/event/onlinkdragmove.md), чтобы обновлять его при движении указателя. Убедитесь, что у перетаскивания есть целевая задача, определите тип связи по двум флагам концов и проверьте [isLinkAllowed](api/method/islinkallowed.md) перед просмотром кандидата. Полоса задачи может быть допустимой целью, даже если `link_landing_area` равно false.

~~~js
function previewLink(state) {
    const { link_source_id: source, link_target_id: target } = state;
    if (target == null || source === target) return null;

    const types = gantt.config.links;
    const type = state.link_from_start
        ? (state.link_to_start ? types.start_to_start : types.start_to_finish)
        : (state.link_to_start ? types.finish_to_start : types.finish_to_finish);
    const link = { source, target, type };
    if (!gantt.isLinkAllowed(link)) return null;

    return gantt.ext.autoScheduling.preview({ links: { add: [link] } });
}
~~~

Вызывайте эту функцию из обработчика движения с ограничением частоты. Очищайте временный предварительный просмотр в [onLinkDragEnd](api/event/onlinkdragend.md), даже если при отпускании связь не создаётся.

### Проверка сохранения на сервере

В сборке для Node создайте экземпляр Gantt с включённым плагином планирования и загрузите текущий проект. Передайте предлагаемые изменения в `preview()`, чтобы перед сохранением проверить, не появились ли новые конфликты и циклы. Gantt читает проект и возвращает предлагаемый результат, не записывая его.

~~~js
const { Gantt } = require("@dhx/gantt-node");

function validateSave(projectData, changes) {
    const chart = Gantt.getGanttInstance({
        plugins: { auto_scheduling: true },
        config: {
            auto_scheduling: { enabled: true, schedule_on_parse: false },
            work_time: true
        },
        data: projectData
    });
    try {
        const result = chart.ext.autoScheduling.preview(changes);
        return {
            conflicts: result.conflicts.filter(conflict => conflict.isNew),
            cycles: result.cycles.filter(cycle => cycle.isNew)
        };
    } finally {
        chart.destructor();
    }
}
~~~

## Список событий

Ниже приведён список доступных событий:

- [onBeforeAutoSchedule](api/event/onbeforeautoschedule.md)
- [onAfterAutoSchedule](api/event/onafterautoschedule.md)
- [onBeforeTaskAutoSchedule](api/event/onbeforetaskautoschedule.md)
- [onAfterTaskAutoSchedule](api/event/onaftertaskautoschedule.md)
- [onCircularLinkError](api/event/oncircularlinkerror.md)
- [onAutoScheduleCircularLink](api/event/onautoschedulecircularlink.md)
- [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md)
- [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md)

~~~js
// до начала авто-распределения
gantt.attachEvent("onBeforeAutoSchedule", (taskId) => {
    // любая пользовательская логика
    return true;
});

// после завершения авто-распределения
gantt.attachEvent("onAfterAutoSchedule", (taskId, updatedTasks) => {
    // любая пользовательская логика
});

// до перераспределения конкретной задачи
gantt.attachEvent("onBeforeTaskAutoSchedule", (task, start, link, predecessor) => {
    // любая пользовательская логика
    return true;
});

// после перераспределения конкретной задачи
gantt.attachEvent("onAfterTaskAutoSchedule", (task, start, link, predecessor) => {
    // любая пользовательская логика
});

// если обнаружена циклическая ссылка и авто-распределение невозможно
gantt.attachEvent("onCircularLinkError", (link, group) => {
    // любая пользовательская логика
});

// если во время авто-распределения найдены циклические связи
gantt.attachEvent("onAutoScheduleCircularLink", (groups) => {
    // любая пользовательская логика
});
~~~

## Совместимость версий {#version-compatibility}

Когда пользователь перемещает дату задачи мышью или через lightbox, задача автоматически получает один из двух типов ограничений: либо **start no earlier than+%start date%**, либо **finish no later than+%end date%**, в зависимости от выбранной стратегии планирования.

Таким образом задача не будет запланирована на максимально раннюю дату, если позже была задана дата через UI. Это может ввести в заблуждение неподготовленного пользователя, особенно потому что ограничения по умолчанию не отображаются на диаграмме.

Начиная с **v9.1** можно включить отображение ограничений с помощью свойства [auto_scheduling.show_constraints](api/config/auto_scheduling.md#show_constraints). Более старые версии требуют использования метода [addTasklayer](api/method/addtasklayer.md) для добавления ограничений на диаграмму.

[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)

Это поведение отличается от логики авто-распределения Gantt до версии **v6.1** и считается правильным, поскольку так же работает авто-планирование в MS Project.

Если это не то, чего вы хотите, можно вернуться к пред-6.1 авто-распределению, отключив ограничения одним из следующих способов:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false
};
~~~

### Связанный API
- [auto_scheduling](api/config/auto_scheduling.md)

### Журнал изменений
- В v10.1 добавлены [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md) и [разрешение конфликтов ограничений](#resolving-constraint-conflicts).

- в v10.0 движок auto-scheduling был переработан. Публичный API и видимое поведение остались без изменений, за исключением случаев, которые ранее работали некорректно. См. [руководство по миграции](migration.md#auto-scheduling-v2) для полного списка изменений поведения.