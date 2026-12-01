---
title: "접근성 준수 보고서 (VPAT 2.5)"
sidebar_label: "준수 보고서 (VPAT)"
description: "VPAT 2.5 기반 DHTMLX Gantt 접근성 준수 보고서 - WCAG 2.2 AA, Section 508 및 EN 301 549 준수 현황."
---

# 접근성 준수 보고서

이 보고서는 DHTMLX Gantt가 주요 접근성 표준을 어떻게 준수하는지 설명합니다. **VPAT® 2.5 (International Edition)** 구조를 따르므로 자체 조달 또는 컴플라이언스 체크리스트와 직접 대조할 수 있습니다. 접근성 기능과 구성 방법에 대한 작업 중심 개요는 [접근성](guides/accessibility.md) 가이드를 참조하세요.

**제품 이름/버전:** DHTMLX Gantt v10.1.0

**보고서 날짜:** 2026년 7월

**제품 설명:** DHTMLX Gantt는 웹 브라우저에서 프로젝트 스케줄링 인터페이스를 구축하기 위한 대화형 JavaScript Gantt 차트 컴포넌트입니다. 태스크 그리드(트리)와 타임라인을 나란히 렌더링하며, 태스크 종속성, 리소스 패널, 인라인 에디터, 모달 태스크 에디터("lightbox")를 지원합니다. 호스트 웹 애플리케이션에 임베드되어 사용됩니다.

**연락처:** [info@dhtmlx.com](mailto:info@dhtmlx.com)

## 참고 사항

- 이 보고서는 **권장 접근성 구성**에서 DHTMLX Gantt를 평가합니다. 즉, `keyboard_navigation` 플러그인을 **활성화**하고, ARIA 출력을 활성화하며(`gantt.config.accessibility.aria` / `wai_aria_attributes`, 기본적으로 켜짐), AA를 충족하는 색상 구성표를 선택한 상태입니다. 색상 구성표는 전용 `contrast-black` / `contrast-white` 테마, 기본 제공 **dark** 테마, 또는 `gantt.config.accessibility.increase_contrast`를 활성화한 기본 라이트 스킨 중 하나입니다. 준수 수준이 이 구성에 따라 달라지는 경우 비고에 명시합니다. 설정 방법은 [접근성](guides/accessibility.md) 가이드를 참조하세요.
- DHTMLX Gantt는 호스트 애플리케이션이 렌더링하는 **웹 콘텐츠**입니다. 페이지 제목, `<html lang>`, 건너뛰기/우회 메커니즘, 사이트 전체 탐색과 같은 페이지 수준의 책임은 호스트 애플리케이션에 있으며, 설명과 함께 *해당 없음(Not Applicable)*으로 보고됩니다.
- WCAG 표에서는 **Web** 응답만 작성됩니다. *Electronic Docs*, *Software*, *Closed*, *Authoring Tool* 행은 *해당 없음(Not Applicable)*입니다. 이 제품은 독립 실행형(비웹) 소프트웨어, 폐쇄형 기능, 저작 도구 또는 전자 문서가 아니기 때문입니다.

**사용된 평가 방법:** 자동 테스트(헤드리스 브라우저의 axe-core), 컴포넌트 소스에 대한 수동 코드 검토(역할, ARIA 속성, 키보드 처리 및 플러그인 동작), 보조 기술 테스트(Windows의 **NVDA + Firefox** 및 **JAWS + Chrome**, macOS의 **VoiceOver + Safari**를 사용한 수동 점검), 브라우저 재정의(색각 이상 에뮬레이션, `prefers-reduced-motion: reduce`, `forced-colors: active`, 200% / 400% 확대, WCAG 텍스트 간격 재정의)를 조합하여 테스트를 수행했습니다.

## 적용 표준 / 가이드라인

