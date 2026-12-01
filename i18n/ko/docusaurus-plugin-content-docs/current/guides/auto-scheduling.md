---
title: "자동 스케줄링"
sidebar_label: "자동 스케줄링"
---

# 자동 스케줄링

:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다.
:::

라이브러리는 Gantt가 작업 간 관계에 따라 작업을 자동으로 스케줄링할 수 있게 해주는 **auto_scheduling** 확장을 제공합니다.

![auto_scheduling](/img/auto_scheduling.png)

예를 들어 두 개의 작업이 의존성 링크로 연결되어 있고 두 번째 작업이 첫 번째 작업이 끝날 때 시작하며, 첫 번째 작업의 일정을 새 날짜로 옮겨야 한다고 가정합니다.

자동 스케줄링은 첫 번째 작업의 종료 날짜가 바뀔 때마다 두 번째 작업의 시작 날짜를 해당 종료 날짜에 맞춰 업데이트합니다. 이 기능을 사용하면 각 작업의 날짜를 수동으로 설정할 필요 없이 작업 간 관계를 지정하여 프로젝트 일정을 생성하고 유지할 수 있습니다.

## 사용 방법

auto scheduling 기능을 사용하려면 [auto_scheduling](guides/extensions-list.md#autoscheduling) 플러그인을 [gantt.plugins](api/method/plugins.md) 메서드를 사용하여 활성화해야 합니다:

~~~js
gantt.plugins({
    auto_scheduling: true
});
~~~

그리고 **auto_scheduling** 구성의 **enabled** 속성을 *true*로 설정합니다:

~~~js
gantt.config.auto_scheduling = {
    enabled: true
};
~~~

[Auto Scheduling extension](https://docs.dhtmlx.com/gantt/samples/02_extensions/12_auto_scheduling.html)

자동 스케줄링이 활성화되면 개별 작업은 여전히 수동으로도 일정이 잡힐 수 있습니다.

## Forward/backward planning {#forwardbackwardplanning}

### 프로젝트 계획 전략

프로젝트 내 작업을 계획하는 데에는 두 가지 전략이 있습니다: 전방 계획과 후방 계획. 이들은 구성 설정의 조합으로 정의됩니다:

- [gantt.config.auto_scheduling.schedule_from_end](api/config/auto_scheduling.md#schedule_from_end) - (*boolean*) 계획 전략의 종류를 정의합니다
- [project_start](api/config/project_start.md) - (*Date*) 프로젝트의 시작 날짜; 전방 계획이 적용되는 경우 기본적으로 작업의 시작 날짜로 사용되며, 기본값은 *null*입니다
- [project_end](api/config/project_end.md) - (*Date*) 프로젝트의 종료 날짜; 후방 계획이 사용되는 경우 작업의 기본 시간으로 사용되며, 기본값은 *null*입니다

### 전방 계획

작업의 전방 계획은 기본적으로 사용되며, 즉 **gantt.config.auto_scheduling.schedule_from_end**가 *false*로 설정되어 있습니다.

~~~js
// 전방 계획이 사용됩니다
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_from_end: false
};
~~~

이 경우 작업의 계획은 시작 날짜 또는 가장 이른 작업의 날짜부터 구현됩니다. 다른 제약 조건이 적용되지 않았다면 작업은 가능한 한 빨리 계획됩니다.

프로젝트의 시작 날짜는 선택적으로 **gantt.config.project_start** 구성으로 설정할 수 있습니다:

~~~js
gantt.config.project_start = new Date(2025, 2, 1);
~~~

[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)

### 후방 계획 {#backwardscheduling}

프로젝트의 끝에서부터 작업을 계획하는 방법도 있습니다. 이를 위해서는 **gantt.config.auto_scheduling.schedule_from_end** 속성을 *true*로 설정하고, 프로젝트의 종료 날짜를 **gantt.config.project_end** 구성 옵션으로 지정해야 합니다:

~~~js
gantt.config.project_end = new Date(2025, 10, 1);
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_from_end: true
};
~~~

이 경우 작업은 가능한 한 늦게 계획됩니다. 마지막 작업은 프로젝트의 종료 날짜에 끝나야 합니다.

[Auto-Schedule From Project End (backward)](https://docs.dhtmlx.com/gantt/samples/02_extensions/20_backwards_scheduling.html)

## 작업에 대한 시간 제약 {#timeconstraintsfortasks}

dhtmlxGantt는 작업에 추가 시간 제약을 설정할 수 있는 기능을 제공합니다.

:::note
시간 제약은 작업과 [마일스톤](guides/milestones.md)에만 적용됩니다. 프로젝트에는 영향을 주지 않습니다.
:::

### 라이트박스에서 제약 조건 설정

작업의 라이트박스에서 [**Constraint** 컨트롤](guides/constraint.md)을 통해 제약 조건을 지정할 수 있습니다.

![Inbuilt datepicker for constraints](/img/inbuilt_constraint_datepicker.png)

~~~js
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true},
    { name: "constraint", type: "constraint" }, /*!*/
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

### 인라인 편집기를 통한 제약 조건 설정

그리드에서 제약 조건의 유형과 날짜를 위한 별도의 열을 지정하고(guide: guides/specifying-columns.md#timeconstraintsfortasks) 인라인 편집기를 사용해 작업의 제약 조건을 정의하는 것도 가능합니다.

![Constraints columns](/img/constraints_columns.png)

다음 열 이름을 각각 **constraint_type** 와 **constraint_date** 로 사용합니다.

~~~js
const constraintTypeEditor = {
    type: "select", map_to: "constraint_type", options: [
        { key: "asap", label: gantt.locale.labels.asap },
        { key: "alap", label: gantt.locale.labels.alap },
        { key: "snet", label: gantt.locale.labels.snet },
        // more options
    ]
};

const constraintDateEditor = {
    type: "date",
    map_to: "constraint_date",
    min: new Date(2025, 0, 1),
    max: new Date(2026, 0, 1)
};

gantt.config.columns = [
    { /* previous column */ },
    {
        name: "constraint_type", align: "center", width: 100,
        template: task => gantt.locale.labels[gantt.getConstraintType(task)],
        resize: true, editor: constraintTypeEditor
    },
    {
        name: "constraint_date", align: "center", width: 120, template: (task) => {
            // template logic
        },
        resize: true, editor: constraintDateEditor
    },
    { name: "add", width: 44 }
];
~~~

[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)

### 제약 조건의 유형

다음은 시간 제약의 여러 유형입니다:

1. **가능한 한 빨리** - 이 제약 조건이 독립 작업에 설정되고 **strict** 모드가 활성화된 경우 작업은 프로젝트 시작과 동일한 시점에 시작합니다. 만약 **strict** 모드가 비활성화되면 작업은 지정된 날짜에 시작합니다.

   이 제약 조건이 종속 작업에 설정된 경우, 작업은 선행 작업이 종료되는 즉시 시작합니다.

2. **가능한 한 늦게** - 이 제약 조건이 독립 작업에 설정된 경우 작업은 프로젝트 시작과 동일한 시점에 끝납니다. 이 제약 조건이 종속 작업에 설정된 경우, 작업의 종료는
   직후의 즉시 후속 작업의 시작과 일치합니다.

다른 제약 조건 유형은 작업의 유형(종속 또는 독립)에 관계없이 작업에 영향을 미칩니다:

3. **다음 날짜 이후로 시작** - 작업은 지정된 날짜 또는 그 이후에 시작해야 합니다.

4. **다음 날짜 이전으로 시작** - 작업은 지정된 날짜 또는 그 이전에 시작해야 합니다.

5. **다음 날짜 이후로 끝남** - 작업은 지정된 날짜 또는 그 이후에 끝나야 합니다.

6. **다음 날짜 이전으로 끝남** - 작업은 지정된 날짜 또는 그 이전에 끝나야 합니다.

7. **반드시 시작해야 함** - 작업은 반드시 지정된 날짜에 정확히 시작해야 합니다.

8. **반드시 끝나야 함** - 작업은 반드시 지정된 날짜에 정확히 끝나야 합니다.

:::note
독립 작업은 다른 작업과 연결 고리나 후속 작업이 없는 작업을 의미합니다. 즉, 다른 작업과 연결되거나 부모와 연결되는 링크가 없는 작업들입니다.
:::

## 제약 조건 충돌 해결 {#resolving-constraint-conflicts}

의존성이 작업의 제약 조건을 벗어나는 날짜를 요구할 수 있습니다. Gantt는 제약 조건을 유지하거나, 조정하거나, 새로운 충돌을 해결하는 방법을 사용자에게 물어볼 수 있습니다. 대화 상자를 켜려면 자동 스케줄링과 `apply_constraints`를 활성화하세요. 자세한 내용은 [auto_scheduling 구성](api/config/auto_scheduling.md#resolve_constraint_conflicts)을 참조하세요.

~~~js
gantt.plugins({ auto_scheduling: true, undo: true });
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: true,
    resolve_constraint_conflicts: "prompt"
};
gantt.init("gantt_here");
~~~

| 모드 | 동작 |
| --- | --- |
| `"keep"` (기본값) | 의존성이 충족되지 않더라도 제약 조건을 유지합니다. |
| `"adjust"` | 제약 조건 날짜를 자동으로 이동하고 제약 조건 유형은 유지합니다. |
| `"prompt"` | 충돌을 표시하고 사용자에게 해결 방법을 선택하도록 요청합니다. |

Gantt는 작업 이동, 크기 조정, 라이트박스 저장 및 인라인 편집 후에 새로운 충돌을 확인합니다. 사용자 편집으로 명시적으로 실행되는 프로그래밍 방식 편집도 확인합니다. 파싱, 링크 추가 또는 삭제, `gantt.autoSchedule()` 호출은 이 대화 상자를 열지 않습니다. 순환을 만드는 링크를 그리면 별도의 [순환 링크 알림](api/event/oncircularlinkerror.md)이 표시될 수 있습니다.

프롬프트에는 영향을 받는 작업과 날짜가 표시됩니다. 사용자가 해결 방법을 선택하면 Apply를 사용할 수 있습니다. 선택은 프롬프트의 모든 충돌에 적용됩니다.

- **Move constraint date**는 제약 조건 유형을 유지합니다.
- **Deactivate dependency**는 링크를 프로젝트에 유지하고 [비활성으로 표시](guides/inactive-tasks-links.md#how-gantt-determines-activity)합니다. 알려진 의존성을 비활성화하여 모든 새로운 충돌을 해결할 수 있는 경우 Gantt가 이 선택지를 제공합니다.
- **Remove constraint**는 제약 조건 날짜를 지우고 전방 스케줄링에서는 ASAP, 후방 스케줄링에서는 ALAP으로 복원합니다.
- **Keep constraint**는 의존성을 충족되지 않은 상태로 둡니다.

Cancel, Escape 또는 대화 상자 바깥 클릭은 편집을 되돌립니다. Undo 플러그인을 활성화하면 수락된 편집과 그 해결을 하나의 실행 취소 단계로 묶을 수 있습니다. `"adjust"` 및 `"prompt"` 모드에서 충족되지 않은 것으로 알려진 링크는 `gantt_link_conflict` 클래스를 사용하며 기본적으로 빨간색 점선으로 표시됩니다. 기여한 링크 ID를 생략하는 공급자는 해당 표시를 제공하거나 충돌에 대한 의존성 비활성화를 제안할 수 없습니다.

### 사용자 정의 양식 저장 {#saving-a-custom-form}

사용자 정의 양식이 기존 작업을 편집하고 `updateTask()`를 호출하는 경우 [asUserEdit](api/other/autoscheduling-ext.md)를 사용하세요. 콜백을 동기적으로 전달하고 그 안에서 지정된 작업을 업데이트합니다.

~~~js
function saveTask(id, text, startDate) {
    return gantt.ext.autoScheduling.asUserEdit(id, () => {
        const task = gantt.getTask(id);
        task.text = text;
        task.start_date = startDate;
        task.end_date = gantt.calculateEndDate({
            start_date: startDate,
            duration: task.duration,
            task
        });
        gantt.updateTask(id);
    });
}
~~~

변경 집합으로 설명되는 작업 업데이트에는 `apply(changes, { interactive: true })`를 사용하세요. 두 메서드 중 하나가 `resolution: "pending"`을 반환하면 [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md)를 기다려 최종 결과를 처리하세요.

자체 대화 상자를 표시하려면 [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md)에서 `false`를 반환하고 `resolutions` 배열을 사용자에게 보여줄 옵션으로 사용하세요. 선택한 옵션 또는 `"cancel"`로 제공된 `resolve` 콜백을 호출합니다. 기본 제공 텍스트를 변경하려면 [gantt.locale.labels](guides/localization.md#creating-a-custom-locale)의 `as_conflict_*` 키를 재정의하세요.

## 작업 간의 지연(lag) 및 선행(lead) 시간 설정 {#settinglagandleadtimesbetweentasks}

지연(lag) 및 선행(lead) 시간은 작업 간의 복잡한 관계를 만들 때 사용하는 특별한 값들입니다.

Lag는 의존성으로 연결된 작업들 사이의 지연이며, Lead는 의존성으로 연결된 작업들 간의 중첩입니다.

연결된 후속 작업의 두 가지 유형이 있을 수 있습니다:

- 선행 작업의 종료 전에 시작할 수 있는 작업(B가 A 종료 전에 시작)

예: 의존성 링크의 lead를 1일로 설정하면 작업 B는 작업 A가 종료되기 하루 전에 시작합니다.

- 선행 작업의 종료 후 일정 지연이 지나야 시작하는 작업(B가 A 종료 후 일정 시간 뒤에 시작)

예: 의존성 링크의 lag를 1일로 설정하면 작업 B는 작업 A가 종료된 다음 하루 뒤에 시작합니다.

Lag 및 lead 값은 링크 객체의 추가 속성 - **link.lag**에 설정됩니다:

- lag - 양의 정수 값
- lead - lag의 음수 값

기본적으로 각 의존성 링크의 lag 값은 0으로 설정되어 있습니다.

### UI에서 링크 값 편집

Gantt는 링크의 지연이나 다른 속성을 편집하기 위한 내장 UI를 제공하지 않습니다. 그러나 관련 챕터의 권장 방법에 따라 수동으로 구현할 수 있습니다
(관련 샘플 참조: [Edit-lag Popup](https://snippet.dhtmlx.com/2208ic0t)).

## 특정 작업에 대해 자동 스케줄링 비활성화 {#disabling-auto-scheduling-for-specific-tasks}

작업, 프로젝트 브랜치 또는 의존성을 차트에 표시한 채로 스케줄링에서 제외하려면 [비활성 작업 및 링크](guides/inactive-tasks-links.md#how-gantt-determines-activity)를 사용하세요.

특정 작업에 대해 자동 스케줄링을 비활성화하고 수동으로 스케줄링되도록 하려면 작업 객체의 **auto_scheduling** 속성을 *false*로 설정합니다:

~~~js
const task = gantt.getTask(id);
task.auto_scheduling = false;
~~~

또한 [onBeforeTaskAutoSchedule](api/event/onbeforetaskautoschedule.md) 핸들러를 사용하여 특정 작업의 자동 스케줄링을 방지할 수 있습니다:

~~~js
gantt.attachEvent("onBeforeTaskAutoSchedule", (task, start, link, predecessor) => {
    return !task.completed;
});
~~~

## 완료된 작업의 스케줄링

기본적으로 자동 스케줄링 알고리즘이 완료된 작업(진행률이 1인 작업)과 미완료된 작업을 처리하는 방식에는 차이가 없습니다.

선택적으로 [auto_scheduling.use_progress](api/config/auto_scheduling.md#use_progress) 구성을 활성화하여 이 동작을 변경할 수 있습니다:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    use_progress: true
};
 
gantt.init("gantt_here");
~~~

구성이 활성화되면 완료된 작업은 크리티컬 경로 및 자동 스케줄링에서 제외됩니다.

API 페이지에서 자세한 내용을 확인할 수 있습니다: [API 페이지](api/config/auto_scheduling_use_progress.md).

## API 개요

사용 가능한 메서드와 속성 목록:

- [auto_scheduling](api/config/auto_scheduling.md)
- [project_start](api/config/project_start.md)
- [project_end](api/config/project_end.md)
- [autoSchedule](api/method/autoschedule.md)
- [isUnscheduledTask](api/method/isunscheduledtask.md)
- [findCycles](api/method/findcycles.md)
- [isCircularLink](api/method/iscircularlink.md)
- [getConnectedGroup](api/method/getconnectedgroup.md)
- [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md)

### 활성화

Gantt 차트에서 자동 스케줄링을 활성화하려면 **auto_scheduling** 구성의 **enabled** 속성을 *true*로 설정합니다:

~~~js
gantt.config.auto_scheduling = {
    enabled: true
};
~~~

### 엄격 모드

기본적으로 작업은 제약 조건이 위반될 때만 다시 스케줄링됩니다.
언제나 가장 이른 날짜로 재스케줄링하려면 [auto_scheduling.gap_behavior](api/config/auto_scheduling.md#gap_behavior) 속성을 사용합니다:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false,
    gap_behavior: "compress"
};
~~~

:::note
버전 6.1.0 ~ 7.1.3에서는 [auto_scheduling_compatibility](api/config/auto_scheduling_compatibility.md) 옵션이 활성화될 때에만 구성이 작동한다는 점에 유의하십시오.
:::

### 초기 자동 스케줄링

[auto_scheduling.schedule_on_parse](api/config/auto_scheduling.md#schedule_on_parse) 속성은 데이터 로드 시 자동 스케줄링을 수행할지 여부를 정의합니다. 기본값은 *true*입니다:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_on_parse: true
};
~~~

### 프로젝트 제약의 상속

[auto_scheduling.project_constraint](api/config/auto_scheduling.md#project_constraint) 속성은 특정 제약 유형이 지정되지 않은 작업이 부모 프로젝트로부터 제약 유형을 상속할지 여부를 정의합니다:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    project_constraint: true
};
~~~

### 프로젝트 재계산

전체 프로젝트의 일정을 재계산하려면 [autoSchedule](api/method/autoschedule.md) 메서드를 사용합니다:

~~~js
gantt.autoSchedule();
~~~

특정 작업에서 시작해 일정을 재계산하려면 작업의 ID를 [autoSchedule](api/method/autoschedule.md) 메서드에 인수로 전달합니다:

~~~js
gantt.autoSchedule(taskId);
~~~

### 작업이 미스케줄되었는지 확인

작업이 미스케줄되었는지 확인해야 하는 경우 작업 객체를 인수로 전달하여 [isUnscheduledTask](api/method/isunscheduledtask.md) 메서드를 사용합니다:

~~~js
const isUnscheduled = gantt.isUnscheduledTask(task);
~~~

### 원형 참조 검색

차트의 모든 원형 참조를 찾으려면 [findCycles](api/method/findcycles.md) 메서드를 사용합니다:

~~~js
gantt.findCycles();
~~~

### 링크가 원형인지 확인

링크가 원형인지 확인해야 하는 경우 [isCircularLink](api/method/iscircularlink.md) 메서드를 사용할 수 있습니다:

~~~js
const isCircular = gantt.isCircularLink(link);
~~~

### 연결된 작업 및 링크 가져오기

작업이 연결된 다른 작업과 링크 목록을 얻으려면 [getConnectedGroup](api/method/getconnectedgroup.md) 메서드를 사용합니다:

~~~js
gantt.getConnectedGroup(18);
// => {links:["16", "17", "18"], tasks:[18, 17, 19, 20]}
~~~

## 스케줄링 API {#scheduling-api}

`auto_scheduling` 플러그인과 함께 [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md)을 사용하면 스케줄을 데이터로 검사하고, 변경 사항을 미리 보거나 적용할 수 있습니다. `enabled` 설정은 자동 스케줄링을 제어합니다. 애플리케이션에서 실행 시점을 제어하는 경우 스케줄링 메서드를 명시적으로 호출하세요.

| 메서드 | 차트를 변경하는가? | 용도 |
| --- | --- | --- |
| `preview()` | 아니요 | 제안된 편집의 스케줄링 효과를 미리 봅니다. |
| `analyze()` | 아니요 | 수락된 차트의 잉여 시간, 크리티컬 경로 및 순환을 읽습니다. |
| `solve()` | 예 | `gantt.autoSchedule()`처럼 재계산하고 결과를 반환합니다. |
| `apply()` | 예 | 변경 집합을 기록한 다음 선택적으로 차트를 스케줄링합니다. |

레벨링, 부하 보고, 후보 비교 및 인력 배치에는 [해당 기능을 지원하는 스케줄링 공급자](guides/planning-engine.md)를 사용하세요.

### 재계산 및 결과 읽기

`solve()` 메서드는 날짜, 충돌 및 순환을 반환합니다. 실행이 취소되었거나 스케줄링이 이미 진행 중이면 `null`을 반환합니다.

~~~js
const result = gantt.ext.autoScheduling.solve({ subtree: { task: 5 } });
if (result) {
    for (const update of result.updates) {
        console.log(update.id, update.start_date, update.end_date);
    }
}
~~~

### 변경 사항 미리 보기 {#previewing-a-change}

편집 내용을 [변경 집합](api/other/autoscheduling-ext.md#scheduling-changes)으로 설명하세요. 미리 보기는 해당 편집으로 인해 발생하는 스케줄 변경을 보고합니다. 입력한 편집 자체는 `updates`에 변경으로 나타나지 않습니다.

~~~js
const changes = {
    tasks: { update: [{ id: 5, start_date: new Date(2027, 3, 5) }] },
    links: { add: [{ source: 2, target: 7, type: gantt.config.links.finish_to_start }] }
};
const preview = gantt.ext.autoScheduling.preview(changes, {
    analytics: { criticalPath: true }
});
const newConflicts = preview.conflicts.filter(conflict => conflict.isNew);
~~~

변경을 적용하기 전에 `preview.cycles`와 `newConflicts`를 확인하세요. `summary.finishBefore`와 `summary.finishAfter`를 사용하여 프로젝트 종료일에 미치는 영향을 표시할 수 있습니다. 편집을 추가하지 않고 현재 차트가 어떻게 스케줄링되는지 보려면 `preview(null)`을 호출하세요.

미리 보기는 호출 시점의 데이터를 기준으로 합니다. 편집을 수락하거나 실행 취소한 후, 데이터를 다시 로드하거나 달력 또는 스케줄링 옵션을 변경한 후에는 다시 실행하세요.

### 잉여 시간 및 크리티컬 경로 읽기

현재 수락된 스케줄을 검사하려면 `analyze()`를 사용하세요. 기본적으로 잉여 시간과 크리티컬 경로를 모두 계산합니다. 순환이 있으면 분석을 사용할 수 없을 수 있습니다.

~~~js
const { analytics } = gantt.ext.autoScheduling.analyze();
if (analytics.status === "available") {
    console.log(analytics.criticalPath?.tasks, analytics.slack);
}
~~~

### 변경 집합 적용

수락된 변경 집합은 `apply(changes)`로 기록합니다. 이후 재계산하려면 `{ solve: true }`를 전달하세요. Gantt는 기록 전에 입력을 검증하고, 일반 업데이트 이벤트를 사용하며, Undo 플러그인이 활성화된 경우 변경 사항을 하나의 실행 취소 단계로 묶습니다. 이벤트 핸들러가 기록을 중단할 수 있습니다. `status: "stopped"`를 확인하고 진행 방법을 결정하기 전에 `applied`와 `stoppedAt`을 검사하세요.

~~~js
const result = gantt.ext.autoScheduling.apply(changes, { solve: true });
if (result.status === "stopped") {
    console.log(result.stoppedAt, result.applied);
}
~~~

### 작업 드래그 미리 보기

드래그 중에 `preview()`와 `analyze()`는 드래그가 시작되기 전의 스케줄을 읽습니다. 드롭 시 기록될 날짜와 기간을 `{ interactive: true }`와 함께 `preview()`에 전달하세요. 이는 이동 시 적용되는 제약 조건을 포함한 사용자 편집의 동작을 모델링합니다. 여러 작업이 함께 이동하는 경우 영향을 받는 모든 작업을 포함하세요. 업데이트를 스로틀링하거나 애니메이션 프레임당 최대 한 번만 미리 보기를 실행하세요.

### 새 링크 미리 보기 {#previewing-a-new-link}

[onLinkDragStart](api/event/onlinkdragstart.md)로 미리 보기를 설정하고, 포인터가 움직일 때 [onLinkDragMove](api/event/onlinkdragmove.md)로 업데이트하세요. 드래그에 대상 작업이 있는지 확인하고, 두 끝점 플래그에서 링크 유형을 추론한 다음, 후보를 미리 보기 전에 [isLinkAllowed](api/method/islinkallowed.md)를 확인하세요. `link_landing_area`가 false여도 작업 바는 유효한 대상이 될 수 있습니다.

~~~js
function previewLink(state) {
    const { link_source_id: source, link_target_id: target } = state;
    if (target == null || source === target) return null;

    const types = gantt.config.links;
    const type = state.link_from_start
        ? (state.link_to_start ? types.start_to_start : types.start_to_finish)
        : (state.link_to_start ? types.finish_to_start : types.finish_to_finish);
    const link = { source, target, type };
    if (!gantt.isLinkAllowed(link)) return null;

    return gantt.ext.autoScheduling.preview({ links: { add: [link] } });
}
~~~

스로틀링된 move 핸들러에서 이 함수를 호출하세요. 드롭으로 링크가 생성되지 않는 경우에도 [onLinkDragEnd](api/event/onlinkdragend.md)에서 임시 미리 보기를 지우세요.

### 서버에서 저장 검증

Node 빌드에서 스케줄링 플러그인을 활성화한 Gantt 인스턴스를 만들고 현재 프로젝트를 로드하세요. 제안된 변경 사항을 `preview()`에 전달하면 저장 전에 새로 발생하는 충돌과 순환을 확인할 수 있습니다. Gantt는 프로젝트를 읽고 기록하지 않은 채 제안된 결과를 반환합니다.

~~~js
const { Gantt } = require("@dhx/gantt-node");

function validateSave(projectData, changes) {
    const chart = Gantt.getGanttInstance({
        plugins: { auto_scheduling: true },
        config: {
            auto_scheduling: { enabled: true, schedule_on_parse: false },
            work_time: true
        },
        data: projectData
    });
    try {
        const result = chart.ext.autoScheduling.preview(changes);
        return {
            conflicts: result.conflicts.filter(conflict => conflict.isNew),
            cycles: result.cycles.filter(cycle => cycle.isNew)
        };
    } finally {
        chart.destructor();
    }
}
~~~

## 이벤트 목록

다음과 같은 이벤트를 사용할 수 있습니다:

- [onBeforeAutoSchedule](api/event/onbeforeautoschedule.md)
- [onAfterAutoSchedule](api/event/onafterautoschedule.md)
- [onBeforeTaskAutoSchedule](api/event/onbeforetaskautoschedule.md)
- [onAfterTaskAutoSchedule](api/event/onaftertaskautoschedule.md)
- [onCircularLinkError](api/event/oncircularlinkerror.md)
- [onAutoScheduleCircularLink](api/event/onautoschedulecircularlink.md)
- [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md)
- [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md)

~~~js
// 자동 스케줄링이 시작되기 전에
gantt.attachEvent("onBeforeAutoSchedule", (taskId) => {
    // 사용자 정의 로직
    return true;
});

// 자동 스케줄링이 끝난 후
gantt.attachEvent("onAfterAutoSchedule", (taskId, updatedTasks) => {
    // 사용자 정의 로직
});

// 특정 작업이 다시 일정이 조정되기 전에
gantt.attachEvent("onBeforeTaskAutoSchedule", (task, start, link, predecessor) => {
    // 사용자 정의 로직
    return true;
});

// 특정 작업이 다시 일정이 조정된 후
gantt.attachEvent("onAfterTaskAutoSchedule", (task, start, link, predecessor) => {
    // 사용자 정의 로직
});

// 원형 참조가 감지되어 자동 스케줄링이 불가한 경우
gantt.attachEvent("onCircularLinkError", (link, group) => {
    // 사용자 정의 로직
});

// 자동 스케줄링 중 원형 링크를 발견한 경우
gantt.attachEvent("onAutoScheduleCircularLink", (groups) => {
    // 사용자 정의 로직
});
~~~

## 버전 호환성 {#version-compatibility}

마우스 포인터로 작업의 날짜를 이동시키거나 라이트박스를 통해 날짜를 변경할 때, 작업은 자동으로 두 가지 제약 유형 중 하나를 받게 됩니다: **start no earlier than+%start date%** 또는 **finish no later than+%end date%**, 선택한 계획 전략에 따라 다릅니다.

따라서 UI에서 늦은 날짜가 설정되어 있는 경우 해당 작업이 가장 빠른 날짜로 스케줄링되지 않습니다. 이 점은 특히 차트에 기본적으로 제약 조건이 표시되지 않는 경우 준비되지 않은 사용자에게 혼란스러울 수 있습니다.

**v9.1** 부터는 [auto_scheduling.show_constraints](api/config/auto_scheduling.md#show_constraints) 속성을 사용해 제약 조건 표시를 활성화할 수 있습니다. 구 버전에서는 차트에 제약 조건을 추가하기 위해 [addTasklayer](api/method/addtasklayer.md) 메서드를 사용해야 합니다.

[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)

이 동작은 v6.1 이전의 auto scheduling 로직과 다르며 MS Project와 같은 방식으로 자동 계획이 작동하는 것이므로 올바른 동작으로 간주됩니다.

원치 않는 경우 아래와 같은 방법으로 6.1 이전 버전의 자동 스케줄링으로 되돌릴 수 있습니다. 제약 조건을 비활성화합니다:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false
};
~~~

### 관련 API
- [auto_scheduling](api/config/auto_scheduling.md)

### 변경 로그

- v10.1에서 [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md)과 [제약 조건 충돌 해결](#resolving-constraint-conflicts)이 추가되었습니다.

- v10.0에서 자동 스케줄링 엔진이 재작업되었습니다. 공개 API와 보이는 동작은 동일하게 유지되지만, 이전에 잘못 작동했던 케이스를 제외하고는 동일합니다. 전체 동작 변경 목록은 [migration guide](migration.md#auto-scheduling-v2)를 참고하십시오.