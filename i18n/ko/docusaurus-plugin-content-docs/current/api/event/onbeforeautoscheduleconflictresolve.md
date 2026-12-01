---
sidebar_label: onBeforeAutoScheduleConflictResolve
title: onBeforeAutoScheduleConflictResolve 이벤트
description: "애플리케이션이 제약 조건 충돌 해결 대화 상자를 대체할 수 있도록 합니다."
---

# onBeforeAutoScheduleConflictResolve

:::info
이 이벤트를 사용하려면 Gantt PRO `auto_scheduling` 플러그인과 [prompt 모드](api/config/auto_scheduling.md#resolve_constraint_conflicts)가 필요합니다.
:::

### Description

@short: 사용자 편집으로 발생한 새로운 제약 조건 충돌에 대해 Gantt가 선택 항목을 표시하기 전에 발생합니다

@signature: onBeforeAutoScheduleConflictResolve: (conflicts: AutoScheduleConflict[], resolve: (choice: AutoScheduleConflictChoice) =\> void, resolutions: AutoScheduleConflictResolution[]) =\> boolean;

### Parameters

- `conflicts` - 영향을 받는 작업, 제약 조건, 필요한 날짜와 실제 날짜, 그리고 가능한 경우 주도 종속성 ID를 설명합니다. 이 이벤트의 각 충돌은 `kind: "constraint-violation"`을 가집니다.
- `resolve` - 제공된 선택 항목 중 하나 또는 `"cancel"`을 받습니다.
- `resolutions` - 제공된 선택 항목을 포함합니다. 각 항목에는 `choice`와 현지화된 `text`가 있으며, 해당 선택으로 영향을 받는 작업 ID 또는 링크 ID를 포함할 수 있습니다.

### Returns

기본 대화 상자를 대체하려면 `false`를 반환하세요. 사용자 정의 대화 상자에서 선택한 값으로 `resolve`를 호출하거나, 편집을 되돌리려면 `"cancel"`로 호출하세요. 그 밖의 값을 반환하면 Gantt가 자체 대화 상자를 표시합니다.

### Details

콜백은 사용자가 선택한 이후에 나중에 호출될 수 있습니다. 사용할 수 없는 선택 항목을 전달하면 오류가 발생합니다. 링크 업데이트가 차단된 경우처럼 Gantt가 제안된 링크를 더 이상 비활성화할 수 없으면, 업데이트된 선택 항목 집합을 제공할 수 있습니다. 최종 결정을 처리하려면 [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md)를 사용하세요.

### Related guides

- [Resolving constraint conflicts](guides/auto-scheduling.md#resolving-constraint-conflicts)
- [ext.autoScheduling](api/other/autoscheduling-ext.md)

### Change log

- v10.1에서 추가되었습니다.
