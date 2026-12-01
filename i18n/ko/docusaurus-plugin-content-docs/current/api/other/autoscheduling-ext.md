---
sidebar_label: ext.autoScheduling
title: ext.autoScheduling 객체
description: "스케줄링 변경 사항을 미리 보고, 분석하고, 적용합니다."
---

# ext.autoScheduling

### Description

@short: 스케줄링 변경 사항을 미리 보고, 분석하고, 적용합니다

:::info
이 API를 사용하려면 Gantt PRO와 `auto_scheduling` 플러그인이 필요합니다.
:::

~~~js
gantt.plugins({ auto_scheduling: true });
~~~

## Methods

| Method | Returns | Effect |
| --- | --- | --- |
| `solve(options?: AutoScheduleSolveOptions)` | `AutoScheduleResult \| null` | [autoSchedule](api/method/autoschedule.md)와 동일한 이벤트 흐름을 통해 일정을 다시 계산하고 기록합니다. |
| `preview(changes?: SchedulingChanges \| null, options?: AutoSchedulePreviewOptions)` | `AutoSchedulePreviewResult` | 데이터를 기록하거나 이벤트를 발생시키지 않고 변경 사항을 모델링하여 스케줄링 효과를 반환합니다. |
| `analyze(options?: AutoScheduleAnalyzeOptions)` | `AutoScheduleAnalysis` | 데이터를 기록하거나 이벤트를 발생시키지 않고 차트의 슬랙, 크리티컬 패스, 순환을 읽습니다. |
| `apply(changes: SchedulingChanges, options?: AutoScheduleApplyOptions)` | `AutoScheduleApplyResult` | Gantt의 작업 및 링크 API를 통해 변경 세트를 기록하며, 선택적으로 스케줄링을 수행합니다. |
| `asUserEdit(id: Id, write: () => void)` | `AutoScheduleUserEditResult` | 기존 작업 하나에 대한 동기 편집을 [제약 조건 충돌 해결](guides/auto-scheduling.md#resolving-constraint-conflicts) 흐름을 통해 실행합니다. |
| `level(options?: AutoScheduleLevelOptions)` | `AutoScheduleLevelResult \| null` | 레벨링된 일정을 기록합니다. 리소스 스케줄링을 지원하는 provider가 필요합니다. |
| `evaluate(candidates: AutoScheduleCandidate[], options?: AutoScheduleEvaluateOptions)` | `AutoScheduleEvaluation` | 대안 변경 세트를 기록하지 않고 각각 독립적으로 평가합니다. 후보 평가 지원이 필요합니다. |
| `slots(pool: AutoScheduleSkillPool, requirements: AutoScheduleRequirement[])` | `AutoScheduleSlot[]` | 작업의 인력 배치 요구 사항을 적격한 리소스 및 기존 할당과 매칭합니다. 인력 배치 지원이 필요합니다. |
| `suggestAssignments(slots: AutoScheduleSlot[], options?: AutoScheduleSuggestOptions)` | `AutoScheduleSuggestion` | 인력 배치 슬롯에 대한 변경 세트를 기록하지 않고 제안합니다. 인력 배치 지원이 필요합니다. |

`Id`는 문자열 또는 숫자입니다. 리소스 스케줄링 옵션과 provider 요구 사항은 [PlanningEngine](guides/planning-engine.md)을 참조하세요.

## Scheduling changes {#scheduling-changes}

변경 세트에는 선택적으로 `tasks`, `links`, `assignments` 섹션을 포함할 수 있습니다. 각 섹션에는 선택적으로 `add`, `update`, `remove` 배열을 포함할 수 있습니다.

| Section | Add and update | Remove |
| --- | --- | --- |
| `tasks` | `id`와 기록할 작업 필드가 있는 레코드입니다. 추가하는 경우 `start_date`와 함께 `duration` 또는 `end_date` 중 하나를 제공해야 합니다. 업데이트로 날짜, 기간, 제약 조건, 작업의 자동 스케줄링 여부, 레벨링 필드를 변경할 수 있습니다. 작업 `text`는 `apply()`로 기록할 수 있습니다. | 작업 ID입니다. 요약 작업을 제거하면 해당 하위 트리와 영향을 받는 링크도 제거됩니다. |
| `links` | 새 링크에는 `source`와 `target`이 필요합니다. `id`, `type`, `lag`를 포함할 수 있습니다. 업데이트에는 `id`가 필요하며 끝점, 유형, lag를 변경할 수 있습니다. 추가 시 유형을 생략하면 기본값은 finish-to-start입니다. | 링크 ID입니다. |
| `assignments` | 추가에는 `task_id`와 `resource_id`가 필요합니다. 업데이트에는 `id`가 필요합니다. [리소스 스케줄링 옵션](guides/planning-engine.md#resource-scheduling)을 참조하세요. | 할당 ID입니다. |

작업을 추가할 때 `parent`, `type`, `calendar_id`, `progress`를 지정할 수 있습니다. 작업 업데이트로는 `parent` 또는 `unscheduled`를 변경할 수 없습니다. 새 작업마다 고유한 ID를 사용하세요. ID를 생략한 링크와 할당을 추가하면 Gantt가 ID를 생성합니다. 미리 보기 ID는 임시 값입니다. 저장된 레코드를 식별하려면 `apply()`가 반환한 ID를 사용하세요.

## Options

- `solve()`는 `subtree: { task, inclusive? }`를 받습니다. 지정한 작업 자체를 포함하려면 `inclusive`를 생략하세요.
- `preview()`는 동일한 서브트리 선택을 받으며, 사용자 편집을 모델링하는 `interactive: true` 또는 제안된 일정의 분석 정보를 계산하는 `analytics: { slack?, criticalPath? }`를 포함할 수 있습니다. 현재 차트의 스케줄링을 미리 보려면 변경 세트를 생략하거나 `null`을 전달하세요.
- `analyze()`는 동일한 `analytics` 옵션을 받습니다. 기본적으로 수락된 차트에 대해 슬랙과 크리티컬 패스를 모두 계산합니다.
- `apply()`는 기록 후 스케줄링을 수행하기 위해 `solve: true` 또는 solve 옵션 객체를 받습니다. 기록 후 레벨링을 수행하려면 `level: true` 또는 레벨링 옵션 객체를 사용하세요. `solve`와 `level` 중 하나만 선택하세요. 둘 다 지정하지 않으면 스케줄러를 실행하지 않고 변경 세트만 기록합니다.
- `apply(changes, { interactive: true })`는 작업 업데이트만 받으며 사용자 편집으로 스케줄링합니다. `solve` 또는 `level`과 함께 사용할 수 없습니다. `updateTask()`를 직접 호출하는 사용자 정의 폼에는 [asUserEdit](guides/auto-scheduling.md#saving-a-custom-form)를 사용하세요.

리소스를 지원하는 provider를 사용하면 `solve()`, `preview()`, `analyze()`가 `overallocations`를 보고할 수 있습니다. `preview()`는 `level`과 `profile`도 받습니다. 레벨링 미리 보기는 전체 차트에 적용되며 `subtree`와 함께 사용할 수 없습니다. [PlanningEngine](guides/planning-engine.md#resource-scheduling)을 참조하세요.

## Results

`AutoScheduleResult`에는 계획 순서의 `updates`, `conflicts`, `cycles`, `converged`가 포함됩니다. 순환은 `tasks`와 `links`에서 영향을 받는 작업 및 링크 ID를 식별합니다. 계획에 순환이 있으면 스케줄러는 날짜를 기록하지 않습니다. `onBeforeAutoSchedule`이 취소하거나 스케줄링 실행이 이미 진행 중이면 `solve()`와 `level()`은 `null`을 반환합니다.

각 업데이트에는 `id`, `kind`(`"task"`, `"summary"` 또는 `"milestone"`), `start_date`, `end_date`, `constraint`, `reason`이 있습니다. reason의 `kind`는 `"asap"`, `"alap"`, `"constraint"`, `"preferred"`, `"summary-translation"` 또는 `"leveling"`일 수 있습니다. 해당하는 경우 주도하는 링크 또는 요약 작업을 식별합니다. 요약 작업의 날짜는 Gantt가 하위 작업에서 도출한 기간을 나타냅니다. 레벨링 업데이트에는 `leveling_delay`와 `pauses`도 포함될 수 있습니다.

충돌은 `task`, `constraint`, `violation`, `required`, `actual` 및 선택적 `links`가 있는 `kind: "constraint-violation"`이거나, `task`, `proposed`, `snapped`가 있는 `kind: "calendar-non-working"`입니다. 캘린더 유형은 [strict_calendar](api/config/auto_scheduling.md#strict_calendar)와 함께 발생할 수 있습니다. Gantt가 기록하는 일정에 대해서도 충돌이 보고될 수 있습니다.

`AutoSchedulePreviewResult`에는 다음이 추가됩니다.

- 각 충돌과 순환의 `isNew` 플래그입니다. 현재 차트의 기준 계획에 없던 항목을 식별합니다.
- `summary.tasksAffected`(작업 및 마일스톤 업데이트 수), `summary.finishBefore`와 `summary.finishAfter`(미리 보기 전후의 가장 늦은 작업 종료일)입니다. 작업이 없는 차트의 종료일은 `null`입니다.
- 해당 미리 보기 옵션으로 요청한 경우의 `analytics`, `profile`, `rounds`입니다.

`AutoScheduleAnalysis`에는 `cycles`와 `analytics`가 포함됩니다. analytics에는 `criticalPath: { tasks, links? }`와 `slack: [{ task, total, free }]`가 포함될 수 있습니다. 슬랙은 [duration_unit](api/config/duration_unit.md)을 사용합니다. provider는 크리티컬 링크 ID를 생략할 수 있습니다. 순환 때문에 분석을 수행할 수 없으면 `analytics.status`가 `"invalid"`이며 경로와 슬랙 필드는 없습니다.

`AutoScheduleApplyResult`는 Gantt가 변경 세트를 검증한 후 발생한 일을 보고합니다.

- `status: "applied"`는 모든 기록이 성공했음을 의미합니다. 요청한 경우 `scheduled`에 이어서 수행한 스케줄링 또는 레벨링 실행의 결과가 포함됩니다.
- `status: "stopped"`는 작업 또는 링크 이벤트가 기록을 취소했음을 의미합니다. `stoppedAt`은 해당 `section`, `action`, `id`를 식별합니다. 이전 기록은 유지되며 Gantt는 이후 기록과 스케줄링을 건너뜁니다.
- `applied`는 생성된 ID를 포함하여 기록된 변경 사항을 나타냅니다. 인터랙티브 편집은 `resolution`도 반환할 수 있으며, 이는 최종 선택 또는 사용자 결정을 기다리는 동안의 `"pending"`입니다.

`asUserEdit()`는 동일한 선택적 `resolution`이 있는 객체를 반환합니다. 편집이 `"pending"`을 반환하면 [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md)를 기다리세요.

`leveling_delay`만 변경하는 `asUserEdit()` 호출은 작업 폼 저장과 동일한 방식으로 작업을 다시 스케줄링하며 작업에 저장된 제약 조건을 유지합니다. `leveling_delay`를 변경하는 일반 [updateTask()](api/method/updatetask.md) 호출은 작업을 다시 스케줄링하지 않습니다. [Edit the delay in the task form](guides/resource-leveling.md#edit-delay-in-task-form)을 참조하세요.

## Invalid changes and timing

`preview()`는 알 수 없는 ID에 대한 업데이트나 날짜가 없는 새 작업과 같이 잘못된 변경 사항을 거부합니다. 제안된 의존 관계 순환은 결과에 보고합니다. `apply()`는 기록하기 전에 변경 세트를 검증하고 새 순환을 거부합니다. 또한 [deleteAfterConfirmation](api/other/dataprocessor.md)이 활성화된 경우 작업 삭제도 거부합니다.

활성 드래그, 일괄 업데이트, 스케줄링 실행 또는 다른 스케줄링 편집 중에는 `apply()` 또는 `asUserEdit()`를 호출하지 마세요. 인터랙티브 편집은 대기 중인 충돌 결정이 먼저 완료되어야 합니다. 기록 중 핸들러가 예외를 던지면 오류가 전파되며 이전 기록은 유지될 수 있습니다. Undo 플러그인이 활성화되어 있으면 적용된 변경 사항과 요청한 스케줄링이 하나의 [undo](guides/undo-ext.md) 단계로 묶입니다.

## Related guides

- [Auto Scheduling](guides/auto-scheduling.md#scheduling-api)
- [PlanningEngine](guides/planning-engine.md)
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md)

### Change log

- v10.1에서 추가되었습니다.
