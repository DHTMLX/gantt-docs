---
title: "접근성"
sidebar_label: "접근성"
description: "DHTMLX Gantt에서 키보드 탐색, 스크린 리더 지원, 대비 및 색상 외 단서를 구성합니다."
---

# 접근성

DHTMLX Gantt는 키보드, 스크린 리더, 화면 확대 또는 고대비 표시 모드에 의존하는 사용자를 포함하여 모든 사용자가 사용할 수 있도록 만들어졌습니다.

:::info 목표 준수 수준
DHTMLX Gantt는 **WCAG 2.2 Level AA**를 목표로 합니다. Accessibility Conformance Report는 평가된 구성과 WCAG 2.2, Section 508 및 EN 301 549에 적용되는 기준을 설명합니다.

기준별로 상세히 정리된 **Accessibility Conformance Report (VPAT® 2.5)**를 확인할 수 있습니다:
[Accessibility Conformance Report](guides/accessibility-conformance-report.md).
:::

## 한눈에 보기

| 영역 | 지원 |
|---|---|
| 키보드 조작 | `keyboard_navigation` 플러그인을 통한 기본 제공 단축키 |
| WAI-ARIA 시맨틱 | 기본 제공(`grid` / `treegrid` 모델), 기본적으로 활성화됨 |
| 스크린 리더 | 테스트된 스크린 리더와 브라우저는 준수 보고서를 참조하세요 |
| 시각적 접근성 | 전용 고대비 테마, 대비 높이기 옵션 및 색상 외 단서 |
| 텍스트 크기 조정 / 확대 | 평가된 확대 및 텍스트 간격 설정은 준수 보고서를 참조하세요 |
| 사용자 정의 | 모든 스크린 리더 설명을 변경하고 동적 변경 사항을 알리는 공개 API |
| 표준 | WCAG 2.2 AA, Section 508, EN 301 549 |

