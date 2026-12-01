---
sidebar_label: leveling_delays
title: leveling_delays 구성
description: "타임라인에 작업의 리소스 레벨링 지연을 표시합니다"
---

# leveling_delays
:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다. 
:::
### Description

@short: 타임라인에 작업의 리소스 레벨링 지연을 표시합니다

@signature: leveling_delays: boolean

### Example

~~~jsx
gantt.config.leveling_delays = true;
gantt.init("gantt_here");
~~~

**기본 값:** false

### Related samples
- [Resource leveling delay](https://docs.dhtmlx.com/gantt/samples/11_resources/16_leveling_delay.html)

### Details

이 설정을 활성화하면 Gantt는 작업의 `leveling_delay`를 작업 막대 옆에 빗금 영역으로 그립니다. 정방향 스케줄링에서는 영역이 막대 앞에 위치합니다. 역방향 스케줄링([schedule_from_end](api/config/auto_scheduling.md#schedule_from_end))에서는 막대 뒤에 위치합니다.

영역의 길이는 `leveling_delay` 값이며, [duration_unit](api/config/duration_unit.md) 단위의 달력 시간으로 계산됩니다. 비근무 시간도 포함됩니다. [요약 작업](api/method/issummarytask.md), `hide_bar`가 설정된 작업, 일정이 지정되지 않은 작업에는 영역이 그려지지 않습니다.

영역의 레이블과 툴팁은 [leveling_delay_text](api/template/leveling_delay_text.md) 템플릿에서 가져옵니다.

차트의 날짜 범위가 작업을 기준으로 계산될 때는 지연 영역도 포함됩니다.

[init](api/method/init.md)을 호출하기 전에 설정하세요. 이후에 변경하려면 `gantt.init()`을 다시 호출하세요.

영역의 색상을 변경하려면 `--dhx-gantt-leveling-delay-color` 변수를 설정하세요. 기본값은 작업 막대 색상입니다.

~~~css
:root {
    --dhx-gantt-leveling-delay-color: #7a7a7a;
}
~~~

### Related API
- [leveling_delay_text](api/template/leveling_delay_text.md)
- [duration_unit](api/config/duration_unit.md)

### Related Guides
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md#show-delay-in-timeline)

### Change log
- v10.1에서 추가됨
