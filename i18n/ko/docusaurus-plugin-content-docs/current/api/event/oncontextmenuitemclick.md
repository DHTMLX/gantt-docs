---
sidebar_label: onContextMenuItemClick
title: onContextMenuItemClick 이벤트
description: "기본 제공 또는 사용자 정의 컨텍스트 메뉴 항목이 선택될 때 발생합니다"
---

# onContextMenuItemClick

### Description

@short: 기본 제공 또는 사용자 정의 컨텍스트 메뉴 항목이 선택될 때 발생합니다

@signature: onContextMenuItemClick: (id: string | number, item: UIMenuItem, context: IContextMenuEventContext) =\> void | boolean

### Parameters

- `id` - 선택한 항목의 ID
- `item` - 선택한 항목 설명자
- `context` - 메뉴가 열렸을 때의 컨텍스트

### Example

~~~js
gantt.attachEvent("onContextMenuItemClick", function (id, item, context) {
    if (id === "delete" && context.task?.protected) return false;
    return true;
});
~~~

### Details

[context menu 플러그인](guides/context-menu.md)이 필요합니다. 이 이벤트는 사용자 정의 항목과 기본 제공 항목 모두에서 발생합니다. 기본 제공 동작을 취소하려면 `false`를 반환하세요.
