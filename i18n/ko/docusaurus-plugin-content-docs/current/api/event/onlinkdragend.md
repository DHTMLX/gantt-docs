---
sidebar_label: onLinkDragEnd
title: onLinkDragEnd 이벤트
description: "새 종속성 링크 드래그가 끝날 때 발생합니다."
---

# onLinkDragEnd

### Description

@short: 링크가 생성되지 않는 드롭을 포함하여, 새 종속성 링크 드래그가 끝날 때 발생합니다

@signature: onLinkDragEnd: (state: LinkDragState) =\> void;

### Parameters

- `state` - 소스 및 대상 작업 ID, 끝점 플래그, 랜딩 영역 플래그를 포함하는 최종 [링크 드래그 상태](api/event/onlinkdragmove.md#parameters)입니다.

### Details

이 이벤트는 Gantt가 드롭을 검증하거나 링크를 생성하기 전에 발생합니다. 스케줄링 미리보기와 같은 임시 UI를 정리할 때 사용하세요. `false`를 반환해도 아무런 효과가 없습니다. 링크 생성을 취소하려면 [onLinkCreated](api/event/onlinkcreated.md)를 사용하세요.

### Related API

- [onLinkDragStart](api/event/onlinkdragstart.md)
- [onLinkDragMove](api/event/onlinkdragmove.md)
- [isLinkAllowed](api/method/islinkallowed.md)

### Change log

- v10.1에서 추가되었습니다.
