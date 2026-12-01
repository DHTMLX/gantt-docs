---
title: "Eigenschaften zum Import aus Primavera P6"
sidebar_label: "Import-Eigenschaften"
---

# Eigenschaften zum Import aus Primavera P6

Dieser Artikel listet die Projekt-, Aufgaben- und Ressourcen-Eigenschaften auf, die Gantt beim Import von Primavera P6-Dateien (XML und XER) unterstützt, sowie formatspezifische Einschränkungen und Eigenschaften, die eine besondere Behandlung erfordern.

## Projekt-Eigenschaften {#project-properties}

Die folgenden Eigenschaften werden beim Import von Projektdaten aus Primavera P6-Dateien unterstützt.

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

### Komplexe Eigenschaften {#complex-properties}

Einige Eigenschaften enthalten eigene verschachtelte Eigenschaften. Beim Import von Dateien mit solchen Eigenschaften erhalten Sie Objekte statt einfacher Werte:

- **CustomProperties** - enthält alle benutzerdefinierten Eigenschaften sowie **ProjectCodeValues**.
- **ProjectCodeValues** - umfasst sowohl vorab definierte als auch benutzerdefinierte Codes und Werte; kann außerdem zum Gruppieren von Aufgaben und Projekten nach Kategorien verwendet werden. Beispiele für integrierte Codes: *Business Process*, *Business Segment*, *Capacity Analysis*, *Current Phase*, *Estimated Project Size*, *Financial Rating*, *IT Investment Class*, *Location*, *Priority*, *Product Line*, *Project Manager*, *Project Status*, *Project Type*, *Resource Rating*, *Risk Rating*, *Sponsor*, *Stage-Gate Gate*, *Stage-Gate Stage*, *Strategic Objective*, *Strategic Rating*, *Technology Rating*.

## Aufgaben-Eigenschaften {#task-properties}

Die folgenden Eigenschaften werden beim Import von Activity-Aufgaben aus Primavera P6-Dateien unterstützt.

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

### Formatspezifische Eigenschaften {#format-specific-properties}

Unterschiedliche Primavera-Dateiformate unterstützen unterschiedliche Eigenschaftssätze. Eine in einem Format verfügbare Eigenschaft ist in einem anderen nicht zwingend verfügbar, da dies eine Einschränkung des Dateiformats selbst ist. Zum Beispiel werden *BaselineCost*, *BaselineDuration*, *BaselineFinish*, *BaselineFixedCost*, *BaselineStart*, *BaselineWork*, *CostVariance* und *DurationVariance* in XML-Dateien verwendet, fehlen jedoch in XER-Dateien. Umgekehrt werden *FloatPath*, *FloatPathOrder*, *FreeSlack* und *LongestPath* in XER-Dateien verwendet, fehlen jedoch in XML-Dateien.

### ConstraintName-Eigenschaft {#constraintname-property}

*ConstraintName* ist eine synthetische Eigenschaft - sie existiert in Primavera-Dateien nicht. Die tatsächlich in den Dateien gespeicherte Eigenschaft ist *ConstraintType*. Das Exportmodul akzeptiert *ConstraintType* sowohl als Zahl als auch als Zeichenkette, gibt beim Import jedoch aus Gründen der Abwärtskompatibilität immer eine Zahl zurück. Mit *ConstraintName* können Sie Constraints stattdessen über verständliche Werte importieren: Wird die Eigenschaft anstelle von *ConstraintType* gesetzt, erkennt das Exportmodul sie und wendet den entsprechenden Constraint-Typ an.

### Komplexe Eigenschaften {#complex-properties-1}

Einige Eigenschaften enthalten eigene verschachtelte Eigenschaften. Beim Import von Dateien mit solchen Eigenschaften erhalten Sie Objekte statt einfacher Werte:

- **ActivityCodeValues** - umfasst sowohl vorab definierte als auch benutzerdefinierte Codes und Werte.
- **Baseline** - Primavera behandelt Baselines anders als Gantt und MS Project: Eine Aufgabe selbst hat keine Baseline. Stattdessen speichert Primavera einen vollständigen Snapshot des Projekts, dessen Werte als Baseline dienen. Beim Import werden alle verfügbaren Baselines aus diesem Snapshot übernommen und zum Projekt hinzugefügt. Das funktioniert nur bei XML-Dateien, da nur Dateien dieses Formats Projekt-Snapshots enthalten.
- **ExpenseItems** - ein komplexes Objekt mit vielen Eigenschaften, darunter zwei verschachtelte Objekte: **Account** und **Category**. Die vollständige Eigenschaftsliste: *Account*, *AccountUniqueID*, *AccrueType*, *ActualCost*, *ActualUnits*, *AtCompletionCost*, *AutoComputeActuals*, *Category*, *CategoryUniqueID*, *Description*, *DocumentNumber*, *Name*, *PlannedCost*, *PlannedUnits*, *PricePerUnit*, *RemainingCost*, *RemainingUnits*, *UniqueID*, *UnitOfMeasure*, *Vendor*.

  - Das Objekt **Account** enthält die folgenden Eigenschaften: *ID*, *Name*, *Notes*, *NotesObject*, *Parent*, *ParentUniqueID*, *SequenceNumber*, *UniqueID*.

  - Das Objekt **Category** enthält die folgenden Eigenschaften: *Name*, *SequenceNumber*, *UniqueID*.

