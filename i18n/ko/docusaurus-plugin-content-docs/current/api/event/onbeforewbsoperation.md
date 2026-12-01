---
sidebar_label: onBeforeWBSOperation
title: onBeforeWBSOperation 이벤트
description: "저장된 WBS 코드를 변경하는 작업 전에 발생합니다"
---

# onBeforeWBSOperation

### Description

@short: 저장된 WBS 코드를 변경하는 작업 전에 발생합니다

@signature: onBeforeWBSOperation: (plan: WBSOperationPlan) =\> boolean | void

### Parameters

- `plan` - (필수) *WBSOperationPlan* - 작업 ID, 사유, 출처 및 제안된 코드 변경 사항

### Example

~~~js
gantt.attachEvent("onBeforeWBSOperation", (plan) => {
    return plan.codeChanges.length <= 100;
});
~~~

### Details

작업과 해당 작업에 연결된 구조 편집(있는 경우)을 취소하려면 `false`를 반환하세요. 이 이벤트는 드라이 런이거나 코드 변경이 없는 작업에서는 발생하지 않습니다. 후속 WBS 작업 또는 구조 작업은 이벤트 핸들러가 완료된 후에 실행하세요.

### Related API

- [onAfterWBSOperation](api/event/onafterwbsoperation.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md#wbs-events)