| 표준 / 가이드라인 | 보고서 포함 여부 |
|---|---|
| Web Content Accessibility Guidelines 2.0 | Level A (No) · Level AA (No) · Level AAA (No) |
| Web Content Accessibility Guidelines 2.1 | Level A (No) · Level AA (No) · Level AAA (No) |
| Web Content Accessibility Guidelines 2.2 | Level A (**Yes**) · Level AA (**Yes**) · Level AAA (No) |
| Revised Section 508 standards (2017년 1월 18일 공표, 2018년 1월 22일 정정) | (**Yes**) |
| EN 301 549 - V3.1.1 (2019-11) 및 V3.2.1 (2021-03) | (**Yes**) |

*WCAG 2.0 및 2.1은 별도로 보고하지 않습니다. WCAG에서 "2.1 and 2.2"로 표시된 기준은 WCAG 2.2에 포함되며
EN 301 549에서 참조되므로 응답에 포함됩니다.*

## 용어

- **Supports:** 제품 기능에 알려진 결함 없이 기준을 충족하는 방법이 하나 이상 있거나, 동등한 편의 제공(equivalent facilitation)으로 충족합니다.
- **Partially Supports:** 제품 기능 중 일부가 기준을 충족하지 않습니다.
- **Does Not Support:** 제품 기능 대부분이 기준을 충족하지 않습니다.
- **Not Applicable:** 해당 기준이 제품과 관련이 없습니다.

## WCAG 2.x 보고서

DHTMLX Gantt는 웹 콘텐츠이므로 아래에서는 **Web** 응답만 작성됩니다. "`keyboard_navigation` 플러그인 필요" 및
"ARIA 출력 필요(기본적으로 켜짐)"는 구성 종속성이며 결함이 아닙니다.

### 표 1: 성공 기준, Level A