- **NotesObject** - ein Array mit Notizobjekten. Jedes Objekt hat die folgenden Eigenschaften: *Notes*, *NotesTopic*, *TopicID*, *UniqueID*.
- **Steps** - stellt die Ausführungsschritte einer Aufgabe dar, eine Aufzählung, die später für Berechnungen verwendet wird. Es ist ein Array von Objekten, die jeweils die folgenden Eigenschaften enthalten: *Complete*, *Description*, *Name*, *PercentComplete*, *SequenceNumber*, *UniqueID*, *Weight*.

### WBS-Aufgaben {#wbs-tasks}

Primavera P6 kennt außerdem WBS-Aufgaben (**Projekte** in Gantt, **Sammelaufgaben** in MS Project) mit einem eigenen Eigenschaftssatz, der von dem gewöhnlicher Activity-Aufgaben getrennt ist. Dennoch handelt es sich um ein Primavera-Verhalten, das Gantt unterstützt: Eigenschaften mit übereinstimmenden Namen können sowohl für Activity-Aufgaben als auch für WBS-Aufgaben definiert werden.

## Ressourcen-Eigenschaften {#resource-properties}

Die folgenden Eigenschaften werden beim Import von Ressourcen aus Primavera P6-Dateien unterstützt.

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

### Komplexe Eigenschaften {#complex-properties-2}

Einige Eigenschaften enthalten eigene verschachtelte Eigenschaften. Beim Import von Dateien mit solchen Eigenschaften erhalten Sie Objekte statt einfacher Werte:

- **Availability** - ein Array von Objekten mit den folgenden Eigenschaften: *Start*, *End*, *Units*.
- **CostRate** - ein Objekt mit den folgenden Eigenschaften: *CostPerUse*, *StandardRate*, *OvertimeRate*, *StartDate*, *EndDate*.
- **Currency** - ein Objekt, das die angegebene Währung darstellt, mit den folgenden Eigenschaften: *UniqueID*, *CurrencyId*, *Name*, *Symbol*, *ExchangeRate*, *DecimalSymbol*, *NumberOfDecimalPlaces*, *DigitGroupingSymbol*, *PositiveCurrencyFormat*, *NegativeCurrencyFormat*.
- **ResourceCodeValues** - umfasst sowohl vorab definierte als auch benutzerdefinierte Codes und Werte. Beispiele für integrierte Codes: *PMO_Yes*, *Location*, *Contractor*, *Classification*, *Plant*, *PMO_Deps*, *Department*.
- **RoleAssignments** - enthält Rollen, die Stellenbezeichnungen oder Fähigkeiten des Personals darstellen, die zur Durchführung von Projekten benötigt werden. Gantt hat kein eigenständiges Array für Rollen, daher werden beim Import alle Rollendaten in **RoleAssignments** gespeichert; beim Export baut das Exportmodul die Rollen aus derselben Eigenschaft wieder auf. Seine Objekte enthalten die folgenden Eigenschaften: *Name*, *Proficiency*, *ResourceID*, *UniqueID*, *Notes*, *SequenceNumber*.
- **Shift** - definiert Arbeitszeiten über einen Zeitraum, die auf bestimmte Ressourcen angewendet werden. Beim Import erhalten Sie ein Objekt mit den folgenden Eigenschaften: *Name*, *UniqueID*, *Periods*.
  - Das Array **Periods** enthält Objekte mit den folgenden Eigenschaften: *Duration*, *Start*, *UniqueID*.
- **TaskAssignments** - ein Array von Objekten, die die zugewiesenen Aufgaben darstellen und jeweils die folgenden Eigenschaften enthalten: *task_id*, *start_date*, *end_date*, *uid*, *units*.

**Verwandtes Beispiel**: [Gantt. Import and export Primavera P6 files with additional project, task and resource properties and entities](https://snippet.dhtmlx.com/z1ewe48v)
