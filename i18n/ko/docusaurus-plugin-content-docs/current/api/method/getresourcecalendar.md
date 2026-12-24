---
sidebar_label: getResourceCalendar
title: getResourceCalendar 메서드
description: "리소스가 할당된 캘린더를 반환합니다"
---

# getResourceCalendar

:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다. 
:::

### Description {#description}

@short: 리소스가 할당된 캘린더를 반환합니다

@signature: getResourceCalendar: (resource: string | number | object) =\> any

### Parameters {#parameters}

- `resource` - (필수) *string | number | object* -        리소스의 ID 또는 객체

### Returns {#returns}
- ` param` - (object) - 캘린더 객체

### Example {#example}

~~~jsx
var calendar = gantt.getResourceCalendar(mikeCalendarId);
~~~

### Details {#details}

### Related API {#related-api}
- [resource_calendars](api/config/resource_calendars.md)

### Related Guides {#related-guides}
- [작업 시간 계산](guides/working-time.md#assigningcalendartoresource)

### Change log {#change-log}
- v7.0에서 추가됨