| 기준 | 준수 수준 | 비고 및 설명 |
|---|---|---|
| **1.1.1** Non-text Content | Supports | 태스크 바는 설명이 포함된 `aria-label`(유형, 이름, 날짜, 기간, 진행률)과 함께 `role="img"`를 노출합니다. 그리드 동작 아이콘(추가 `+`, 트리 확장/축소)은 접근 가능한 이름을 가진 `role="button"`이며, 장식용 아이콘은 `aria-hidden`입니다. 리소스 부하는 색상이나 높이만이 아니라 텍스트("X of Y hours")로 노출됩니다. 레이블은 `gantt.ext.accessibility.labels.*`를 통해 사용자 정의할 수 있습니다. |
| **1.2.1** Audio-only and Video-only (Prerecorded) | Not Applicable | 제품에 오디오 또는 비디오 콘텐츠가 없습니다. |
| **1.2.2** Captions (Prerecorded) | Not Applicable | 사전 녹화된 멀티미디어가 없습니다. |
| **1.2.3** Audio Description or Media Alternative (Prerecorded) | Not Applicable | 사전 녹화된 멀티미디어가 없습니다. |
| **1.3.1** Info and Relationships | Supports | 그리드는 `treegrid` → `row` → `gridcell`/`columnheader` 역할을 사용합니다. 행 포커스 모드에서 안내되는 행은 유형, `aria-level`, `aria-expanded`, `aria-selected`, `aria-posinset`/`aria-setsize`, 행/열 수와 인덱스를 노출하며, 종속성은 Predecessors/Successors 열에 텍스트로 표시되고, 타임라인 스케일 셀은 `columnheader`입니다. ARIA 출력이 필요합니다(기본적으로 켜짐). |
| **1.3.2** Meaningful Sequence | Supports | DOM/읽기 순서가 시각적 순서를 따르며, 포커스 순서는 논리적입니다(태스크 그리드 → 중간 레이아웃 셀 → 리소스 그리드 → 리소스 타임라인). |
| **1.3.3** Sensory Characteristics | Supports | 지침과 레이블이 모양, 크기 또는 공간적 위치에만 의존하지 않으며, 상호작용 요소에는 텍스트 또는 ARIA 이름이 있습니다. |
| **1.4.1** Use of Color | Supports | 색상 이외의 단서가 제품에 내장되어 있으며 `gantt.config.accessibility.colorblind_friendly`(기본값 off)로 활성화합니다. 진행률 경계의 선, 프로젝트 바의 해칭, 크리티컬 태스크의 윤곽선/그림자, 과할당된 리소스 셀의 해칭이 이에 해당합니다. protanopia / deuteranopia / tritanopia / achromatopsia 조건에서 검증했습니다. 기준을 충족하려면 옵션을 활성화해야 하며, 지원되는 방법 하나로 충족합니다. |
| **1.4.2** Audio Control | Not Applicable | 제품은 자동 재생 오디오를 생성하지 않습니다. |
| **2.1.1** Keyboard | Supports | `keyboard_navigation` 플러그인을 활성화하면 그리드에 포커스할 수 있고, 화살표/Home/End로 포커스를 이동하며, Space로 선택하고, Enter로 lightbox를 열고, Ctrl+←/→로 확장/축소하고, Ctrl+Enter로 태스크를 생성하고 Delete로 삭제합니다. 리소스 패널과 lightbox의 리소스 할당 그리드는 키보드로 조작할 수 있습니다. 드래그 없이 바 이동/크기 조정/진행률 변경은 lightbox 폼과 사용자 정의 단축키(`gantt.ext.keyboardNavigation.addShortcut`)로 가능하며, 종속성 링크는 인라인 predecessors 에디터를 통해 생성합니다. 키보드 조작에는 `keyboard_navigation` 플러그인이 필요합니다(설계상 의도이며 문서화되어 있음). |
| **2.1.2** No Keyboard Trap | Supports | 포커스가 의도치 않게 갇히지 않습니다. lightbox 모달의 포커스 트랩은 의도된 동작이며 Esc로 해제되고 포커스가 그리드로 돌아갑니다. 모달 포커스 관리에는 `keyboard_navigation` 플러그인이 필요합니다. |
| **2.1.4** Character Key Shortcuts | Supports | 단축키는 수정자 키(Ctrl/Cmd + 키)를 사용하며, 비활성화/재매핑 메커니즘이 필요한 단일 문자 키 단축키는 없습니다. |
| **2.2.1** Timing Adjustable | Supports | 제품은 사용자 상호작용에 시간 제한을 두지 않습니다. |
| **2.2.2** Pause, Stop, Hide | Supports | 5초 넘게 지속되는 자동 업데이트, 움직임, 깜박임 또는 스크롤 콘텐츠가 없습니다. |
| **2.3.1** Three Flashes or Below Threshold | Supports | 초당 3회를 초과하여 깜박이는 콘텐츠가 없습니다. |
| **2.4.1** Bypass Blocks | Not Applicable | 반복 블록이 있는 전체 웹 페이지에 적용됩니다. Gantt는 단일 임베드 컴포넌트이며, 건너뛰기 링크와 랜드마크 구조는 호스트 애플리케이션의 책임입니다. |
| **2.4.2** Page Titled | Not Applicable | 페이지 `<title>`은 호스트 애플리케이션이 관리합니다. |
| **2.4.3** Focus Order | Supports | 포커스 순서가 논리적/시각적 순서와 일치하며, lightbox를 닫으면 포커스가 원래 그리드 행으로 돌아갑니다. `keyboard_navigation` 플러그인이 필요합니다. |
| **2.4.4** Link Purpose (In Context) | Not Applicable | UI에 탐색용 하이퍼링크가 없습니다. Gantt에서 "링크"는 태스크 **종속성**(데이터 관계)이며, Predecessors/Successors 열에 사람이 읽을 수 있는 텍스트로 노출됩니다. |
| **2.5.1** Pointer Gestures | Supports | 다중 포인트 또는 경로 기반 제스처가 필요하지 않으며, 드래그 작업은 단일 포인터를 사용하고 모두 드래그가 아닌 대안이 있습니다(2.5.7 참조). |
| **2.5.2** Pointer Cancellation | Supports | 기능은 up 이벤트에서 실행되며, 드래그는 완료 전에 중단할 수 있습니다(원위치 복귀 / Esc). |
| **2.5.3** Label in Name | Supports | 컨트롤의 접근 가능한 이름에 표시되는 레이블 텍스트가 포함되며, 아이콘 버튼(그리드 `+`, 트리 토글)은 `role="button"` + `aria-label`을 노출합니다. |
| **2.5.4** Motion Actuation | Not Applicable | 기기 또는 사용자의 움직임으로 작동하는 기능이 없습니다. |
| **3.1.1** Language of Page | Not Applicable | `<html lang>`은 호스트 애플리케이션이 관리합니다. (번들 샘플 페이지는 모범 사례로 `lang="en"`을 설정합니다.) |
| **3.2.1** On Focus | Supports | 컴포넌트로 포커스를 이동해도 예기치 않은 컨텍스트 변경이 발생하지 않습니다. |
| **3.2.2** On Input | Supports | 폼 컨트롤의 값을 변경해도 예기치 않은 컨텍스트 변경이 자동으로 발생하지 않습니다. |
| **3.2.6** Consistent Help (2.2 only) | Not Applicable | 위젯은 도움말 메커니즘을 제공하지 않으며, 도움말의 일관된 배치는 호스트 애플리케이션의 관심사입니다. |
| **3.3.1** Error Identification | Not Applicable | 제품에는 기본 제공 오류 표시 설계가 없습니다. 기본 제공 날짜/시간 에디터는 저장 시점(`onLightboxSave`)에 범위를 벗어난 입력을 자동으로 보정하므로 잘못된 상태가 표시되지 않습니다. 통합 담당자가 사용자 정의 유효성 검사를 추가하는 경우 오류가 발생한 필드를 식별하는 것은 통합 담당자의 책임입니다. |
| **3.3.2** Labels or Instructions | Supports | lightbox 섹션에 레이블("Description", "Type", "Time period")이 있으며 모든 폼 컨트롤이 접근 가능한 이름을 노출합니다. |
| **3.3.7** Redundant Entry (2.2 only) | Not Applicable | 위젯에는 이전에 입력한 정보를 다시 요청하는 다단계 프로세스가 없습니다. |
| **4.1.1** Parsing | Supports | 2023년 9월 정오표에 따라 이 기준은 WCAG 2.0/2.1, EN 301 549 및 Revised 508에서 항상 지원되는 것으로 간주됩니다. WCAG 2.2에서는 폐기/제거되었습니다. |
| **4.1.2** Name, Role, Value | Supports | 포괄적인 역할/이름/상태를 제공합니다. 수와 인덱스가 있는 이름 있는 `treegrid`, 유형/레벨/확장/선택 상태를 가진 행, 이름 있는 `role="dialog"` + `aria-modal="true"`인 lightbox, 이름 있는 비모달 대화 상자인 quick-info, 실제 그리드 의미 체계를 사용하는 리소스 셀, 이름이 지정된 모든 lightbox 컨트롤이 이에 해당합니다. ARIA 출력이 필요합니다(기본적으로 켜짐). |

