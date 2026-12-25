---
title: "구 버전에서의 마이그레이션"
sidebar_label: "구 버전에서의 마이그레이션"
---

# 구 버전에서의 마이그레이션

## 10.1.1 -> 10.1.2 {#1011---1012}

### 래퍼 의존성 {#wrapper-core-dependency}

React, Vue, Angular의 PRO 래퍼와 비공개 평가판 래퍼는 이제 일치하는 코어 패키지를 의존성으로 설치합니다. 기존의 JavaScript 및 CSS import는 그대로 유지하세요. 공개 npm 평가판에는 여전히 코어가 포함됩니다.

[백업 아카이브](guides/using-packages-after-subscription-expires.md)에서 설치하는 경우, `package.json`에 래퍼 tarball과 함께 일치하는 `@dhx/gantt` tarball을 나열하세요. pnpm을 사용하는 경우에는 `pnpm-workspace.yaml`에서 `@dhx/gantt`에 대한 override도 설정하세요.

`npm ls @dhx/gantt @dhx/trial-gantt dhtmlx-gantt`를 실행하여 두 번째 사본이 있는지 확인하세요. 애플리케이션이 코어에 직접 의존하기도 한다면 래퍼와 동일한 에디션 및 버전을 사용하세요.

## 10.0 -> 10.1 {#100---101}

### 레거시 스케줄링 엔진 제거 {#legacy-scheduling-engine}

Gantt 10.1은 v1 스케줄링 및 분석 엔진과 해당 폴백 설정을 제거합니다.
`_engine` 또는 `_analysis_engine`을 설정했다면 해당 키를 제거하고 나머지 스케줄링
옵션은 그대로 유지하세요.

이전:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    _engine: "v1",
    _analysis_engine: "v1"
};
~~~

이후:

~~~js
gantt.config.auto_scheduling = { enabled: true };
~~~

기본값은 내장 엔진입니다. 추가 제공자를 등록하고 선택하는 방법은 [PlanningEngine](guides/planning-engine.md)을 참조하세요.

### 새로운 의미를 갖는 작업 및 링크 필드 {#new-task-fields}

Gantt 10.1은 모든 차트에서 다음 필드를 읽습니다. 이를 켜는 플러그인이나 설정은 없습니다.

| 필드 | 10.1에서의 의미 |
| --- | --- |
| 작업 또는 링크의 `active` | `false`이면 해당 항목이 비활성 상태가 됩니다. Gantt는 비활성 스타일을 적용하고, 해당 항목을 자동 스케줄링과 임계 경로에서 제외하며, 비활성 작업을 활성 요약 부모 작업의 날짜 계산과 리소스 부하에서 제외합니다. 작업의 `false`는 하위 작업과 해당 작업에 연결된 링크에도 적용됩니다. |
| 작업의 `pauses` | `{ at, length }` 형식의 일시 중지 레코드입니다. 분, 시간 또는 일 단위 기간을 사용하는 일반 작업의 경우, Gantt는 종료 날짜를 계산할 때 일시 중지를 고려하여 작업을 배치하고 막대를 세그먼트로 그립니다. |
| 작업의 `leveling_delay` | 리소스 레벨링 지연입니다. 내장 자동 스케줄링 엔진은 작업을 이 값만큼 이동합니다. |

데이터에서 이미 이 이름 중 하나를 다른 용도로 사용하고 있다면, 데이터를 로드하기 전에 필드 이름을 변경하고 저장할 때도 새 이름을 사용하세요. 그렇지 않으면 업그레이드 후 기존 작업과 링크의 모양, 날짜 또는 스케줄링이 변경될 수 있습니다.

~~~js
data.tasks.forEach(task => {
    if ("active" in task) {
        task.enabled = task.active;
        delete task.active;
    }
});
gantt.parse(data);
~~~

[비활성 작업 및 링크](guides/inactive-tasks-links.md)와
[리소스 레벨링 및 일시 중지된 작업](guides/resource-leveling.md)을 참조하세요.

### predecessors 또는 successors라는 이름의 컬럼 {#dependency-column-defaults}

이름이 `predecessors` 또는 `successors`인 컬럼은 이제 해당 속성을 생략하면 의존성을 나열하고 인라인 편집기를 갖습니다. 컬럼이 이전에 커스텀 작업 속성을 표시했고 편집기가 없었다면, 두 기본값을 모두 끄면 기존 동작을 유지할 수 있습니다:

~~~js
{ name: "predecessors", label: "Predecessors", template: null, editor: null }
~~~

