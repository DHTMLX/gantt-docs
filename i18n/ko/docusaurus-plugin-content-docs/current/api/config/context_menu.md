---
sidebar_label: context_menu
title: context_menu 구성
description: "영역별로 기본 제공 컨텍스트 메뉴를 구성합니다"
---

# context_menu

### Description

@short: 영역별로 기본 제공 컨텍스트 메뉴를 구성합니다

@signature: context_menu: boolean | IContextMenuConfig

### Example

~~~js
gantt.plugins({ context_menu: true });
gantt.config.context_menu = {
    task: ["edit", "|", "delete"],
    empty: false
};
gantt.init("gantt_here");
~~~

### Details

이 설정을 사용하려면 `context_menu` 플러그인을 활성화하세요.

설정을 생략하거나 `true`로 지정하면 기본 메뉴가 사용됩니다. `false`로 지정하면 모든 기본 제공 메뉴가 비활성화됩니다. 객체 형식은 `task`, `link`, `empty`, `header`를 허용합니다. 영역에 배열을 지정하면 해당 영역의 기본 항목이 배열로 대체됩니다. 영역을 `false`로 지정하면 해당 영역이 비활성화되고, 생략하면 기본값이 유지됩니다.

항목 정의, 이벤트 및 런타임 API는 [컨텍스트 메뉴 가이드](guides/context-menu.md)를 참조하세요.