### 표 2: 성공 기준, Level AA

| 기준 | 준수 수준 | 비고 및 설명 |
|---|---|---|
| **1.2.4** Captions (Live) | Not Applicable | 라이브 멀티미디어가 없습니다. |
| **1.2.5** Audio Description (Prerecorded) | Not Applicable | 사전 녹화된 비디오가 없습니다. |
| **1.3.4** Orientation | Supports | 콘텐츠가 단일 디스플레이 방향으로 제한되지 않습니다. |
| **1.3.5** Identify Input Purpose | Not Applicable | 제품의 폼은 태스크/스케줄링 데이터를 수집하며, WCAG 입력 목적 목록에 해당하는 사용자 본인의 개인 정보는 수집하지 않습니다. |
| **1.4.3** Contrast (Minimum) | Supports | 전용 `contrast-black` / `contrast-white` 테마와 기본 제공 **dark** 테마는 별도 설정 없이 기준을 충족하며, 기본(terrace) 라이트 스킨은 `gantt.config.accessibility.increase_contrast`(기본값 off)를 사용하면 AA로 향상됩니다. 기준을 충족하려면 이러한 테마 중 하나를 선택하거나 `increase_contrast`를 활성화해야 합니다. |
| **1.4.4** Resize Text | Supports | 콘텐츠나 기능 손실 없이 텍스트를 200%까지 확대할 수 있으며, 그리드와 바가 깨지지 않습니다. |
| **1.4.5** Images of Text | Supports | 텍스트는 이미지가 아닌 실제 텍스트로 렌더링됩니다. |
| **1.4.10** Reflow | Supports | 400% 확대에서 콘텐츠가 리플로우/스크롤됩니다. 데이터 그리드 + 타임라인으로서 2차원 레이아웃은 콘텐츠의 본질적인 특성이며, 기준은 이 경우 2차원 스크롤을 허용합니다. |
| **1.4.11** Non-text Contrast | Supports | 포커스 표시기는 테마 기본 색상의 2px 인셋 링입니다(기본 및 contrast 테마에서 확인 가능). `forced-colors: active` 상태에서 바는 `CanvasText` 테두리와 함께 채우기를 유지하며(`forced-color-adjust:none`), 링크/히스토그램은 `CanvasText`로 다시 색칠됩니다. |
| **1.4.12** Text Spacing | Supports | WCAG 텍스트 간격 재정의를 적용해도 그리드 셀이나 바의 텍스트가 잘리지 않습니다. |
| **1.4.13** Content on Hover or Focus | Supports | 툴팁은 호버할 수 있고, 유지되며, 포인터를 움직이지 않고 `Esc`로 닫을 수 있습니다. |
| **2.4.5** Multiple Ways | Not Applicable | 웹 페이지 집합 내에서 페이지를 찾는 경우에 적용되며, 단일 임베드 컴포넌트에는 해당하지 않습니다(호스트 애플리케이션의 관심사). |
| **2.4.6** Headings and Labels | Supports | 열 헤더에 설명적인 접근 가능한 이름이 있으며, lightbox 섹션에 레이블이 있고 그 안의 모든 컨트롤이 접근 가능한 이름을 노출합니다. |
| **2.4.7** Focus Visible | Supports | 포커스 가능한 그리드 요소와 컨트롤에 명확한 2px 포커스 링이 표시됩니다. 그리드 포커스에는 `keyboard_navigation` 플러그인이 필요합니다. |
| **2.4.11** Focus Not Obscured (Minimum) (2.2 only) | Supports | 포커스된 요소가 고정 헤더, 툴바 또는 스크롤바 뒤에 가려지지 않습니다. |
| **2.5.7** Dragging Movements (2.2 only) | Supports | 모든 드래그 작업에는 드래그가 아닌 대안이 있습니다. 날짜/기간은 lightbox 폼, 이동/크기 조정/진행률은 키보드 단축키(`addShortcut`), 종속성 링크는 인라인 predecessors 에디터를 사용합니다. 이동/크기 조정/진행률 단축키에는 `keyboard_navigation` 플러그인과 문서화된 소규모 사용자 정의가 필요합니다. |
| **2.5.8** Target Size (Minimum) (2.2 only) | Supports | 상호작용 대상이 24×24 CSS px 이상을 충족합니다. 트리 토글 아이콘 24×35, 열 크기 조정 히트 영역 24×36, 태스크 크기 조정 핸들 24×24입니다(시각적 모양은 그대로이며 히트 영역만 확대됨). |
| **3.1.2** Language of Parts | Not Applicable | 위젯은 콘텐츠 내에서 여러 언어를 혼용하지 않으며, 언어는 호스트가 관리합니다. |
| **3.2.3** Consistent Navigation | Not Applicable | 웹 페이지 집합 전반에 적용되며, 호스트 애플리케이션의 관심사입니다. |
| **3.2.4** Consistent Identification | Supports | 동일한 기능을 가진 컴포넌트가 위젯 전반에서 일관되게 식별됩니다. |
| **3.3.3** Error Suggestion | Not Applicable | 제품에는 기본 제공 오류 표시가 없으므로(3.3.1 참조) 수정 방법을 제안할 입력 오류가 감지되지 않습니다. 통합 담당자가 추가하는 사용자 정의 유효성 검사는 오류 제안 텍스트를 직접 책임집니다. |
| **3.3.4** Error Prevention (Legal, Financial, Data) | Supports | 태스크 삭제는 되돌릴 수 있고 보호됩니다. 삭제 전에 확인 대화 상자가 표시되며 작업을 실행 취소할 수 있습니다. |
| **3.3.8** Accessible Authentication (Minimum) (2.2 only) | Not Applicable | 제품은 인증을 수행하지 않습니다. |
| **4.1.3** Status Messages | Supports | 시각적으로 숨겨진 `aria-live` 영역이 포커스 이동 없이 동적 변경 사항을 안내합니다. 드래그/크기 조정/진행률 결과와 정렬 방향 변경("Sorted by <column>, ascending")이 이에 해당합니다. ARIA 출력이 필요합니다(기본적으로 켜짐). |