컬럼 이름을 변경하고 템플릿으로 이전 값을 표시할 수도 있습니다. [컬럼 지정하기](guides/specifying-columns.md#dependencycolumns)를 참조하세요.

### 저장된 WBS 코드 사용 시 직렬화 순서 {#wbs-serialization-order}

`wbs` 플러그인을 활성화하면 `gantt.serialize()`는 표시 정렬 이후에도 작업을 표준 트리 순서로 생성합니다. 데이터를 사용하는 쪽이 이전의 표시 순서에 의존한다면 명시적으로 요청하세요:

~~~js
gantt.serialize("json", { order: "display" });
~~~

WBS가 활성화된 경우 iCal, MS Project, Primavera P6, JSON 내보내기 및 raw가 아닌 PDF/PNG 내보내기의 기본 작업 페이로드도 표준 순서를 사용합니다. 이러한 내보내기는 내부적으로 `serialize()`를 호출합니다.
위 옵션은 직접 호출한 직렬화에만 적용됩니다. Excel 내보내기는 기본적으로 표시 순서를 명시적으로 사용하며, raw PDF/PNG 내보내기는 렌더링된 차트를 캡처합니다.

[WBS 코드 및 작업 번호 매기기](guides/wbs-and-task-numbering.md)를 참조하세요.

### Gantt 레이아웃의 Tab 순서 {#keyboard-layout-tab-order}

키보드 내비게이션이 활성화되면 Tab 키로 Gantt 내부의 여러 개별 지점에 접근할 수 있습니다. 레이아웃에는 작업 그리드, 커스텀 컨트롤, 리소스 그리드, 리소스 타임라인이 포함될 수 있습니다. 호스트 페이지가 Tab을 한 번 누르면 차트를 벗어난다고 가정하고 처리한다면, 포커스가 레이아웃의 자연스러운 순서대로 이동하도록 두세요. [키보드 내비게이션](guides/keyboard-navigation.md#focus-on-gantt)을 참조하세요.

### 읽기 전용 작업의 추가 버튼과 단축키 {#readonly-task-add-button}

10.0에서는 `readonly: true`인 작업의 "+" 버튼이 하위 작업을 추가했습니다. Enter, Ctrl+Enter, Shift+Left, Shift+Right도 이러한 작업에 동작했습니다. 10.1에서는 버튼이 그대로 표시되지만 비활성화되며, 읽기 전용 작업에서 이러한 동작은 아무 효과가 없습니다. 애플리케이션에서 사용자가 읽기 전용 작업 아래에 하위 작업을 추가할 수 있어야 한다면 API를 호출하는 별도의 컨트롤을 제공하세요. 비활성화된 버튼을 숨기려면 다음 CSS를 사용하세요:

~~~css
.gantt_add_disabled {
    display: none;
}
~~~

[읽기 전용 모드](guides/readonly-mode.md#readonlymodeforspecifictaskslinks)를 참조하세요.

### TypeScript 라이트박스 섹션 구성 {#lightbox-section-types}

표준 라이트박스 섹션 설정은 이제 `LightboxSectionEntry[] | LightboxTabSections`를 허용합니다. 배열에는 필드뿐 아니라 행 또는 열 레이아웃도 포함될 수 있습니다. 이 타입은 클래식 라이트박스를 사용하는 애플리케이션에도 적용됩니다. 배열 메서드를 호출하기 전에 값의 타입을 좁히세요.

이전:

~~~ts
gantt.config.lightbox.sections!.push(section);
~~~

이후:

~~~ts
const sections = gantt.config.lightbox.sections;
if (Array.isArray(sections)) {
    sections.push(section);
}
~~~

배열에서 필드 속성을 읽을 때는 `"name" in entry`를 사용하여 항목을 필드로 좁히세요. 라이트박스 구성에서 커스텀 작업 유형 키를 읽을 때는, 인덱스 시그니처가 불리언과 `undefined`도 허용하므로 섹션 목록으로 다루기 전에 값의 타입을 좁히세요. 레이아웃 예제는 [고급 작업 폼](guides/advanced-task-form.md)을 참조하세요.

## 10.0.3 -> 10.0.4 {#1003---1004}

### React Gantt가 config prop의 자체 사본을 사용합니다 {#react-config-copy}

v10.0.4 이전에는 [React Gantt](integrations/react.md)가 `config` prop의 객체를 직접 사용하고 해당 객체에 값을 기록했습니다. v10.0.4부터 Gantt는 각 `config` 값의 자체 사본을 가져옵니다([구성 및 Props](integrations/react/overview.md#configuration--props) 참조). 애플리케이션이 다음 중 하나에 해당한다면 업데이트하세요:

1. Gantt가 다시 기록하는 값(예: 크기가 조정된 컬럼의 너비)을 자체 config 객체에서 읽는 경우. 대신 Gantt 인스턴스에서 읽거나 관련 이벤트에서 가져오세요:

~~~js
// before v10.0.4
const width = config.columns[0].width;

// from v10.0.4
const width = ganttRef.current.instance.config.columns[0].width;
// or use the onColumnResizeEnd event
~~~

2. 전달된 객체를 직접 변경하고 `render()`를 호출하는 경우. 대신 새 `config` 값을 전달하세요:

~~~js
// before v10.0.4
config.columns[0].label = "Name";
ganttRef.current.instance.render();

// from v10.0.4
setConfig({
  ...config,
  columns: config.columns.map((column) =>
    column.name === "text" ? { ...column, label: "Name" } : column
  ),
});
~~~

3. [serverList()](api/method/serverlist.md) 배열을 `config`에 넣는 경우(예: 라이트박스 섹션 또는 컬럼 편집기의 `options`). [updateCollection()](api/method/updatecollection.md)과 로드된 데이터의 `collections`는 서버 목록을 제자리에서 채우므로, Gantt가 사용하는 사본에는 새 옵션이 반영되지 않습니다. 옵션을 애플리케이션 상태에 보관하고 변경될 때 새 `config` 값을 전달하세요.

## 9.1 -> 10.0 {#91---100}

### GPL 에디션에서 Community (MIT) 에디션으로의 마이그레이션 {#gpl-to-mit}

버전 10부터 DHTMLX Gantt의 무료 에디션은 MIT 라이선스 하에 배포되는 **Community 에디션**입니다. 이는 동일한 `dhtmlx-gantt` 패키지의 이전 무료 배포인 **GPL** 배포를 대체합니다. GPL v2는 여전히 이전의 무료 버전(v9.x 및 그 이전)에 적용되며, [주요 GitHub 저장소](https://github.com/DHTMLX/gantt)의 전용 브랜치에서 계속 사용할 수 있지만 더 이상 적극적으로 유지되지는 않습니다.

GPL 에디션에서 Community 에디션으로 기존 프로젝트를 이동하려면:

- **패키지 버전을 확인하세요.** `dhtmlx-gantt` v10 이상은 Community(MIT) 에디션이고, v9.x 이하는 GPL 에디션입니다.
- **라이선스 고지를 업데이트하세요.** 프로젝트 어딘가에서 Gantt 라이선스를 언급하고 있다면 수정해야 합니다 — 이제 무료 에디션은 GPL이 아니라 MIT입니다.
- **런타임 시 라이선스 값을 확인하세요** - [`gantt.license`](api/other/license.md)는 Community 에디션에서 `"mit"`를 반환합니다(이전의 무료 에디션은 `"gpl"`을 반환했습니다).
- **내보내기 동작을 테스트하세요.** 온라인 내보내기 서비스는 무료 내보내기에 여전히 워터마크를 추가합니다; 이는 변경 없이 유지되며 GPL 라이선스와 더 이상 연결되어 있지 않습니다(내보내기 서비스는 별도 제품입니다).
- **기능 차이점을 검토하세요.** Community 에디션은 예전 GPL 에디션의 엄격한 상위 집합이 아닙니다. 프로젝트(요약 작업), 마일스톤, 커스텀 작업 유형, 페이지당 다중 Gantt 인스턴스 지원 등의 기능이 **추가되지만**, 실행 취소/다시 실행, 마커, 다중 선택, 미배치 작업, 새 작업 자리 표시 행, 작업 시간 캘린더, WBS 코드는 **제거**되었습니다. 전체 기능 비교는 [커뮤니티 버전 vs PRO 라이브러리 버전](guides/editions-comparison.md)을 참조하세요.

### 프레임워크 래퍼의 XSS 보호 {#xss-protection-in-framework-wrappers}

버전 10.0부터 [React Gantt](integrations/react.md), [Vue Gantt](integrations/vue.md), [Angular Gantt](integrations/angular.md) 래퍼는 기본적으로 사용자 제공 템플릿 함수에서 반환된 문자열 값을 원시 HTML로 삽입하지 않고 먼저 정제합니다. 이를 통해 템플릿을 통해 렌더링된 데이터로 인한 XSS 취약점을 방지합니다.

다음에 적용됩니다:

- `templates` prop을 통해 전달된 함수
- `config.columns[].template` 함수
- `config.scales[].format` 함수들

기본값(`htmlTemplatePolicy="basic-sanitize"`)은 반환된 HTML을 화이트리스트 방식으로 정제합니다: 일반적인 서식(`<b>`, `<span>`, `<div>`, ...), `class`, 제한된 인라인 스타일 세트, `data-*` 속성, 그리고 안전한 `src`를 가진 `<img>`가 보존되며, `<script>`, 인라인 이벤트 핸들러, 위험한 URL은 제거됩니다. 간단한 마크업을 반환하는 템플릿은 계속 작동하며, 안전하지 않은 구성 요소만 제거됩니다.

#### 이전의 Raw-HTML 동작 복원 {#restoring-the-previous-raw-html-behavior}

템플릿 문자열을 아무런 처리 없이 예전과 똑같이 렌더링하려면 `htmlTemplatePolicy` prop을 `"unsafe-html"`로 설정하세요:

~~~jsx
<ReactGantt htmlTemplatePolicy="unsafe-html" /* ... */ />
~~~

~~~vue
<VueGantt htmlTemplatePolicy="unsafe-html" /* ... */ />
~~~

~~~html
<dhx-gantt htmlTemplatePolicy="unsafe-html" /* ... */></dhx-gantt>
~~~

#### 템플릿별 Raw HTML {#per-template-raw-html}

개별 템플릿을 `allowRawHTML`로 감싸면 해당 템플릿에 대해서만 정제를 우회합니다 — 사용자 데이터는 내보낸 `escapeHTML` 도우미를 사용하여 직접 정제하세요:

~~~jsx
import { allowRawHTML, escapeHTML } from "@dhx/react-gantt";
// 또는 "@dhx/vue-gantt" / "@dhx/angular-gantt"

<ReactGantt
    templates={{
        task_text: allowRawHTML((start, end, task) => `<b>${escapeHTML(task.text)}</b>`)
    }}
/>
~~~

#### 커스텀 sanitizer 또는 텍스트 렌더링 {#custom-sanitizer-or-text-rendering}

DOMPurify 같은 sanitizer를 연결하려면 `htmlTemplatePolicy={{ mode: "sanitize", sanitize }}`를 사용하고, 템플릿 문자열을 일반 텍스트로 렌더링하려면 `"escape"`를 사용하세요. 자세한 내용은 [애플리케이션 보안](guides/app-security.md#framework-wrapper-xss-protection)을 참조하세요.


### 자동 스케줄링 엔진 업데이트 {#auto-scheduling-v2}

v10.0은 재작업된 자동 스케줄링 엔진을 제공합니다. 상당수의 오랜 버그를 수정했으며, 주로 슬랙 계산 및 [move_projects](api/config/auto_scheduling.md#move_projects)가 활성화된 상태에서 프로젝트(요약 작업)의 스케줄링과 관련된 문제를 해결합니다.

이전에 잘못 작동하던 경우를 제외하면 공개 API와 보이는 동작은 동일하게 유지됩니다. 기존 코드에 영향을 미칠 수 있는 변경 사항은 아래에 나와 있습니다.

v10.0에서는 새 엔진이 기본적으로 사용되었습니다. 전환 과정에서 이전 엔진이 필요한 애플리케이션을 위해 v10.0에서 다음 옵트아웃 플래그를 사용할 수 있었습니다:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    _engine: "v1",          // 이전 스케줄링 엔진
    _analysis_engine: "v1"  // 이전 슬랙/크리티컬 경로 계산
};
~~~

이 플래그들은 [v10.1에서 제거되었습니다](#legacy-scheduling-engine).

#### 동작 변화 {#behavior-changes}

| 영역 | 이전 (v9.x) | v10.0 이후 | 필요한 조치 |
|---|---|---|---|
| 반복적인 `gantt.autoSchedule()` 호출 | 여러 캘린더를 혼합하는 프로젝트에서 작업이 뒤로 밀릴 수 있음 | 변경되지 않은 데이터에 대해 자동 스케줄링을 다시 실행해도 날짜가 동일하게 유지 | 조치 필요 없음 |
| 슬랙 및 임계 경로 값 | `move_projects` / `gap_behavior` 변경 시 변화 가능 | 스케줄링 모드 옵션이 아닌 데이터에만 의존 | 조치 필요 없음 |
| 작업이 계산에서 제외된 경우의 `getTotalSlack()` / `getFreeSlack()` (의존성 루프, 완료된 작업) | `undefined`를 반환할 수 있음 | `0`을 반환 | `undefined`와 `0`을 다르게 처리하는 코드를 업데이트 |
| `getSlack(task1, task2)` | 직접 연결된 작업에 대해서만 정확 | 연결된 작업들 간에 더 정확한 값, 연결되지 않은 쌍은 변경 없음 | `getTotalSlack` / `getFreeSlack` 사용 권장 |
| 제약 조건 및 선호 설정에 따른 이동에 대한 `onBeforeTaskAutoSchedule` / `onAfterTaskAutoSchedule` 인수 | `link` 및 원본 작업 인수가 설정될 수 있음 | 이러한 이동에서는 해당 인수가 `null`임 | `link` 인수가 항상 설정되었다고 가정한 리스너에서 null 체크 추가 |
| Start-to-Finish 링크에서 `gap_behavior: "preserve"` | 후속 작업이 가능한 한 빨리 스케줄링됨(마치 `"compress"`인 것처럼) | `gap_behavior` 옵션이 적용됩니다 | 조치 필요 없음 - 이것이 수정된 동작입니다 |
| `move_projects: true`로 프로젝트를 이동 | 하위 작업 자체의 제약 조건 때문에 전체 프로젝트가 아무 알림 없이 제자리에 머무를 수 있음 | 전체 프로젝트가 함께 이동합니다; 제약 조건이 충돌하는 하위 항목은 `onAutoScheduleConflict`를 통해 보고됩니다 | 충돌을 확인하려면 필요에 따라 `onAutoScheduleConflict`를 수신 |

#### 새로운 이벤트 및 설정 {#new-events-and-config}

- [onAutoScheduleConflict](api/event/onautoscheduleconflict.md) - 스케줄링 중 발견된 각 충돌에 대해 발생합니다.
- [onAutoScheduleNoConverge](api/event/onautoschedulenoconverge.md) - 스케줄링이 안정적인 결과에 수렴하지 못할 때 발생합니다.
- [strict_calendar](api/config/auto_scheduling.md#strict_calendar) - 작업이 자체 비작업 시간에 배치되는 경우를 보고하는 옵트인 옵션(기본값 `false`)입니다.

#### 알려진 한계점 {#known-limitations}

- 제약 날짜(예: **must-finish-on** 또는 **start-no-later-than**)가 커스텀 캘린더의 비작업 시간에 걸리면, 작업에는 제약에 맞는 날짜가 지정되지만 저장된 `end_date`(시작 + 기간으로 계산)가 제약 날짜와 정확히 일치하지 않을 수 있습니다. 이 불일치에 대응할 수 있도록 [onAutoScheduleConflict](api/event/onautoscheduleconflict.md) 이벤트가 발생합니다. 제약이 정확히 적용되게 하려면 제약 날짜를 포함하는 작업 시간을 가진 캘린더를 사용하세요.
- 데이터 파싱 직후 코드에서 프로젝트(요약 작업)에 제약 유형을 설정하면 파싱 과정에서 덮어써질 수 있습니다. 로드된 데이터나 라이트박스/인라인 편집기를 통해 이러한 제약을 설정하세요.

### 날짜 도우미 변경 사항 {#date-helpers}

#### 간격 시작 도우미는 이제 순수 함수(pure)입니다 {#interval-start-helpers-are-now-pure}

[`gantt.date`](api/other/date.md)의 간격 시작 도우미 - `day_start`, `week_start`, `month_start`, `quarter_start`, `year_start`, `hour_start`, `minute_start`, 그리고 `date_part` - 는 이제 새 `Date`를 반환하며 전달된 날짜를 더 이상 직접 수정하지 않습니다.

반환 값은 동일하므로, in-place 변형에 의존하고 반환 값을 무시하던 코드만 업데이트하면 됩니다:

~~~js
// v10.0 이전 - day_start가 `date`를 변형하는 것에 의존
gantt.date.day_start(date);

// v10.0 이후 - 반환된 날짜를 사용
date = gantt.date.day_start(date);
~~~

#### 단일 날짜 파서와 더 이상 사용되지 않는 `csp` 설정 {#single-date-parser-and-the-deprecated-csp-config}

Gantt는 더 이상 `new Function` 기반의 "빠른" 날짜 파서를 제공하지 않습니다. 이제 [CSP](api/config/csp.md)-안전 파서가 유일한 구현이며, [csp](api/config/csp.md) 설정은 날짜 형식 지정에 더 이상 영향을 주지 않습니다.

해당 옵션은 유지되며 여전히 라이트박스에서 보안 환경 힌트로 읽히므로 기존 구성은 계속 작동합니다. 마이그레이션은 필요하지 않으며, 날짜 형식 지정만을 위해 `gantt.config.csp`를 설정했다면 이를 제거해도 됩니다.

### TypeScript: `SerializedTask`가 이제 엄격하게 직렬화됩니다 {#serialized-task-types}

`SerializedTask`와 `SerializedLink` 타입은 이제 **오직 JSON 형식만**을 설명합니다:

- 날짜 필드(`start_date`, `end_date`, `constraint_date`, `deadline`, …)는 타입이 `string`입니다. 9.x에서는 `Date | string`이었습니다.
- `SerializedTask.id`는 이제 선택적(Optional)입니다.

저장소, 시드 배열, 데모 등의 애플리케이션 데이터 타입을 `SerializedTask[]`로 지정하고 실제로는 `Date` 객체로 채웠다면, 이제 컴파일러가 *"Type 'Date' is not assignable to type 'string'"* 같은 오류를 보고합니다.

데이터가 실제로 보유한 형식과 일치하는 타입을 선택하세요:

- **`Task` / `Link`** - `Date` 날짜와 `$` 접두사 필드를 가진 런타임 객체(`gantt.getTask()`가 반환하는 객체)
- **`SerializedTask` / `SerializedLink`** - 날짜가 `string`인 JSON(서버 교환, 저장된 JSON)
- **`TaskInput`** - Gantt에 제공하는 데이터; 날짜는 `Date`이거나 `string`일 수 있으며 모든 필드(`id` 포함)가 선택적입니다. 일반적으로 애플리케이션 소유 상태에 적합한 타입입니다.

~~~ts
// v10 이전 - SerializedTask는 Date를 허용했으므로 컴파일 됨
const tasks: SerializedTask[] = [
    { id: 1, text: "Task #1", start_date: new Date(2026, 3, 1), duration: 5 }
];

// v10 이후 - Task(Date 날짜)를 사용하거나, 날짜 형식이 바뀔 수 있을 때는 TaskInput 사용
const tasks: TaskInput[] = [
    { id: 1, text: "Task #1", start_date: new Date(2026, 3, 1), duration: 5 }
];
~~~

`TaskInput`은 표준 입력 타입이며, 이전에 더 이상 사용되지 않게 된 `NewTask` 별칭을 대체합니다(하위 호환성을 위해 여전히 내보냄). 전체 내용은 [데이터 모델](guides/data-model.md#taskinput)을 참조하세요.

## 9.0 -> 9.1 {#90---91}

v9.1은 호환성이 깨지는 변경 사항을 도입하지 않지만, 몇 가지 구성 옵션이 더 이상 사용되지 않게 되었으며 [새로운 통합 형식으로의 마이그레이션](#autoscheduling)이 권장됩니다.
또한 이전에 더 이상 사용되지 않는 것으로 표시되었던 [`subscales`](#subscales) 구성 옵션도 삭제되었습니다.

### 통합 자동 스케줄링 구성 {#autoscheduling}

이전에 [자동 스케줄링](guides/auto-scheduling.md) 동작을 제어하던 여러 속성이 더 이상 사용되지 않게 되었고, 이제는 통합 [`auto_scheduling`](api/config/auto_scheduling.md) 구성 객체를 사용하는 것이 권장됩니다.

~~~js
// v9.1 이전
gantt.config.auto_scheduling = true;
gantt.config.auto_scheduling_compatibility = true;
gantt.config.auto_scheduling_strict = true;
gantt.config.auto_scheduling_initial = false;

// v9.1 이후
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false,
    gap_behavior: "compress",
    schedule_on_parse: false
};
~~~

더 이상 사용되지 않는 속성들은 하위 호환성을 위해 계속 작동하지만, 새로운 객체 형식으로의 전환이 권장됩니다.

다음 옵션들은 더 이상 사용되지 않게 되었습니다:

- [auto_scheduling_initial](api/config/auto_scheduling_initial.md)
- [auto_scheduling_compatibility](api/config/auto_scheduling_compatibility.md)
- [auto_scheduling_descendant_links](api/config/auto_scheduling_descendant_links.md)
- [auto_scheduling_move_projects](api/config/auto_scheduling_move_projects.md)
- [auto_scheduling_project_constraint](api/config/auto_scheduling_project_constraint.md)
- [auto_scheduling_strict](api/config/auto_scheduling_strict.md)
- [auto_scheduling_use_progress](api/config/auto_scheduling_use_progress.md)

**더 이상 사용되지 않는 구성과 통합 객체의 매핑**


- `gantt.config.auto_scheduling_initial` -> `schedule_on_parse`
- `gantt.config.auto_scheduling_descendant_links` -> `descendant_links`
- `gantt.config.auto_scheduling_move_projects` -> `move_projects`
- `gantt.config.auto_scheduling_project_constraint` -> `project_constraint`
- `gantt.config.auto_scheduling_use_progress` -> `use_progress`
- `gantt.config.auto_scheduling_compatibility = true` -> `apply_constraints: false`
- `gantt.config.auto_scheduling_compatibility = false` -> `apply_constraints: true`
- `gantt.config.auto_scheduling_strict = true` -> `gap_behavior: "compress"`
- `gantt.config.auto_scheduling_strict = false` -> `gap_behavior: "preserve"`

### 더 이상 사용되지 않는 `subscales` 구성 옵션은 삭제되었습니다 {#subscales}

참고로 [v6.2에서 더 이상 사용되지 않는 것으로 표시된](#timescalesettings) `subscales` 구성 옵션은 v9.1에서 삭제되었습니다.

## 8.0 -> 9.0 {#80---90}

v9.0 업데이트는 호환성이 깨지는 몇 가지 변경 사항을 도입합니다.
### 스킨이 CSS 변수로 전환 {#skins-switched-to-css-variables}

CSS 스킨(테마)은 완전히 재구성되었고 이제 CSS 변수를 사용합니다. 컴포넌트의 HTML 구조와 CSS 클래스 이름은 대체로 유지되었지만, 이전 버전의 Gantt에 대해 작성된 CSS 스타일은 v9.0에서 의도한 대로 작동하지 않을 수 있습니다.

예를 들어, 우선순위에 따라 작업의 색상을 지정할 때는 다음 스타일을 사용했습니다:

~~~html
<style>
    /* 공통: 경계/진행 색상 재정의용 스타일 */
    .gantt_task_line {
        border-color: rgba(0, 0, 0, 0.25);
    }
    .gantt_task_line .gantt_task_progress {
        background-color: rgba(0, 0, 0, 0.25);
    }

    /* 높음 우선순위 */
    .gantt_task_line.high {
        background-color: #03A9F4;
    }
    .gantt_task_line.high .gantt_task_content {
        color: #fff;
    }

    /* 중간 우선순위 */
    .gantt_task_line.medium {
        background-color: #f57730;
    }
    .gantt_task_line.medium .gantt_task_content {
        color: #fff;
    }

    /* 낮음 우선순위 */
    .gantt_task_line.low {
        background-color: #e157de;
    }
    .gantt_task_line.low .gantt_task_content {
        color: #fff;
    }
</style>
~~~

v9.0부터는 동일한 효과를 아래 스타일로 얻을 수 있습니다:

~~~html
<style>
    /* 높음 */
    .gantt_task_line.high {
        --dhx-gantt-task-background: #d96c49;
        --dhx-gantt-task-color: #fff;
    }

    /* 중간 */
    .gantt_task_line.medium {
        --dhx-gantt-task-background: #f57730;
        --dhx-gantt-task-color: #fff;
    }

    /* 낮음 */
    .gantt_task_line.low {
        --dhx-gantt-task-background: #fff;
        --dhx-gantt-task-color: #fff;
    }
</style>
~~~

[스킨 커스터마이징](guides/custom-skins.md) 페이지에서 사용 가능한 변수들을 확인하십시오.

:::note
마이그레이션할 때 원하는 디자인을 얻으려면 기존 CSS를 업데이트해야 할 가능성이 높습니다.
:::

### 단일 CSS 파일 {#single-css-file}

모든 테마가 이제 단일 `dhtmlxgantt.css` 파일에 포함됩니다.

특정 스킨을 활성화하려면 `gantt.skin` 속성을 사용하십시오:

~~~js
gantt.skin = "material";
~~~

또는 [`setSkin()`](api/method/setskin.md)를 사용할 수도 있습니다:

~~~js
gantt.setSkin("material");
~~~

:::note
참고로 `gantt.setSkin()`은 Gantt를 다시 렌더링합니다.
:::

`terrace` 이외의 스킨을 사용하는 경우, 아래의 마이그레이션 단계를 따라야 합니다:

1) 스킨의 CSS 파일을 `dhtmlxgantt.css` 파일로 교체합니다:

~~~html
<!-- OLD -->
<link rel="stylesheet" href="./codebase/dhtmlxgantt_material.css" type="text/css">
<!-- NEW -->
<link rel="stylesheet" href="./codebase/dhtmlxgantt.css" type="text/css">
~~~

2) 자바스크립트에서 필요한 스킨을 활성화합니다:

~~~js
gantt.setSkin("material");
gantt.init("gantt_here");
~~~

### 기준선, 마감 기한 및 제약 조건에 대한 내장 지원 {#built-in-support-for-baselines-deadlines-and-constraints}

이전에는 기준선 추가에 [`addTaskLayer()`](api/method/addtasklayer.md) API를 사용한 수동 코딩이 필요했습니다. Gantt 9.0부터는 기준선 엔터티, 마감 기한 및 작업 제약 조건에 대한 내장 지원이 도입되었습니다.

기본 설정을 끄고 기준선과 마감 기한을 수동으로 렌더링하려면, 해당 구성 옵션인 [`baselines`](api/config/baselines.md) 및 [`deadlines`](api/config/deadlines.md)를 사용하십시오:

~~~js
// 내장 기준선 기능 비활성화
gantt.config.baselines = false;

// 내장 마감일 기능 비활성화
gantt.config.deadlines = false;
~~~

작업 제약 조건의 기본 표시도 확장된 [`auto_scheduling`](api/config/auto_scheduling.md) 구성으로 비활성화할 수 있습니다:

~~~js {3}
gantt.config.auto_scheduling = {
    enabled: true,
    show_constraints: false
};
~~~

이 설정은 자동 스케줄링 기능은 활성화된 상태로 두면서 작업 제약 조건의 기본 표시만 비활성화합니다.

### 타임라인의 고정 라벨 {#sticky-labels-in-the-timeline}

v9.0부터 시간 스케일 라벨은 기본적으로 고정(sticky)되어 있습니다. 이는 스크롤 시 라벨이 화면에 계속 보이며 뷰포트를 따라가다가 자연스럽게 화면 밖으로 사라질 때까지 남아 있음을 의미합니다. 이전 버전에서는 라벨이 셀의 가운데에 배치되어 스크롤하는 동안 계속 보이지 않았습니다.

이전 동작으로 되돌려 고정 라벨을 비활성화하려면, [스케일](guides/configuring-time-scale.md) 객체의 `sticky` 속성을 false로 설정하십시오:

~~~js
gantt.config.scales = [
    { unit: "year", step: 1, format: "%Y", sticky: false },
    { unit: "month", step: 1, format: "%F", sticky: false },
    { unit: "day", step: 1, format: "%j", sticky: false }
];
~~~

### Promise 구현 {#promise-implementation}

**Bluebird** 라이브러리는 Gantt 번들에서 제외되었습니다. [`promise()`](api/method/promise.md)는 이제 네이티브 `Promise` 구현을 사용합니다.

### 라이트박스 크기 조정 {#lightbox-resizing}

v9.0부터 [`resizeLightbox()`](api/method/resizelightbox.md)는 더 이상 사용되지 않으며 Gantt 코드에서 제거되었습니다. 이제 라이트박스 크기 조정이 자동으로 작동하므로 더 이상 필요하지 않습니다.
구성에 여전히 `resizeLightbox()`가 있다면 오류를 피하기 위해 제거하십시오.

## 7.1 -> 8.0 {#71---80}

### 리소스 할당 {#resource-assignments}

이전 버전의 DHTMLX Gantt에서는 리소스 할당의 변경 사항이 작업 객체의 속성으로 백엔드에 전송되었기 때문에, 경우에 따라 백엔드 API와의 연동이 필요 이상으로 어려워졌습니다.

DHTMLX Gantt v8.0부터는 리소스 및 리소스 할당의 변경 사항을 dataProcessor를 통해 라우팅할 수 있습니다. [리소스 및 리소스 할당의 CRUD 라우팅](guides/server-side.md#resources_crud) 섹션을 확인하십시오.

### 내보내기 서비스 {#export-service}

v8.0부터 가져오기/내보내기 기능이 gantt 라이브러리에 포함되었습니다.

따라서 온라인 내보내기 서비스를 활성화하기 위해 페이지에 이미 `https://export.dhtmlx.com/gantt/api.js`를 포함했다면, 예를 들어:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~

그렇다면 파일을 제거하고 `plugins()`를 사용해 `export_api` 확장을 활성화해야 합니다:

~~~js
gantt.plugins({
    export_api: true
});
~~~

### 더 이상 사용되지 않는 클래스 이름 {#deprecated-class-names}

v8.0부터 다음의 더 이상 사용되지 않는 클래스 이름들이 제거되고 새로운 이름으로 대체되었습니다:

- `".dhtmlx-info"` -> `".gantt-info"`
- `".dhtmlx-error"` -> `".gantt-info"`
- `".dhtmlx_popup_title"` -> `".gantt_popup_title"`
- `".dhtmlx_popup_text"` -> `".gantt_popup_text"`
- `".dhtmlx_popup_controls"` -> `".gantt_popup_controls"`
- `".dhtmlx_ok_button"` -> `".gantt_ok_button"`
- `".dhtmlx_click_me_button"` -> `".gantt_click_me_button"`
- `".dhtmlx_popup_button"` -> `".gantt_popup_button"`
- `".dhtmlx_modal_box"` -> `".gantt_modal_box"`
- `".dhtmlx-" + config.type` -> `".gantt-" + config.type`
- `".dhtmlx_" + btn.label.toLowerCase() + "_button"` -> `".gantt_" + btn.label.toLowerCase() + "_button"`

## 7.0 -> 7.1 {#70---71}

버전 7.1에는 기존 코드를 수정해야 하는 호환성이 깨지는 변경 사항이 없습니다.

마일스톤이 렌더링되는 방식에 작은 시각적 변화가 있으며, 필요하다면 코드로 이전 상태로 되돌릴 수 있습니다. 또한 리소스 패널을 사용하는 대형 프로젝트는 새로운 리소스 할당 로직으로 인해 성능 저하가 발생할 수 있는데, 필요하지 않은 로직을 비활성화하여 이를 완화할 수 있습니다.

### 마일스톤 {#milestones}

마일스톤 요소의 크기가 이전 버전과 달라져, 이제 마일스톤의 높이는 일반 막대와 동일합니다.

마일스톤을 이전 버전과 동일하게 보이도록 하려면 `bar_height` 속성을 사용하여 마일스톤 요소의 높이를 조정할 수 있습니다:

~~~js
const milestoneTask = {
    id: 23, text: "Mediate milestone", start_date: "2027-04-13",
    type: "milestone", parent: "15", bar_height: 35
};
~~~

### 리소스 할당 {#resource-assignments-1}

버전 7.1은 리소스 할당에 할당 날짜를 지정하고 DataStore를 통해 리소스 할당을 다룰 수 있는 로직을 추가합니다.
기존 코드에는 영향을 주지 않아야 하지만, 이러한 변경으로 인해 리소스 계산에 눈에 띄는 성능 오버헤드가 추가될 수 있습니다.

작업의 특정 날짜에 리소스를 할당할 필요가 없다면, 성능 향상을 위해 `process_resource_assignments` 설정을 사용하여 새로운 기능을 비활성화할 수 있습니다:

~~~js
gantt.config.process_resource_assignments = false;
~~~

### 태스크 객체의 새로운 선택적 속성 {#new-optional-properties-of-task-objects}

다음 태스크 속성은 이제 Gantt에서 처리되며 태스크의 표시에 영향을 줍니다:

- `task.row_height`
- `task.bar_height`
- `task.hide_bar`
- `task.rollup`
  
동일한 이름의 커스텀 속성이 있다면 충돌을 피하기 위해 이름을 바꾸는 것이 좋습니다.

### 데이터 구문 분석 시 깊은 복사 {#deep-copy-on-data-parsing}

Gantt는 [v6.3.2](whats-new.md#632)부터 v7.1까지 데이터 구문 분석 시 데이터 객체를 깊은 복사(deep copy)했습니다.

v7.1부터 이 기능은 기본적으로 비활성화됩니다.

[`deepcopy_on_parse`](api/config/deepcopy_on_parse.md)를 `true`로 설정하면 예전 동작을 활성화할 수 있습니다:

~~~js
gantt.config.deepcopy_on_parse = true;
~~~

### 더 이상 사용되지 않는 구성 {#deprecated-config}

`gantt.config.task_height` 속성은 v7.1부터 더 이상 사용되지 않습니다. 이 속성은 계속 작동하며 `task_height` 설정을 지정한 경우 여전히 사용되지만, 대신 [`bar_height`](api/config/bar_height.md)를 사용하는 것이 권장됩니다:

~~~js
gantt.config.bar_height = 50;
~~~


## 6.3 -> 7.0 {#63---70}

### 확장 및 로케일 파일 {#extensions-and-locale-files}

가장 최신 업데이트인 v7.0은 Gantt 패키지 구조에 두 가지 주요 변화를 도입합니다:

1. 확장(ext) 파일들은 이제 모두 *dhtmlxgantt.js* 파일에 번들로 묶여 있습니다. 따라서 dhtmlxGantt가 제공하는 추가 확장을 활성화하려면 API 호출을 사용해야 합니다.

- 페이지에 빌트인 패키지의 확장 파일을 이미 포함한 경우, 예를 들면:

~~~html
<script src="../codebase/dhtmlxgantt.js"></script>
<script src="../codebase/ext/dhtmlxgantt_auto_scheduling.js"></script>
~~~

또는

~~~js
import "dhtmlx-gantt";
import "dhtmlx-gantt/ext/dhtmlxgantt_auto_scheduling";
~~~

그런 경우 확장 파일을 제거하고 `plugins()`를 사용해 확장을 활성화해야 합니다:

~~~js
gantt.plugins({
    auto_scheduling: true
});
~~~

전체 확장 목록은 [여기](guides/extensions-list.md)를 확인하십시오.

- 확장 파일의 수정 버전을 사용하거나 커스텀 확장을 개발했다면, 페이지에 파일로 포함시키면 작동합니다. 

- 참고로 `dhtmlxgantt_smart_rendering.js` 및 `dhtmlxgantt_csp.js` 확장은 완전히 제거되었으며 수동으로 활성화할 필요가 없습니다.


2. 모든 로케일(locale)은 이제 *dhtmlxgantt.js* 파일에 포함됩니다. 이를 활성화하려면 API 호출을 사용하십시오.

- 페이지에 로케일을 포함했다면 페이지에서 제거하고 `gantt.i18n.setLocale()`를 사용해 필요한 로케일을 활성화해야 합니다:

~~~js
gantt.i18n.setLocale("de");
~~~

- 사용자 정의 로케일 파일을 사용하는 경우에는 기존처럼 로드하면 됩니다.

### 작업 시간의 기본 설정 변경 {#default-settings-of-the-working-time-are-changed}

버전 7.0 이전에는 기본 근무 시간이 8:00에서 17:00까지로 1일 9시간이었습니다.

v7.0부터 작업 시간은 8:00-12:00, 13:00-17:00, 즉 하루 8시간입니다.

이전 설정으로 되돌리고 싶다면 수동으로 설정해야 합니다:

~~~js
gantt.setWorkTime({ hours: [8, 17] });
~~~

### 콘텐츠 보안 정책 {#content-security-policy}

**ext/dhtmlxgantt_csp.js** 확장은 더 이상 필요하지 않습니다. 이 확장은 제거되었고 기본으로 활성화된 [`csp`](api/config/csp.md) 설정으로 대체되었으므로, 확장은 Gantt에서 제거되어야 합니다.

dhtmlxGantt 라이브러리에 `csp` 속성이 추가되었으므로, HTML5 doctype을 지원하는 브라우저에서 지원하는 유효한 HTML5 속성이 모든 Gantt 요소에 지정됩니다.


따라서 기존의 속성을 새 속성으로 업데이트하는 것을 권장합니다:

- `task_id` -> [`data-task-id`](api/config/task_attribute.md)
- `link_id` -> [`data-link-id`](api/config/link_attribute.md)
- `resource_id` -> [`data-resource-id`](api/config/resource_attribute.md)
- `column_index` -> [`data-column-index`](api/config/grid_resizer_column_attribute.md)

다만, 예전 속성도 마크업에 포함되어 있으므로 속성 이름을 변경하지 않아도 코드는 계속 작동합니다.

### 그리드 셀 스타일 지정 {#styling-grid-cells}

이전에는 그리드 셀의 정렬이 `display:inline-block`으로 구현되었습니다. 7.0부터는 대신 `display:flex`가 사용되며 셀은 플렉스 컨테이너 안에 배치됩니다.

이 변경은 사용자에게 보이는 UI에 영향을 주지 않으며(모양은 100% 동일) 마이그레이션 문제를 일으키지 않아야 합니다. 다만 이 업데이트로 인해 그리드 셀 스타일링에 일부 회귀 문제가 발생할 수 있습니다.

### "xml_date" 구성 및 템플릿, 그리고 "xml_format" 템플릿이 제거됨 {#xml_date-config-and-template-and-xml_format-templates-are-removed}

v6.2에서 더 이상 사용되지 않게 된 구성과 템플릿은 v7.0에서 제거되었고, 새로운 것들로 대체되었습니다:

- `gantt.config.xml_date` → [`gantt.config.date_format`](api/config/date_format.md)
- `gantt.templates.xml_date` → [`gantt.templates.parse_date`](api/template/parse_date.md)
- `gantt.templates.xml_format` → [`gantt.templates.format_date`](api/template/format_date.md)

이미 코드에서 예전 이름들을 정의하고 있었다면 계속 작동합니다. 그렇지 않으면 API의 새로운 버전을 사용하십시오.

## 6.2 -> 6.3 {#62---63}

### 다중 작업 선택 {#multi-task-selection}

v6.3부터 `ext/dhtmlxgantt_multiselect.js` 확장은 한 번에 선택한 여러 작업을 가로로 드래그하는 것을 자동으로 허용합니다.
이 기능을 비활성화하려면 [`drag_multiple`](api/config/drag_multiple.md)를 사용하고 `false`로 설정하십시오(기본값은 활성화).

~~~js
gantt.config.drag_multiple = false;
~~~

### Material 스킨에 Google Roboto 폰트가 더 이상 포함되지 않음 {#google-roboto-font-is-no-longer-included-into-material-skin}

v6.3까지 Google [Roboto](https://fonts.google.com/specimen/Roboto) 폰트는 `import` 구문을 통해 dhtmlxGantt의 ['Material' 스킨](guides/skins.md#materialskin)에 포함되어 있었습니다.
v6.3부터 이 임포트가 제거되었으므로 `Roboto` 폰트를 수동으로 추가해야 합니다:

~~~html
<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans|Roboto:regular,medium,thin,bold">
~~~

### Require.JS와 함께 사용 {#usage-with-requirejs}

이전에는 RequireJS 기반 앱에 포함된 dhtmlxGantt 라이브러리의 각 파일에 임의의 이름을 사용할 수 있었습니다:

~~~js
requirejs.config({
    paths: {
        "gantt": "../../codebase/dhtmlxgantt",
        "tooltip": "../../codebase/ext/dhtmlxgantt_tooltip",
        "marker": "../../codebase/ext/dhtmlxgantt_marker",
        "locale_de": "../../codebase/locale/locale_de"
    },
    shim: {
        "tooltip": ["gantt"],
        "marker": ["gantt"],
        "locale_de": ["gantt"]
    }
});
requirejs(["gantt", "tooltip", "marker", "locale_de"], (dhx) => {
    const gantt = dhx.gantt;
    ...
});
~~~

6.3 버전부터 모듈 이름은 dhtmlxGantt 라이브러리의 폴더 구조에 따라 고정되어야 합니다:

~~~js
requirejs.config({
    paths: {
        "dhtmlxgantt": "../../codebase/dhtmlxgantt",
        "ext/dhtmlxgantt_tooltip": "../../codebase/ext/dhtmlxgantt_tooltip",
        "ext/dhtmlxgantt_critical_path": "../../codebase/ext/dhtmlxgantt_critical_path",
        "locale/locale_de": "../../codebase/locale/locale_de"
    },
    shim: {
        "ext/dhtmlxgantt_tooltip": ["dhtmlxgantt"],
        "ext/dhtmlxgantt_critical_path": ["dhtmlxgantt"],
        "locale/locale_de": ["dhtmlxgantt"]
    }
});

requirejs([
    "dhtmlxgantt",
    "ext/dhtmlxgantt_tooltip",
    "ext/dhtmlxgantt_critical_path",
    "locale/locale_de"
], (dhx) => {
    const gantt = dhx.gantt;
    ...
});
~~~

패키지 내부의 파일에 대한 모듈 이름은 *패키지의 `codebase` 폴더 내 상대 경로*와 *파일 이름*으로 지정되어 있는지 확인하십시오. 예를 들면:

**코어 라이브러리:**

- `"dhtmlxgantt": "./vendor/dhtmlxgantt/dhtmlxgantt"`

**확장:**

- `"ext/dhtmlxgantt_critical_path": "./vendor/dhtmlxgantt/ext/dhtmlxgantt_critical_path"`
- `"ext/dhtmlxgantt_tooltip": "./vendor/dhtmlxgantt/ext/dhtmlxgantt_tooltip"`

**로케일:**

- `"locale/locale_de": "./vendor/dhtmlxgantt/locale/locale_de"`
- `"locale/locale_be": "./vendor/dhtmlxgantt/locale/locale_be"`

### 인라인 편집기 {#inline_editors}

버전 6.3 이전에는 사용자 지정 `min` 또는 `max` 값이 제공되지 않으면 `date` [인라인 편집기](guides/inline-editing.md#types-of-editors)의 최소 및 최대 값이 타임 스케일에 표시되는 날짜에 의해 제한되었습니다.

v6.3부터는 날짜 편집기의 최소 및 최대 값에 기본 제한이 없습니다.

이전 동작을 복원하려면 동적인 `min` 및 `max` 값을 지정할 수 있습니다:

~~~js
const dateEditor = {
    type: "date",
    map_to: "start_date",
    min: (taskId) => gantt.getState().min_date,
    max: (taskId) => gantt.getState().max_date
};
~~~

## 6.1 -> 6.2 {#61---62}

v6.2로의 업데이트는 일반적으로 v6.1과 호환되며 코드 변경이 필요하지 않아야 합니다. 다만 컴포넌트의 일부 동작이 변경되었고(이전 동작은 구성을 통해 복원할 수 있습니다), 일부 API는 더 이상 사용되지 않습니다.

### 스마트 렌더링 및 정적 배경 {#smart-rendering-and-static-background}

스마트 렌더링 기능이 업데이트되어 이제 컴포넌트에 내장되었습니다. 이제 메인 타임라인 영역과 리소스 패널 모두에서 작동합니다. 이제 모든 타임라인은 현재 보이는 행과 셀만 렌더링합니다.

스마트 렌더링은 구성에서 `smart_rendering`으로 비활성화할 수 있으며, 이렇게 하면 Gantt가 v6.1의 기본 동작으로 돌아갑니다:

~~~js
gantt.config.smart_rendering = false;
~~~

`dhtmlxgantt_smart_rendering` 확장은 더 이상 필요하지 않으며 gantt에서 제거되어야 합니다. 호환성 문제가 발생하는 경우를 대비해 확장 자체는 패키지에 여전히 남아 있습니다.
페이지에 확장이 추가되어 있으면 gantt는 v6.1의 스마트 렌더링 모드로 되돌아갑니다.

[`static_background`](api/config/static_background.md)의 동작도 업데이트되었습니다. v6.2부터 이 구성은 PNG 배경과 CSS 클래스가 템플릿 함수로 연결된 모든 셀을 렌더링합니다.

v6.1의 동작으로 되돌려야 한다면 `static_background_cells` 구성을 사용하십시오:

~~~js
gantt.config.static_background_cells = false;
~~~


### 시간 스케일 설정 {#timescalesettings}

시간 스케일 구성이 단순화되었습니다. 각 스케일에 대해 여러 스케일 설정을 개별적으로 지정하는 대신, 이제 스케일 객체와 그 설정을 담는 단일 [`scales`](api/config/scales.md) 구성 옵션을 사용해야 합니다.

정리하면, 다음의 시간 스케일 API는 모두 더 이상 사용되지 않습니다:

- `gantt.config.scale_unit`
- `gantt.config.step`
- `gantt.config.date_scale`
- `gantt.templates.date_scale`
- `gantt.config.subscales`

다음 코드가 예시입니다:

~~~js
gantt.config.scale_unit = "day";
gantt.config.step = 1;
gantt.config.date_scale = "%d %M";
gantt.templates.date_scale = null;
gantt.config.subscales = [];
~~~

현재는 이렇게 보입니다:

~~~js
gantt.config.scales = [{ unit: "day", step: 1, format: "%d %M" }];
~~~

#### task_cell_class 템플릿의 이름이 바뀜 {#task_cell_class-template-renamed}

타임라인 영역의 셀에 적용되는 CSS 클래스를 정의하는 템플릿의 이름이 아래와 같이 바뀌었습니다:

- `gantt.templates.task_cell_class` → [`gantt.templates.timeline_cell_class`](api/template/timeline_cell_class.md)

이름이 바뀐 템플릿의 사용 예시는 아래와 같습니다:

~~~html
<style>
    .weekend { background: #f4f7f4 !important; }
</style>

<script>
    gantt.templates.timeline_cell_class = (task, date) => {
        if (date.getDay() === 0 || date.getDay() === 6) {
            return "weekend";
        }

        return "";
    };
</script>
~~~

### `xml_date` 구성 및 템플릿, 그리고 `xml_format` 템플릿의 이름이 바뀜 {#xml_date-config-and-template-and-xml_format-templates-are-renamed}

아래는 이전에 사용하던 API를 대체하는 방식입니다:

- `gantt.config.xml_date` → [`gantt.config.date_format`](api/config/date_format.md)
- `gantt.templates.xml_date` → [`gantt.templates.parse_date`](api/template/parse_date.md)
- `gantt.templates.xml_format` → [`gantt.templates.format_date`](api/template/format_date.md)


v6.2부터 `xml_date` 구성과 `xml_date` 및 `xml_format` 템플릿의 기본값은 *undefined*입니다. 따라서 값을 지정하지 않으면 작동하지 않습니다.

다만, Gantt는 구성 및 템플릿의 이전 이름을 계속 사용하므로, 코드에서 이 API들을 다시 정의했다면 기존처럼 작동합니다. 예를 들면:

~~~js
// 정상 작동
gantt.templates.xml_date = (dateString) => new Date(dateString);
~~~


### 사용되지 않는 API 제거 {#unused-api-removed}

`gantt.config.api_date` 구성과 `gantt.templates.api_date` 템플릿은 Gantt 코드 내부에서 사용되지 않았으므로 API에서 제거되었습니다. 코드에서 사용 중이었다면 다시 선언해야 합니다.

~~~js
gantt.config.api_date = "%d-%m-%Y %H:%i";
gantt.templates.api_date = gantt.date.date_to_str(gantt.config.api_date);
~~~

## 6.0 -> 6.1 {#60---61} 

### 시간 제약 및 자동 스케줄링 {#time-constraints-and-auto-scheduling}

`dhtmlxgantt_auto_scheduling.js` 확장에 [작업 제약 조건](guides/auto-scheduling.md#timeconstraintsfortasks) 기능이 추가되었습니다. 이 기능은 자동 스케줄링의 기본 동작을 변경하기 때문에,
Gantt는 이전 동작을 복원하여 자동 스케줄링 중에 작업 제약 조건을 고려하지 않도록 하는 호환 모드를 지원합니다.

호환 모드로 들어가려면 다음 구성 옵션을 사용하십시오:

~~~js
gantt.config.auto_scheduling_compatibility = true;
~~~

### 툴팁 표시 영역 {#tooltips-displaying-area}

버전 6.1 이전에는 [툴팁](guides/tooltips.md)이 타임라인 영역 안에서만 표시되었습니다. v6.1 릴리스 이후에는 툴팁 표시에 더 이상 제한이 없으며, 툴팁이 마우스 포인터를 따라갑니다.

필요하다면 Gantt 초기화 전에 아래 코드를 사용하여 이전 동작을 복원할 수 있습니다:

~~~js
gantt.attachEvent("onGanttReady", () => {
    const tooltips = gantt.ext.tooltips;
    tooltips.tooltip.setViewport(gantt.$task_data);
});

gantt.init("gantt_here");
gantt.parse(demo_tasks);
~~~

## 5.2 -> 6.0 {#52---60}

버전 6.0에서 `getSlack()`는 더 이상 사용되지 않습니다. 대신 두 가지 메서드가 추가되었습니다:

- [`getFreeSlack()`](api/method/getfreeslack.md) - 작업의 자유 여유 시간 반환
- [`getTotalSlack()`](api/method/gettotalslack.md) - 작업의 총 여유 시간 반환

v[4.0](#3x---40)에서 더 이상 사용되지 않는 것으로 표시된 메서드는 v6.0에서 작동을 멈췄습니다. `dhtmlx` 객체 정의는 *dhtmlxgantt.js*에서 제거되었습니다.

더 이상 사용되지 않는 메서드를 사용하는 경우, 아래 표에 따라 지원되는 구현으로 교체해야 합니다. 메서드의 인수나 동작은 변경되지 않았습니다.

<table class="my_table">

<tr><td class="version_info">폐기된 메서드</td><td class="version_info">작동하는 메서드</td></tr>

<tr><td>dhtmlx.alert</td><td>gantt.alert</td></tr>
<tr><td>dhtmlx.confirm</td><td>gantt.confirm</td></tr>
<tr><td>dhtmlx.modalbox</td><td>gantt.modalbox</td></tr>
<tr><td>dhtmlx.uid</td><td>gantt.uid</td></tr>
<tr><td>dhtmlx.copy</td><td>gantt.copy</td></tr>
<tr><td>dhtmlx.mixin</td><td>gantt.mixin</td></tr>
<tr><td>dhtmlx.defined</td><td>gantt.defined</td></tr>
<tr><td>dhtmlx.bind</td><td>gantt.bind</td></tr>
<tr><td>dhtmlx.assert</td><td>gantt.assert</td></tr>
<tr><td>window.dataProcessor</td><td>gantt.dataProcessor</td></tr>
</table>


## 3.x -> 4.0 {#3x---40}

버전 4.0은 공개 API에 몇 가지 변경 사항을 도입합니다. 즉:

- 레거시 모듈과 dhtmlxSuite 모듈과 교차하는 모듈은 더 이상 dhtmlxGantt 라이브러리에 의해 정의되지 않습니다.
- `dhtmlxMessage`, `dataProcessor`, `Ajax`와 같이 일반적으로 사용되던 모듈들은 `window.gantt` 네임스페이스로 이동되었고 dhtmlxGantt의 공개 API의 일부가 되었습니다

v4.x에는 구 API로의 폴백이 포함되어 있어 v3.3 이하용으로 작성된 코드는 계속 작동합니다. 다만 경우에 따라 변경이 필요합니다.
일반적으로 `window.gantt` 및 `window.Gantt`(Enterprise 버전만 해당)를 제외한 모든 전역 선언은 더 이상 사용되지 않으며 5.0 버전에서 제거될 예정입니다.

### 더 이상 사용되지 않는 API {#deprecated-api}

더 이상 사용되지 않게 된 메서드가 있습니다. 이 메서드들은 v4.x에서 계속 작동하지만, 호출할 때마다 콘솔 경고가 발생합니다(최종 사용자에게는 보이지 않음).

개요:

- `dhtmlxMessage` 모듈은 `window.dhtmlx` 객체에서 `window.gantt` 객체로 이동했습니다. 메시지 박스에 대한 자세한 내용은 [여기](guides/message-boxes.md)를 참조하십시오
- `dhtmlxDataProcessor`는 `window.dataProcessor`에서 `window.gantt.dataProcessor`로 이동했습니다
- `dhtmlx.copy`, `dhtmlx.uid`, `dhtmlx.mixin` 같은 유틸리티 메서드가 `window.gantt` 객체로 이동했습니다

이 메서드를 사용하더라도 v4.0으로 업데이트한 후 애플리케이션은 즉각적인 코드 변경 없이 계속 작동합니다. 향후에는 최신 버전의 API로 업데이트하는 것을 권장합니다.

더 이상 사용되지 않는 메서드의 전체 목록은 아래와 같습니다:

<table class="my_table">

<tr><td class="version_info">버전 3.3까지</td><td class="version_info">버전 4.0부터</td></tr>

<tr><td>dhtmlx.alert</td><td>gantt.alert</td></tr>
<tr><td>dhtmlx.confirm</td><td>gantt.confirm</td></tr>
<tr><td>dhtmlx.modalbox</td><td>gantt.modalbox</td></tr>
<tr><td>dhtmlx.uid</td><td>gantt.uid</td></tr>
<tr><td>dhtmlx.copy</td><td>gantt.copy</td></tr>
<tr><td>dhtmlx.mixin</td><td>gantt.mixin</td></tr>
<tr><td>dhtmlx.defined</td><td>gantt.defined</td></tr>
<tr><td>dhtmlx.bind</td><td>gantt.bind</td></tr>
<tr><td>dhtmlx.assert</td><td>gantt.assert</td></tr>
<tr><td>window.dataProcessor</td><td>gantt.dataProcessor</td></tr>
</table>

### 폐기된 API {#obsolete-api}

일부 메서드는 폐기되어 v4.x에서는 더 이상 사용되지 않습니다.
이러한 메서드나 객체를 여전히 사용하는 경우에는 애플리케이션 코드를 수정하거나 페이지에 `dhtmlxgantt_deprecated.js` 파일을 포함해야 합니다.

개요:

- `window.dhx4`는 더 이상 `dhtmlxgantt.js`에 의해 정의되지 않습니다
- `window.dhx4`에 정의되어 있던 환경 변수는 이제 `gantt.env` 객체에서 사용할 수 있습니다
- Ajax 모듈은 `dhx4.ajax`에서 `gantt.ajax`로 이동했습니다
- `dhtmlxEvent`/`dhtmlxDetachEvent` 대신 `gantt.event` 및 `gantt.eventRemove`를 사용해야 합니다

폐기된 API의 전체 목록은 아래와 같습니다:

<table class="my_table">

<tr><td class="version_info">버전 3.3까지</td><td class="version_info">버전 4.0부터</td></tr>
<tr><td>window.dhtmlxEvent</td><td>gantt.event</td></tr>
<tr><td>window.dhtmlxDetachEvent</td><td>gantt.eventRemove</td></tr>
<tr><td>window.dhx4.isIE</td><td>gantt.env.isIE</td></tr>
<tr><td>window.dhx4.isIE6</td><td>gantt.env.isIE6</td></tr>
<tr><td>window.dhx4.isIE7</td><td>gantt.env.isIE7</td></tr>
<tr><td>window.dhx4.isIE8</td><td>gantt.env.isIE8</td></tr>
<tr><td>window.dhx4.isOpera</td><td>gantt.env.isOpera</td></tr>
<tr><td>window.dhx4.isChrome</td><td>gantt.env.isChrome</td></tr>
<tr><td>window.dhx4.isKHTML</td><td>gantt.env.isKHTML</td></tr>
<tr><td>window.dhx4.isFF</td><td>gantt.env.isFF</td></tr>
<tr><td>window.dhx4.isIPad</td><td>gantt.env.isIPad</td></tr>
</table>


## 2.0 -> 3.0 {#20---30}

1. dhtmlxScheduler와의 CSS 충돌을 방지하기 위해, 두 컴포넌트에서 함께 사용되던 클래스 이름이 dhtmlxGantt에서 변경되었습니다. 해당 클래스는 모두 Lightbox와 관련된 것입니다.
Lightbox의 스타일을 사용자 지정한 경우, 마이그레이션은 해당 CSS 클래스의 이름을 적절히 바꾸는 작업이 됩니다.

이름 변경 패턴은 두 가지입니다:

- `'.dhx_gantt_'`를 `'.gantt_'`로 교체합니다(`.dhx_gantt_duration` -> `.gantt_duration`)
- `'.dhx_'` 접두사를 `'.gantt_'`로 교체합니다(`.dhx_custom_button` -> `.gantt_custom_button`)

*CSS 클래스를 마이그레이션하는 데 어려움이 있다면, 이름이 변경된 클래스의 전체 목록을 [여기](guides/migrating-renamedcss.md)에서 확인하십시오*.


2. [`buttons_right`](api/config/buttons_right.md) 및 [`buttons_left`](api/config/buttons_left.md)의 기본값이 다음과 같이 변경되었습니다:

~~~js
// Before
gantt.config.buttons_left = [
    "dhx_save_btn",
    "dhx_cancel_btn"
];
gantt.config.buttons_right = [
    "dhx_delete_btn"
];

// After
gantt.config.buttons_left = [
    "gantt_save_btn",
    "gantt_cancel_btn"
];
gantt.config.buttons_right = [
    "gantt_delete_btn"
];
~~~

이전 구성(`"dhx_save_btn"`, `"dhx_cancel_btn"`, `"gantt_delete_btn"`)도 여전히 작동합니다. 이러한 변경으로 인해 기존 동작이 깨지지는 않습니다.

3. 다음 기능은 이제 컴포넌트의 Commercial 또는 Enterprise 버전에서만 사용할 수 있으며, dhtmlxGantt의 GPL 버전에서는 사용할 수 없습니다:

- 주, 월, 타임라인 뷰에서 요일을 숨기는 기능
- 프로젝트, 마일스톤 및 기타 커스텀 타입

## 1.0 -> 2.0 {#10---20}

1. 다양한 객체들(`GanttProjectInfo`, `GanttTaskInfo`, `GanttChart`, `GanttProject`, `GanttTask`)이 단일 정적 객체 `gantt`로 대체되었습니다.

`gantt` 객체에는 여러 메서드와 2개의 주요 속성인 [`config`](api/overview/properties-overview.md) 및 [`templates`](api/overview/templates-overview.md)가 포함됩니다.

- [`gantt.config`](api/overview/properties-overview.md) - 날짜, 스케일, 컨트롤 등의 구성 옵션
- [`gantt.templates`](api/overview/templates-overview.md) - 간트 차트에서 사용되는 날짜 및 레이블 형식화 템플릿


2. dhtmlxGantt는 [`init()`](api/method/init.md)를 통해 초기화됩니다.

`const gantt = new GanttChart()` -> `gantt.init("gantt_div")`.


3. GanttProject 및 GanttTask 대신, 데이터는 [여러 필수 속성과 임의의 커스텀 속성을 포함하는 평범한 객체 배열](guides/loading.md#dataproperties)로 저장됩니다:

~~~js
const taskData = {
    data: [
        { id: "1", text: "Project #2", start_date: "2027-04-01", duration: 18, open: true },
        { id: "2", text: "Task #1", start_date: "2027-04-02", duration: 8, parent: "1" },
        { id: "3", text: "Task #2", start_date: "2027-04-11", duration: 8, parent: "1" }
    ],
    links: [
        { id: "1", source: "1", target: "2", type: "1" },
        { id: "2", source: "2", target: "3", type: "0" },
        { id: "3", source: "3", target: "4", type: "0" },
        { id: "4", source: "2", target: "5", type: "2" }
    ]
};
~~~

4. [XML 형식](guides/supported-data-formats.md#xmldhtmlxgantt20)이 변경되었지만, [구 XML 형식](guides/supported-data-formats.md#xmldhtmlxganttlt20)은 [`load()`](api/method/load.md)를 사용하여 여전히 로드할 수 있습니다.

~~~js
gantt.load("tasks.xml", "oldxml");
~~~

5. **디자인 타임 객체**:

- *GanttProjectInfo* 객체의 메서드는 다음으로 대체되었습니다:
- `addTask` -> [`gantt.addTask()`](api/method/addtask.md)
- `deleteTask` -> [`gantt.deleteTask()`](api/method/deletetask.md)
- `getTaskById` -> [`gantt.getTask()`](api/method/gettask.md)
- *GanttTaskInfo* 객체의 메서드는 다음으로 대체되었습니다:
- `addChildTask` -> [`gantt.addTask()`](api/method/addtask.md) (태스크 객체의 `parent` 속성이 해당 태스크의 부모를 설정)


6. **런타임 객체**:

dhtmlxGantt 2.0은 프로젝트와 태스크 객체에 대해 다른 타입을 사용하지 않습니다. 대신 어떤 태스크 객체도 1개의 부모 객체와 다수의 자식 태스크를 가질 수 있습니다.

- *GanttProject*
- `getDuration()`, `getId()`, `getName()`, `getPercentCompleted()`, `getStartDate()` 대신 `gantt.getTask(projectTaskId).propertyName`를 통해 프로젝트 속성에 접근합니다.
- *GanttTask*
- `getDuration()`, `getId()`, `getName()`, `getParentTaskId()`, `getPercentCompleted()`, `getPredecessorTaskId()`, `setDuration()` 대신 `gantt.getTask(taskId).propertyName`를 통해 작업 속성에 접근합니다.
  
부모/자식 객체를 얻는 메서드 목록:

- [`getTask()`](api/method/gettask.md)
- [`hasChild()`](api/method/haschild.md)
- [`getChildren()`](api/method/getchildren.md)

:::note
부모 태스크의 ID는 `gantt.getTask(task_id).parent`로 접근 가능합니다. 루트 엘리먼트는 `parent` 속성을 갖지 않습니다.
:::
