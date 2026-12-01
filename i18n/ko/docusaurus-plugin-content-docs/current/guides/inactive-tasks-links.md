---
title: "비활성 태스크와 링크"
sidebar_label: "비활성 태스크와 링크"
description: "태스크, 프로젝트 브랜치 및 종속성을 프로젝트에 유지한 채 스케줄링에서 제외합니다"
---

# 비활성 태스크와 링크

태스크 또는 링크에 `active: false`를 설정하면 해당 항목을 프로젝트에 유지하면서
[자동 스케줄링](guides/auto-scheduling.md)에서 제외할 수 있습니다. Gantt는 태스크 행,
바 또는 종속성 선에 비활성 스타일을 적용합니다. `active: true`를 설정하거나 필드를 생략하면
해당 항목이 스케줄링에 참여합니다.

## 태스크 또는 링크 비활성화

항목을 로드하거나 추가할 때 `active: false`를 포함합니다. 이미 로드된 항목은 속성을 변경한 후
해당 업데이트 메서드를 호출합니다:

~~~js
const task = gantt.getTask(taskId);
task.active = false;
gantt.updateTask(taskId);

const link = gantt.getLink(linkId);
link.active = false;
gantt.updateLink(linkId);
~~~

변경 사항을 스케줄링 및 렌더링과 동기화하려면 업데이트 메서드를 사용하세요. 프로젝트를 서버에
저장하는 경우 `active`를 태스크 또는 링크 데이터와 함께 저장해야 합니다.

타임라인에서 종속성의 활성 상태를 변경하려면 기본 제공 [컨텍스트 메뉴](guides/context-menu.md)의
**Activate link** 또는 **Deactivate link**를 사용합니다.

## Gantt가 활성 상태를 판단하는 방법 {#how-gantt-determines-activity}

- 태스크 자신의 `active` 필드 또는 상위 태스크 중 하나의 `active` 필드가 `false`이면 해당 태스크는 비활성입니다.
  요약 태스크를 비활성화해도 하위 태스크에 저장된 플래그는 그대로 유지됩니다.
- 링크 자신의 `active` 필드가 `false`이거나 양쪽 끝점 중 하나가 비활성이면 해당 링크는 비활성입니다.
  A → B → C 체인에서 B를 비활성화하면 두 종속성이 모두 스케줄링에서 제외됩니다. Gantt는
  A에서 C로 향하는 종속성을 새로 만들지 않습니다.

실제 적용되는 상태를 확인하려면 [isTaskActive](api/method/istaskactive.md) 및
[isLinkActive](api/method/islinkactive.md)를 사용합니다:

~~~js
const taskParticipates = gantt.isTaskActive(taskId);
const linkParticipates = gantt.isLinkActive(linkId);
~~~

## 프로젝트에 미치는 영향

- 비활성 태스크는 날짜를 유지합니다. 스케줄러는 해당 태스크를 건너뛰며, 후속 태스크에 영향을 주지 않고
  [임계 경로](guides/critical-path.md)에도 표시되지 않습니다.
- 활성 요약 태스크는 날짜를 도출하고 하위 태스크 기간을 계산할 때 비활성 하위 태스크를 건너뜁니다.
  롤업 바와 분할 태스크 표시에서도 비활성 하위 태스크를 건너뜁니다. 비활성 요약 태스크는
  여전히 하위 태스크로부터 기간을 도출합니다.
- 기본 제공 [리소스 패널](guides/resource-management.md)에서 비활성 태스크는 리소스 부하에
  반영되지 않습니다.

## 비활성 스타일 사용자 정의

| CSS 변수 | 적용 대상 |
|---|---|
| `--dhx-gantt-inactive-background` | 태스크 바 배경 |
| `--dhx-gantt-inactive-color` | 태스크 바 텍스트 |
| `--dhx-gantt-inactive-border` | 태스크 바 테두리, 기본값은 점선 |
| `--dhx-gantt-inactive-opacity` | 그리드 행 및 링크 투명도 |

해당 CSS 클래스는 태스크 바의 `gantt_task_inactive`, 그리드 행의 `gantt_row_inactive`,
타임라인 행의 `gantt_task_row_inactive`, 링크의 `gantt_link_inactive`입니다.

`samples/02_extensions/30_inactive_tasks.html` 예제에서는 그리드의 Active 체크박스, 비활성화할 수 있는
링크, 그리고 완전한 비활성 프로젝트 브랜치를 확인할 수 있습니다.
