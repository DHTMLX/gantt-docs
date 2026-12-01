---
sidebar_label: toolbar
title: toolbar 구성
description: "기본 제공 툴바를 구성합니다"
---

# toolbar

### Description

@short: 기본 제공 툴바를 구성합니다

@signature: toolbar: boolean | UIToolbarItemDef[] | UIToolbarConfig

### Example

~~~js
gantt.plugins({ toolbar: true, undo: true });
gantt.config.toolbar = {
    items: ["add_task", "|", "undo", "redo", "spacer", "theme"],
    css: "project-toolbar",
    collapseWidth: 480
};
gantt.init("gantt_here");
~~~

### Details

이 설정을 사용하려면 `toolbar` 플러그인을 활성화하세요.

- 설정을 생략하거나 `true`로 지정하면 기본 항목이 사용됩니다.
- 표시할 항목을 선택하려면 항목 정의 배열 또는 `items` 배열을 가진 객체를 전달하세요.
- 객체 형식에서 `css`를 사용하면 툴바 요소에 클래스를 추가할 수 있습니다.
- `overflow`는 너비가 좁을 때 툴바가 동작하는 방식을 선택합니다. `"menu"`(기본값)는 한 줄을 유지하며 들어가지 않는 항목을 "More" 메뉴로 이동하고, `"collapse"`는 고정되지 않은 모든 항목을 하나의 버거 메뉴에 넣으며, `"wrap"`은 항목이 여러 줄로 줄바꿈되도록 합니다. 항목에서도 `overflow`(`"auto"`, `"never"` 또는 `"always"`)를 사용할 수 있습니다. [Narrow screens](guides/toolbar.md#narrow-screens)를 참조하세요.
- `collapseWidth`는 CSS px 단위의 너비를 설정합니다. `overflow: "menu"`일 때 툴바 너비가 이 값보다 좁으면 툴바가 하나의 메뉴로 축소됩니다. 이 너비는 뷰포트 너비가 아니라 툴바 자체의 너비입니다.
- 기본 툴바 행을 생략하려면 `toolbar`를 `false`로 설정하세요. 명시적으로 지정한 툴바 레이아웃 셀은 레이아웃 내 자신의 위치를 그대로 결정합니다.

기본 제공 항목, 항목 정의 및 런타임 API는 [툴바 가이드](guides/toolbar.md)를 참조하세요.