## Revised Section 508 보고서

WCAG에 매핑되는 조항은 위의 WCAG 2.x 보고서에서 답변하며 여기에서 참조합니다. Chapter 4 (Hardware)는
해당 없음입니다. DHTMLX Gantt는 하드웨어나 물리적 컨트롤이 없는 소프트웨어 컴포넌트입니다.

### Chapter 3: 기능 성능 기준

| 기준 | 준수 수준 | 비고 및 설명 |
|---|---|---|
| 302.1 Without Vision | Supports | treegrid, 텍스트 레이블, 라이브 영역 안내 및 키보드 모델을 통해 스크린 리더(NVDA/JAWS/VoiceOver)로 조작할 수 있습니다(`keyboard_navigation` 플러그인 필요). WCAG 1.3.1, 4.1.2, 4.1.3을 참조하세요. |
| 302.2 With Limited Vision | Supports | 400% 확대, 텍스트 크기 조정, 텍스트 간격 및 forced-colors를 지원합니다. AA 대비는 기본 제공 dark 및 contrast 테마에서 별도 설정 없이, 그리고 `accessibility.increase_contrast`를 활성화한 기본 스킨에서 충족됩니다(1.4.3 참조). |
| 302.3 Without Perception of Color | Supports | 색상 이외의 단서가 내장되어 있으며 `accessibility.colorblind_friendly`로 활성화합니다. 색맹 시뮬레이션에서 검증했습니다(1.4.1 참조). |
| 302.4 Without Hearing | Supports | 소리로 전달되는 정보가 없습니다. |
| 302.5 With Limited Hearing | Supports | 소리로 전달되는 정보가 없습니다. |
| 302.6 Without Speech | Supports | 제품을 조작하는 데 음성 입력이 필요하지 않습니다. |
| 302.7 With Limited Manipulation | Supports | 완전히 키보드로 조작할 수 있습니다(`keyboard_navigation` 플러그인 필요). 포인터 대상은 24×24 px 이상을 충족하며 경로 기반 제스처가 없습니다. |
| 302.8 With Limited Reach and Strength | Supports | 키보드로 조작할 수 있으며 물리적 도달 범위, 힘 또는 시간 요구 사항이 없습니다. |
| 302.9 With Limited Language, Cognitive, and Learning Abilities | Supports | 명확하고 일관된 레이블, 되돌릴 수 있는 작업(실행 취소, 삭제 확인), 사용자 정의 가능한 ARIA 설명을 제공합니다. |

