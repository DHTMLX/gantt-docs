---
sidebar_label: ext.autoScheduling
title: ext.autoScheduling object
description: "Просматривает, анализирует и применяет изменения расписания."
---

# ext.autoScheduling

### Description

@short: Просматривает, анализирует и применяет изменения расписания

:::info
Этот API требует Gantt PRO и плагин `auto_scheduling`.
:::

~~~js
gantt.plugins({ auto_scheduling: true });
~~~

## Methods

| Method | Returns | Effect |
| --- | --- | --- |
| `solve(options?: AutoScheduleSolveOptions)` | `AutoScheduleResult \| null` | Пересчитывает расписание и записывает его через тот же поток событий, что и [autoSchedule](api/method/autoschedule.md). |
| `preview(changes?: SchedulingChanges \| null, options?: AutoSchedulePreviewOptions)` | `AutoSchedulePreviewResult` | Моделирует изменение и возвращает его влияние на расписание без записи данных и вызова событий. |
| `analyze(options?: AutoScheduleAnalyzeOptions)` | `AutoScheduleAnalysis` | Считывает резерв времени, критический путь и циклы диаграммы без записи данных и вызова событий. |
| `apply(changes: SchedulingChanges, options?: AutoScheduleApplyOptions)` | `AutoScheduleApplyResult` | Записывает набор изменений через API задач и связей Gantt, с необязательным планированием. |
| `asUserEdit(id: Id, write: () => void)` | `AutoScheduleUserEditResult` | Выполняет синхронное редактирование одной существующей задачи через механизм [разрешения конфликтов ограничений](guides/auto-scheduling.md#resolving-constraint-conflicts). |
| `level(options?: AutoScheduleLevelOptions)` | `AutoScheduleLevelResult \| null` | Записывает выровненное расписание. Требует провайдер с планированием ресурсов. |
| `evaluate(candidates: AutoScheduleCandidate[], options?: AutoScheduleEvaluateOptions)` | `AutoScheduleEvaluation` | Независимо оценивает альтернативные наборы изменений, не записывая их. Требует поддержки оценки кандидатов. |
| `slots(pool: AutoScheduleSkillPool, requirements: AutoScheduleRequirement[])` | `AutoScheduleSlot[]` | Сопоставляет требования задач к персоналу с подходящими ресурсами и существующими назначениями. Требует поддержки подбора персонала. |
| `suggestAssignments(slots: AutoScheduleSlot[], options?: AutoScheduleSuggestOptions)` | `AutoScheduleSuggestion` | Предлагает набор изменений для слотов персонала без его записи. Требует поддержки подбора персонала. |

`Id` - это строка или число. Параметры планирования ресурсов и требования к провайдеру описаны в статье [PlanningEngine](guides/planning-engine.md).

## Scheduling changes {#scheduling-changes}

Набор изменений содержит необязательные разделы `tasks`, `links` и `assignments`. В каждом разделе есть необязательные массивы `add`, `update` и `remove`.

| Section | Add and update | Remove |
| --- | --- | --- |
| `tasks` | Запись с `id` и полями задачи для записи. При добавлении укажите `start_date` и либо `duration`, либо `end_date`. Обновления могут менять даты, длительность, ограничения, признак автоматического планирования задачи и поля выравнивания. Текст задачи `text` можно записать с помощью `apply()`. | Идентификаторы задач. Удаление суммарной задачи удаляет её поддерево и связанные связи. |
| `links` | Новой связи нужны `source` и `target`. Также можно указать `id`, `type` и `lag`. Для обновления нужен `id`, можно изменить концы связи, тип или запаздывание. Если при добавлении тип не указан, по умолчанию используется конец-начало. | Идентификаторы связей. |
| `assignments` | Для добавления нужны `task_id` и `resource_id`. Для обновления нужен `id`. См. [параметры планирования ресурсов](guides/planning-engine.md#resource-scheduling). | Идентификаторы назначений. |

При добавлении задачи можно указать `parent`, `type`, `calendar_id` и `progress`. Обновления задач не могут менять `parent` или `unscheduled`. Для каждой новой задачи используйте уникальный идентификатор. Gantt генерирует идентификаторы для добавляемых связей и назначений, у которых он не указан. Идентификаторы в предпросмотре временные. Чтобы определить сохранённые записи, используйте идентификаторы, возвращённые `apply()`.

## Options

- `solve()` принимает `subtree: { task, inclusive? }`. Опустите `inclusive`, чтобы включить саму указанную задачу.
- `preview()` принимает тот же выбор поддерева и может включать `interactive: true` для моделирования пользовательского редактирования или `analytics: { slack?, criticalPath? }` для расчёта аналитики предлагаемого расписания. Опустите набор изменений или передайте `null`, чтобы просмотреть планирование текущей диаграммы.
- `analyze()` принимает ту же опцию `analytics`. По умолчанию он рассчитывает и резерв времени, и критический путь для принятой диаграммы.
- `apply()` принимает `solve: true` или объект опций solve, чтобы запланировать расписание после записи. Используйте `level: true` или объект опций выравнивания, чтобы выровнять расписание после записи. Выберите либо `solve`, либо `level`. Если не указано ни то, ни другое, набор изменений записывается без запуска планировщика.
- `apply(changes, { interactive: true })` принимает только обновления задач и планирует их как пользовательское редактирование. Его нельзя сочетать с `solve` или `level`. Для пользовательской формы, которая сама вызывает `updateTask()`, используйте [asUserEdit](guides/auto-scheduling.md#saving-a-custom-form).

С провайдером, поддерживающим ресурсы, `solve()`, `preview()` и `analyze()` могут возвращать `overallocations`. `preview()` также принимает `level` и `profile`. Предпросмотр выравнивания применяется ко всей диаграмме и не может сочетаться с `subtree`. См. [PlanningEngine](guides/planning-engine.md#resource-scheduling).

## Results

`AutoScheduleResult` содержит `updates` в порядке планирования, `conflicts`, `cycles` и `converged`. Цикл определяет затронутые идентификаторы задач и связей в `tasks` и `links`. Пока в плане есть цикл, планировщик не записывает даты. `solve()` и `level()` возвращают `null`, если `onBeforeAutoSchedule` отменяет выполнение или запуск планирования уже идёт.

Каждое обновление содержит `id`, `kind` (`"task"`, `"summary"` или `"milestone"`), `start_date`, `end_date`, `constraint` и `reason`. Значение `kind` в `reason` может быть `"asap"`, `"alap"`, `"constraint"`, `"preferred"`, `"summary-translation"` или `"leveling"`. При необходимости оно указывает определяющую связь или суммарную задачу. Даты суммарной задачи описывают интервал, который Gantt выводит из дочерних задач. Обновления выравнивания также могут содержать `leveling_delay` и `pauses`.

Конфликт имеет вид `kind: "constraint-violation"` с полями `task`, `constraint`, `violation`, `required`, `actual` и необязательным `links`, либо `kind: "calendar-non-working"` с полями `task`, `proposed` и `snapped`. Вариант с календарём может возникать при включённом [strict_calendar](api/config/auto_scheduling.md#strict_calendar). Конфликты могут сообщаться для расписания, которое записывает Gantt.

`AutoSchedulePreviewResult` дополнительно содержит:

- Флаг `isNew` для каждого конфликта и цикла. Он определяет находки, которых нет в базовом плане текущей диаграммы.
- `summary.tasksAffected`, число обновлений задач и вех, а также `summary.finishBefore` и `summary.finishAfter`, то есть самое позднее окончание задачи до и после предпросмотра. Для диаграммы без задач окончание равно `null`.
- `analytics`, `profile` и `rounds`, если они запрошены соответствующими опциями предпросмотра.

`AutoScheduleAnalysis` содержит `cycles` и `analytics`. Аналитика может содержать `criticalPath: { tasks, links? }` и `slack: [{ task, total, free }]`. Резерв времени использует [duration_unit](api/config/duration_unit.md). Провайдеры могут не возвращать идентификаторы критических связей. Если циклы не позволяют выполнить анализ, `analytics.status` равен `"invalid"`, а поля пути и резерва времени отсутствуют.

`AutoScheduleApplyResult` сообщает, что произошло после проверки набора изменений в Gantt:

- `status: "applied"` означает, что все записи выполнены успешно. Если планирование запрашивалось, `scheduled` содержит результат последующего запуска планирования или выравнивания.
- `status: "stopped"` означает, что запись отменило событие задачи или связи. `stoppedAt` определяет его `section`, `action` и `id`. Предыдущие записи остаются, а Gantt пропускает последующие записи и планирование.
- `applied` фиксирует записанные изменения, включая сгенерированные идентификаторы. Интерактивное редактирование также может вернуть `resolution`, то есть итоговый выбор или `"pending"`, пока ожидается решение пользователя.

`asUserEdit()` возвращает объект с таким же необязательным `resolution`. Если редактирование возвращает `"pending"`, дождитесь [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md).

Вызов `asUserEdit()`, который меняет только `leveling_delay`, перепланирует задачу так же, как сохранение формы задачи, и сохраняет заданное ограничение задачи. Обычный вызов [updateTask()](api/method/updatetask.md), меняющий `leveling_delay`, задачу не перепланирует. См. [Редактирование задержки в форме задачи](guides/resource-leveling.md#edit-delay-in-task-form).

## Invalid changes and timing

`preview()` отклоняет некорректные изменения, например обновления неизвестных идентификаторов или новую задачу без дат. Предлагаемый цикл зависимостей он сообщает в результате. `apply()` проверяет набор изменений перед записью и отклоняет новый цикл. Он также отклоняет удаление задач, если включён [deleteAfterConfirmation](api/other/dataprocessor.md).

Вызывайте `apply()` или `asUserEdit()` вне активного перетаскивания, пакетного обновления, запуска планирования или другого редактирования с планированием. Для интерактивного редактирования также необходимо, чтобы сначала были приняты все ожидающие решения по конфликтам. Если обработчик выбрасывает ошибку во время записи, ошибка передаётся дальше, а предыдущие записи могут остаться. Если включён плагин Undo, применённые изменения и запрошенное планирование объединяются в один шаг [отмены](guides/undo-ext.md).

## Related guides

- [Автоматическое планирование](guides/auto-scheduling.md#scheduling-api)
- [PlanningEngine](guides/planning-engine.md)
- [Выравнивание ресурсов и приостановленные задачи](guides/resource-leveling.md)

### Change log

- Добавлено в v10.1.
