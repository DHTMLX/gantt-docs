---
sidebar_label: PlanningEngine
title: "Gantt에서 PlanningEngine 사용하기"
description: "스케줄링 엔진을 선택하고 리소스 레벨링, 평가, 인력 배치를 위해 PlanningEngine을 사용합니다."
---

# Gantt에서 PlanningEngine 사용하기

:::info
엔진 선택에는 Gantt PRO의 `auto_scheduling` 플러그인이 필요합니다. PlanningEngine 어댑터를 사용하려면 [Gantt.createPlanningEngine](api/other/gantt.md#createplanningengine)을 제공하는 번들이 필요합니다.
:::

v10.1에서 Gantt는 기본적으로 내장 v2 엔진을 사용합니다. 리소스 레벨링, 후보 평가, 인력 배치로 스케줄링을 확장하려면 차트가 DHTMLX PlanningEngine을 사용하도록 구성합니다.

PlanningEngine은 별도의 제품입니다. 설치 및 API 세부 정보는 [PlanningEngine 문서](https://docs.dhtmlx.com/planning-engine/)를 참조하십시오.

## 공급자 선택 {#select-a-provider}

차트를 만들기 전에 호환되는 별도의 PlanningEngine 모듈을 로드하고 초기화합니다. 이 모듈은 [Gantt.createPlanningEngine](api/other/gantt.md#createplanningengine)이 받는 `Project` 생성자를 제공해야 합니다. 초기화 전에 차트 구성에서 공급자를 등록하고, 자동 스케줄링을 활성화한 다음 공급자 이름을 선택합니다.

~~~js
Gantt.registerSchedulingEngine(
    "plen",
    () => Gantt.createPlanningEngine(planningEngineModule)
);

gantt.plugins({ auto_scheduling: true });
gantt.config.auto_scheduling = { enabled: true, engine: "plen" };
gantt.init("gantt_here");
~~~


등록은 전역으로 적용됩니다. 각 차트는 자체 공급자 인스턴스를 사용합니다. Gantt는 처음 사용할 때 인스턴스를 만들고, 인스턴스가 교체되거나 차트가 소멸될 때 해제합니다. 이미 등록된 이름을 다시 등록하면 이후에 생성되는 공급자 인스턴스에 영향을 줍니다. 내장 이름 `"v2"`는 예약되어 있습니다. 등록되지 않은 이름이나 호환되지 않는 공급자는 처음 사용할 때 오류를 발생시킵니다.

## 스케줄링 데이터의 출처 {#scheduling-data}

PlanningEngine은 차트에 로드된 데이터를 스케줄링합니다. 프로젝트 데이터를 공급자나 [ext.autoScheduling](api/other/autoscheduling-ext.md) 메서드에 전달하지 않습니다.

- 작업, 링크, 리소스, 할당을 [gantt.parse()](api/method/parse.md) 또는 [gantt.load()](api/method/load.md)를 사용하여 Gantt의 일반적인 [데이터 형식](guides/loading.md)으로 로드합니다.
- 각 호출은 그 시점의 차트(작업, 링크, 캘린더, 스케줄링 설정)를 읽습니다. 리소스를 사용하는 호출은 차트의 리소스와 할당도 읽습니다. 이후의 편집과 다시 로드한 내용은 추가 단계 없이 다음 호출에서 사용됩니다.
- 메서드는 옵션을 받으며, 지원되는 경우 [변경 세트](api/other/autoscheduling-ext.md#scheduling-changes)도 받습니다. 변경 세트는 차트를 기준으로 작업, 링크, 할당을 추가, 업데이트 또는 제거합니다. 로드하지 않고 제안된 변경 사항을 스케줄링할 때 사용합니다.
- `preview()`, `analyze()`, `evaluate()`, `slots()`, `suggestAssignments()`는 아무것도 기록하지 않습니다. `solve()`, `level()`, `apply()`는 차트에 기록합니다.

~~~js
gantt.parse({
    tasks: [
        { id: 1, text: "Design", start_date: new Date(2027, 3, 5), duration: 2,
            owner_id: [{ resource_id: 10, value: 8 }] },
        { id: 2, text: "Review", start_date: new Date(2027, 3, 7), duration: 1 }
    ],
    links: [{ id: 1, source: 1, target: 2, type: "0" }],
    resources: [{ id: 10, text: "Maya", capacity: 8 }]
});

const scheduling = gantt.ext.autoScheduling;
const changes = {
    tasks: { add: [{ id: 3, text: "QA", start_date: new Date(2027, 3, 8), duration: 1 }] },
    links: { add: [{ source: 2, target: 3 }] }
};

// The chart plus the new task, scheduled. Nothing is written.
const proposal = scheduling.preview(changes);

// Write the task and link, then schedule the chart.
scheduling.apply(changes, { solve: true });
~~~

자동 스케줄링이 활성화되어 있으면 Gantt는 데이터를 파싱할 때 스케줄링합니다. [schedule_on_parse](api/config/auto_scheduling.md#schedule_on_parse)를 참조하세요. `preview()` 결과는 변경 세트가 만들어낼 날짜를 보여줍니다. 작업과 링크를 차트에 추가하는 것은 `apply()`뿐입니다. 변경 사항 없이 `solve()`를 호출하면 로드된 상태의 차트를 스케줄링하므로 작업 3은 포함되지 않습니다.

### 차트에 없는 데이터 스케줄링 {#separate-dataset}

데이터셋을 차트에 추가하지 않고 스케줄링하려면 별도의 Gantt 인스턴스에 로드합니다. 예를 들어 서버의 시나리오나 가져올 예정인 프로젝트에 사용합니다. `container`가 없으면 [Gantt.getGanttInstance()](guides/multiple-gantts.md)는 인스턴스를 렌더링하지 않고 초기화합니다. 이 인스턴스에 차트와 동일한 플러그인, 공급자, 근무 시간, 캘린더, 기간 단위를 지정합니다. 그런 다음 해당 인스턴스에서 스케줄링 메서드를 호출하고, [serialize()](api/method/serialize.md)로 결과를 읽은 뒤 [destructor()](api/method/destructor.md)로 인스턴스를 해제합니다.

~~~js
function levelDataset(dataset, datasetCalendars) {
    const scratch = Gantt.getGanttInstance({
        plugins: { auto_scheduling: true },
        config: {
            work_time: gantt.config.work_time,
            duration_unit: gantt.config.duration_unit,
            auto_scheduling: { enabled: true, engine: "plen" }
        },
        calendars: datasetCalendars // the calendars that the dataset uses
    });

    try {
        scratch.parse(dataset);
        const result = scratch.ext.autoScheduling.level({ allowSplits: false });
        return { result, data: scratch.serialize() };
    } finally {
        scratch.destructor();
    }
}
~~~

별도 인스턴스에 대한 호출은 해당 인스턴스만 읽고 씁니다. 차트와 해당 데이터 프로세서는 영향을 받지 않습니다. 이 인스턴스는 자체 공급자 인스턴스를 가지며, Gantt가 인스턴스와 함께 해제합니다.

## 기능

| 기능 | 내장 | PlanningEngine 어댑터 |
| --- | --- | --- |
| 스케줄링 | 예 | 예 |
| 미리보기 | 예 | 예 |
| 슬랙 | 예 | 예 |
| 임계 경로 | 예 | 예 |
| 리소스 레벨링, 부하 프로필, 초과 할당 보고 | 아니요 | 예 |
| 후보 평가 | 아니요 | 예 |
| 스킬 매칭 및 할당 제안 | 아니요 | 예 |

지원되지 않는 기능이 필요한 호출은 오류를 발생시킵니다. 또한 PlanningEngine은 주, 월, 연 단위의 기간 단위, 1이 아닌 기간 단계, 요일별로 달라지는 캘린더 시간, 초 단위가 포함된 날짜 등 지원되지 않는 차트 설정을 거부합니다. 리소스 작업에는 할당과 용량에 대한 추가 제한이 있습니다. 레벨링은 정방향 스케줄링만 지원합니다.

슬랙, 임계 경로, 순환 분석은 선택한 엔진이 제공합니다. 기존의 두 작업 간 [getSlack](api/method/getslack.md) 호출은 계속해서 Gantt 자체 계산을 사용합니다. 결과는 공급자에 따라 다를 수 있습니다. PlanningEngine 어댑터가 의존성 순환을 감지하면 해당 차트에서는 슬랙과 임계 경로 분석을 사용할 수 없습니다. 어댑터는 제약 조건 충돌에 대한 의존성 ID를 제공하지 않으므로, 이 경우 충돌 대화 상자에서 의존성 비활성화를 제안할 수 없습니다.

## 리소스 스케줄링 {#resource-scheduling}

[ext.autoScheduling](api/other/autoscheduling-ext.md)을 사용하여 리소스 부하를 확인하거나 레벨링합니다. 먼저 작업, 리소스, 할당을 로드합니다. 변경 사항을 미리 볼 때를 포함하여 리소스 작업이 할당 저장소를 읽을 수 있도록 [process_resource_assignments](api/config/process_resource_assignments.md)를 활성화한 상태로 유지합니다.

PlanningEngine은 리소스 모델을 읽을 때 기존 데이터를 검사합니다. 할당은 `"default"` 또는 `"fixedDuration"` 모드를 사용해야 합니다. 기존 할당이 `"fixedDates"`를 사용하면, 호출이 해당 할당을 변경하지 않더라도 호출이 실패할 수 있습니다. 리소스 용량, 할당 값, 지연, 고정 기간은 지정하는 경우 유한한 음이 아닌 숫자여야 합니다.

~~~js
const scheduling = gantt.ext.autoScheduling;
const proposal = scheduling.preview(null, {
    level: { allowSplits: false },
    overallocations: true
});

const result = scheduling.level({ allowSplits: false });
~~~

`preview()`는 차트를 변경하지 않고 제안된 결과를 반환합니다. `level()`은 Gantt의 스케줄링 이벤트를 사용하여 새로운 날짜, 지연, 일시 중지를 기록하며, Undo 플러그인이 활성화되어 있으면 변경 사항을 하나로 묶습니다. 남아 있는 `overallocations`와 레벨링 패스 횟수 `rounds`를 반환합니다. 결과 저장에 대한 자세한 내용은 [리소스 레벨링과 일시 중지된 작업](guides/resource-leveling.md)을 참조하세요.

| 레벨링 옵션 | 의미 |
| --- | --- |
| `scope` | 선택한 `resources`, `tasks` 또는 `from`과 `to` 사이의 초과 예약 기간으로 레벨링을 제한합니다. 날짜는 해결할 과부하를 선택합니다. 작업은 해당 기간 밖으로 이동할 수 있습니다. |
| `basis` | `"hour"` 또는 `"day"` 버킷을 사용합니다. 기본값은 차트의 기간 단위에서 파생됩니다. |
| `order` | `"id"`, `"priority"` 또는 기본 `"standard"` 순서를 사용하여 양보할 작업을 선택합니다. 기본 순서는 후속 작업, 슬랙, 시작 날짜, 우선순위 순으로 고려합니다. |
| `withinSlackOnly` | `true`로 설정하면 프로젝트 종료 날짜를 유지합니다. 기본값은 `false`입니다. |
| `clearFirst` | `false`로 설정하면 기존 지연과 일시 중지에서 시작합니다. 기본적으로 Gantt는 레벨링 전에 범위 내 이동 가능한 작업의 지연과 일시 중지를 지웁니다. |
| `allowSplits` | `false`로 설정하면 작업 전체를 지연시킵니다. 기본값은 `true`이며, 작업 내 일시 중지를 허용합니다. |
| `step` | `"skip"`을 사용하면 초과 예약된 구간 전체를 한 번에 넘어갑니다. 기본값 `"minimal"`은 가장 작은 단계를 사용합니다. |

초과 예약 기간을 보고하려면 `solve()`, `analyze()` 또는 `preview()`와 함께 `overallocations: true`를 사용합니다. 각 결과는 리소스와 해당 `windows`(날짜, 용량, 최대치, 총 과부하, 영향을 받는 작업)를 식별합니다. 레벨링은 과부하가 남아 있는 이유도 보고할 수 있습니다.

`preview()`에 `profile: { from, to, resources?, basis?, tasks? }`를 추가하면 시작 시점이 `[from, to)`에 있는 각 버킷의 부하와 용량을 반환합니다. 선택 필드 `tasks`의 기본값은 `"none"`입니다. 관련 작업을 포함하려면 `"overallocated"` 또는 `"all"`을 사용합니다. 부하와 용량은 할당 값과 동일한 단위를 사용합니다.

할당 편집은 `value`(기본값 8), `mode`(`"default"` 또는 `"fixedDuration"`), `delay`(작업 시작부터의 근무 시간, 기본값 0), `duration`(`"fixedDuration"`에 필수)을 지원합니다. 필요한 ID는 [변경 세트 참조](api/other/autoscheduling-ext.md#scheduling-changes)를 확인하세요.

## 대안 계획 비교

`{ id, changes }` 후보의 배열을 `evaluate()`에 전달합니다. 각 후보는 현재 차트와 독립적으로 비교됩니다. 레벨링된 대안도 함께 비교하려면 `level: true`를 설정하거나 레벨링 옵션을 전달합니다. 특정 작업 ID의 지표를 포함하려면 `focus`를 사용합니다. 레벨링과 함께 `clearFirst: true`를 사용하면 이동 가능한 작업의 기존 지연과 일시 중지가 없는 기준선에서 후보를 비교합니다.

~~~js
const comparison = gantt.ext.autoScheduling.evaluate([
    { id: "extend-review", changes: { tasks: { update: [{ id: 5, duration: 4 }] } } },
    { id: "delay-handoff", changes: { links: { update: [{ id: 7, lag: 1 }] } } }
], { level: true, focus: [5] });
~~~

결과에는 `baseline` 지표와 입력 순서대로의 `candidates` 배열이 포함됩니다. 후보는 지표 대신 `error`를 반환할 수 있습니다. 각 후보의 `scheduled` 또는 `leveled` 결과에서 완료 날짜, 과부하, 충돌, 순환을 비교합니다. `cost`가 낮을수록 이 공급자 기준으로 더 좋은 점수입니다.

## 리소스 할당 제안

`slots(pool, requirements)`로 적격한 작업자와 기존 할당을 식별한 다음, `suggestAssignments(slots, options?)`로 인력 배치 변경 세트를 제안합니다. 풀에는 `workers` 배열이 있습니다. 각 작업자는 차트 `resource` ID와 `id` 및 `value`를 가진 선택적 `skills`를 가집니다. 각 요구 사항에는 고정된 `id`, `task` ID, `matches` 조건이 있습니다. 조건에는 `skill` ID, 선택적 `value`(기본값 1), 선택적 `op`(기본값 `"at_least"`, 또는 `"no_more"`, `"equal"`)가 있습니다. 요구 사항에는 `count`(기본값 1), `units`(기본값 8), `assignments`의 기존 할당 ID도 설정할 수 있습니다.

~~~js
const scheduling = gantt.ext.autoScheduling;
const slots = scheduling.slots({
    workers: [
        { resource: 2, skills: [{ id: "review", value: 2 }] },
        { resource: 3, skills: [{ id: "review", value: 1 }] }
    ]
}, [
    { id: "design-review", task: 5, matches: [{ skill: "review" }] }
]);

const proposal = scheduling.suggestAssignments(slots);
const preview = scheduling.preview(proposal.changes);
~~~

기본적으로 제안은 비어 있는 슬롯을 채웁니다. 부적격 할당을 교체하려면 `targets`에 `"broken"`을 포함하고, 적격 할당의 변경을 고려하려면 `"valid"`를 포함합니다. 선택한 할당 ID를 보호하려면 `fixed`, 최적화 패스를 제어하려면 `passes`, 새로운 인원을 투입하는 비용을 반영하려면 `newResourcePenalty`를 사용합니다. `level`을 사용하면 공급자는 레벨링 후 제안된 각 단계를 평가합니다. `level`과 함께 `clearFirst`를 사용하면 이동 가능한 작업의 이전 지연과 일시 중지를 제거하는 작업도 반환되는 변경 세트에 포함됩니다.

변경 세트를 기록하기 전에 `steps`, `unfilled`, `invalid`, 그리고 `baseline` 및 `proposed` 지표를 검토합니다. 승인된 제안은 `scheduling.apply(proposal.changes)`로 적용합니다. 적용 시 레벨링된 일정도 함께 기록하려면 `{ level: true }`를 포함합니다.

## 샘플 {#samples}

Commercial, Enterprise 및 Ultimate 패키지에는 `samples/19_planning_engine`에 8개의 PlanningEngine 샘플이 포함되어 있습니다. [PlanningEngine 샘플을 온라인에서 열기](https://docs.dhtmlx.com/gantt/samples/?sample=%2719_planning_engine/01_auto_scheduling_preview.html%27&amp;filter=%27%27).
