---
sidebar_label: "리소스 레벨링과 일시 중지된 작업"
title: "리소스 레벨링과 일시 중지된 작업"
description: "레벨링 지연을 저장하고, 중단된 작업을 렌더링하며, 일시 중지 구간을 고려하여 작업량과 리소스 부하를 계산합니다."
---

# 리소스 레벨링과 일시 중지된 작업

리소스 레벨링은 리소스의 초과 예약을 피하기 위해 작업을 지연하거나 일시 중지할 수 있습니다. Gantt에서 레벨링된 일정을 계산하려면 PRO `auto_scheduling` 플러그인을 활성화하고 [리소스 레벨링을 지원하는 공급자를 선택](guides/planning-engine.md#resource-scheduling)합니다. 다른 곳에서 계산된 레벨링 일정을 로드하여 표시할 수도 있습니다.

## 레벨링된 계획 저장

작업은 레벨링된 계획의 실제 시작 및 종료 날짜를 저장합니다. 다음 필드도 포함할 수 있습니다.

| 필드 | 의미 |
| --- | --- |
| `leveling_delay` | 유한한 음이 아닌 숫자입니다. 작업이 의존성 링크로 암시되는 날짜에서 얼마나 이동했는지를 기록합니다. 지연을 지우려면 `0`을 사용합니다. |
| `pauses` | `{ at, length, by? }` 형식의 레코드 배열입니다. 각 레코드는 작업 시작으로부터 경과한 오프셋 `at`에서 시작하여 `length` 동안 지속됩니다. `at`은 음이 아닌 값, `length`는 양수로 지정합니다. 항목은 순서대로 정렬하고 겹치지 않게 유지합니다. 인접한 일시 중지는 허용됩니다. 공급자는 항목에 `by: "leveling"`을 표시할 수 있습니다. 일시 중지를 지우려면 `[]`를 사용합니다. |

두 필드 모두 차트의 [duration_unit](api/config/duration_unit.md)으로 경과 시간을 나타냅니다. 하루는 비근무 시간을 포함하여 24시간의 경과 시간입니다. 예를 들어 일 단위로 구성된 차트에서 `{ at: 2, length: 1 }`은 작업 시작 후 경과 2일째부터 시작하는 1일간의 일시 중지를 의미합니다.

데이터를 로드할 때 Gantt는 지연에 대해 숫자 문자열을, 일시 중지에 대해 JSON으로 인코딩된 배열을 허용합니다. API로 작업을 업데이트할 때는 숫자와 배열을 사용합니다. 외부 레벨링 결과로 기존 작업을 업데이트하려면 실제 날짜를 `Date` 객체로 제공하고 각 작업에 대해 [updateTask](api/method/updatetask.md)를 호출합니다.

~~~js
gantt.batchUpdate(() => {
    for (const result of leveledTasks) {
        const task = gantt.getTask(result.id);
        task.start_date = result.start_date;
        task.end_date = result.end_date;
        task.leveling_delay = result.leveling_delay;
        task.pauses = result.pauses;
        gantt.updateTask(task.id);
    }
});
~~~

내장 스케줄러는 지연을 사용하여 정방향 스케줄링에서는 작업의 시작을 뒤로, 역방향 스케줄링에서는 종료를 앞으로 이동합니다. 제약 조건이 이동을 제한할 수 있습니다. 스케줄링 방향을 변경하는 경우 기존 조정을 지우거나 다시 레벨링합니다. 선행 날짜를 수동으로 변경하면 자동 스케줄링 편집 흐름을 통해 지연이 지워집니다. 후행 가장자리만 변경하면 지연이 유지됩니다. 작업을 이동하면 일시 중지도 함께 이동합니다.

### 타임라인에 지연 표시 {#show-delay-in-timeline}

:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다.
:::

타임라인에 지연을 표시하려면 [leveling_delays](api/config/leveling_delays.md) 구성을 활성화합니다. Gantt는 `leveling_delay`가 있는 각 작업 옆에 빗금 영역을 그립니다. 정방향 스케줄링에서는 막대 앞에, 역방향 스케줄링에서는 막대 뒤에 표시됩니다. `gantt.init()` 전에 구성을 설정합니다.

~~~js
gantt.config.leveling_delays = true;
gantt.templates.leveling_delay_text = function(task, delay, unit) {
    return "delay " + delay + " d";
};
gantt.init("gantt_here");
~~~

[leveling_delay_text](api/template/leveling_delay_text.md) 템플릿은 영역의 레이블과 툴팁을 설정합니다. 기본 텍스트는 짧은 단위 이름이 붙은 지연 값이며, 예를 들어 "+2d"입니다.

이 영역에는 `gantt_leveling_delay` CSS 클래스와 함께 `gantt_leveling_delay_forward` 또는 `gantt_leveling_delay_backward`가 지정됩니다. 색상을 변경하려면 `--dhx-gantt-leveling-delay-color` 변수를 설정합니다. 기본값은 작업 막대 색상입니다.

~~~css
:root {
    --dhx-gantt-leveling-delay-color: #7a7a7a;
}
~~~

### 작업 폼에서 지연 편집 {#edit-delay-in-task-form}

작업 폼에서 `leveling_delay`를 편집하려면 라이트박스에 `stepper` 섹션을 추가합니다. `samples/11_resources/16_leveling_delay.html` 샘플은 다음 구성을 사용합니다.

~~~js
gantt.config.lightbox.sections = [
    { name: "description", height: 70, map_to: "text", type: "textarea", focus: true },
    { name: "leveling_delay", label: "Leveling delay, days", type: "stepper",
        map_to: "leveling_delay", min: 0, step: 1 },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

필드를 비운 채 폼을 저장하면 지연이 지워집니다. `step: 1`은 편집된 값을 정수 단위로 맞춥니다. 저장된 소수 지연은 사용자가 필드를 편집하지 않으면 그대로 유지됩니다.

자동 스케줄링이 활성화된 경우, `leveling_delay`만 변경하는 작업 폼 저장과 `gantt.ext.autoScheduling.asUserEdit()` 내부에서 이루어진 변경은 작업을 다시 스케줄링합니다. 두 경우 모두 기존 제약 조건 하에서 대화형 편집의 규칙을 따릅니다. 지연이 길어지면 작업은 의존성 링크가 암시하는 날짜에서 더 멀어집니다. 지연이 짧아지거나 지워지면 대화형 편집이 허용하는 범위까지만 작업이 앞으로 돌아옵니다. 선행 작업이 없는 작업은 시작 날짜를 유지합니다.

작업에 저장된 제약 조건은 제약 조건 모드와 선호 날짜 모드 모두에서 유지됩니다. [제약 조건 충돌](guides/auto-scheduling.md#resolving-constraint-conflicts)을 해결하기 위해 선택한 해결 방법은 제약 조건을 변경할 수 있습니다. 충돌을 취소하면 원래 지연이 복원되며, 작업에 `leveling_delay`가 없었다면 제거됩니다. [Undo](guides/undo-ext.md) 플러그인을 사용하면 한 번의 실행 취소로 저장 이전의 지연과 날짜가 복원됩니다.

:::note
`leveling_delay`를 변경하는 일반 `gantt.updateTask()`는 작업을 다시 스케줄링하지 않습니다. `leveling_delay`에 매핑된 인라인 에디터도 작업을 다시 스케줄링하지 않습니다. 이후에 [gantt.autoSchedule()](api/method/autoschedule.md)을 호출하거나 [asUserEdit()](api/other/autoscheduling-ext.md) 내부에서 변경하세요.
:::

## 일시 중지된 작업 스케줄링

일시 중지는 `duration_unit`이 `"minute"`, `"hour"` 또는 `"day"`이고 `duration_step`이 1일 때 일반 스케줄링 작업에 영향을 줍니다. Gantt는 일시 중지 구간을 제외한 근무 시간에 작업을 배치합니다. 전체가 비근무 시간에 속하거나 작업이 끝난 이후에 있는 일시 중지는 작업에 시간을 추가하지 않습니다.

시작 날짜와 기간이 있으면 Gantt는 중단을 포함한 종료 날짜를 계산합니다. 두 날짜가 모두 있으면 Gantt는 이를 사용하여 작업 기간을 구합니다. 종료 날짜와 기간에서 거꾸로 계산하는 방식은 일시 중지를 고려하지 않으므로, 일시 중지된 작업에는 시작 날짜를 제공하세요.

~~~js
gantt.config.work_time = true;
gantt.config.duration_unit = "day";
gantt.config.duration_step = 1;
gantt.init("gantt_here");

gantt.parse({
    tasks: [{
        id: 1,
        text: "Review",
        start_date: new Date(2027, 3, 5),
        duration: 5,
        pauses: [{ at: 2, length: 1 }]
    }]
});

const task = gantt.getTask(1);
const work = gantt.calculateDuration(task);
const span = gantt.getTaskCalendar(task).calculateDuration({
    start_date: task.start_date,
    end_date: task.end_date
});
~~~

기본 근무 캘린더에서 이 작업은 수요일에 일시 중지되며, 6일의 근무일에 걸쳐 5일 분량의 작업을 가집니다. 일시 중지를 고려한 계산을 하려면 작업을 [calculateDuration](api/method/calculateduration.md) 또는 [calculateEndDate](api/method/calculateenddate.md)에 전달합니다. 일시 중지 중에 예정된 근무 시간을 포함하여 근무 범위를 측정하려면 캘린더를 직접 호출합니다.

일시 중지된 작업은 하나의 작업 레코드로 유지됩니다. Gantt는 작업 세그먼트 사이에 간격을 그리고 가장 넓은 세그먼트에 레이블을 배치합니다. 같은 행에 개별 날짜를 가진 하위 작업을 모델링하려면 [분할 작업](guides/split-tasks.md)을 사용합니다. 일시 중지된 작업의 표준 막대에는 진행률 표시기가 없습니다. 일시 중지 항목을 변경하려면 작업 데이터를 업데이트합니다.

## 할당과 리소스 부하 {#assignments-and-resource-load}

할당의 `delay`와 고정 `duration`은 작업 시작부터 작업의 근무량을 계산합니다. Gantt는 계산 시 일시 중지를 건너뛰므로 할당이 더 늦게 시작하거나 끝날 수 있습니다. 전체가 일시 중지 구간 안에 있는 리소스 히스토그램 셀은 해당 작업을 계산하지 않습니다. 일시 중지 밖에 예정된 작업이 있는 셀은 여전히 할당을 계산할 수 있습니다.

노력 기반 계산은 일시 중지된 작업을 지원하지 않습니다. PDF 및 PNG 내보내기 서비스는 일시 중지된 세그먼트 대신 단일 막대를 렌더링할 수 있습니다. MS Project 가져오기와 내보내기는 일시 중지 레코드를 보존하지 않습니다.

## 관련 가이드

- [Gantt에서 PlanningEngine 사용하기](guides/planning-engine.md)
- [리소스 관리](guides/resource-management.md)
- [노력 기반 작업](guides/effort-driven-tasks.md)
