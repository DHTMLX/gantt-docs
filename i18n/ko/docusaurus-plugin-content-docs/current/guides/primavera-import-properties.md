---
title: "Primavera P6에서 가져오기 위한 속성"
sidebar_label: "가져오기 속성"
---

# Primavera P6에서 가져오기 위한 속성 {#properties-for-importing-from-primavera-p6}

이 문서에서는 Primavera P6 파일(XML 및 XER)을 가져올 때 Gantt가 지원하는 프로젝트, 작업, 자원 속성과 함께 형식별 제한 사항 및 특별한 처리가 필요한 속성을 설명합니다.

## 프로젝트 속성 {#project-properties}

아래 속성은 Primavera P6 파일에서 프로젝트 수준 데이터를 가져올 때 지원됩니다.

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

### 복합 속성 {#complex-properties}

일부 속성에는 자체 중첩 속성이 포함되어 있습니다. 이러한 속성이 있는 파일을 가져오면 단순 값 대신 객체를 받게 됩니다:

- **CustomProperties** - 모든 사용자 정의 속성과 **ProjectCodeValues**를 포함합니다.
- **ProjectCodeValues** - 미리 준비된 코드와 값, 그리고 사용자 정의 코드와 값을 모두 포함하며, 작업과 프로젝트를 범주별로 그룹화하는 데에도 사용할 수 있습니다. 기본 제공 코드의 예: *Business Process*, *Business Segment*, *Capacity Analysis*, *Current Phase*, *Estimated Project Size*, *Financial Rating*, *IT Investment Class*, *Location*, *Priority*, *Product Line*, *Project Manager*, *Project Status*, *Project Type*, *Resource Rating*, *Risk Rating*, *Sponsor*, *Stage-Gate Gate*, *Stage-Gate Stage*, *Strategic Objective*, *Strategic Rating*, *Technology Rating*.

## 작업 속성 {#task-properties}

아래 속성은 Primavera P6 파일에서 Activity 작업을 가져올 때 지원됩니다.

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

### 형식별 속성 {#format-specific-properties}

Primavera 파일 형식마다 지원하는 속성 집합이 다릅니다. 이는 파일 형식 자체의 제한이므로, 한 형식에서 사용할 수 있는 속성이 다른 형식에서도 사용 가능하다고 보장되지 않습니다. 예를 들어 *BaselineCost*, *BaselineDuration*, *BaselineFinish*, *BaselineFixedCost*, *BaselineStart*, *BaselineWork*, *CostVariance*, *DurationVariance*는 XML 파일에서 사용되지만 XER 파일에는 없습니다. 반대로 *FloatPath*, *FloatPathOrder*, *FreeSlack*, *LongestPath*는 XER 파일에서 사용되지만 XML 파일에는 없습니다.

### ConstraintName 속성 {#constraintname-property}

*ConstraintName*은 합성 속성으로, Primavera 파일에는 존재하지 않습니다. 파일에 실제로 저장되는 속성은 *ConstraintType*입니다. 내보내기 모듈은 *ConstraintType*을 숫자 또는 문자열로 받지만, 가져올 때는 하위 호환성을 위해 항상 숫자를 반환합니다. *ConstraintName*을 사용하면 사람이 이해하기 쉬운 값으로 제약 조건을 가져올 수 있습니다. *ConstraintType* 대신 *ConstraintName*이 설정되어 있으면 내보내기 모듈이 이를 인식하여 해당하는 제약 조건 유형을 적용합니다.

### 복합 속성 {#complex-properties-1}

일부 속성에는 자체 중첩 속성이 포함되어 있습니다. 이러한 속성이 있는 파일을 가져오면 단순 값 대신 객체를 받게 됩니다:

