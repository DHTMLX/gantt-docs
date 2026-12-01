---
sidebar_label: 고급 작업 양식
title: 고급 작업 양식
description: "고급 작업 양식에서 탭, 필드, 의존성 편집 및 유효성 검사를 구성합니다."
---

# 고급 작업 양식

:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다.
:::

고급 작업 양식은 탭, 행과 열, 기본 제공 의존성 편집, 자원 할당 및 필드 수준 유효성 검사를 지원합니다.

## 양식 활성화

Gantt를 초기화하기 전에 [`task_form` 플러그인](api/method/plugins.md)을 활성화합니다.

~~~js
gantt.plugins({ task_form: true });
gantt.init("gantt_here");
~~~

작업을 더블 클릭하거나 [`gantt.showLightbox(id)`](api/method/showlightbox.md)를 호출하여 양식을 엽니다. 플러그인을 활성화한 상태에서 클래식 라이트박스를 사용하려면 [`gantt.config.lightbox.advanced`](api/config/lightbox.md)를 `false`로 설정합니다. 이 설정은 양식이 닫혀 있을 때 변경합니다.

기본 제공 레이아웃은 작업 유형에 따라 달라집니다.

| 작업 유형 | 기본 제공 레이아웃 |
| --- | --- |
| Task | General, Predecessors, Successors, Resources 및 Advanced |
| Project | General 및 Advanced, 읽기 전용 기간 필드 포함 |
| Milestone | General, Predecessors, Successors 및 Advanced, 단일 날짜 기간 필드 포함 |

Gantt는 기능을 사용할 수 없는 필드를 건너뛰고, 렌더링할 수 있는 필드가 없는 탭은 생략합니다.

## 전체 기본 구성 {#default-configuration}

다음은 작업, 프로젝트 및 마일스톤에 대한 기본 제공 레이아웃입니다. 플러그인은 이 레이아웃을 자동으로 사용합니다.
기본값을 대체하고 개별 필드나 탭을 편집하려면 이 구성을 복사하여 사용합니다.
설치된 버전의 기본값 사본이 필요하면 `getDefaultSections(type)`을 사용합니다.

~~~js
gantt.plugins({ task_form: true });

gantt.config.lightbox.sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                {
                    cols: [
                        { name: "type", type: "typeselect", map_to: "type" },
                        { name: "progress", type: "progress", map_to: "progress" }
                    ]
                },
                { name: "time", type: "duration", map_to: "auto" }
            ]
        },
        {
            name: "predecessors",
            children: [
                { name: "predecessors", type: "predecessors" }
            ]
        },
        {
            name: "successors",
            children: [
                { name: "successors", type: "successors" }
            ]
        },
        {
            name: "resources",
            children: [
                { name: "resources", type: "resource_selector", map_to: "auto" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                {
                    cols: [
                        { name: "work", type: "work" },
                        { name: "scheduling_mode", type: "scheduling_mode" }
                    ]
                },
                { name: "effort_driven", type: "effort_driven" },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                },
                {
                    cols: [
                        { name: "hide_bar", type: "switch", map_to: "hide_bar" },
                        { name: "rollup", type: "switch", map_to: "rollup" }
                    ]
                }
            ]
        }
    ]
};

gantt.config.lightbox.project_sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                { name: "type", type: "typeselect", map_to: "type" },
                { name: "time", type: "duration", readonly: true, map_to: "auto" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                { name: "work", type: "work", readonly: true },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                }
            ]
        }
    ]
};

gantt.config.lightbox.milestone_sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                { name: "type", type: "typeselect", map_to: "type" },
                { name: "time", type: "duration", single_date: true, map_to: "auto" }
            ]
        },
        {
            name: "predecessors",
            children: [
                { name: "predecessors", type: "predecessors" }
            ]
        },
        {
            name: "successors",
            children: [
                { name: "successors", type: "successors" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                },
                {
                    cols: [
                        { name: "hide_bar", type: "switch", map_to: "hide_bar" },
                        { name: "rollup", type: "switch", map_to: "rollup" }
                    ]
                }
            ]
        }
    ]
};

gantt.init("gantt_here");
~~~

## 레이아웃 구성 {#layout}

