---
sidebar_label: onAfterWBSOperation
title: onAfterWBSOperation 이벤트
description: "작업이 저장된 WBS 코드를 변경한 후 발생합니다"
---

# onAfterWBSOperation

### Description

@short: 작업이 저장된 WBS 코드를 변경한 후 발생합니다

@signature: onAfterWBSOperation: (result: WBSOperationPlan) =\> void

### Parameters

- `result` - (필수) *WBSOperationPlan* - 작업 ID, 사유, 출처 및 코드 변경 사항

### Example

~~~js
gantt.attachEvent("onAfterWBSOperation", (result) => {
    console.log(result.reason, result.codeChanges);
});
~~~

### Details

이 이벤트는 코드 변경이 있는 완료된 작업당 한 번 발생합니다. 보이는 그리드 밖에 있는 작업의 변경을 포함하여 변경된 모든 코드를 보고합니다. 이 이벤트는 로컬 작업을 보고합니다. 서버 확인을 사용하는 경우 해당 확인은 data processor를 통해 별도로 전달됩니다.

### Related API

- [onBeforeWBSOperation](api/event/onbeforewbsoperation.md)

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md#wbs-events)
