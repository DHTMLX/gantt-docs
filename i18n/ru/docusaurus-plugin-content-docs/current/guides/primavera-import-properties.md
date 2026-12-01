---
title: "Свойства для импорта из Primavera P6"
sidebar_label: "Свойства импорта"
---

# Свойства для импорта из Primavera P6

В этой статье перечислены свойства проекта, задач и ресурсов, которые Gantt поддерживает при импорте файлов Primavera P6 (XML и XER), а также ограничения конкретных форматов и свойства, требующие особой обработки.

## Свойства проекта {#project-properties}

Перечисленные ниже свойства поддерживаются при импорте данных уровня проекта из файлов Primavera P6.

<div class="msp-properties">
| | | | |
|---|---|---|---|
| AMText | CriticalSlackLimit | GUID | PreserveMinimumFloatWhenLeveling |
| ActivityIdIncrement | CurrencyDigits | HonorConstraints | PreserveScheduledEarlyAndLateDates |
| ActivityIdIncrementBasedOnSelectedActivity | CurrencySymbol | HyperlinkBase | ProjectCodeValues |
| ActivityIdPrefix | CurrentDate | IgnoreRelationshipsToAndFromOtherProjects | ProjectExternallyEdited |
| ActivityIdSuffix | CustomProperties | InsertedProjectsLikeSummary | ProjectID |
| ActualCost | DataDateAndPlannedStartSetToProjectForecastStart | LevelAllResources | ProjectIsBaseline |
| ActualDuration | DateFormat | LevelResourcesOnlyWithinActivityTotalFloat | ProjectTitle |
| ActualFinish | DateOrder | LevelingPriorities | ProjectWebsiteUrl |
| ActualStart | DateSeparator | LimitNumberOfFloatPathsToCalculate | RelationshipLagCalendar |
| ActualWork | DaysPerMonth | MakeOpenEndedActivitiesCritical | RemoveFileProperties |
| ActualsInSync | DecimalSeparator | MaxPercentToOverallocateResources | ScheduleFrom |
| AdminProject | DefaultCalendarUniqueID | MaximumNumberOfFloatPathsToCalculate | ScheduledFinish |
| AutoAddNewResourcesAndTasks | DefaultDurationIsFixed | MicrosoftProjectServerURL | SchedulingProgressedActivities |
| AutoFilter | DefaultDurationUnits | MinutesPerDay | ShowProjectSummaryTask |
| Autolink | DefaultEndTime | MinutesPerMonth | SplitInProgressTasks |
| BarTextDateFormat | DefaultFixedCostAccrual | MinutesPerWeek | SpreadActualCost |
| BaselineCalendarName | DefaultOvertimeRate | MinutesPerYear | SpreadPercentComplete |
| BaselineCost | DefaultStandardRate | MoveCompletedEndsBack | StartDate |
| BaselineDate | DefaultStartTime | MoveCompletedEndsForward | StartVariance |
| BaselineDuration | DefaultTaskEarnedValueMethod | MoveRemainingStartsBack | StatusDate |
| BaselineFinish | DefaultTaskType | MoveRemainingStartsForward | SymbolPosition |
| BaselineForEarnedValue | DefaultWorkUnits | MultipleCriticalPaths | ThousandsSeparator |
| BaselineProjectUniqueID | DisplayFloatPathsEndingWithActivityUniqueId | MustFinishBy | TimeFormat |
| BaselineWork | Duration | Name | TimeSeparator |
| CalculateFloatBasedOnFinishDateOfEachProject | EditableActualCosts | NewTaskStartIsProjectStart | TotalSlackCalculationType |
| CalculateMultipleFloatPaths | EditingTime | NewTasksAreManual | UniqueID |
| CalculateMultipleFloatPathsUsingTotalFloat | ExportFlag | NewTasksEffortDriven | UpdatingTaskStatusUpdatesResourceStatus |
| ComputeStartToStartLagFromEarlyStart | FileApplication | NewTasksEstimated | UseExpectedFinishDates |
| ConsiderAssignmentsInOtherProjects | FileType | Notes | WbsCodeSeparator |
| ConsiderAssignmentsInOtherProjectsWithPriorityEqualHigherThan | FinishDate | NotesObject | WeekStartDay |
| Cost | FinishVariance | PMText | Work |
| CreationDate | FiscalYearStart | PercentageComplete | Work2 |
| CriticalActivityType | FiscalYearStartMonth | PlannedStart | |
</div>

### Сложные свойства {#complex-properties}

Некоторые свойства содержат собственные вложенные свойства. При импорте файлов с такими свойствами вы получаете объекты вместо простых значений:

