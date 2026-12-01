---
sidebar_label: onLinkDragMove
title: onLinkDragMove 이벤트
description: "사용자가 새 종속성 링크를 드래그하는 동안 발생합니다."
---

# onLinkDragMove

### Description

@short: 새 종속성 링크를 드래그하는 동안 Gantt가 방향선을 업데이트한 후에 발생합니다

@signature: onLinkDragMove: (state: LinkDragState) =\> void;

### Parameters

- `state.link_source_id` - 소스 작업 ID입니다.
- `state.link_target_id` - 포인터 아래에 있는 작업이며, 없으면 `null`입니다.
- `state.link_from_start` - 소스 끝점을 나타냅니다. 시작은 `true`, 종료는 `false`, 알 수 없는 경우 `null`입니다.
- `state.link_to_start` - 현재 대상 끝점을 나타냅니다. 시작은 `true`, 종료는 `false`입니다.
- `state.link_landing_area` - 포인터가 대상 끝점 위에 있는지 여부를 나타냅니다. 작업 막대도 유효한 드롭 대상이 될 수 있습니다.

### Details

이 이벤트는 취소할 수 없습니다. [스케줄링 미리보기](guides/auto-scheduling.md#previewing-a-new-link)와 같이 비용이 많이 드는 처리는 업데이트를 스로틀링하거나 애니메이션 프레임당 한 번으로 제한하세요. state의 구조는 [getState("linksDnD")](api/method/getstate.md)의 결과와 동일합니다.

### Related API

- [onLinkDragStart](api/event/onlinkdragstart.md)
- [onLinkDragEnd](api/event/onlinkdragend.md)

### Change log

- v10.1에서 추가되었습니다.
