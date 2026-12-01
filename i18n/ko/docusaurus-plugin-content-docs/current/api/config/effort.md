---
sidebar_label: effort
title: effort 구성
description: "작업 공수, 작업량 단위 및 기본 스케줄링 모드를 구성합니다."
---

# effort

### Description

@short: 공수 기반 작업 계산을 구성합니다

@signature: effort: EffortConfig

### Details

차트를 초기화하기 전에 구성을 설정하세요.

| 속성 | 기본값 | 의미 |
| --- | --- | --- |
| `enabled: boolean` | `false` | 공수 계산을 활성화합니다. |
| `mode: "fixed_duration" \| "fixed_units" \| "fixed_work"` | `"fixed_duration"` | 모드를 지정하지 않은 작업에 적용되는 기본 스케줄링 모드입니다. |
| `effort_driven: boolean` | `false` | 값을 지정하지 않은 작업에 적용되는 기본 공수 기반 플래그입니다. 할당을 추가하거나 제거할 때 작업이 반응하는 방식에 영향을 줍니다. |
| `work_unit: "minute" \| "hour" \| "day" \| "week" \| "month" \| "year"` | `"hour"` | 작업량 단위입니다. |
| `hours_per_day: number` | `8` | 하루 전체 근무 시간 할당을 나타내는 할당 값입니다. 작업량 단위 및 할당 값과 일관되게 설정하세요. |

### Example

~~~js
gantt.config.effort = {
    enabled: true,
    mode: "fixed_duration",
    effort_driven: false,
    work_unit: "hour",
    hours_per_day: 8
};
~~~

### Related API

- [getTaskWork](api/method/gettaskwork.md)
- [task_work](api/template/task_work.md)

### Related guides

- [Effort-Driven Tasks](guides/effort-driven-tasks.md)

### Change log

- v10.1에서 추가됨.
