---
sidebar_label: onToolbarItemClick
title: onToolbarItemClick 이벤트
description: "툴바 버튼 또는 메뉴 항목이 활성화될 때 발생합니다"
---

# onToolbarItemClick

### Description

@short: 툴바 버튼 또는 메뉴 항목이 활성화될 때 발생합니다

@signature: onToolbarItemClick: (id: string | number, item: UIToolbarItem, e?: Event | null) =\> void | boolean

### Parameters

- `id` - 항목의 ID 또는 툴바 메뉴에서 선택된 리프 항목의 ID
- `item` - 항목 디스크립터
- `e` - 사용 가능한 경우, 원본 이벤트

### Example

~~~js
gantt.attachEvent("onToolbarItemClick", function (id) {
    if (id === "refresh") gantt.render();
    return true;
});
~~~

### Details

[툴바 플러그인](guides/toolbar.md)이 필요합니다. 이 이벤트는 기본 제공 동작보다 먼저 발생합니다. 동작을 취소하려면 `false`를 반환하세요. 필드와 토글의 경우 [onToolbarItemChange](api/event/ontoolbaritemchange.md)도 참고하세요.
