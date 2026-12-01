---
sidebar_label: inline_editors_date_processing
title: inline_editors_date_processing 설정
description: "작업의 시작/종료를 편집하는 동안 작업 기간이 변경되지 않도록 유지"
---

# inline_editors_date_processing

### Description

@short: 작업의 시작/종료를 편집하는 동안 작업 기간을 변경하지 않습니다

@signature: inline_editors_date_processing: string | undefined

### Example

~~~jsx
gantt.config.inline_editors_date_processing = "keepDuration";
~~~

**Default value:** undefined

### Details

작업의 시작일과 종료일에 대한 인라인 에디터의 동작에 영향을 줍니다.
설정이 undefined(기본값)인 경우:

- 사용자가 작업의 시작일을 변경하면 작업 기간은 변경되지 않고 전체 작업이 지정한 시간으로 다시 예약됩니다.
- 사용자가 작업의 종료일을 변경하면 작업 시작일은 변경되지 않고 작업 기간이 변경 사항을 반영하도록 업데이트됩니다.

이는 6.2 이전 버전의 기본 로직과 다릅니다.

v6.1의 동작으로 되돌리려면 **"keepDuration"** 값을 사용하십시오.

~~~js
gantt.config.inline_editors_date_processing = "keepDuration";
~~~

이 경우 다음과 같이 동작합니다.

- 사용자가 작업의 시작일을 변경하면 작업 기간은 변경되지 않고 전체 작업이 지정한 시간으로 다시 예약됩니다.
- 사용자가 작업의 종료일을 변경하면 작업 기간은 변경되지 않고 전체 작업이 지정한 시간에 끝나도록 다시 예약됩니다.

다른 값으로 **"keepDates"**가 있습니다.

~~~js
gantt.config.inline_editors_date_processing = "keepDates";
~~~

이 경우 다음과 같이 동작합니다.

- 사용자가 작업의 시작일을 변경하면 작업의 end_date는 변경되지 않고 작업 기간이 변경 사항을 반영하도록 업데이트됩니다.
- 사용자가 작업의 종료일을 변경하면 작업의 start_date는 변경되지 않고 작업 기간이 변경 사항을 반영하도록 업데이트됩니다.

### Change log
- 이전 버전과의 호환성을 위해 v6.2에서 추가됨