단일 패널에는 [`lightbox.sections`](api/config/lightbox.md)를 항목 배열로 설정하고, 탭 양식에는 `{ tabs: [...] }`로 설정합니다. 양식은 현재 작업 유형에 대한 사용자 레이아웃을 가장 먼저 사용하고, 그다음 공유 `sections` 레이아웃, 마지막으로 해당 유형의 기본 제공 레이아웃을 사용합니다. 사용자 정의 작업 유형은 적용되는 앱 레이아웃이 없으면 기본 제공 작업 레이아웃을 사용합니다. 유형별로 별도의 레이아웃을 유지하려면 `project_sections`, `milestone_sections` 또는 `<type>_sections`를 사용합니다.

각 탭은 `name` 또는 `id`, `label`, `hidden` 및 `children`을 정의할 수 있습니다. `children`을 사용하여 섹션 항목을 나열합니다. 섹션 항목은 다음 중 하나일 수 있습니다.

- `{ name: "ticket", type: "text", map_to: "ticket" }`와 같은 필드.
- `{ cols: [fieldA, fieldB] }`와 같이 나란히 배치되는 항목 그룹.
- `{ rows: [fieldA, fieldB] }`와 같이 세로로 쌓이는 항목 그룹.

`cols`와 `rows`를 중첩하면 두 방향을 함께 구성할 수 있습니다. 필드 또는 그룹의 `width`에는 픽셀 단위 숫자, `"120px"`와 같은 CSS 픽셀 문자열, 사용 가능한 행 너비에 대한 백분율, 또는 남은 공간에 대한 `"2fr"`와 같은 분수를 지정할 수 있습니다. 기본값은 `"1fr"`입니다. 필드 사이의 간격을 변경하려면 `--dhx-gantt-task-form-gutter`를 설정합니다.

기본 제공 레이아웃을 복사하면 기존 필드를 유지하면서 직접 만든 필드를 추가할 수 있습니다. 다음 예제는 General 탭에 두 개의 필드를 추가하고 프로젝트 및 마일스톤 레이아웃은 별도로 유지합니다.

~~~js
gantt.plugins({ task_form: true });

const form = gantt.ext.taskForm;
const layout = form.getDefaultSections("task");
const general = layout.tabs.find(tab => tab.name === "general");

if (general?.children) {
    general.children.push({
        cols: [
            { name: "ticket", label: "Ticket", type: "text", map_to: "ticket" },
            { name: "billable", label: "Billable", type: "switch", map_to: "billable", width: "30%" }
        ]
    });
}

gantt.config.lightbox.sections = layout;
gantt.config.lightbox.project_sections = form.getDefaultSections("project");
gantt.config.lightbox.milestone_sections = form.getDefaultSections("milestone");
gantt.init("gantt_here");
~~~

양식을 열기 전에 레이아웃과 기능 플래그를 설정합니다. 이후에 변경한 레이아웃이나 활성화된 기능을 적용하려면 양식을 다시 엽니다.

## 필드 선택 {#fields}

