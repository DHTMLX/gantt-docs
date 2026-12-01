---
sidebar_label: isLinkActive
title: isLinkActive 메서드
description: "의존 관계 링크가 실제로 활성 상태인지 확인합니다"
---

# isLinkActive

### Description

@short: 의존 관계 링크가 실제로 활성 상태인지 확인합니다

@signature: isLinkActive: (link: Link | string | number) =\> boolean

### Parameters

- `link` - (필수) *Link | string | number* - 링크 객체 또는 ID

### Returns

링크의 `active` 플래그가 없거나 `true`이고 양쪽 끝 작업이 모두 실제로 활성 상태이면 `true`를 반환합니다.
알 수 없는 링크 ID이거나 끝 작업이 없는 경우 `false`를 반환합니다.

### Example

~~~js
const active = gantt.isLinkActive(linkId);
~~~

### Related Guides

- [Inactive Tasks and Links](guides/inactive-tasks-links.md)

### Change log

- v10.1에서 추가됨
