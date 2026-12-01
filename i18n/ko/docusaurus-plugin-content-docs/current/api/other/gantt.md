---
sidebar_label: Gantt
title: Gantt
description: "dhtmlxGantt 차트의 새로운 인스턴스를 생성하는 데 사용할 수 있는 팩토리 객체"
---

# Gantt

:::info
This functionality is available in the Gantt PRO version under the Commercial (since October 6, 2021), Enterprise and Ultimate licenses 
:::

### Description

@short: dhtmlxGantt 차트의 새로운 인스턴스를 생성하는 데 사용할 수 있는 팩토리 객체

@signature: Gantt: object

### Example

~~~jsx
// 전역 객체로 사용할 수 있습니다
const myGantt = Gantt.getGanttInstance();

// 또는 `dhtmlx-gantt.js`에서 모듈로 가져오기
import { Gantt } from 'dhtmlx-gantt';
...
const myGantt = Gantt.getGanttInstance();
~~~

## 메서드

- **getGanttInstance(ganttConfig)** - creates a new instance of dhtmlxGantt. Takes the following parameter:
    - **ganttConfig** - (*object*) optional, 새로운 Gantt 인스턴스용 구성 객체([configuration object](guides/multiple-gantts.md#gantt-instance-configuration))

예시:

~~~js
const myGantt = Gantt.getGanttInstance();
~~~

더 이상 필요하지 않으면, Gantt 인스턴스의 `destructor()` 메서드를 사용하여 파괴할 수 있습니다, 예를 들어:

~~~js
const myGantt = Gantt.getGanttInstance();
...
myGantt.destructor();
~~~

### registerSchedulingEngine {#registerschedulingengine}

`Gantt.registerSchedulingEngine(name: string, createEngine: () => SchedulingEngine): void`는 이름이 지정된 스케줄링 provider를 등록합니다. 팩토리는 각 차트마다 새 provider를 반환해야 합니다. 기본 제공 이름 `"v2"`는 예약되어 있습니다. 다른 이름을 다시 등록하면 이후 엔진 인스턴스에 사용되는 팩토리가 업데이트됩니다.

PRO 자동 스케줄링 플러그인을 사용하는 차트에서 등록한 엔진을 선택하려면 [auto_scheduling.engine](api/config/auto_scheduling.md#engine)을 설정하세요.

### createPlanningEngine {#createplanningengine}

`Gantt.createPlanningEngine(plen: PlanningEngineModule): SchedulingEngine`는 별도로 로드되고 초기화된 PlanningEngine 모듈을 위한 Gantt 어댑터를 생성합니다. 이 모듈은 호환되는 `Project` 생성자를 제공해야 하며, 생성자는 선택 설정 `{ dates?: "string" | "date" }`를 받습니다.

이 메서드는 `registerSchedulingEngine()`에 전달하는 팩토리 함수 내에서 사용하세요. 어댑터를 제공하는 PRO 브라우저 및 Node.js 번들에서 사용할 수 있습니다. 예제는 [Using PlanningEngine with Gantt](guides/planning-engine.md)를 참조하세요.

두 스케줄링 provider 메서드는 v10.1에서 추가되었습니다.