- **ActivityCodeValues** - 미리 준비된 코드와 값, 그리고 사용자 정의 코드와 값을 모두 포함합니다.
- **Baseline** - Primavera는 Gantt 및 MS Project와 기준선을 다르게 처리합니다. 작업 자체에는 기준선이 없습니다. 대신 Primavera는 프로젝트의 전체 스냅샷을 보관하며, 그 값이 기준선 역할을 합니다. 가져올 때는 이 스냅샷에서 사용 가능한 모든 기준선을 가져와 프로젝트에 추가합니다. 프로젝트 스냅샷은 XML 형식의 파일에만 포함되므로 이 기능은 XML 파일에서만 작동합니다.
- **ExpenseItems** - 두 개의 중첩 객체 **Account**와 **Category**를 포함해 많은 속성을 가진 복합 객체입니다. 전체 속성 목록: *Account*, *AccountUniqueID*, *AccrueType*, *ActualCost*, *ActualUnits*, *AtCompletionCost*, *AutoComputeActuals*, *Category*, *CategoryUniqueID*, *Description*, *DocumentNumber*, *Name*, *PlannedCost*, *PlannedUnits*, *PricePerUnit*, *RemainingCost*, *RemainingUnits*, *UniqueID*, *UnitOfMeasure*, *Vendor*.

  - **Account** 객체는 다음 속성을 포함합니다: *ID*, *Name*, *Notes*, *NotesObject*, *Parent*, *ParentUniqueID*, *SequenceNumber*, *UniqueID*.

  - **Category** 객체는 다음 속성을 포함합니다: *Name*, *SequenceNumber*, *UniqueID*.

- **NotesObject** - 메모 객체의 배열입니다. 각 객체는 다음 속성을 가집니다: *Notes*, *NotesTopic*, *TopicID*, *UniqueID*.
- **Steps** - 작업 실행 단계를 나타내며, 이후 계산에 사용되는 열거형입니다. 객체의 배열이며 각 객체는 다음 속성을 포함합니다: *Complete*, *Description*, *Name*, *PercentComplete*, *SequenceNumber*, *UniqueID*, *Weight*.

### WBS 작업 {#wbs-tasks}

Primavera P6에는 WBS 작업(Gantt의 **프로젝트**, MS Project의 **요약 작업**)도 있으며, 일반 Activity 작업과는 별도의 고유한 속성 집합을 가집니다. 이는 Gantt가 지원하는 Primavera의 동작이며, 이름이 같은 속성은 Activity 작업과 WBS 작업 모두에 정의할 수 있습니다.

## 자원 속성 {#resource-properties}

아래 속성은 Primavera P6 파일에서 자원을 가져올 때 지원됩니다.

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

### 복합 속성 {#complex-properties-2}

일부 속성에는 자체 중첩 속성이 포함되어 있습니다. 이러한 속성이 있는 파일을 가져오면 단순 값 대신 객체를 받게 됩니다:

- **Availability** - 다음 속성을 가진 객체의 배열: *Start*, *End*, *Units*.
- **CostRate** - 다음 속성을 가진 객체: *CostPerUse*, *StandardRate*, *OvertimeRate*, *StartDate*, *EndDate*.
- **Currency** - 지정된 통화를 나타내는 객체이며, 다음 속성을 가집니다: *UniqueID*, *CurrencyId*, *Name*, *Symbol*, *ExchangeRate*, *DecimalSymbol*, *NumberOfDecimalPlaces*, *DigitGroupingSymbol*, *PositiveCurrencyFormat*, *NegativeCurrencyFormat*.
- **ResourceCodeValues** - 미리 준비된 코드와 값, 그리고 사용자 정의 코드와 값을 모두 포함합니다. 기본 제공 코드의 예: *PMO_Yes*, *Location*, *Contractor*, *Classification*, *Plant*, *PMO_Deps*, *Department*.
- **RoleAssignments** - 프로젝트 수행에 필요한 인력의 직책이나 기술을 나타내는 역할을 포함합니다. Gantt에는 역할을 위한 별도 배열이 없으므로 가져올 때 모든 역할 데이터가 **RoleAssignments**에 저장되며, 내보낼 때 내보내기 모듈이 이 속성에서 역할을 다시 구성합니다. 이 객체는 다음 속성을 포함합니다: *Name*, *Proficiency*, *ResourceID*, *UniqueID*, *Notes*, *SequenceNumber*.
- **Shift** - 특정 자원에 적용되는, 일정 기간에 걸친 근무 시간을 정의합니다. 가져오면 다음 속성을 가진 객체를 받게 됩니다: *Name*, *UniqueID*, *Periods*.
  - **Periods** 배열에는 다음 속성을 포함하는 객체가 들어 있습니다: *Duration*, *Start*, *UniqueID*.
- **TaskAssignments** - 할당된 작업을 나타내는 객체의 배열이며, 각 객체는 다음 속성을 포함합니다: *task_id*, *start_date*, *end_date*, *uid*, *units*.

**관련 샘플**: [Gantt. Import and export Primavera P6 files with additional project, task and resource properties and entities](https://snippet.dhtmlx.com/z1ewe48v)
