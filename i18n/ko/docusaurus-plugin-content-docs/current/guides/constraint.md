---
title: "제약 컨트롤"
sidebar_label: "제약 컨트롤"
---

# 제약 컨트롤

:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다.
:::

[간트 차트 작업의 시간 제약](guides/auto-scheduling.md#timeconstraintsfortasks)을 설정하는 복합 컨트롤입니다.

![제약 컨트롤](/img/constraint_control.png)

~~~js {3}
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "constraint", type: "constraint" },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~


**관련 샘플**: [프로젝트 시작 및 제약 조건으로 자동 스케줄링](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


## 초기화 {#initialization}

라이트박스 저장으로 새로운 의존성 충돌이 발생할 때 선택지를 표시하려면 [제약 조건 충돌 해결](guides/auto-scheduling.md#resolving-constraint-conflicts)을 사용하세요.

라이트박스에 **constraint** 컨트롤을 추가하려면 다음 단계를 따르십시오:

1. 라이트박스 구성에 섹션을 추가합니다:

~~~js {3}
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "constraint", type: "constraint" },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

2. 섹션에 레이블을 설정합니다:

~~~js
gantt.locale.labels.section_constraint = "Constraint";
~~~


**관련 샘플**: [프로젝트 시작 및 제약 조건으로 자동 스케줄링](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


## Properties {#properties}

다음 속성은 **constraint** 컨트롤에서 특히 중요하며 일반적으로 설정하는 속성입니다(전체 목록은 [여기](api/config/lightbox.md)를 참조하십시오):

- **name** - (*string*) 섹션 이름 
- **type** - (*string*) [섹션 컨트롤](guides/default-edit-form.md#lightboxcontrols)의 유형

