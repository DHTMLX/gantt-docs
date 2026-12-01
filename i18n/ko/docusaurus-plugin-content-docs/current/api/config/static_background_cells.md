---
sidebar_label: static_background_cells
title: static_background_cells 설정
description: "static_background 모드에서 강조 표시된 셀의 렌더링을 활성화합니다"
---

# static_background_cells
:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다. 
:::
### Description

@short: static_background 모드에서 강조 표시된 셀의 렌더링을 활성화합니다

@signature: static_background_cells: boolean

### Example

~~~jsx
gantt.config.static_background_cells = false;
~~~ 

**Default value:** true

### Details

이 설정은 [static_background](api/config/static_background.md) 설정과 함께 사용됩니다.
**static background**와 **static_background_cells**가 모두 활성화된 경우, 즉
gantt.config.static_background_cells = true(기본값)인 경우 Gantt는 PNG 그리드와 강조 표시된 셀(timeline_cell_class 템플릿에서 CSS 클래스가 할당된 셀)을 모두 렌더링합니다.

~~~js
gantt.config.static_background = true;
gantt.config.static_background_cells = true;// enabled by default
~~~

**static_background**가 활성화되고 **static_background_cells**가 비활성화된 경우 Gantt는 6.2 이전 버전과 같이 PNG 그리드만 렌더링합니다.

~~~js
gantt.config.static_background = true;
gantt.config.static_background_cells = false;
~~~

**static_background**가 비활성화된 경우 **static_background_cells**는 전혀 영향을 주지 않습니다.

~~~js
gantt.config.static_background = false;
~~~

이 설정을 사용하여 **static_background**를 v6.1의 동작으로 되돌릴 수 있습니다.

### Related API
- [static_background](api/config/static_background.md)

### Change log
- v6.2에서 v6.1과의 호환성을 위해 추가됨