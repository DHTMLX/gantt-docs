---
sidebar_label: 컨텍스트 메뉴
title: 컨텍스트 메뉴
description: "작업, 의존성 및 그리드 열에 대한 컨텍스트 메뉴를 활성화하고 사용자 정의합니다."
---

# 컨텍스트 메뉴

`context_menu` 플러그인을 활성화하면 사용자가 차트의 지원되는 영역을 마우스 오른쪽 버튼으로 클릭할 때 Gantt 동작이 표시됩니다.

~~~js
gantt.plugins({ context_menu: true });
gantt.init("gantt_here");
~~~

이 플러그인은 Community 및 PRO 에디션 모두에서 사용할 수 있습니다. 특정 기능에 의존하는 동작은 해당 기능을 사용할 수 있을 때 표시됩니다.

## 영역 및 기본 메뉴

| 영역 | 열리는 위치 | 기본 항목 |
| --- | --- | --- |
| `task` | 그리드 행 또는 타임라인 막대 | Edit, Add, Convert to milestone or task, Indent, Outdent, Delete |
| `link` | 의존성 링크 | Deactivate or Activate link, Delete link |
| `empty` | 그리드 또는 타임라인의 빈 공간 | Add task, Expand all, Collapse all |
| `header` | 그리드 열 헤더 | Sort ascending, Sort descending, Hide column, Columns |

정렬에는 [`gantt.config.sort`](api/config/sort.md)와 정렬 가능한 열이 필요합니다. 열 숨기기를 사용할 수 있는 경우 헤더 메뉴에 열 표시 여부 동작이 나타납니다. 타임라인 스케일, 자원 패널, 리사이저 및 스크롤바에서는 브라우저의 기본 컨텍스트 메뉴가 유지됩니다.

## 영역 사용자 정의

초기화 전후에 [`gantt.config.context_menu`](api/config/context_menu.md)를 설정합니다. Gantt는 컨텍스트 메뉴가 요청될 때마다 구성을 읽습니다. 영역을 배열로 설정하면 해당 항목이 대체되고, `false`로 설정하면 해당 영역이 비활성화됩니다. 생략된 영역은 기본 항목을 사용합니다. 전체 구성을 `false`로 설정하면 모든 영역이 비활성화됩니다.

~~~js
gantt.config.context_menu = {
    task: [
        "edit",
        "add",
        "|",
        { id: "mark_review", label: "Needs review", checked: false },
        "delete"
    ],
    empty: false,
    header: ["sort_asc", "sort_desc", "|", "columns"]
};

gantt.attachEvent("onBeforeContextMenu", function (context) {
    if (context.zone === "task" && context.task) {
        const item = context.items.find(item => item.id === "mark_review");
        if (item) item.checked = Boolean(context.task.needs_review);
    }
    return true;
});

gantt.attachEvent("onContextMenuItemClick", function (id, item, context) {
    if (id === "mark_review" && context.task) {
        context.task.needs_review = Boolean(item.checked);
        gantt.updateTask(context.task.id);
    }
    return true;
});
~~~

구성에는 기본 제공 문자열 또는 메뉴 항목 객체를 사용할 수 있습니다. 항목 필드에는 `id`, `label`, `icon`, `disabled`, `separator`, `checked`, `radio` 및 중첩된 `items`가 있습니다. `checked`를 `true` 또는 `false`로 설정하면 체크박스 항목이 됩니다. 이 항목을 선택하면 기본적으로 메뉴를 닫지 않고 체크 상태만 전환됩니다. 위의 사용자 정의 작업 업데이트와 같은 동작은 차트를 다시 렌더링하여 메뉴를 닫을 수 있습니다. 상호 배타적인 항목에는 `radio: true`와 `checked`를 사용합니다. 중첩된 항목은 ID로 기본 제공 동작을 참조할 수 있습니다.

### 기본 제공 동작 ID

| 영역 | ID |
| --- | --- |
| 작업 편집 | `edit`, `add`, `add_child`, `add_before`, `add_after`, `add_predecessor`, `add_successor`, `convert_to_milestone`, `indent`, `outdent`, `delete` |
| 작업 클립보드 | `cut`, `copy`, `paste_child`, `paste_after`, `clear_clipboard` |
| 작업 모양 | `split`, `unsplit`, `complete`, `rollup`, `hide_bar` |
| 링크 | `deactivate_link`, `delete_link` |
| 빈 공간 | `add_task`, `expand_all`, `collapse_all`, `clear_clipboard` |
| 헤더 | `sort_asc`, `sort_desc`, `hide_column`, `columns` |
| 지원되는 모든 영역 | `theme` |
| 구분선 | `"\|"` 또는 `separator` |

