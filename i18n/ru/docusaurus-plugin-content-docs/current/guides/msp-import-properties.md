---
title: "Свойства для импорта из MS Project"
sidebar_label: "Свойства импорта"
---

# Свойства для импорта из MS Project

В этой статье перечислены свойства проекта, задач и ресурсов, которые Gantt поддерживает при импорте файлов MS Project (MPP и XML), а также ограничения конкретных форматов и свойства, требующие особой обработки.

## Свойства проекта {#project-properties}

Перечисленные ниже свойства поддерживаются при импорте данных уровня проекта из файлов MS Project.

<div class="msp-properties">
| | | | |
|---|---|---|---|
| ActualsInSync | DaysPerMonth | InsertedProjectsLikeSummary | RemoveFileProperties |
| AdminProject | DefaultFinishTime | LastSaved | Revision |
| Author | DefaultFixedCostAccrual | Manager | ScheduleFromStart |
| AutoAddNewResourcesAndTasks | DefaultOvertimeRate | MicrosoftProjectServerURL | SplitsInProgressTasks |
| Autolink | DefaultStandardRate | MinutesPerDay | SpreadActualCost |
| BaselineForEarnedValue | DefaultStartTime | MinutesPerWeek | SpreadPercentComplete |
| CalendarUID | DefaultTaskEVMethod | MoveCompletedEndsBack | StartDate |
| Category | DefaultTaskType | MoveCompletedEndsForward | StatusDate |
| Company | DurationFormat | MoveRemainingStartsBack | Subject |
| CreationDate | EarnedValueMethod | MoveRemainingStartsForward | TaskUpdatesResource |
| CriticalSlackLimit | EditableActualCosts | MultipleCriticalPaths | Title |
| CurrencyCode | ExtendedCreationDate | Name | UID |
| CurrencyDigits | FinishDate | NewTasksEffortDriven | WeekStartDay |
| CurrencySymbol | FiscalYearStart | NewTasksEstimated | WorkFormat |
| CurrencySymbolPosition | FYStartDate | NewTaskStartDate | |
| CurrentDate | HonorConstraints | ProjectExternallyEdited | |
</div>

## Свойства задач {#task-properties}

Перечисленные ниже свойства поддерживаются при импорте задач из файлов MS Project.

<div class="msp-properties">
| | | | |
|---|---|---|---|
| Active | DurationFormat | LevelingDelay | RemainingOvertimeWork |
| ActualCost | DurationText | LevelingDelayFormat | RemainingWork |
| ActualDuration | EarlyFinish | LinkedFields | ResponsePending |
| ActualFinish | EarlyStart | Manual | Resume |
| ActualOvertimeCost | EarnedValueMethod | ManualDuration | ResumeValid |
| ActualOvertimeWork | EffortDriven | Marked | Rollup |
| ActualStart | Estimated | Milestone | SPI |
| ActualWork | Finish | Name | Start |
| ACWP | FinishSlack | Notes | StartSlack |
| Baseline | FinishText | Objects | StartText |
| BCWP | FinishVariance | OutlineLevel | StartVariance |
| BCWS | FixedCost | OutlineNumber | Stop |
| CalendarUID | FixedCostAccrual | OverAllocated | SubprojectName |
| CompleteThrough | FreeSlack | OvertimeCost | SubprojectReadOnly |
| ConstraintDate | GUID | OvertimeWork | Successors |
| ConstraintType | HideBar | PercentComplete | Summary |
| Contact | Hyperlink | PercentWorkComplete | SV |
| Cost | HyperlinkAddress | PhysicalPercentComplete | SVPercent (внутреннее свойство MSP, которое не добавляется в файлы) |
| CostVariance | HyperlinkSubAddress | Placeholder | SV% (внутреннее свойство MSP, которое не добавляется в файлы) |
| CPI | ID (не включайте его, если он не совпадает с ID задачи) | Predecessors | TaskMode |
| CreateDate | IgnoreResourceCalendar | Project | TotalSlack |
| Critical | Indicators | Publish | Type |
| CV | IsPublished | Priority | UID |
| CVPercent (внутреннее свойство MSP, которое не добавляется в файлы) | IsSubproject | Recurring | UpdateNeeded |
| CV%  (внутреннее свойство MSP, которое не добавляется в файлы)| LateFinish | RegularWork | WBS |
| Deadline | LateStart | RemainingCost | Work |
| Duration | LevelAssignments | RemainingDuration | WorkVariance |
| DurationVariance | LevelingCanSplit | RemainingOvertimeCost | |
</div>


