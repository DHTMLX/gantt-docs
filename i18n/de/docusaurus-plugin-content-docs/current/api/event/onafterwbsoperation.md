---
sidebar_label: onAfterWBSOperation
title: onAfterWBSOperation event
description: "wird ausgelöst, nachdem eine Operation gespeicherte WBS-Codes geändert hat"
---

# onAfterWBSOperation

### Description

@short: Wird ausgelöst, nachdem eine Operation gespeicherte WBS-Codes geändert hat

@signature: onAfterWBSOperation: (result: WBSOperationPlan) =\> void

### Parameters

- `result` - (erforderlich) *WBSOperationPlan* - die Operations-ID, der Grund, der Ursprung und die Codeänderungen

### Example

~~~js
gantt.attachEvent("onAfterWBSOperation", (result) => {
    console.log(result.reason, result.codeChanges);
});
~~~

### Details

Das Event wird einmal für eine abgeschlossene Operation mit Codeänderungen ausgelöst. Es meldet jeden geänderten Code, einschließlich Änderungen an Aufgaben außerhalb des sichtbaren Grids. Dieses Event meldet die lokale Operation. Eine Serverbestätigung, falls verwendet, erfolgt separat über den Data Processor.

### Related API

- [onBeforeWBSOperation](api/event/onbeforewbsoperation.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md#wbs-events)