### Chapter 5: 소프트웨어

| 기준 | 준수 수준 | 비고 및 설명 |
|---|---|---|
| 501.1 Scope - Incorporation of WCAG 2.0 AA | See WCAG 2.x section | 위의 WCAG 2.x 보고서를 참조하세요. |
| 502 Interoperability with Assistive Technology | Not Applicable | 비웹(플랫폼) 소프트웨어에 적용됩니다. DHTMLX Gantt는 표준 DOM/ARIA를 브라우저 접근성 트리에 노출하는 웹 콘텐츠이며, 상호 운용성은 WCAG 결과(Clause 9 / 501.1)로 다룹니다. |
| 503 Applications | Not Applicable | 비웹 플랫폼 소프트웨어에 적용되며, 제품은 웹 콘텐츠입니다. 그럼에도 사용자 기본 설정(`prefers-reduced-motion`, `forced-colors`)은 존중하도록 구현되어 있습니다. |
| 504.2 Content Creation or Editing | Not Applicable | DHTMLX Gantt는 웹 콘텐츠용 저작 도구가 아닙니다(접근성과 관련된 웹 콘텐츠가 아니라 프로젝트/스케줄링 데이터를 편집합니다). |

### Chapter 6: 지원 문서 및 서비스

| 기준 | 준수 수준 | 비고 및 설명 |
|---|---|---|
| 602.2 Accessibility and Compatibility Features | Supports | 문서에 제품의 접근성 기능이 설명되어 있습니다. [접근성](guides/accessibility.md) 가이드는 WAI-ARIA 출력, 키보드 탐색, 고대비 테마와 관련 API(`gantt.ext.accessibility`, `gantt.config.accessibility`)를 다룹니다. |
| 602.3 Electronic Support Documentation | Supports (see WCAG 2.x section) | 문서 사이트는 웹 콘텐츠로 제공되며 WCAG 2.2 AA를 충족합니다(콘텐츠 내 링크에 색상 이외의 밑줄, 활성 메뉴 항목에 도형 단서가 있으며 색상 대비가 AA를 충족). axe와 수동 스크린 리더 점검으로 검증했습니다. |
| 602.4 Alternate Formats for Non-Electronic Support Documentation | Not Applicable | 문서는 전자 방식으로만 제공되며 비전자(인쇄) 지원 문서가 없습니다. |
| 603.2 Information on Accessibility and Compatibility Features | Supports | 제품의 접근성 기능은 공개적으로 문서화되어 있으며(접근성 가이드) 요청 시 지원 채널을 통해 제공할 수 있습니다. |
| 603.3 Accommodation of Communication Needs | Supports | 텍스트 기반 이메일 채널로 지원을 제공하며, 사용자는 자신의 보조 기술로 상호작용합니다. |

