---
title: "Eigenschaften zum Import aus MS Project"
sidebar_label: "Import-Eigenschaften"
---

# Eigenschaften zum Import aus MS Project

Dieser Artikel listet die Projekt-, Aufgaben- und Ressourcen-Eigenschaften auf, die Gantt beim Import von MS Project-Dateien (MPP und XML) unterstützt, sowie formatspezifische Einschränkungen und Eigenschaften, die eine besondere Behandlung erfordern.

## Projekt-Eigenschaften {#project-properties}

Die folgenden Eigenschaften werden beim Import von Projektdaten aus MS Project-Dateien unterstützt.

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

## Aufgaben-Eigenschaften {#task-properties}

Die folgenden Eigenschaften werden beim Import von Aufgaben aus MS Project-Dateien unterstützt.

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
| Cost | HyperlinkAddress | PhysicalPercentComplete | SVPercent (internal MSP property that is not added to files) |
| CostVariance | HyperlinkSubAddress | Placeholder | SV% (internal MSP property that is not added to files) |
| CPI | ID (don't include it if it doesn't match the task ID) | Predecessors | TaskMode |
| CreateDate | IgnoreResourceCalendar | Project | TotalSlack |
| Critical | Indicators | Publish | Type |
| CV | IsPublished | Priority | UID |
| CVPercent (internal MSP property that is not added to files) | IsSubproject | Recurring | UpdateNeeded |
| CV%  (internal MSP property that is not added to files)| LateFinish | RegularWork | WBS |
| Deadline | LateStart | RemainingCost | Work |
| Duration | LevelAssignments | RemainingDuration | WorkVariance |
| DurationVariance | LevelingCanSplit | RemainingOvertimeCost | |
</div>

Es gibt außerdem die folgenden unterstützten Aufgaben-Eigenschaften:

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

### Formatspezifische Eigenschaften {#format-specific-properties}

Beachten Sie, dass einige Eigenschaften nur aus MPP-Dateien bezogen werden können, da diese Eigenschaften nicht in XML-Dateien gespeichert werden.

Wenn Sie eine MPP-Datei ins XML-Format speichern und sie anschließend in MS Project öffnen, werden die betreffenden Eigenschaften ebenfalls nicht vorhanden sein. Zum Beispiel funktionieren alle OutlineCode-Eigenschaften so: Obwohl Werte aus der Liste ausgewählt werden können, bleiben die in einer MPP-Datei gespeicherten Werte in einer XML-Datei leer.

Einige Eigenschaften werden basierend auf anderen Eigenschaften berechnet, z. B. CV% und SV%, sodass Dateien diese Werte nicht enthalten. Um es praktischer zu gestalten, haben wir Berechnungen auf der Seite des Exportmoduls hinzugefügt. Daher besitzen beim Import von XML-Dateien die genannten Eigenschaften Werte, sie können sich jedoch vom Ergebnis des Exports von Dateien und dem anschließenden Öffnen in MS Project unterscheiden.

### ConstraintName-Eigenschaft {#constraintname-property}

*ConstraintName* ist eine synthetische Eigenschaft - sie existiert in MS Project-Dateien nicht. Die tatsächlich in den Dateien gespeicherte Eigenschaft ist *ConstraintType*. Das Exportmodul akzeptiert *ConstraintType* sowohl als Zahl als auch als Zeichenkette, gibt beim Import jedoch aus Gründen der Abwärtskompatibilität immer eine Zahl zurück. Mit *ConstraintName* können Sie Constraints stattdessen über verständliche Werte importieren: Wird die Eigenschaft anstelle von *ConstraintType* gesetzt, erkennt das Exportmodul sie und wendet den entsprechenden Constraint-Typ an.

## Ressourcen-Eigenschaften {#resource-properties}

Die folgenden Eigenschaften werden beim Import von Ressourcen aus MS Project-Dateien unterstützt.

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

### Formatspezifische Eigenschaften {#format-specific-properties-1}

Einige Eigenschaften können nur aus MPP-Dateien bezogen werden, während andere nur aus XML-Dateien bezogen werden können.

Einige Eigenschaften werden basierend auf anderen Eigenschaften berechnet, daher haben sie unterschiedliche Werte, wenn während des Imports nicht die erforderlichen Eigenschaften angegeben sind.

### Komplexe Eigenschaften {#complex-properties}

Einige Eigenschaften enthalten eigene verschachtelte Eigenschaften. Beim Import von Dateien mit solchen Eigenschaften erhalten Sie Objekte statt einfacher Werte:

- **Availability** - ein Array von Objekten mit den folgenden Eigenschaften: *Start*, *End*, *Units*.
- **CostRateA** bis **CostRateE** - MS Project unterstützt bis zu fünf Kostensatztabellen pro Ressource. Jede ist ein Objekt mit den folgenden Eigenschaften: *CostPerUse*, *StandardRate*, *OvertimeRate*, *StartDate*, *EndDate*.
- **TaskAssignments** - ein Array von Objekten, die die zugewiesenen Aufgaben darstellen und jeweils die folgenden Eigenschaften enthalten: *task_id*, *start_date*, *end_date*, *uid*, *units*.

Es gibt weitere unterstützte Ressourcen-Eigenschaften:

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

**Verwandtes Beispiel**: [Gantt. Import and export MSP files with additional and extended task and resource properties](https://snippet.dhtmlx.com/rveo6ukz)