Также поддерживаются следующие свойства задач:

<div class="msp-ext-properties">
| Text | Number | Flag | Cost | Date | Start | Finish | Duration | OutlineCode |
|:---|:---|:---|:---|:---|:---|:---|:---|:---|
| Text1 | Number1 | Flag1 | Cost1 | Date1 | Start1 | Finish1 | Duration1 | OutlineCode1 |
| Text2 | Number2 | Flag2 | Cost2 | Date2 | Start2 | Finish2 | Duration2 | OutlineCode2 |
| Text3 | Number3 | Flag3 | Cost3 | Date3 | Start3 | Finish3 | Duration3 | OutlineCode3 |
| Text4 | Number4 | Flag4 | Cost4 | Date4 | Start4 | Finish4 | Duration4 | OutlineCode4 |
| Text5 | Number5 | Flag5 | Cost5 | Date5 | Start5 | Finish5 | Duration5 | OutlineCode5 |
| Text6 | Number6 | Flag6 | Cost6 | Date6 | Start6 | Finish6 | Duration6 | OutlineCode6 |
| Text7 | Number7 | Flag7 | Cost7 | Date7 | Start7 | Finish7 | Duration7 | OutlineCode7 |
| Text8 | Number8 | Flag8 | Cost8 | Date8 | Start8 | Finish8 | Duration8 | OutlineCode8 |
| Text9 | Number9 | Flag9 | Cost9 | Date9 | Start9 | Finish9 | Duration9 | OutlineCode9 |
| Text10 | Number10 | Flag10 | Cost10 | Date10 | Start10 | Finish10 | Duration10 | OutlineCode10 |
| Text11 | Number11 | Flag11 | | | | | | |
| Text12 | Number12 | Flag12 | | | | | | |
| Text13 | Number13 | Flag13 | | | | | | |
| Text14 | Number14 | Flag14 | | | | | | |
| Text15 | Number15 | Flag15 | | | | | | |
| Text16 | Number16 | Flag16 | | | | | | |
| Text17 | Number17 | Flag17 | | | | | | |
| Text18 | Number18 | Flag18 | | | | | | |
| Text19 | Number19 | Flag19 | | | | | | |
| Text20 | Number20 | Flag20 | | | | | | |
| Text21 | | | | | | | | |
| Text22 | | | | | | | | |
| Text23 | | | | | | | | |
| Text24 | | | | | | | | |
| Text25 | | | | | | | | |
| Text26 | | | | | | | | |
| Text27 | | | | | | | | |
| Text28 | | | | | | | | |
| Text29 | | | | | | | | |
| Text30 | | | | | | | | |
</div>

### Свойства, зависящие от формата {#format-specific-properties}

Обратите внимание, что некоторые свойства доступны только из MPP-файлов, так как эти свойства не сохраняются в XML-файлах.
Таким образом, если вы сохраните MPP-файл в формате XML, а затем откроете его в MS Project, указанные свойства также не будут присутствовать. Например, все свойства OutlineCode работают следующим образом: несмотря на возможность выбора значений из списка, значения, сохранённые в MPP-файле, будут пустыми в XML-файле.

Некоторые свойства рассчитываются на основе других свойств, например CV% и SV%, поэтому в файлах этих значений нет. Чтобы было удобнее, мы добавили вычисления на стороне экспортного модуля. Именно поэтому при импорте XML-файлов упомянутые свойства будут иметь значения, но они могут отличаться от результата экспорта файлов и их открытия в MS Project.

### Свойство ConstraintName {#constraintname-property}

