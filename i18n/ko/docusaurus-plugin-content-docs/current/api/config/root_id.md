---
sidebar_label: root_id
title: root_id 설정
description: "가상 루트 요소의 ID를 설정합니다"
---

# root_id

### Description

@short: 가상 루트 요소의 ID를 설정합니다

@signature: root_id: string | number

### Example

~~~jsx
gantt.config.root_id = "root"; /*!*/

var tasks =  {
    data:[
      {id:1, text:"Project #2", start_date:"01-04-2013", duration:18, parent:"root"}, /*!*/
      {id:2, text:"Task #1",     start_date:"02-04-2013", duration:8,  parent:1},
      {id:3, text:"Task #2",    start_date:"11-04-2013", duration:8,  parent:1}
    ],
    links:[]
};

gantt.init("gantt_here");

gantt.parse(tasks);
~~~

**Default value:** "0"

### Details

**root_id**는 작업 트리의 가상 루트 노드를 가리킵니다.
작업의 *parent* 속성 값이 **root_id** 구성 값으로 설정되면, 해당 작업은 간트 차트 트리의 최상위 레벨에 표시됩니다.

- 작업의 [parent](guides/loading.md#dataproperties) 속성에는 작업 트리에서 부모 작업의 ID가 포함되어야 합니다.
- parent 값이 [존재하는 작업](api/method/istaskexists.md)의 ID인 작업은 참조된 항목의 하위 작업으로 표시됩니다.
- parent 값이 *gantt.config.root_id*(기본값은 숫자 0)와 같거나 undefined인 작업은 작업 트리의 최상위 레벨에 위치합니다.
- parent가 [존재하지 않는 작업 ID](api/method/istaskexists.md)이면서 **root_id**와 [엄격하게 같지](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality) 않은 작업은 작업 트리에 표시되지 않습니다.