---
sidebar_label: autosize
title: autosize 설정
description: "Gantt 차트가 스크롤 없이 모든 작업을 표시하도록 자동으로 크기를 변경하도록 강제합니다"
---

# autosize

### Description

@short: Gantt 차트가 스크롤 없이 모든 작업을 표시하도록 자동으로 크기를 변경하도록 강제합니다

@signature: autosize: boolean | string

### Example

~~~jsx
gantt.config.autosize = "xy";

gantt.init("gantt_here");
~~~

**Default value:** false

### Details

`autosize` 설정은 Gantt가 초기화된 컨테이너의 크기에 맞춰 데이터를 표시하고 내부 스크롤바를 표시할지,
또는 내부 스크롤 없이 모든 데이터를 표시하도록 컨테이너의 크기를 변경할지를 정의합니다.

- [Gantt div의 크기가 CSS로 정의된 샘플](https://snippet.dhtmlx.com/2m48u5oz) - 필요한 경우 내부 스크롤바가 활성화됩니다
- [Gantt div의 크기가 컴포넌트에 의해 계산되는 샘플](https://snippet.dhtmlx.com/syzmiqwt) - 내부 스크롤바가 비활성화됩니다

Gantt가 페이지의 특정 영역에 맞아야 하는 경우 Gantt 컨테이너의 크기를 직접 관리해야 합니다.

- 자동 크기 조정을 비활성화해야 합니다
- div의 너비/높이는 반응형 레이아웃을 위한 기존 솔루션을 사용하는 경우 HTML 레이아웃으로 계산하거나, 코드로 직접 계산해야 합니다

:::note
자동 크기 조정 모드에서는 차트의 모든 행이 보이는 영역에 있으므로 [스마트 렌더링](guides/performance.md#smart-rendering)이 모든 작업을 렌더링합니다. 작업 수가 많은 차트에서는 자동 크기 조정을 비활성화하고 대신 컨테이너의 크기를 직접 관리하십시오.
:::

## 숨겨진 요소로 스크롤하기 {#scrolling-to-hidden-elements}

기본 모드에서는 [`showTask()`](api/method/showtask.md) 또는 [`showDate()`](api/method/showdate.md) 메서드를 사용할 때 Gantt가 자동으로 스크롤됩니다.
하지만 `autosize`가 활성화되어 있으면 Gantt는 숨겨진 요소를 표시하는 대신 페이지에 전체가 표시되도록 컨테이너의 크기를 늘립니다.

페이지에는 Gantt 외에 다른 요소도 포함될 수 있고 그중 일부도 스크롤되어야 하므로 이 문제를 해결하는 보편적인 방법은 없습니다. 따라서 이 문제는 페이지/애플리케이션 구성에 따라 해결해야 합니다.

*단순한* 구성에서는 Gantt가 애플리케이션의 다른 요소들 앞이나 뒤에 위치할 수 있습니다. 이 경우 페이지를 스크롤하면 올바르게 동작할 수 있습니다.

*복잡한* 구성에서는 Gantt 컨테이너가 다른 컨테이너 안에 배치되고, 그 컨테이너가 다시 또 다른 컨테이너 안에 배치될 수 있습니다.
이 경우 필요한 요소만 직접 스크롤해야 합니다.

페이지를 필요한 요소로 스크롤하는 방법 중 하나는 `element.scrollIntoView()` 메서드를 사용하는 것입니다.

~~~js
const taskAttribute = gantt.config.task_attribute;
const timelineElement = document.querySelector(`.gantt_task_line[${taskAttribute}='${id}']`);

timelineElement?.scrollIntoView({ block: "center" });
~~~

여기서 id는 표시하려는 작업의 ID입니다.

Gantt의 [`showTask()`](api/method/showtask.md) 또는 [`showDate()`](api/method/showdate.md) 메서드를 수정하는 방법도 있습니다.

~~~js
const defaultShowTask = gantt.showTask;

gantt.showTask = function(id) {
    defaultShowTask.apply(this, [id]);
    const taskAttribute = gantt.config.task_attribute;
    const timelineElement = document.querySelector(`.gantt_task_line[${taskAttribute}='${id}']`);

    timelineElement?.scrollIntoView({ block: "center" });
};
~~~

또는 작업을 표시하는 사용자 정의 함수를 만들 수 있습니다.

~~~js
const showTask = (id) => {
    gantt.showTask(id);
    const taskAttribute = gantt.config.task_attribute;
    const timelineElement = document.querySelector(`.gantt_task_line[${taskAttribute}='${id}']`);

    timelineElement?.scrollIntoView({ block: "center" });
};
~~~

:::note
샘플: [지정된 요소로 스크롤](https://snippet.dhtmlx.com/or73u6a5)
:::

### Related API
- [autosize_min_width](api/config/autosize_min_width.md)

### Related Guides
- [성능: 개선 방법](guides/performance.md#common-techniques)