- **CustomProperties** - содержит все пользовательские свойства, а также **ProjectCodeValues**.
- **ProjectCodeValues** - включает как заранее подготовленные коды и значения, так и пользовательские; также может использоваться для группировки задач и проектов по категориям. Примеры встроенных кодов: *Business Process*, *Business Segment*, *Capacity Analysis*, *Current Phase*, *Estimated Project Size*, *Financial Rating*, *IT Investment Class*, *Location*, *Priority*, *Product Line*, *Project Manager*, *Project Status*, *Project Type*, *Resource Rating*, *Risk Rating*, *Sponsor*, *Stage-Gate Gate*, *Stage-Gate Stage*, *Strategic Objective*, *Strategic Rating*, *Technology Rating*.

## Свойства задач {#task-properties}

Перечисленные ниже свойства поддерживаются при импорте задач типа Activity из файлов Primavera P6.

<div class="msp-properties">
| | | | |
|---|---|---|---|
| Active | ConstraintType | LongestPath | RemainingEarlyFinish |
| ActivityCodeValues | ConstraintName | Milestone | RemainingEarlyStart |
| ActivityID | Cost | Name | RemainingLateFinish |
| ActivityLevelingPriority | CostVariance | Notes | RemainingLateStart |
| ActivityPercentComplete | CreateDate | NotesObject | RemainingWork |
| ActivityStatus | Critical | OutlineLevel | RemainingWorkLabor |
| ActivityType | Duration | OutlineNumber | RemainingWorkNonLabor |
| ActualCost | DurationType | OverAllocated | ResponsePending |
| ActualDuration | DurationVariance | OvertimeCost | Resume |
| ActualFinish | EarlyFinish | PercentComplete | SecondaryConstraintDate |
| ActualStart | EarlyStart | PercentCompleteType | SecondaryConstraintType |
| ActualWork | EffectiveCalendar | PercentageComplete | SequenceNumber |
| ActualWorkLabor | Expanded | PercentageWorkComplete | Start |
| ActualWorkNonlabor | ExpectedFinish | PhysicalPercentComplete | StartSlack |
| Baseline | ExpenseItems | PlannedCost | StartVariance |
| BaselineCost | Finish | PlannedDuration | Steps |
| BaselineDuration | FinishSlack | PlannedFinish | Successors |
| BaselineFinish | FinishVariance | PlannedStart | Summary |
| BaselineFixedCost | FixedCost | PlannedWork | SuspendDate |
| BaselineStart | FloatPath | PlannedWorkLabor | TaskMode |
| BaselineWork | FloatPathOrder | PlannedWorkNonlabor | TotalSlack |
| CalendarUID | FreeSlack | Predecessors | Type |
| Calendar | GUID | PrimaryConstraint | UID |
| CalendarUniqueID | HasChildTasks | PrimaryResource | UniqueID |
| CanonicalActivityID | ID | PrimaryResourceUniqueID | UpdateNeeded |
| ChildTasks | IgnoreResourceCalendar | Priority | WBS |
| CompleteThrough | LateFinish | Recurring | Work |
| Confirmed | LateStart | RemainingCost | WorkVariance |
| ConstraintDate | LevelingPriority | RemainingDuration | |
</div>

### Свойства, зависящие от формата {#format-specific-properties}

Разные форматы файлов Primavera поддерживают разные наборы свойств. Свойство, доступное в одном формате, может быть недоступно в другом, так как это ограничение самого формата файла. Например, *BaselineCost*, *BaselineDuration*, *BaselineFinish*, *BaselineFixedCost*, *BaselineStart*, *BaselineWork*, *CostVariance* и *DurationVariance* используются в XML-файлах, но отсутствуют в XER-файлах. И наоборот, *FloatPath*, *FloatPathOrder*, *FreeSlack* и *LongestPath* используются в XER-файлах, но отсутствуют в XML-файлах.

### Свойство ConstraintName {#constraintname-property}

*ConstraintName* - это синтетическое свойство, в файлах Primavera его нет. В файлах фактически хранится свойство *ConstraintType*. Модуль экспорта принимает *ConstraintType* как в виде числа, так и в виде строки, но при импорте для обратной совместимости всегда возвращает число. *ConstraintName* позволяет импортировать ограничения, используя понятные человеку значения: если это свойство задано вместо *ConstraintType*, модуль экспорта распознает его и применяет соответствующий тип ограничения.

### Сложные свойства {#complex-properties-1}

Некоторые свойства содержат собственные вложенные свойства. При импорте файлов с такими свойствами вы получаете объекты вместо простых значений:

