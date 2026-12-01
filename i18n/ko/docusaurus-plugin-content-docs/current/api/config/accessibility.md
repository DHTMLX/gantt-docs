---
sidebar_label: accessibility
title: accessibility 구성
description: "ARIA 출력, 안내 메시지, 대비 및 색상 외 단서를 제어합니다"
---

# accessibility

### Description

@short: ARIA 출력, 안내 메시지, 그리드 시맨틱, 대비 및 색상 외 단서를 제어합니다

@signature: accessibility: object

### Properties

| 속성 | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `aria` | boolean | `true` | ARIA 속성을 출력합니다. [wai_aria_attributes](api/config/wai_aria_attributes.md) 값이 명시적으로 지정된 경우 해당 값이 우선합니다. |
| `announcements` | boolean | `true` | `gantt.ext.accessibility.announce()`에서 사용하는 라이브 리전을 활성화합니다. ARIA 출력도 활성화되어 있어야 합니다. |
| `grid_semantics` | boolean | `true` | 행 및 열 개수와 인덱스 같은 그리드 위치 정보를 포함합니다. |
| `colorblind_friendly` | boolean | `false` | 특정 작업 및 리소스 표시기에 패턴과 경계선을 추가합니다. |
| `increase_contrast` | boolean | `false` | 기본 Terrace 스킨에서 텍스트 대비를 높입니다. |

### Example

~~~js
gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;
gantt.init("gantt_here");
~~~

### Details

이미 초기화된 차트에서 시각 옵션을 변경한 후에는 `gantt.render()`를 호출하세요.
확정된 ARIA 설정을 확인하려면 `gantt.ext.accessibility.isEnabled()`를 사용하세요.

### Related Guides

- [접근성](guides/accessibility.md)

### Change log

- v10.1에서 추가됨