일반 필드에는 [라이트박스 섹션 컨트롤](guides/default-edit-form.md#lightboxcontrols)을 사용합니다. 일반적인 옵션으로는 `name`, `type`, `map_to`, `label`, `focus` 및 컨트롤에서 지원하는 경우 `readonly`가 있습니다. 양식은 숨겨진 탭에 있는 필드를 포함하여 `hidden`으로 표시된 필드를 읽고 저장합니다. 사용할 수 없는 필드는 렌더링과 저장 중에 건너뜁니다.

| 필드 유형 | 값 및 구성 |
| --- | --- |
| `text` | 선택적 `placeholder`가 있는 한 줄 문자열 입력입니다. |
| `switch` | 불리언 필드입니다. 작업 속성이 설정되지 않을 수 있는 경우 `default_value`를 사용하고, 스위치 옆의 텍스트에는 `switch_label`을 사용합니다. |
| `progress` | 백분율을 편집하고 `0.5`(50%)와 같은 분수로 저장합니다. 스테퍼는 기본적으로 0에서 100까지 5씩 증가합니다. |
| `combo` | `{ key, label }` 객체로 구성된 `options`에서 항목을 선택합니다. |
| `stepper` | 숫자를 편집합니다. `min`, `max` 및 `step`을 지원합니다. |
| `datepicker` | 단일 날짜를 편집하고 `Date`로 저장합니다. `Date` 또는 차트의 데이터 날짜 형식으로 된 문자열을 읽습니다. 필드 표시 형식을 설정하려면 `format`을 사용합니다. |
| `calendar` | 작업 캘린더를 선택합니다. 필드를 지우면 자동 캘린더 선택으로 돌아갑니다. 직접 선택지를 제공하려면 `options`를 설정합니다. 기본적으로 구성된 [calendar property](api/config/calendar_property.md)를 사용합니다. |
| `resource_selector` | [자원 할당](guides/resource-assignments.md)을 편집합니다. |
| `predecessors`, `successors` | 들어오는 의존성과 나가는 의존성을 편집합니다. [의존성 편집](#edit-dependencies)을 참조하세요. |

일부 필드 유형에는 활성화된 기능이 필요합니다.

| 유형 | 요구 사항 |
| --- | --- |
| `constraint` | `auto_scheduling` 플러그인 |
| `calendar` | 하나 이상의 애플리케이션 캘린더 |
| `work`, `scheduling_mode`, `effort_driven` | [작업량 기반 일정](guides/effort-driven-tasks.md#editing-effort-fields) |
| `auto_scheduling` | Gantt 구성에서 자동 일정이 활성화됨 |
| `unscheduled` | [`show_unscheduled`](api/config/show_unscheduled.md)가 활성화됨 |

작업량 및 일정 필드 유형은 기본적으로 해당하는 작업 속성을 사용합니다. 별도의 애플리케이션 속성을 편집하려면 일반 컨트롤과 해당 `map_to` 옵션을 사용합니다.

### 의존성 편집 {#edit-dependencies}

`predecessors` 또는 `successors` 섹션을 사용하면 사용자가 연결된 작업, 의존성 유형 및 지연(lag)을 변경할 수 있습니다. 새 행은 finish-to-start 및 지연 0으로 시작합니다. 사용 가능한 의존성 유형 ID를 제한하려면 `link_types`를, 입력란을 숨기고 기존 지연을 유지하려면 `hide_lag: true`를, 편집 없이 의존성을 표시하려면 `readonly: true`를 사용합니다.

~~~js
gantt.config.lightbox.sections = {
    tabs: [
        {
            name: "general",
            children: [{ name: "description", type: "textarea", map_to: "text" }]
        },
        {
            name: "predecessors",
            children: [{ name: "predecessors", type: "predecessors", hide_lag: true }]
        }
    ]
};
~~~

링크 편집을 저장하기 전에 양식은 편집된 작업을 거치는 순환 의존성이 있는지 확인합니다. 검사에 실패하면 양식이 열린 상태로 유지되며, 표시되어 있고 편집 가능한 링크 섹션 또는 양식 요약에 오류가 표시됩니다.

## 작업 유효성 검사 {#validation}

`gantt.ext.taskForm`에 `onSave` 핸들러를 연결합니다. 저장을 허용하려면 `true`를 반환합니다. 양식을 열어 둔 채로 유지하려면 오류를 표시하고 `false`를 반환합니다.

~~~js
gantt.ext.taskForm.attachEvent("onSave", function (taskId, task) {
    if (task.text?.trim()) {
        gantt.ext.taskForm.setSectionError("description", null);
        return true;
    }

    gantt.ext.taskForm.setActiveTab("general");
    gantt.ext.taskForm.setSectionError("description", "Enter a task name");
    return false;
});
~~~

메시지는 표시된 필드 아래에 나타나며, 필드에 표시되는 셀이 없으면 오류 요약에 나타납니다.

## 양식 API {#api}

플러그인을 활성화한 후 다음 작업에 `gantt.ext.taskForm`을 사용합니다.

| 메서드 | 결과 |
| --- | --- |
| `isOpen()` | 작업에 대해 고급 양식이 열려 있는지 여부를 반환합니다. |
| `getTabs()` | 렌더링할 수 있는 필드가 있는 탭의 `{ id, label, hidden }`을 반환합니다. hidden으로 표시되었거나 렌더링 가능한 필드가 모두 숨겨진 탭도 포함됩니다. |
| `getActiveTab()`, `setActiveTab(id)` | 활성 탭을 읽거나 설정합니다. getter는 `null`을 반환할 수 있습니다. setter는 알 수 없거나 숨겨진 탭을 무시합니다. |
| `getSectionTab(name)` | 섹션의 탭 ID 또는 `null`을 반환합니다. |
| `getControl(name)` | 마운트된 컨트롤, 네이티브 요소 또는 섹션 노드, 또는 `null`을 반환합니다. |
| `setSectionError(name, message)` | 오류를 표시하고 알립니다. 지우려면 `null`을 전달합니다. |
| `getDefaultSections(type?)` | `"task"`, `"project"` 또는 `"milestone"`에 대한 레이아웃의 새 사본을 반환합니다. 기본값은 `"task"`입니다. |
| `findSection(sections, name)` | 일치하는 구성 객체 또는 `null`을 반환합니다. 중첩된 그룹과 숨겨진 필드를 포함하여 평면 레이아웃과 탭 레이아웃 모두를 검색합니다. |
| `attachEvent(name, handler, settings?)`, `detachEvent(id)`, `checkEvent(name)` | 양식 이벤트를 구독하거나, 구독을 제거하거나, 이벤트에 핸들러가 있는지 확인합니다. |

레이아웃 헬퍼는 양식이 닫혀 있을 때도 동작합니다. 마운트된 섹션 상태에 접근하려면 [`getLightboxSection(name)`](api/method/getlightboxsection.md)을 사용합니다. 없거나 건너뛴 섹션은 런타임에 `null`을 반환합니다.

| 양식 이벤트 | 발생 시점 |
| --- | --- |
| `onRender(taskId, api)` | 양식이 열려 채워진 후 또는 열린 양식이 다시 빌드될 때 발생합니다. Gantt는 [onTaskFormRender](api/event/ontaskformrender.md)도 발생시킵니다. |
| `onTabChange(tabId, previousTabId)` | 활성 탭이 변경될 때 발생합니다. Gantt는 [onTaskFormTabChange](api/event/ontaskformtabchange.md)도 발생시킵니다. |
| `onSave(taskId, task, isNew)` | 저장 전에 발생합니다. 진행하려면 truthy 값을 반환합니다. |
| `onDelete(taskId)` | 삭제 전에 발생합니다. 진행하려면 truthy 값을 반환합니다. |
| `onCancel(taskId, isNew)` | 사용자가 취소하거나 Escape 키를 누를 때 발생합니다. |
| `onHide()` | 양식이 닫힌 후 발생합니다. |

기존 라이트박스 메서드와 이벤트도 고급 양식에 적용됩니다.

## 양식 현지화

탭의 `label`을 설정하거나 `gantt.locale.labels.tab_<id>`를 정의합니다. 필드의 `label`을 설정하거나 `gantt.locale.labels.section_<name>`을 정의합니다. 의존성 편집은 `task_form_*` 레이블을 사용합니다. calendar 필드는 상속된 캘린더 옵션에 `calendar_none`을 사용합니다.

키보드 탐색 시 필드는 구성된 순서를 따릅니다. Escape 키를 누르면 양식이 닫히고 포커스가 양식을 연 컨트롤로 돌아갑니다.

## 프레임워크 래퍼와 함께 사용

마운트하기 전에 `@dhx/gantt` 또는 래퍼 패키지의 명명된 `getDefaultTaskFormSections(type?)` 내보내기를 사용하여 기본 레이아웃을 빌드합니다. 래퍼는 양식 상태, 유효성 검사 콜백 및 API 헬퍼도 제공합니다. [React 훅](integrations/react/configuration-props.md#advanced-task-form), [Vue 컴포저블](integrations/vue/configuration-props.md#advanced-task-form) 또는 [Angular 서비스](integrations/angular/configuration-props.md#advanced-task-form)를 참조하세요.

고급 양식 샘플은 유료 패키지 예제의 `samples/05_lightbox/16_advanced_task_form.html`에서 확인할 수 있습니다.
