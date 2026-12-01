---
sidebar_label: duration_unit
title: duration_unit 설정
description: "지속 시간 단위를 설정합니다"
---

# duration_unit

### Description

@short: 지속 시간 단위를 설정합니다

@signature: duration_unit: string

### Example

~~~jsx
gantt.config.duration_unit = "hour";//an hour
gantt.config.duration_step = 3; 
//so if task.duration = 2, the task will long 6 hours
~~~

**Default value:**"day" 

### Related samples
- [작업의 소수점 지속 시간](https://docs.dhtmlx.com/gantt/samples/09_worktime/09_decimal_durations.html)

### Details

작업마다 다른 지속 시간 단위를 사용하려는 경우, 즉 일부 작업의 지속 시간은 시간 단위로, 일부 작업은 "일" 단위로 표시하려는 경우 [formatter 모듈](guides/working-time.md#taskdurationindecimalformat)을 사용할 수 있습니다.

이러한 경우 **duration_unit**은 작업이 가질 수 있는 가장 작은 지속 시간 단위로 설정해야 합니다.

~~~js
gantt.config.duration_step = 1;
gantt.config.duration_unit = "minute";

 // or

gantt.config.duration_step = 1;
gantt.config.duration_unit = "hour";
~~~

그러면 formatter 플러그인을 통해 필요한 단위로 지속 시간을 표시할 수 있습니다. 최종 사용자도 다양한 단위로 지속 시간을 입력할 수 있습니다.


지속 시간 단위를 "hour" 또는 "minute"으로 지정하는 경우 [duration_step](api/config/duration_step.md)을 1로 설정하는 것을 권장합니다.
이러한 조합은 근무 시간 계산에 대한 특정 최적화를 활성화하며, 이 최적화는 step이 1로 설정된 경우에만 작동합니다. "최적화된" 모드와 "최적화되지 않은" 모드 사이에는 상당한 성능 차이가 있다는 점에 유의하십시오.


### Related API
- [duration_step](api/config/duration_step.md)

### Related Guides
- [작업 시간 계산](guides/working-time.md#taskdurationindecimalformat)