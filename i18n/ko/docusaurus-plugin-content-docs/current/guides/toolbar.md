---
sidebar_label: 툴바
title: 툴바
description: "내장 Gantt 툴바를 추가하고 사용자 정의합니다."
---

# 툴바

툴바를 사용하면 자주 쓰는 Gantt 동작과 사용자 정의 컨트롤을 차트 위에 배치할 수 있습니다.

## 툴바 추가 {#add-a-toolbar}

Gantt를 초기화하기 전에 [toolbar 플러그인](api/method/plugins.md)을 활성화합니다.

~~~js
gantt.plugins({ toolbar: true });
gantt.init("gantt_here");
~~~

Gantt는 차트 위에 행을 추가합니다. 다른 위치를 선택하려면 [레이아웃](guides/layout-config.md)에 `view: "toolbar"` 셀을 포함합니다. [`gantt.config.toolbar`](api/config/toolbar.md)를 항목 배열 또는 `items`와 선택적 `css` 클래스를 가진 객체로 설정합니다. 설정을 생략하거나 `true`로 지정하면 기본 프리셋이 사용됩니다. 기본 툴바 행을 만들지 않으려면 `false`로 설정합니다.

예를 들어 Gantt를 초기화하기 전에 툴바를 현재 레이아웃 아래로 이동합니다.

~~~js
const chartLayout = gantt.config.layout;
gantt.config.layout = {
    rows: [chartLayout, { view: "toolbar", id: "toolbar", height: 44 }]
};
~~~

## 내장 항목

기본 프리셋은 다음 순서로 항목을 나열합니다.

~~~js
[
    "add_task", "|", "undo", "redo", "|",
    "zoom_in", "zoom_out", "zoom_level", "|",
    "critical_path", "expand_all", "collapse_all", "spacer", "theme", "fullscreen"
]
~~~