## EN 301 549 보고서

Clause 9 (Web)는 위의 WCAG 2.x 보고서에 직접 매핑되며 이 웹 제품에 대한 실질적인 평가입니다.
전화, 비디오, 하드웨어 관련 조항(Clause 6, 7, 8, 13)은 해당 없음입니다.

### Clause 4: 기능 성능 설명

이 내용은 Section 508 Chapter 3 결과를 반영합니다(결론 동일).

| 기준 | 준수 수준 | 비고 및 설명 |
|---|---|---|
| 4.2.1 Usage without vision | Supports | 508 302.1 참조(treegrid, 레이블, 라이브 영역을 통해 스크린 리더로 조작 가능, `keyboard_navigation` 플러그인 필요). |
| 4.2.2 Usage with limited vision | Supports | 508 302.2 참조(기본 제공 dark/contrast 테마 또는 `accessibility.increase_contrast`를 통한 AA 대비, 확대/리플로우 지원). |
| 4.2.3 Usage without perception of colour | Supports | 508 302.3 참조(`accessibility.colorblind_friendly`를 통한 기본 제공 색상 이외의 단서). |
| 4.2.4 Usage without hearing | Supports | 소리로 전달되는 정보가 없습니다. |
| 4.2.5 Usage with limited hearing | Supports | 소리로 전달되는 정보가 없습니다. |
| 4.2.6 Usage with no or limited vocal capability | Supports | 음성 입력이 필요하지 않습니다. |
| 4.2.7 Usage with limited manipulation or strength | Supports | 키보드로 조작 가능하며 24px 이상의 대상을 제공하고 제스처가 없습니다. |
| 4.2.8 Usage with limited reach | Supports | 물리적 도달 범위 요구 사항이 없습니다(소프트웨어 컴포넌트). |
| 4.2.9 Minimize photosensitive seizure triggers | Supports | 깜박이는 콘텐츠가 없습니다(2.3.1 참조). |
| 4.2.10 Usage with limited cognition, language or learning | Supports | 명확하고 일관된 레이블, 되돌릴 수 있는 작업. |
| 4.2.11 Privacy | Supports | 접근성 기능은 다른 사용자와 동일한 UI를 사용하며, 별도의 개인정보 보호 수준이 낮은 모드가 없습니다. |