*ConstraintName* - это синтетическое свойство, в файлах MS Project его нет. В файлах фактически хранится свойство *ConstraintType*. Модуль экспорта принимает *ConstraintType* как в виде числа, так и в виде строки, но при импорте для обратной совместимости всегда возвращает число. *ConstraintName* позволяет импортировать ограничения, используя понятные человеку значения: если это свойство задано вместо *ConstraintType*, модуль экспорта распознает его и применяет соответствующий тип ограничения.

## Свойства ресурсов {#resource-properties}

Перечисленные ниже свойства поддерживаются при импорте ресурсов из файлов MS Project.

<div class="msp-properties">
| | | | |
|---|---|---|---|
| AccrueAt | Baseline6BudgetWork | CostRateE | OvertimeWork |
| Active | Baseline6Cost | CostVariance | ParentFile |
| ActiveDirectoryGUID | Baseline6Work | Created | ParentResource |
| ActualCost | Baseline7BudgetCost | CreationDate | ParentResourceUniqueID |
| ActualOvertimeCost | Baseline7BudgetWork | CurrentAvailabilityTableEntry | Peak |
| ActualOvertimeWork | Baseline7Cost | CV | PeakUnits |
| ActualOvertimeWorkProtected | Baseline7Work | DefaultUnits | PercentWorkComplete |
| ActualWork | Baseline8BudgetCost | Description | PerDay |
| ActualWorkProtected | Baseline8BudgetWork | EmailAddress | PeriodDur |
| ACWP | Baseline8Cost | Enterprise | Phone |
| Availability | Baseline8Work | ExpensesOnly | Phonetics |
| AvailableFrom | Baseline9BudgetCost | Finish | Pool |
| AvailableTo | Baseline9BudgetWork | Generic | Priority |
| BaseCalendar | Baseline9Cost | Group | Rate |
| Baseline10BudgetCost | Baseline9Work | GUID | RegularWork |
| Baseline10BudgetWork | BaselineBudgetCost | Hyperlink | RemainingCost |
| Baseline10Cost | BaselineBudgetWork | HyperlinkAddress | RemainingOvertimeCost |
| Baseline10Work | BaselineCost | HyperlinkData | RemainingOvertimeWork |
| Baseline1BudgetCost | BaselineWork | HyperlinkScreenTip | RemainingWork |
| Baseline1BudgetWork | BCWP | HyperlinkSubAddress | ResourceID |
| Baseline1Cost | BCWS | ID | Role |
| Baseline1Work | BookingType | Initials | SequenceNumber |
| Baseline2BudgetCost | Budget | IsNull | StandardRate |
| Baseline2BudgetWork | BudgetCost | LinkedFields | StandardRateUnits |
| Baseline2Cost | BudgetWork | Location | Start |
| Baseline2Work | CalculateCostsFromUnits | LocationUniqueID | SubprojectResourceUniqueID |
| Baseline3BudgetCost | Calendar | MaterialLabel | SubprojectUniqueResourceID |
| Baseline3BudgetWork | CalendarGUID | MaxUnits | SupplyReference |
| Baseline3Cost | CalendarUniqueID | ModifyOnIntegrate | SV |
| Baseline3Work | CanLevel | Name | TaskAssignments |
| Baseline4BudgetCost | ChildResources | Notes | Type |
| Baseline4BudgetWork | Code | NotesObject | UniqueID |
| Baseline4Cost | Cost | NtAccount | Unit |
| Baseline4Work | CostCenter | Null | UnitOfMeasure |
| Baseline5BudgetCost | CostPerUse | Objects | UnitofMeasureUniqueID |
| Baseline5BudgetWork | CostRateA | OverAllocated | Work |
| Baseline5Cost | CostRateB | OvertimeCost | Workgroup |
| Baseline5Work | CostRateC | OvertimeRate | WorkVariance |
| Baseline6BudgetCost | CostRateD | OvertimeRateUnits | |
</div>

### Свойства, зависящие от формата {#format-specific-properties-1}