| 항목 | 동작 또는 요구 사항 |
| --- | --- |
| `add_task` | 새 작업의 에디터를 엽니다. 읽기 전용 모드에서는 숨겨집니다. |
| `undo`, `redo` | 변경을 실행 취소하거나 다시 실행합니다. [undo 플러그인](guides/undo-redo.md)이 필요합니다. |
| `zoom_in`, `zoom_out`, `zoom_level` | 스케일을 변경합니다. [구성된 줌 레벨](guides/zoom.md)이 필요합니다. |
| `critical_path` | 임계 경로 강조 표시를 전환합니다. [critical path 플러그인](guides/critical-path.md)이 필요합니다. |
| `expand_all`, `collapse_all` | 모든 분기를 열거나 닫습니다. |
| `theme` | [스킨](guides/skins.md)을 전환합니다. [테마 선택기](#theme-selector)를 참조하세요. |
| `fullscreen` | [전체 화면 모드](guides/fullscreen-mode.md)를 전환합니다. `fullscreen` 플러그인이 필요합니다. |
| `today` | 현재 날짜로 스크롤합니다. 필요한 경우 명시적으로 추가합니다. |
| `"\|"`, `separator`, `spacer` | 구분선 또는 유연한 간격을 추가합니다. |

toolbar 플러그인은 Community 및 PRO 에디션 모두에서 사용할 수 있습니다. 각 내장 동작은 해당 기능의 제공 여부를 따릅니다. 예를 들어 Undo, Redo, Critical Path는 PRO 에디션이 필요합니다. Gantt는 요구 사항을 충족하지 못하는 항목을 숨깁니다.

**Built-in toolbar** 샘플은 유료 패키지의 `samples/02_extensions/31_toolbar.html`에 포함되어 있습니다.

## 항목 구성

내장 항목에는 문자열을 사용합니다. 동작은 유지하면서 모양을 사용자 정의하려면 동일한 `id`를 가진 객체를 사용합니다.

~~~js
gantt.plugins({ toolbar: true, undo: true });
gantt.config.toolbar = {
    css: "project-toolbar",
    items: [
        "add_task",
        { id: "undo", label: "Undo change", icon: null },
        "spacer",
        { id: "theme", comp: "menu" }
    ]
};
~~~

| 항목 속성 | 용도 |
| --- | --- |
| `id` | 이벤트와 런타임 호출에서 항목을 식별하는 문자열 또는 숫자입니다. |
| `comp` | `button`, `toggle`, `menu`, `combo`, `segmented`, `text`, `stepper`, `datepicker`, `label`, `separator` 또는 `spacer`입니다. 사용자 정의 항목에서 생략하면 Gantt는 `items`가 있으면 `menu`, `options`가 있으면 `combo`로 추론하고, 그렇지 않으면 `button`을 사용합니다. |
| `label`, `tooltip`, `icon`, `variant` | 캡션, 툴팁, 아이콘 CSS 클래스, 버튼 스타일입니다. 변형은 `primary`, `outline`, `danger`, `link`입니다. 단독 `comp: "label"`은 정적 텍스트를 표시합니다. |
| `items`, `options` | 메뉴 항목, 또는 combo나 segmented 컨트롤을 위한 `{ key, label, icon? }` 옵션 배열입니다. |
| `value`, `pressed`, `placeholder` | 초기 필드 값, 초기 토글 상태 또는 입력 플레이스홀더입니다. |
| `width`, `ariaLabel` | combo, text, stepper, datepicker 항목의 입력 너비(픽셀)와 접근성 이름입니다. 기본 컴팩트 너비를 사용하려면 `width`를 생략합니다. 표시되는 입력 `label`은 입력과 연결됩니다. 툴바가 공유 캡션을 표시할 때 각 필드에 고유한 이름을 지정하려면 `ariaLabel`을 사용합니다. |
| `config` | stepper의 `min`, `max`, `step`과 같이 입력 컨트롤에 전달되는 옵션입니다. |
| `disabled`, `hidden` | 항목을 비활성화하거나 숨깁니다. |
| `overflow` | 좁은 툴바에서 항목이 위치할 곳입니다. `"auto"`(기본값), `"never"` 또는 `"always"`입니다. [좁은 화면](guides/toolbar.md#narrow-screens)을 참조하세요. |

~~~js
gantt.config.toolbar = [
    { comp: "label", label: "Displayed date range" },
    { id: "start", comp: "datepicker", ariaLabel: "Start date", width: 132 },
    { id: "end", comp: "datepicker", ariaLabel: "End date", width: 132 },
    { id: "refresh", label: "Refresh chart" }
];

gantt.attachEvent("onToolbarItemClick", function (id) {
    if (id === "refresh") gantt.render();
    return true;
});

gantt.attachEvent("onToolbarItemChange", function (id, value) {
    if (id === "start" && value instanceof Date) gantt.showDate(value);
    return true;
});
~~~

Gantt를 통해 툴바를 구성할 때는 [onToolbarItemClick](api/event/ontoolbaritemclick.md)과 [onToolbarItemChange](api/event/ontoolbaritemchange.md)에 핸들러를 연결합니다. 이 이벤트는 내장 동작보다 먼저 발생합니다. 동작을 취소하려면 `false`를 반환합니다. 메뉴 클릭은 선택한 리프 항목의 ID를 전달합니다.

### 테마 선택기 {#theme-selector}

theme 항목은 기본적으로 토글을 사용합니다. 첫 번째 일반 라이트 옵션과 다크 옵션 사이를 전환합니다. 전체 목록을 표시하려면 `comp: "menu"` 또는 `comp: "segmented"`를 설정합니다. 기본 목록에는 Terrace, Dark, Contrast White, Contrast Black, Auto가 있습니다. Auto는 운영 체제의 현재 색상 환경설정을 따릅니다.

~~~js
gantt.config.toolbar = [
    "add_task",
    "spacer",
    { id: "theme", comp: "menu", remember: true }
];
~~~

`{ id, label?, mode?, contrast?, icon? }` 옵션 배열을 지정하려면 `themes`를 사용합니다. `contrast-black`과 같이 하이픈으로 연결된 스킨 ID와 `"light"`, `"dark"` 또는 `"auto"` 모드를 사용합니다. `remember: true`이면 Gantt는 선택 내용을 `localStorage["gantt_theme"]`에 저장합니다. 시작 시 이를 복원하려면 Gantt를 초기화하기 전에 저장된 스킨을 적용합니다. 툴바의 선택은 이 항목을 통해 이루어진 선택을 따릅니다. `setSkin()`을 외부에서 호출하면 항목을 업데이트하지 않고 차트가 변경될 수 있습니다.

## 좁은 화면 {#narrow-screens}

툴바는 좁은 화면에서도 사용할 수 있습니다. 기본적으로 한 행을 유지하며, 들어가지 않는 항목은 **More** 메뉴 버튼으로 이동합니다. 다른 동작을 선택하려면 [`gantt.config.toolbar`](api/config/toolbar.md)에서 `overflow`를 설정합니다.

| 모드 | 동작 |
| --- | --- |
| `"menu"`(기본값) | 툴바가 한 행을 유지합니다. 들어가지 않는 항목은 끝에서부터 "More" 메뉴 버튼으로 이동합니다. |
| `"collapse"` | 고정되지 않은 모든 항목이 항상 하나의 햄버거 메뉴 버튼 안에 있습니다. |
| `"wrap"` | 항목이 여러 줄로 줄바꿈되고 툴바 행이 늘어납니다. |

`"menu"`에서는 `collapseWidth`를 CSS px 단위의 너비로 설정합니다. 툴바가 이 값보다 좁아지면 고정된 항목을 제외한 모든 항목이 하나의 햄버거 메뉴 버튼으로 들어갑니다. 이 너비는 뷰포트 너비가 아니라 툴바 자체의 너비입니다. `collapseWidth`는 기본적으로 설정되어 있지 않습니다.

각 항목에는 고유한 `overflow` 속성이 있습니다. 이 속성은 항목이 위치할 곳을 제어합니다.

| 항목 `overflow` | 동작 |
| --- | --- |
| `"auto"`(기본값) | 항목이 메뉴로 이동할 수 있습니다. |
| `"never"` | 항목이 고정되어 행에 유지됩니다. |
| `"always"` | 항목이 메뉴에만 표시됩니다. |

고정된 항목(`overflow: "never"`)은 행에 유지됩니다. 이동된 항목은 메뉴에서 순서를 유지합니다. 런타임에 항목을 변경하려면 `updateItem`을 호출합니다.

~~~js
gantt.ext.toolbar.updateItem("critical_path", { overflow: "always" });
~~~

아래 예제는 "New task" 버튼을 행에 유지합니다. 480px 미만에서는 나머지 항목이 하나의 메뉴로 이동합니다.

~~~js
gantt.plugins({ toolbar: true, undo: true, critical_path: true });
gantt.config.toolbar = {
    collapseWidth: 480,
    items: [
        { id: "add_task", overflow: "never" }, "|",
        "undo", "redo", "|",
        "zoom_in", "zoom_out", "zoom_level", "|",
        "critical_path", "expand_all", "collapse_all",
        "spacer", "theme", "fullscreen"
    ]
};
gantt.init("gantt_here");
~~~

항목은 메뉴에서 다음과 같이 표시됩니다.

- 버튼은 메뉴 항목이 됩니다.
- 토글은 체크 가능한 항목이 됩니다.
- 메뉴, 줌 컨트롤, 테마 컨트롤은 하위 메뉴가 됩니다.
- Segmented 컨트롤과 combo는 현재 선택이 체크된 하위 메뉴가 됩니다.
- Text, stepper, datepicker 필드는 메뉴에서 팝업으로 열립니다.

`comp: "label"` 캡션은 바로 뒤에 오는 항목의 레이블 역할을 합니다. 해당 항목이 메뉴에 있는 동안 캡션은 숨겨지며, 캡션은 메뉴에 나열되지 않습니다. `hidden: true`인 항목 옆의 캡션은 계속 표시됩니다.

메뉴 버튼과 해당 메뉴는 하나의 접근성 이름을 공유합니다. 햄버거 메뉴는 "Menu", 그 외에는 "More"입니다. 메뉴 버튼은 하나의 키보드 정지점입니다. Enter 또는 Space를 눌러 메뉴를 열고, ArrowDown으로 첫 번째 항목으로 이동합니다. Escape는 메뉴를 닫고 포커스를 메뉴 버튼으로 되돌립니다. 메뉴의 항목은 인라인 항목과 동일한 `onToolbarItemClick` 및 `onToolbarItemChange` 이벤트를 발생시킵니다. `false`를 반환하면 동일한 방식으로 동작이 취소됩니다.

## 마운트된 툴바 변경

툴바가 마운트된 후에는 `gantt.ext.toolbar`를 사용합니다.

| 메서드 | 기능 |
| --- | --- |
| `setItems(items)` | 표시된 항목을 교체합니다. |
| `updateItem(id, patch)` | `width`, `ariaLabel`, `disabled` 등의 항목 속성을 업데이트합니다. |
| `getItem(id)` | 항목 또는 `null`을 반환합니다. |
| `getValue(id)`, `setValue(id, value)` | 컨트롤 값을 읽거나 설정합니다. |
| `show()`, `hide()` | 툴바 레이아웃 셀을 표시하거나 숨깁니다. |
| `refresh()` | `gantt.config.toolbar`에서 항목 목록을 다시 읽습니다. |
| `getToolbar()` | 마운트된 툴바 위젯 또는 `null`을 반환합니다. |

~~~js
gantt.ext.toolbar.updateItem("end", { width: 160, ariaLabel: "Finish date" });
gantt.ext.toolbar.updateItem("refresh", { disabled: true });
~~~

### 차트 외부에 툴바 마운트

툴바가 애플리케이션 헤더나 다른 컨테이너에 있어야 한다면 독립 실행형 `Toolbar` export를 사용합니다. 생성자에 Gantt 인스턴스를 전달합니다. 독립 실행형 항목은 `onClick` 또는 `onChange`를 직접 정의할 수 있습니다.

~~~js
import { gantt, Toolbar } from "@dhx/gantt";

const toolbar = new Toolbar({
    gantt,
    items: [
        "add_task",
        { id: "refresh", label: "Refresh chart", onClick: () => gantt.render() }
    ]
});
toolbar.mount(document.getElementById("app-header"));
~~~

독립 실행형 위젯은 위에 나온 항목 및 값 메서드와 함께 마운트된 입력에 접근하기 위한 `getControl(id)`도 제공합니다.

## 키보드와 스타일링

툴바가 마운트될 때 [키보드 탐색](guides/keyboard-navigation.md)이 활성화되어 있으면 Tab으로 툴바에 진입하고 화살표 키로 활성화된 항목 사이를 이동합니다. Home과 End는 첫 번째와 마지막 항목으로 이동합니다. Gantt 키보드 탐색이 꺼져 있으면 Tab과 Shift+Tab은 브라우저의 일반 탭 순서대로 활성화된 각 항목에 도달합니다. 메뉴 안에서는 화살표 키로 이동하고 Escape로 닫습니다.

`css` 옵션은 `.dhx_ui_toolbar` 요소에 클래스를 추가합니다. 툴바의 높이, 색상, segmented 컨트롤 트랙을 변경하려면 [툴바 테마 변수](guides/custom-skins.md#toolbar-theme-variables)를 참조하세요. 선택된 segmented 옵션은 돌출된 칩으로 그려집니다. 레이블이 있는 토글은 오른쪽에서 왼쪽 방향 컨테이너에서 반전되는 썸이 있는 스위치를 표시합니다. 기본적으로 툴바는 한 행을 유지하며 들어가지 않는 항목을 메뉴로 이동합니다. 항목을 줄바꿈하려면 `overflow: "wrap"`을 설정합니다. [좁은 화면](guides/toolbar.md#narrow-screens)을 참조하세요.

내장 텍스트를 사용자 정의하려면 `ui_toolbar_label`, `ui_toolbar_add_task`, `ui_toolbar_more`, `ui_toolbar_menu`와 같은 로캘 레이블과 `ui_theme_*` 키를 사용합니다. [현지화](guides/localization.md)를 참조하세요.