`add`는 다섯 가지 `add_*` 작업 동작이 포함된 하위 메뉴를 엽니다. `deactivate_link`는 링크 자체의 [활성 상태](guides/link-properties.md)를 전환합니다. 분할(split)을 사용하려면 타임라인에서 포인터 아래에 날짜가 있어야 합니다. 분할 및 롤업 동작에는 해당 기능도 필요합니다. 읽기 전용 모드에서는 작업 및 링크 편집 동작이 숨겨집니다.

복사는 브랜치와, 양쪽 끝점이 모두 해당 브랜치에 속한 링크를 복사합니다. 잘라내기는 붙여넣을 때 브랜치를 이동합니다. 잘라낸 브랜치는 자신의 하위 트리에 붙여넣을 수 없습니다. Clear Clipboard는 지울 항목이 있을 때 표시됩니다.

## 이벤트와 컨텍스트

[onBeforeContextMenu](api/event/onbeforecontextmenu.md)는 Gantt가 항목을 확정한 후에 발생합니다. 이 이벤트로 `context.items`를 편집하거나 메뉴를 취소할 수 있습니다. `false`를 반환하거나 항목 목록이 비어 있으면 Gantt는 브라우저의 컨텍스트 메뉴를 그대로 사용할 수 있게 둡니다.

[onContextMenuItemClick](api/event/oncontextmenuitemclick.md)는 사용자 정의 항목과 기본 제공 항목 모두에 대해 발생합니다. 기본 제공 동작을 취소하려면 `false`를 반환합니다. 기존 [onContextMenu](api/event/oncontextmenu.md) 이벤트는 여전히 네이티브 오른쪽 클릭을 수신합니다.

| 컨텍스트 필드 | 값 |
| --- | --- |
| `zone`, `id` | 영역과 작업 또는 링크 ID. 항목 ID가 없는 경우 `null`입니다. |
| `task`, `link` | 해당하는 경우 작업 또는 링크 객체입니다. |
| `area`, `date`, `column` | 차트 영역(`"grid"` 또는 `"timeline"`), 가능한 경우 포인터 아래의 날짜, 또는 헤더 영역의 열 이름입니다. |
| `items` | 확정된 메뉴 항목 배열입니다. |
| `event`, `x`, `y` | 포인터 요청의 네이티브 이벤트와 메뉴 좌표입니다. 프로그래밍 방식 요청에는 원본 이벤트가 없습니다. |

작업 동작은 메뉴를 연 작업에 대해 수행됩니다. 작업 선택이 활성화된 경우 선택되지 않은 작업에서 메뉴를 열면 해당 작업이 선택되고 기존 다중 선택이 해제됩니다. 스크롤, 데이터 다시 렌더링, 외부 클릭 또는 Escape 키로 메뉴가 닫힙니다. 메뉴가 열리면 방향키, Enter 및 Escape 키를 사용할 수 있습니다. 메뉴는 마우스 오른쪽 클릭 또는 컨텍스트 메뉴 이벤트를 발생시키는 플랫폼 제스처로 열립니다.

## 코드로 메뉴 열기

`gantt.ext.contextMenu.open(request)`를 사용하여 특정 위치에 영역 메뉴를 엽니다. request에는 `zone`과 선택적으로 `id`, `x`, `y`, `area`, `column`, `items`를 지정할 수 있습니다. `items`를 명시적으로 지정하면 기본 제공 동작 확정 과정을 건너뜁니다.

~~~js
gantt.ext.contextMenu.open({ zone: "task", id: 5, x: 300, y: 120 });
~~~

`close()`로 메뉴를 닫고, `isOpen()`으로 상태를 확인하며, `getMenu()`로 위젯에 접근합니다. 기본 제공 캡션은 `gantt.locale.labels.ui_menu_add_task`와 같은 [로케일 레이블](guides/localization.md)을 통해 사용자 정의할 수 있습니다.

**Built-in context menu** 샘플은 소스 예제의 `samples/04_customization/10_context_menu.html`에 포함되어 있습니다.