### Clause 5: 일반 요구 사항

**대부분 해당 없음.** Clause 5는 폐쇄형 기능과 하드웨어 스타일의 요구 사항을 다룹니다. DHTMLX
Gantt는 플랫폼/브라우저 보조 기술과 함께 작동하는 개방형 웹 소프트웨어이므로 폐쇄형 기능 하위 조항,
생체 인식(5.3), 조작 가능한 부품(5.5), 잠금/토글 컨트롤 상태(5.6)는 해당 없음입니다. 일반 요구 사항이
일반적인 AT 지원을 통해 충족되는 경우에는 Clause 9 (Web) / WCAG 결과에서 다룹니다.

### Clause 9: Web

**WCAG 2.x 섹션을 참조하세요.** Clause 9.1.1.1-9.4.1.3은 위의 표 1과 표 2의 WCAG 2.2 Level A/AA
결과에 매핑됩니다.

### Clause 11: Software

**해당 없음(Clause 9에서 평가).** DHTMLX Gantt는 Clause 9 (Web)에서 평가되는 웹 콘텐츠이며
비웹 소프트웨어가 아닙니다. WCAG에 매핑되는 소프트웨어 조항(11.1.1.1-11.4.1.3)은 WCAG
2.x 결과에서 다룹니다. 11.8.2 (Accessible content creation)는 해당 없음입니다. 제품은 저작 도구가 아닙니다.

### Clause 12: 문서 및 지원 서비스

| 기준 | 준수 수준 | 비고 및 설명 |
|---|---|---|
| 12.1.1 Accessibility and compatibility features | Supports | [접근성](guides/accessibility.md) 가이드는 제품의 접근성 기능(WAI-ARIA 출력, 키보드 탐색, 고대비 테마)과 `gantt.ext.accessibility` API를 설명합니다. |
| 12.1.2 Accessible documentation | Supports (see WCAG 2.x section) | 문서 사이트는 WCAG 2.2 AA를 충족하며 axe와 수동 스크린 리더 점검으로 검증했습니다(508 602.3 참조). |
| 12.2.2 Information on accessibility and compatibility features | Supports | 접근성 기능은 공개적으로 문서화되어 있으며 요청 시 지원 팀이 안내할 수 있습니다. |
| 12.2.3 Effective communication | Supports | 텍스트 기반 이메일 채널로 지원을 제공하며, 사용자는 자신의 보조 기술로 상호작용합니다. |
| 12.2.4 Accessible documentation | Supports (see WCAG 2.x section) | 12.1.2와 동일한 근거입니다. 문서 사이트는 WCAG 2.2 AA를 충족합니다. |

## 법적 고지

이 보고서는 정보 제공 목적으로만 제공되며, 보고서 날짜 기준으로 명시된 제품 버전의 접근성을 설명합니다.
어떠한 종류의 보증도 없이 "있는 그대로" 제공되며, 계약상의 약속이나 보장을 구성하지 않습니다.
접근성 지원은 이후 릴리스에서 변경될 수 있으며, 결과는 평가된 구성에 적용됩니다. "VPAT" 및
"Voluntary Product Accessibility Template"은 Information Technology Industry Council (ITI)의
등록 서비스 마크입니다.