Некоторые свойства можно получить только из MPP-файлов, в то время как другие - только из XML-файлов.

Некоторые свойства рассчитываются на основе других свойств, поэтому если некоторые из необходимых свойств не указаны при импорте, они будут иметь другие значения.

### Сложные свойства {#complex-properties}

Некоторые свойства содержат собственные вложенные свойства. При импорте файлов с такими свойствами вы получаете объекты вместо простых значений:

- **Availability** - массив объектов со следующими свойствами: *Start*, *End*, *Units*.
- От **CostRateA** до **CostRateE** - MS Project поддерживает до пяти таблиц ставок на ресурс. Каждая из них представляет собой объект со следующими свойствами: *CostPerUse*, *StandardRate*, *OvertimeRate*, *StartDate*, *EndDate*.
- **TaskAssignments** - массив объектов, описывающих назначенные задачи, каждый из которых содержит следующие свойства: *task_id*, *start_date*, *end_date*, *uid*, *units*.

Также поддерживаются следующие свойства ресурсов:

<div class="msp-ext-properties">

| Text | Number | Flag | Cost | Date | Start | Finish | Duration | OutlineCode | OutlineCodeIndex |
|---|---|---|---|---|---|---|---|---|---|
| Text1 | Number1 | Flag1 | Cost1 | Date1 | Start1 | Finish1 | Duration1 | OutlineCode1 | OutlineCode1Index |
| Text2 | Number2 | Flag2 | Cost2 | Date2 | Start2 | Finish2 | Duration2 | OutlineCode2 | OutlineCode2Index |
| Text3 | Number3 | Flag3 | Cost3 | Date3 | Start3 | Finish3 | Duration3 | OutlineCode3 | OutlineCode3Index |
| Text4 | Number4 | Flag4 | Cost4 | Date4 | Start4 | Finish4 | Duration4 | OutlineCode4 | OutlineCode4Index |
| Text5 | Number5 | Flag5 | Cost5 | Date5 | Start5 | Finish5 | Duration5 | OutlineCode5 | OutlineCode5Index |
| Text6 | Number6 | Flag6 | Cost6 | Date6 | Start6 | Finish6 | Duration6 | OutlineCode6 | OutlineCode6Index |
| Text7 | Number7 | Flag7 | Cost7 | Date7 | Start7 | Finish7 | Duration7 | OutlineCode7 | OutlineCode7Index |
| Text8 | Number8 | Flag8 | Cost8 | Date8 | Start8 | Finish8 | Duration8 | OutlineCode8 | OutlineCode8Index |
| Text9 | Number9 | Flag9 | Cost9 | Date9 | Start9 | Finish9 | Duration9 | OutlineCode9 | OutlineCode9Index |
| Text10 | Number10 | Flag10 | Cost10 | Date10 | Start10 | Finish10 | Duration10 | OutlineCode10 | OutlineCode10Index |
| Text11 | Number11 | Flag11 | | | | | | | |
| Text12 | Number12 | Flag12 | | | | | | | |
| Text13 | Number13 | Flag13 | | | | | | | |
| Text14 | Number14 | Flag14 | | | | | | | |
| Text15 | Number15 | Flag15 | | | | | | | |
| Text16 | Number16 | Flag16 | | | | | | | |
| Text17 | Number17 | Flag17 | | | | | | | |
| Text18 | Number18 | Flag18 | | | | | | | |
| Text19 | Number19 | Flag19 | | | | | | | |
| Text20 | Number20 | Flag20 | | | | | | | |
| Text21 | | | | | | | | | |
| Text22 | | | | | | | | | |
| Text23 | | | | | | | | | |
| Text24 | | | | | | | | | |
| Text25 | | | | | | | | | |
| Text26 | | | | | | | | | |
| Text27 | | | | | | | | | |
| Text28 | | | | | | | | | |
| Text29 | | | | | | | | | |
| Text30 | | | | | | | | | |

</div>

**Связанный пример**: [Gantt. Import and export MSP files with additional and extended task and resource properties](https://snippet.dhtmlx.com/rveo6ukz)