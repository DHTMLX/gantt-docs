---
title: "从 Primavera P6 导入的属性"
sidebar_label: "导入属性"
---

# 从 Primavera P6 导入的属性

本文列出了 Gantt 在导入 Primavera P6 文件（XML 和 XER）时支持的项目、任务和资源属性，以及特定格式的限制和需要特殊处理的属性。

## 项目属性 {#project-properties}

以下属性在从 Primavera P6 文件导入项目级数据时受支持。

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

### 复杂属性 {#complex-properties}

某些属性包含自身的嵌套属性。导入包含此类属性的文件时，将得到对象而不是普通值：

- **CustomProperties** - 包含所有自定义属性以及 **ProjectCodeValues**。
- **ProjectCodeValues** - 包含预先准备的代码和值以及自定义的代码和值；还可用于按类别对任务和项目进行分组。内置代码示例：*Business Process*、*Business Segment*、*Capacity Analysis*、*Current Phase*、*Estimated Project Size*、*Financial Rating*、*IT Investment Class*、*Location*、*Priority*、*Product Line*、*Project Manager*、*Project Status*、*Project Type*、*Resource Rating*、*Risk Rating*、*Sponsor*、*Stage-Gate Gate*、*Stage-Gate Stage*、*Strategic Objective*、*Strategic Rating*、*Technology Rating*。

## 任务属性 {#task-properties}

以下属性在从 Primavera P6 文件导入 Activity 任务时受支持。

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

### 特定格式的属性 {#format-specific-properties}

不同的 Primavera 文件格式支持不同的属性集。在一种格式中可用的属性不一定在另一种格式中可用，这是文件格式本身的限制。例如，*BaselineCost*、*BaselineDuration*、*BaselineFinish*、*BaselineFixedCost*、*BaselineStart*、*BaselineWork*、*CostVariance* 和 *DurationVariance* 用于 XML 文件，但在 XER 文件中不存在。相反，*FloatPath*、*FloatPathOrder*、*FreeSlack* 和 *LongestPath* 用于 XER 文件，但在 XML 文件中不存在。

### ConstraintName 属性 {#constraintname-property}

*ConstraintName* 是一个合成属性，它在 Primavera 文件中并不存在。文件中实际存储的属性是 *ConstraintType*。导出模块接受数字或字符串形式的 *ConstraintType*，但为了向后兼容，导入时始终返回数字。*ConstraintName* 允许您使用人类易于理解的值来导入约束：如果设置了它而不是 *ConstraintType*，导出模块会识别它并应用相应的约束类型。

### 复杂属性 {#complex-properties-1}

某些属性包含自身的嵌套属性。导入包含此类属性的文件时，将得到对象而不是普通值：

- **ActivityCodeValues** - 包含预先准备的代码和值以及自定义的代码和值。
- **Baseline** - Primavera 处理基线的方式与 Gantt 和 MS Project 不同：任务本身没有基线。Primavera 保存项目的完整快照，并将其中的值用作基线。导入时，会从该快照中获取所有可用的基线并添加到项目中。这仅适用于 XML 文件，因为只有此格式的文件包含项目快照。
- **ExpenseItems** - 包含许多属性的复杂对象，其中包括两个嵌套对象：**Account** 和 **Category**。完整属性列表：*Account*、*AccountUniqueID*、*AccrueType*、*ActualCost*、*ActualUnits*、*AtCompletionCost*、*AutoComputeActuals*、*Category*、*CategoryUniqueID*、*Description*、*DocumentNumber*、*Name*、*PlannedCost*、*PlannedUnits*、*PricePerUnit*、*RemainingCost*、*RemainingUnits*、*UniqueID*、*UnitOfMeasure*、*Vendor*。

  - **Account** 对象包含以下属性：*ID*、*Name*、*Notes*、*NotesObject*、*Parent*、*ParentUniqueID*、*SequenceNumber*、*UniqueID*。

  - **Category** 对象包含以下属性：*Name*、*SequenceNumber*、*UniqueID*。

- **NotesObject** - 备注对象数组。每个对象包含以下属性：*Notes*、*NotesTopic*、*TopicID*、*UniqueID*。
- **Steps** - 表示任务执行的各个阶段，是后续用于计算的枚举。它是一个对象数组，每个对象包含以下属性：*Complete*、*Description*、*Name*、*PercentComplete*、*SequenceNumber*、*UniqueID*、*Weight*。

### WBS 任务 {#wbs-tasks}

Primavera P6 还包含 WBS 任务（在 Gantt 中为 **projects**，在 MS Project 中为 **Summary Tasks**），它们拥有独立于普通 Activity 任务的属性集。不过，这是 Gantt 支持的 Primavera 行为：名称相同的属性可以同时在 Activity 任务和 WBS 任务上定义。

## 资源属性 {#resource-properties}

以下属性在从 Primavera P6 文件导入资源时受支持。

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

### 复杂属性 {#complex-properties-2}

某些属性包含自身的嵌套属性。导入包含此类属性的文件时，将得到对象而不是普通值：

- **Availability** - 对象数组，包含以下属性：*Start*、*End*、*Units*。
- **CostRate** - 对象，包含以下属性：*CostPerUse*、*StandardRate*、*OvertimeRate*、*StartDate*、*EndDate*。
- **Currency** - 表示指定货币的对象，包含以下属性：*UniqueID*、*CurrencyId*、*Name*、*Symbol*、*ExchangeRate*、*DecimalSymbol*、*NumberOfDecimalPlaces*、*DigitGroupingSymbol*、*PositiveCurrencyFormat*、*NegativeCurrencyFormat*。
- **ResourceCodeValues** - 包含预先准备的代码和值以及自定义的代码和值。内置代码示例：*PMO_Yes*、*Location*、*Contractor*、*Classification*、*Plant*、*PMO_Deps*、*Department*。
- **RoleAssignments** - 包含表示人员职位或执行项目所需技能的角色。Gantt 没有独立的角色数组，因此导入时所有角色数据都存储在 **RoleAssignments** 中；导出时，导出模块会根据同一属性重建角色。其对象包含以下属性：*Name*、*Proficiency*、*ResourceID*、*UniqueID*、*Notes*、*SequenceNumber*。
- **Shift** - 定义适用于特定资源、跨越一段时间的工作时间。导入时将得到一个包含以下属性的对象：*Name*、*UniqueID*、*Periods*。
  - **Periods** 数组包含具有以下属性的对象：*Duration*、*Start*、*UniqueID*。
- **TaskAssignments** - 表示已分配任务的对象数组，每个对象包含以下属性：*task_id*、*start_date*、*end_date*、*uid*、*units*。

**相关示例**：[Gantt. Import and export Primavera P6 files with additional project, task and resource properties and entities](https://snippet.dhtmlx.com/z1ewe48v)
