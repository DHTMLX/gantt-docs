---
sidebar_label: onBeforeContextMenu
title: onBeforeContextMenu 이벤트
description: "기본 제공 컨텍스트 메뉴가 열리기 전에 발생합니다"
---

# onBeforeContextMenu

### Description

@short: 기본 제공 컨텍스트 메뉴가 열리기 전에 발생합니다

@signature: onBeforeContextMenu: (context: IContextMenuEventContext) =\> void | boolean

### Parameters

- `context` - 대상 영역, 관련 데이터 및 확정된 메뉴 항목

### Example

~~~js
gantt.attachEvent("onBeforeContextMenu", function (context) {
    if (context.zone === "task" && context.task?.readonly) {
        context.items = context.items.filter(item => item.id !== "delete");
    }
    return true;
});
~~~

### Details

[context menu 플러그인](guides/context-menu.md)이 필요합니다. Gantt는 핸들러를 호출하기 전에 항목을 확정합니다. 메뉴를 변경하려면 `context.items`에 값을 할당하거나 수정하세요. 기본 제공 메뉴를 건너뛰려면 `false`를 반환하거나 항목 목록을 비워 두세요.
