---
sidebar_label: "작업량 기반 작업"
title: "작업량 기반 작업"
description: "일정을 편집할 때 작업의 작업량, 기간 및 자원 할당이 변경되는 방식을 제어합니다."
---

# 작업량 기반 작업

작업량 기반 일정(effort-driven scheduling)을 사용하면 작업의 작업량(work), 근무 기간 및 자원 할당 중 하나를 편집할 때 Gantt가 나머지 값을 조정하는 방식을 제어할 수 있습니다. 아래 워크플로우는 Gantt PRO의 [자원 할당](guides/resource-management.md#assigningresources)을 사용합니다.

## 작업량 계산 활성화

Gantt를 초기화하기 전에 [effort.enabled](api/config/effort.md)를 설정하고 작업 할당 값을 제공합니다. 각 할당의 `value`는 구성된 작업 단위로 표현한 전체 근무일당 할당량입니다. 기본값에서는 8이 전체 할당이고 4가 절반입니다.

Gantt는 작업량을 작업의 근무 구간에 전체 할당 값의 합계를 곱하고 `hours_per_day`로 나눈 값으로 계산합니다. 근무 구간과 작업량은 `effort.work_unit` 단위로 측정됩니다. 작업의 `duration`은 자체 [기간 단위](api/config/duration_unit.md)를 유지합니다.

~~~js
gantt.config.work_time = true;
gantt.config.effort = {
    enabled: true,
    mode: "fixed_work",
    effort_driven: false,
    work_unit: "hour",
    hours_per_day: 8
};

gantt.init("gantt_here");
gantt.parse({
    resources: [{ id: 2, text: "Maya" }, { id: 3, text: "Noah" }],
    tasks: [{
        id: 1,
        text: "Prepare design",
        start_date: new Date(2027, 3, 5),
        duration: 5,
        owner_id: [{ resource_id: 2, value: 8 }]
    }]
});

const task = gantt.getTask(1);
task.owner_id = [
    { resource_id: 2, value: 8 },
    { resource_id: 3, value: 8 }
];
gantt.updateTask(1);
const work = gantt.getTaskWork(1);
~~~

기본 근무 캘린더에서 두 번째 전체 할당을 추가하면 구간이 40근무 시간에서 20근무 시간으로 바뀌고, 작업량은 40시간으로 유지됩니다. 다른 [resource_property](api/config/resource_property.md)를 설정한 경우 `owner_id` 대신 해당 속성을 사용합니다.

## 스케줄링 모드 선택

`task.scheduling_mode` 또는 구성된 기본 모드를 사용합니다. Fixed duration에서는 할당량이 변경되면 작업량이 다시 계산됩니다. Fixed units 또는 Fixed work에서는 기간이 다시 계산됩니다. 할당 수가 변경될 때는 작업의 `effort_driven` 플래그도 영향을 줍니다.

| 편집 | Fixed duration | Fixed units | Fixed work |
| --- | --- | --- | --- |
| 기간 변경 | 작업량 재계산 | 작업량 재계산 | 할당량 재분배 |
| 작업량 변경 | 할당량 재분배 | 기간 재계산 | 기간 재계산 |
| 기존 할당량 변경 | 작업량 재계산 | 기간 재계산 | 기간 재계산 |
| 할당 추가 또는 제거, `effort_driven: false` | 작업량 재계산 | 작업량 재계산 | 기간 재계산 |
| 할당 추가 또는 제거, `effort_driven: true` | 할당량 재분배 | 기간 재계산 | 기간 재계산 |

할당량은 비례하여 재분배되며, 현재 모든 할당 값이 0이면 균등하게 재분배됩니다. Gantt는 새 기간을 도출할 때 시작 날짜를 유지합니다. 반올림과 최소 기간이 결과 작업량에 영향을 줄 수 있습니다. 총 할당량이 0이면 Gantt는 작업량으로부터 기간을 도출할 수 없습니다.

`scheduling_mode` 또는 `effort_driven`을 생략한 작업에는 구성된 기본값이 사용됩니다. 리프 작업에 제공된 `work`는 로드 시 그대로 유지됩니다. 작업량이 제공되지 않으면 Gantt는 작업의 근무 구간과 할당으로부터 이를 도출합니다. 요약 작업의 작업량은 하위 작업의 작업량으로부터 계산됩니다. 읽으려면 [getTaskWork](api/method/gettaskwork.md)를 사용합니다.

작업량 계산은 고급 작업 양식 또는 [batchUpdate](api/method/batchupdate.md) 내부의 작업 업데이트를 통해 제출된 할당 편집에도 적용됩니다. [일시 중지된 작업](guides/resource-leveling.md)은 지원되지 않습니다.

## 작업량 필드 편집 {#editing-effort-fields}

[task_work](api/template/task_work.md)를 사용하여 Work 열을 추가합니다. 일반 작업에는 number 에디터를 사용하고 요약 행에는 롤업된 작업량을 표시합니다. 작업의 모드를 편집하려면 select 에디터를 `scheduling_mode`에 매핑하고 모드 값을 옵션으로 제공합니다. 클래식 라이트박스에서는 `work`에 매핑된 필드, `scheduling_mode`에 매핑된 select, `effort_driven`에 매핑된 체크박스를 사용합니다.

~~~js
const labels = gantt.locale.labels;
const modes = [
    { key: "fixed_duration", label: labels.fixed_duration },
    { key: "fixed_units", label: labels.fixed_units },
    { key: "fixed_work", label: labels.fixed_work }
];

gantt.config.columns = [
    { name: "text", tree: true, width: "*" },
    {
        name: "work",
        label: labels.column_work,
        template: task => gantt.templates.task_work(task),
        editor: { type: "number", map_to: "work" }
    },
    {
        name: "scheduling_mode",
        label: labels.section_scheduling_mode,
        template: task => task.scheduling_mode ? labels[task.scheduling_mode] : "",
        editor: { type: "select", map_to: "scheduling_mode", options: modes }
    }
];

gantt.ext.inlineEditors.attachEvent("onBeforeEditStart", ({ id, columnName }) => {
    return columnName !== "work" || !gantt.isSummaryTask(gantt.getTask(id));
});
~~~

사용자 정의 로케일에서는 `column_work`, `section_work`, `section_scheduling_mode`, `fixed_duration`, `fixed_units`, `fixed_work`를 설정합니다. 사용자 정의 작업량 기반 체크박스의 캡션은 필드 구성 또는 앱의 로케일에서 제공합니다.

## 프레임워크 통합

- [React의 useEffortDriven 훅](integrations/react/hooks.md#useeffortdriven)은 래퍼 ref를 통해 작업량 필드를 읽고 업데이트합니다.
- [Vue의 useEffortDriven 컴포저블](integrations/vue/overview.md#effort-driven-tasks)은 동일한 헬퍼를 계산된 값으로 제공합니다.
- [Angular](integrations/angular/overview.md#effort-driven-tasks)는 `ready` 이벤트로 받은 Gantt 인스턴스를 사용합니다.
