---
sidebar_label: wbs
title: wbs 구성
description: "저장된 WBS 코드 확장을 구성합니다"
---

# wbs

### Description

@short: 저장된 WBS 코드 확장을 구성합니다

@signature: wbs: WBSConfig

### Example

~~~js
gantt.config.wbs = {
    fields: { code: "wbs_code", locked: "wbs_locked" },
    update_policy: "preserve",
    generate_on_create: true,
    generate_on_parse: false,
    mask: null
};
gantt.plugins({ wbs: true });
~~~

### Details

`wbs` 확장을 활성화하기 전에 구성을 설정하세요. 이 확장은 유료 에디션에서 사용할 수 있습니다.

| 속성 | 타입 | 기본값 | 효과 |
| --- | --- | --- | --- |
| `fields` | `{ code: string; locked: string }` | `{ code: "wbs_code", locked: "wbs_locked" }` | 코드와 잠금 플래그를 저장하는 작업 필드의 이름을 지정합니다. 서로 다른 비어 있지 않은 이름을 사용하세요. `$` 또는 `_`로 시작하는 이름과 `id`, `parent`, `start_date` 같은 예약 필드는 사용할 수 없습니다. |
| `update_policy` | `"preserve" \| "reparent" \| "structure"` | `"preserve"` | 구조 변경이 저장된 코드에 미치는 영향을 제어합니다. |
| `generate_on_create` | `boolean` | `false` | 코드 없이 작업을 추가할 때 코드를 할당합니다. |
| `generate_on_parse` | `boolean` | `false` | Gantt가 작업을 로드한 후 누락된 코드를 채웁니다. |
| `mask` | `WBSMask \| null` | `null` | 각 레벨의 접두사와 번호 순서를 정의합니다. 기본값은 마침표로 구분된 숫자 세그먼트를 생성합니다. |

활성화한 후 마스크를 검증하고 변경하려면 `gantt.ext.wbs.setMask(mask)`를 사용하세요.

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
