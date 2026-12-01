---
sidebar_label: onLinkDragStart
title: onLinkDragStart 이벤트
description: "사용자가 새 종속성 링크 드래그를 시작할 때 발생합니다."
---

# onLinkDragStart

### Description

@short: 사용자가 새 종속성 링크 드래그를 시작할 때 발생합니다

@signature: onLinkDragStart: (sourceId: string | number, fromStart: boolean) =\> void;

### Parameters

- `sourceId` - 종속성의 소스가 되는 작업의 ID입니다.
- `fromStart` - 사용자가 작업의 시작 지점에서 드래그를 시작한 경우 `true`이고, 종료 지점에서 시작한 경우 `false`입니다.

### Details

이 이벤트는 드래그가 시작되었음을 알립니다. `false`를 반환해도 아무런 효과가 없습니다. 링크 생성을 취소하려면 [onLinkCreated](api/event/onlinkcreated.md)를 사용하세요.

### Related API

- [onLinkDragMove](api/event/onlinkdragmove.md)
- [onLinkDragEnd](api/event/onlinkdragend.md)
- [Previewing a new link](guides/auto-scheduling.md#previewing-a-new-link)

### Change log

- v10.1에서 추가되었습니다.
