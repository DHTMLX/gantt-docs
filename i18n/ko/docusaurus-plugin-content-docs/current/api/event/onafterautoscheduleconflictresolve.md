---
sidebar_label: onAfterAutoScheduleConflictResolve
title: onAfterAutoScheduleConflictResolve 이벤트
description: "제약 조건 충돌 해결 결과를 알립니다."
---

# onAfterAutoScheduleConflictResolve

:::info
이 이벤트를 사용하려면 Gantt PRO `auto_scheduling` 플러그인과 [prompt 또는 adjust 모드](api/config/auto_scheduling.md#resolve_constraint_conflicts)가 필요합니다.
:::

### Description

@short: Gantt가 대화형 또는 자동 제약 조건 충돌 해결을 완료한 후 발생합니다

@signature: onAfterAutoScheduleConflictResolve: (choice: AutoScheduleConflictChoice, conflicts: AutoScheduleConflict[], changedTaskIds: Id[], changedLinkIds: Id[]) =\> void;

### Parameters

- `choice` - `"adjust"`, `"deactivate"`, `"remove"`, `"keep"` 또는 `"cancel"`입니다.
- `conflicts` - 해결의 원인이 된 제약 조건 충돌을 설명합니다.
- `changedTaskIds` - 제약 조건이 조정되거나 제거된 작업의 목록입니다.
- `changedLinkIds` - 비활성화된 링크의 목록입니다.

### Details

두 ID 배열은 선택한 해결 방법으로 변경된 내용을 나타냅니다. `"cancel"`의 경우 두 배열 모두 비어 있습니다.

### Related API

- [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md)
- [Resolving constraint conflicts](guides/auto-scheduling.md#resolving-constraint-conflicts)
- [ext.autoScheduling](api/other/autoscheduling-ext.md)

### Change log

- v10.1에서 추가되었습니다.