이 페이지를 사용하여 자체 접근성 체크리스트에 따라 컴포넌트를 검증하고, 접근성을 갖춘 배포를 위해 Gantt를 구성하는 방법을 알아보세요. 직접 체험하려면 라이브 [접근성 샘플](https://docs.dhtmlx.com/gantt/samples/01_initialization/22_accessibility.html)을 참조하세요.

## 범위

이 가이드는 Gantt 위젯 자체를 다룹니다. **데이터 그리드 / 트리**, 작업 막대와 의존성 링크가 있는 **타임라인**, **시간 눈금 헤더**, **리소스 패널**, **라이트박스**(작업 편집기)가 해당합니다. 다른 임베드형 컴포넌트와 마찬가지로 최종 페이지의 접근성은 호스트 애플리케이션에도 좌우됩니다([호스트 페이지의 책임](#hostpageresponsibilities) 참조).

## 접근성을 갖춘 Gantt 설정 {#recommendedconfiguration}

ARIA 출력은 기본적으로 켜져 있습니다. 키보드 탐색을 활성화하고, 대비 옵션을 선택하고, 색상 외 단서를 활성화하세요. 이 예제는 기본 Terrace 스킨을 사용합니다. 애플리케이션의 컨트롤, 템플릿 및 스타일을 포함하여 최종 페이지를 평가하세요.

~~~js
gantt.plugins({ keyboard_navigation: true });

gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;

gantt.init("gantt_here");
~~~

### 키보드 링크 관리를 위한 그리드 설정 {#gridsetup}

키보드와 스크린 리더 환경을 최대한 활용하려면 마우스 없이 의존성 링크를 읽고 만들 수 있도록 작업 그리드를 설정하세요:

- 키보드로 그리드 셀을 편집할 수 있도록 **인라인 편집**을 활성화하세요([인라인 편집](guides/inline-editing.md) 참조).
- **`predecessors`** 컬럼을 추가하고, 필요하면 **`successors`** 컬럼도 추가하세요. 이 컬럼에는 기본 템플릿과 인라인 편집기가 자동으로 적용됩니다. 스크린 리더는 의존성을 텍스트로 읽고(예: *"Predecessors: Office facing finish-to-start"*), 사용자는 셀에 관련 작업의 코드를 입력하여 링크를 만들거나 변경할 수 있습니다. 이는 링크 화살표를 드래그하는 방식을 대체하는 키보드 기반의 비드래그 방식입니다(WCAG 2.5.7 Dragging Movements).

기본 편집기는 `predecessor`와 `successor`입니다. 사용자 정의 템플릿이나 편집기는 해당 기본값을 재정의합니다. 각 기본값을 끄려면 `template: null` 또는 `editor: null`을 설정하세요. 자세한 내용은 [컬럼 지정](guides/specifying-columns.md#dependencycolumns)을 참조하세요.

~~~js
gantt.config.columns = [
    { name: "text", label: "Task name", tree: true, width: 200, resize: true },
    { name: "start_date", label: "Start", align: "center", width: 100, resize: true },
    { name: "duration", label: "Duration", align: "center", width: 70, resize: true },
    { name: "predecessors", label: "Predecessors", width: 120, align: "left", resize: true },
    { name: "successors", label: "Successors", width: 120, align: "left", resize: true },
    { name: "add", width: 44 }
];
~~~

아래 섹션에서 각 기능을 자세히 설명합니다.

## WAI-ARIA 속성 {#wai-aria-attributes}

DHTMLX Gantt는 컴포넌트의 마크업에 특수 속성을 사용하는 WAI-ARIA 지원을 제공합니다. 이러한 추가 속성은 컴포넌트를 스크린 리더가 인식할 수 있게 합니다. 자세한 내용은 WAI-ARIA [공식 사양](https://www.w3.org/WAI/standards-guidelines/aria/)에서 확인할 수 있습니다.

컴포넌트는 보조 기술에 타임라인의 작업 막대와 연동되는 상호작용 가능한 행 트리로 노출됩니다. 시맨틱은 위젯의 구조적 부분마다 적용되므로 각 부분이 올바른 역할과 상태로 안내됩니다.

### 데이터 그리드 / 트리 행

| 요소 | 역할 / 속성 | 용도 |
|---|---|---|
| 작업 그리드 | `role="treegrid"` 및 `aria-rowcount` / `aria-colcount` | 그리드 전체 |
| `.gantt_row` | `role="row"` + `aria-label` | 음성 요약(유형, 이름, 날짜, 기간, 진행률)이 있는 작업 행 |
| `.gantt_row` | `aria-level` | 계층 구조에서 작업의 깊이 |
| `.gantt_row` | `aria-expanded` | 하위 작업이 있는 브랜치의 열림/닫힘 상태 |
| `.gantt_row` | `aria-selected` | 행의 선택 상태 |
| `.gantt_row` | `aria-posinset` / `aria-setsize` | 해당 레벨 내에서 행의 위치 |
| `.gantt_grid_head_cell` | `role="columnheader"` + `aria-label` | 그리드 컬럼 헤더와 그 이름 |

### 타임라인 및 리소스 패널

| 요소 | 역할 / 속성 | 용도 |
|---|---|---|
| `.gantt_task_line` | `role="img"` + `aria-label` | 설명 레이블과 함께 노출되는 작업 막대 |
| `.gantt_scale_cell` | `role="columnheader"` | 시간 눈금 헤더 셀 |
| 리소스 셀 | `role="grid"` / `row` / `gridcell` | 막대 높이나 색상이 아닌 텍스트로 노출되는 리소스 부하(예: "John: 5 of 8 hours on 21 Apr") |

### 라이트박스(작업 편집기)

라이트박스는 모달 대화 상자(`role="dialog"`, `aria-modal="true"`)로 열립니다. 대화 상자가 열리면 포커스가 그 안으로 이동하고, 열려 있는 동안 내부에 유지되며(포커스 트래핑), 닫히면 원래 작업으로 돌아가므로 키보드 및 스크린 리더 사용자가 위치를 잃지 않습니다.

### ARIA 출력 활성화 / 비활성화

ARIA 출력은 하나의 마스터 스위치로 제어되며 **기본적으로 켜져 있습니다**:

~~~js
gantt.config.accessibility.aria = true;
gantt.config.accessibility.announcements = true;
gantt.config.accessibility.grid_semantics = true;
~~~

세 플래그 모두 기본값은 `true`입니다. 각 설정의 효과는 [접근성 구성 참조](api/config/accessibility.md)를 확인하세요.

:::note
기존 [wai_aria_attributes](api/config/wai_aria_attributes.md) 구성은 하위 호환성을 위해 계속 지원됩니다. 이를 명시적으로 설정하면 `accessibility.aria`보다 우선하며, 그렇지 않으면 `accessibility.aria`가 결정합니다. 확인된 상태는 언제든지 `gantt.ext.accessibility.isEnabled()`로 확인할 수 있습니다.
:::

## 스크린 리더 지원

테스트에 사용된 스크린 리더, 브라우저 및 플랫폼은 [Accessibility Conformance Report](guides/accessibility-conformance-report.md)의 평가 방법을 참조하세요.

기본적으로 스크린 리더는 작업을 **유형 + 이름 + 날짜 + 기간 + 진행률**로 읽습니다. 예: *"Task: Interior office, Start date: 3 Apr, End date: 11 Apr, Duration: 7, 60% complete"*. 마일스톤은 단일 시점이므로 짧게 읽습니다: *"Milestone: Release, Start date: 15 Apr"*. 계층 구조는 `aria-level`과 `aria-expanded`로, 선택은 `aria-selected`로 노출되므로 시각에 의존하지 않고도 프로젝트의 구조와 상태가 전달됩니다.

### 스크린 리더가 안내하는 내용 사용자 정의 {#customizing-what-screen-readers-announce}

공개 `gantt.ext.accessibility` API를 사용하면 모든 스크린 리더 설명을 변경할 수 있습니다. 각 레이블은 항목을 받아 일반 텍스트를 반환하는 함수이며(HTML은 제거되고 따옴표는 자동으로 이스케이프됩니다), 변경하려는 항목만 재정의하면 됩니다.

| 레이블 | 입력 | 설명 대상 |
|---|---|---|
| `labels.taskBar(task)` | 작업 | 타임라인의 막대 |
| `labels.taskRow(task)` | 작업 | 그리드의 행 |
| `labels.link(link)` | 링크 | 의존성 화살표 |
| `labels.timelineCell(date, scale, precomputedText?)` | 날짜, 눈금 및 선택적 표시 텍스트 | 시간 눈금의 헤더 셀 |
| `labels.resourceCell(resource, date, value)` | 리소스, 날짜 및 `{ used, capacity? }` | 리소스 패널의 셀 |
| `labels.resourceRow(resource)` | 리소스 | 리소스 그리드의 행 |
| `labels.gridCell(column, textValue, task)` | 컬럼, 셀 텍스트, 작업 | 작업 그리드의 셀(JavaScript) |

히스토그램 셀은 레이블에 용량을 포함할 수 있습니다. 부하 매트릭스 셀은 사용된 시간을 제공하며, 양의 용량이 없는 히스토그램 셀은 시간만 표시하는 동일한 문구를 사용합니다. 기본 작업 그리드 셀 레이블은 `predecessors` 및 `successors` 컬럼에서 작업 이름, 링크 유형 및 lag로 의존성을 설명하며, 사용자 정의 템플릿이 표시 값을 제공하는 경우에도 마찬가지입니다.

~~~js
// Describe a task row for a medical schedule
gantt.ext.accessibility.labels.taskRow = (task) =>
    `Appointment: ${task.text}, ${task.duration} days, ${Math.round(task.progress * 100)}% complete`;

// A simpler bar description
gantt.ext.accessibility.labels.taskBar = (task) => task.text;
~~~

:::note
레이블 함수는 렌더링 중에 HTML `aria-label` 속성에 기록되는 텍스트를 생성합니다. `gantt.init()` **이후에** 레이블을 교체하는 경우, 변경 사항이 스크린 리더에 반영되도록 이후에 `gantt.render()`를 호출하세요. `gantt.init()` **이전에** 설정하는 경우 추가 호출이 필요하지 않습니다.
:::

### 동적 변경 사항 안내

드래그 결과, 재정렬, 저장 성공/실패 상태처럼 *발생하는* 일이고 레이블을 지정할 영구 요소가 없는 경우에는 `announce()`를 사용하세요. 이 함수는 스크린 리더가 소리 내어 읽는 시각적으로 숨겨진 ARIA live 영역에 텍스트를 기록합니다:

~~~js
gantt.ext.accessibility.announce("Task moved to 21 Jul - 25 Jul");
gantt.ext.accessibility.announce("Saving failed", { assertive: true }); // interrupts current speech
~~~

기본적으로 메시지는 **polite**입니다(스크린 리더가 현재 문장을 끝낸 후 읽습니다). `{ assertive: true }`는 현재 음성을 중단하므로 시간이 중요한 메시지에만 사용해야 합니다. Gantt는 기본적으로 두 가지를 이미 안내합니다. **드래그 결과**(이동 / 크기 조정 / 진행률 변경 시 작업의 업데이트된 행 설명을 읽음)와 **정렬 방향**(그리드 컬럼 헤더를 클릭하면 *"&lt;column&gt;, sorted ascending/descending"*을 읽음)입니다.

### 번역 가능한 스크린 리더 이름 {#translatable-screen-reader-names}

정적 스크린 리더 이름은 로케일에 있으므로 나머지 UI와 함께 번역됩니다. 다른 로케일 레이블과 마찬가지로 재정의하세요:

~~~js
gantt.locale.labels.aria_grid = "Project tasks";
~~~

키에는 `aria_task_duration`, `aria_task_progress`, `aria_grid`, `aria_sort_ascending` / `aria_sort_descending`, `aria_resource_load`, `aria_toggle_row` 및 `aria_link_*` 링크 유형 이름이 포함됩니다. 모두 번들로 제공되는 모든 로케일에 번역되어 있습니다.

## 키보드 탐색

[gantt.plugins](api/method/plugins.md) 메서드로 키보드 탐색을 활성화하세요:

~~~js
gantt.plugins({ keyboard_navigation: true });

// optional: navigate individual grid cells instead of whole rows
gantt.config.keyboard_navigation_cells = true;
~~~

`Tab`은 레이아웃의 포커스 가능한 뷰와 컨트롤을 따라 이동합니다. 화살표 키와 `Home` / `End`는 포커스된 뷰 내에서 이동합니다. [키보드 탐색 가이드](guides/keyboard-navigation.md)에서 리소스 패널, 분할 그리드 및 리소스 할당을 다룹니다. 일반적인 작업 그리드 단축키는 다음과 같습니다:

| 키 | 동작 |
|---|---|
| `↑` / `↓` | 이전 / 다음 작업으로 이동 |
| `Page Up` / `Page Down` | 첫 번째 / 마지막 작업으로 이동 |
| `Space` | 작업 선택 / 선택 해제 |
| `Ctrl` + `←` / `→` | 브랜치 접기 / 펼치기 |
| `Enter` | 라이트박스 열기(작업 편집) |
| `Ctrl` + `Enter` | 작업 추가 |
| `Delete` | 작업 삭제 |

마우스 없이 작업 **날짜와 기간**을 편집하려면 라이트박스(`Enter`로 열기)를 사용하며, 키보드로 완전히 조작할 수 있는 날짜 및 기간 컨트롤을 제공합니다. 사용자 정의 인플레이스 단축키(예: 선택한 막대를 타임라인을 따라 조금씩 이동)는 `gantt.ext.keyboardNavigation.addShortcut(...)`으로 추가할 수 있습니다.

전체 단축키 참조, 포커스 동작, 범위 및 사용자 정의 단축키 API는 [키보드 탐색](guides/keyboard-navigation.md) 문서에 설명되어 있습니다.

## 저시력 및 색상

### 고대비 테마 {#highcontrastthemes}

DHTMLX Gantt는 대비되는 색상을 사용하여 인터페이스를 더 뚜렷하고 보기 쉽게 만드는 테마를 지원합니다. 특정 시각적 요구가 있는 사용자에게 도움이 됩니다.

전용 고대비 스킨이 두 가지 있습니다:

- 대비 블랙 스킨

![contrast_black_skin](/img/contrast_black_skin.png)

~~~html
<link rel="stylesheet" href="../../codebase/dhtmlxgantt_contrast_black.css"
    type="text/css" media="screen" title="no title" charset="utf-8">
~~~

[High contrast theme - Black](https://docs.dhtmlx.com/gantt/samples/06_skins/07_high_contrast_black.html)

- 대비 화이트 스킨

![contrast_white_skin](/img/contrast_white_skin.png)

~~~html
<link rel="stylesheet" href="../../codebase/dhtmlxgantt_contrast_white.css"
    type="text/css" media="screen" title="no title" charset="utf-8">
~~~

[High contrast theme - White](https://docs.dhtmlx.com/gantt/samples/06_skins/08_high_contrast_white.html)

준수 보고서는 최소 텍스트 대비 평가에 기본 제공 **다크** 테마를 포함합니다. 테마를 전환하는 방법은 [스킨](guides/skins.md)을 참조하세요.

### 대비 높이기 및 색맹 지원 단서

기본 라이트 스킨에서 텍스트 대비를 높이고 특정 상태에 대한 시각적 단서를 추가할 수 있습니다:

~~~js
gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;
~~~

- **`increase_contrast`**(기본값 꺼짐)는 WCAG 2.2 기준 1.4.3을 위해 Terrace 스킨의 텍스트 대비를 높입니다.
- **`colorblind_friendly`**(기본값 꺼짐)는 색상 외 단서를 추가합니다. 진행률 경계의 선, 프로젝트 막대의 빗금, 크리티컬 작업의 윤곽선/그림자, 과할당된 리소스 셀의 빗금이 해당합니다.

두 설정 모두 다음 `gantt.render()`에서 적용됩니다.

주말이나 비근무 시간에 대한 사용자 정의 색상 외 단서가 필요하면 `timeline_cell_class`로 클래스를 추가하고 애플리케이션에서 스타일을 지정하세요. [시간 슬롯 강조 표시](guides/highlighting-time-slots.md)를 참조하세요.

### 기타 저시력 지원

- **상태 및 계층 구조.** 텍스트 레이블, ARIA 상태 및 기본 제공 색상 외 단서가 이러한 세부 정보를 전달합니다.
- **확대 및 리플로우.** 페이지를 최대 400%까지 확대해도 그리드/타임라인 레이아웃을 계속 조작할 수 있습니다.
- **텍스트 간격.** WCAG 텍스트 간격 재정의를 적용해도 그리드 셀이나 막대의 텍스트가 잘리거나 겹치지 않습니다.
- **보이는 포커스.** 포커스된 행, 셀 또는 막대에는 지속적인 2px 포커스 표시기가 나타나며, `forced-colors: active`(Windows 고대비 모드)에서도 계속 표시됩니다.

## 호스트 페이지의 책임 {#hostpageresponsibilities}

일부 접근성 요구 사항은 컴포넌트 내부가 아닌 페이지 수준에 있습니다. 페이지에서 WCAG 2.2 AA를 완전히 달성하려면 호스트 문서가 다음을 충족하는지 확인하세요:

- 문서 언어를 설정합니다. 예: `<html lang="en">`
- 페이지 `<h1>`을 제공하고 Gantt를 적절한 랜드마크(예: `<main>`)로 감쌉니다.
- 한 페이지에서 여러 위젯이 공존하는 경우 Gantt 컨테이너에 접근 가능한 이름을 부여합니다.

## 테스트 및 방법론

접근성은 지속적으로 검증됩니다:

1. 대표 샘플(기본 초기화, 고대비 스킨, 라이트박스, 키보드 탐색, 리소스 패널)에 대한 [axe-core](https://github.com/dequelabs/axe-core) **자동 테스트**.
2. **수동 테스트**: 준수 보고서에 문서화된 키보드 워크스루 및 스크린 리더 점검.
3. **준수 보고**: 결과는 [Accessibility Conformance Report](guides/accessibility-conformance-report.md)에 공개적으로 게시됩니다.

## 리소스

- [Accessibility Conformance Report (VPAT 2.5)](guides/accessibility-conformance-report.md)
- [접근성 샘플(라이브)](https://docs.dhtmlx.com/gantt/samples/01_initialization/22_accessibility.html)
- [키보드 탐색](guides/keyboard-navigation.md)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA Authoring Practices: Grid / Treegrid](https://www.w3.org/WAI/ARIA/apg/patterns/)
