---
sidebar_label: leveling_delay_text
title: leveling_delay_text 템플릿
description: "리소스 레벨링 지연 영역의 텍스트를 지정합니다"
---

# leveling_delay_text
:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다. 
:::
### Description

@short: 리소스 레벨링 지연 영역의 텍스트를 지정합니다

@signature: leveling_delay_text: (task: Task, delay: number, unit: string) =\> string | number | void;

### Parameters

- `task` - (필수) *Task* - 작업 객체
- `delay` - (필수) *number* - 작업의 `leveling_delay` 값
- `unit` - (필수) *string* - 지연 단위로, [duration_unit](api/config/duration_unit.md) 구성의 값

### Returns
- ` text` - (string | number | void) - 지연 영역의 HTML 콘텐츠입니다. 이 텍스트는 해당 영역의 툴팁으로도 사용됩니다. 기본 템플릿은 "+2d"와 같이 지연 값과 짧은 단위 이름을 반환합니다.

### Example

~~~jsx
gantt.config.leveling_delays = true;
gantt.templates.leveling_delay_text = function(task, delay, unit) {
    return "delay " + delay + " d";
};
~~~

### Related samples
- [Resource leveling delay](https://docs.dhtmlx.com/gantt/samples/11_resources/16_leveling_delay.html)

### Details

이 템플릿은 [leveling_delays](api/config/leveling_delays.md) 구성이 활성화된 경우에 사용됩니다. 영역의 너비가 40px 이하이면 Gantt는 영역 안에 텍스트를 표시하지 않습니다. 이 경우에도 툴팁에는 텍스트가 표시됩니다.

### Related API
- [leveling_delays](api/config/leveling_delays.md)

### Related Guides
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md#show-delay-in-timeline)

### Change log
- v10.1에서 추가됨