- **ActivityCodeValues** - включает как заранее подготовленные коды и значения, так и пользовательские.
- **Baseline** - Primavera работает с базовыми планами иначе, чем Gantt и MS Project: у самой задачи базового плана нет. Вместо этого Primavera хранит полный снимок проекта, и его значения служат базовым планом. При импорте все доступные базовые планы берутся из этого снимка и добавляются в проект. Это работает только в XML-файлах, так как только файлы этого формата содержат снимки проектов.
- **ExpenseItems** - сложный объект с множеством свойств, включая два вложенных объекта: **Account** и **Category**. Полный список свойств: *Account*, *AccountUniqueID*, *AccrueType*, *ActualCost*, *ActualUnits*, *AtCompletionCost*, *AutoComputeActuals*, *Category*, *CategoryUniqueID*, *Description*, *DocumentNumber*, *Name*, *PlannedCost*, *PlannedUnits*, *PricePerUnit*, *RemainingCost*, *RemainingUnits*, *UniqueID*, *UnitOfMeasure*, *Vendor*.

  - Объект **Account** содержит следующие свойства: *ID*, *Name*, *Notes*, *NotesObject*, *Parent*, *ParentUniqueID*, *SequenceNumber*, *UniqueID*.

  - Объект **Category** содержит следующие свойства: *Name*, *SequenceNumber*, *UniqueID*.

- **NotesObject** - массив объектов заметок. Каждый объект имеет следующие свойства: *Notes*, *NotesTopic*, *TopicID*, *UniqueID*.
- **Steps** - представляет этапы выполнения задачи, перечисление, которое затем используется в расчётах. Это массив объектов, каждый из которых содержит следующие свойства: *Complete*, *Description*, *Name*, *PercentComplete*, *SequenceNumber*, *UniqueID*, *Weight*.

### WBS-задачи {#wbs-tasks}

В Primavera P6 также есть WBS-задачи (**проекты** в Gantt, **суммарные задачи** в MS Project) с собственным набором свойств, отдельным от свойств обычных задач типа Activity. Тем не менее это поведение Primavera, которое поддерживает Gantt: свойства с совпадающими названиями могут быть заданы как у задач типа Activity, так и у WBS-задач.

## Свойства ресурсов {#resource-properties}

Перечисленные ниже свойства поддерживаются при импорте ресурсов из файлов Primavera P6.

<div class="msp-properties">
| | | | |
|---|---|---|---|
| Active | CostRate | Name | ResourceID |
| ActualCost | CreationDate | Notes | RoleAssignments |
| ActualOvertimeCost | Currency | NotesObject | SequenceNumber |
| ActualOvertimeWork | CurrencyId | OverAllocated | Shift |
| ActualWork | DefaultUnits | OvertimeRate | ShiftUniqueId |
| Availability | EmailAddress | Parent | StandardRate |
| AvailableFrom | Enterprise | ParentResource | Start |
| AvailableTo | ExpensesOnly | ParentResourceUniqueID | TaskAssignments |
| CalculateCostsFromUnits | Finish | PercentWorkComplete | Type |
| Calendar | GUID | PrimaryRole | UniqueID |
| CalendarUniqueID | Generic | PrimaryRoleUniqueId | UnitOfMeasure |
| ChildResources | ID | RemainingCost | Work |
| Code | MaterialLabel | RemainingWork | |
| Cost | MaxUnits | ResourceCodeValues | |
</div>

### Сложные свойства {#complex-properties-2}

Некоторые свойства содержат собственные вложенные свойства. При импорте файлов с такими свойствами вы получаете объекты вместо простых значений:

- **Availability** - массив объектов со следующими свойствами: *Start*, *End*, *Units*.
- **CostRate** - объект со следующими свойствами: *CostPerUse*, *StandardRate*, *OvertimeRate*, *StartDate*, *EndDate*.
- **Currency** - объект, описывающий указанную валюту, со следующими свойствами: *UniqueID*, *CurrencyId*, *Name*, *Symbol*, *ExchangeRate*, *DecimalSymbol*, *NumberOfDecimalPlaces*, *DigitGroupingSymbol*, *PositiveCurrencyFormat*, *NegativeCurrencyFormat*.
- **ResourceCodeValues** - включает как заранее подготовленные коды и значения, так и пользовательские. Примеры встроенных кодов: *PMO_Yes*, *Location*, *Contractor*, *Classification*, *Plant*, *PMO_Deps*, *Department*.
- **RoleAssignments** - содержит роли, которые представляют должности персонала или навыки, необходимые для выполнения проектов. В Gantt нет отдельного массива для ролей, поэтому при импорте все данные о ролях сохраняются в **RoleAssignments**; при экспорте модуль экспорта восстанавливает роли из этого же свойства. Его объекты содержат следующие свойства: *Name*, *Proficiency*, *ResourceID*, *UniqueID*, *Notes*, *SequenceNumber*.
- **Shift** - определяет рабочие часы в течение периода времени, применяемые к конкретным ресурсам. При импорте вы получаете объект со следующими свойствами: *Name*, *UniqueID*, *Periods*.
  - Массив **Periods** включает объекты, которые содержат следующие свойства: *Duration*, *Start*, *UniqueID*.
- **TaskAssignments** - массив объектов, описывающих назначенные задачи, каждый из которых содержит следующие свойства: *task_id*, *start_date*, *end_date*, *uid*, *units*.

**Связанный пример**: [Gantt. Import and export Primavera P6 files with additional project, task and resource properties and entities](https://snippet.dhtmlx.com/z1ewe48v)
