---
sidebar_label: onBeforeWBSOperation
title: onBeforeWBSOperation event
description: "wird ausgelöst, bevor eine Operation gespeicherte WBS-Codes ändert"
---

# onBeforeWBSOperation

### Description

@short: Wird ausgelöst, bevor eine Operation gespeicherte WBS-Codes ändert

@signature: onBeforeWBSOperation: (plan: WBSOperationPlan) =\> boolean | void

### Parameters

- `plan` - (erforderlich) *WBSOperationPlan* - die Operations-ID, der Grund, der Ursprung und die vorgeschlagenen Codeänderungen

### Example

~~~js
gantt.attachEvent("onBeforeWBSOperation", (plan) => {
    return plan.codeChanges.length <= 100;
});
~~~

### Details

Geben Sie `false` zurück, um die Operation und die zugehörige strukturelle Änderung, falls vorhanden, abzubrechen. Das Event wird bei einem Probelauf oder einer Operation ohne Codeänderungen nicht ausgelöst. Führen Sie weitere WBS- oder Strukturoperationen erst aus, nachdem der Event-Handler abgeschlossen ist.

### Related API

- [onAfterWBSOperation](api/event/onafterwbsoperation.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md#wbs-events)
