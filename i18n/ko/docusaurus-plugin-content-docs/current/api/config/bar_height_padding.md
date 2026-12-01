---
sidebar_label: bar_height_padding
title: bar_height_padding 설정
description: "타임라인에서 `bar_height`가 'full'로 설정될 때 작업 막대 주위의 여백을 조정합니다"
---

# bar_height_padding

### Description

@short: 타임라인에서 `bar_height`가 "full"로 설정될 때 작업 막대 주위의 여백을 조정합니다

@signature: bar_height_padding: number

### Example

~~~jsx
gantt.config.bar_height_padding = 5;
gantt.init("gantt_here");
~~~

**Default value:** 9

### Details

`bar_height_padding` 설정은 `gantt.config.bar_height`가 "full"로 설정된 경우 타임라인에서 작업 막대의 세로 여백을 정의합니다. 작업 막대의 높이는 `gantt.config.row_height - gantt.config.bar_height_padding`으로 계산됩니다.

- 이 설정을 `0`으로 지정하면 작업 막대가 행의 전체 높이를 차지합니다.
- 값을 늘리면 막대의 위와 아래에 더 많은 공간이 추가됩니다.

아래 예제는 더 작은 여백 값을 보여 주며, 작업 막대 주위의 공간이 줄어듭니다.

~~~js
gantt.config.bar_height_padding = 3;
~~~

![bar_height_padding_small](/img/bar_height_padding_small.png)

다음 예제에서는 더 큰 여백 값으로 작업 막대의 위와 아래에 더 많은 빈 공간이 남습니다.

~~~js
gantt.config.bar_height_padding = 14;
~~~

![bar_height_padding_large](/img/bar_height_padding_large.png)

### Related API
- [bar_height](api/config/bar_height.md)
- [row_height](api/config/row_height.md)

### Change log
- v9.0에서 추가됨