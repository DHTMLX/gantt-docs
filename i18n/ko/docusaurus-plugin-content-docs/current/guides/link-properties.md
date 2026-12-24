---
title: "링크 속성"
sidebar_label: "링크 속성"
---

# 링크 속성 

이 페이지에서는 링크 객체가 포함할 수 있는 모든 속성의 전체 목록을 확인할 수 있습니다.

이 문서에서는 데이터가 로드된 후 Gantt 내부에서 사용되는 클라이언트 측 런타임 링크 객체를 설명합니다. [gantt.parse()](api/method/parse.md), [gantt.load()](api/method/load.md) 및 백엔드 데이터 교환에 사용되는 직렬화된 JSON 형태는 [데이터 모델](guides/data-model.md)을 참조하십시오.

작업 객체의 전체 속성 목록은 [작업 속성](guides/task-properties.md) 문서에 나와 있습니다.

## 런타임 형태 한눈에 보기 {#runtime-shape-at-a-glance}

~~~ts
// Exported from @dhx/gantt as "Link"
interface Link {
    id: string | number;
    source: string | number;
    target: string | number;
    type: string;
    lag?: number;
    readonly?: boolean;
    editable?: boolean;
    [customProperty: string]: any;
}
~~~

런타임 링크 객체는 직렬화된 링크와 동일한 형태를 가지며, `gantt.getLink()`와 같은 메서드가 반환하는 클라이언트 측 객체입니다. 직렬화된 형태는 [데이터 모델 - SerializedLink](guides/data-model.md#serializedlink)를 참조하십시오.


## 필수 속성 {#required-properties}

<table>
  <tbody>
  <tr>
  <th>이름</th><th>유형</th><th>설명</th>
  </tr>
  <tr>
  <td><b class="subproperty">id</b></td>
  <td><i>string | number</i></td>
  <td>링크의 식별자</td>
  </tr>
  <tr>
  <td><b class="subproperty">source</b></td>
  <td><i>string | number</i></td>
  <td>의존성이 시작될 작업의 ID</td>
  </tr>
  <tr>
  <td><b class="subproperty">target</b></td>
  <td><i>string | number</i></td>
  <td>의존성이 끝나는 작업의 ID</td>
  </tr>
  <tr>
  <td><b class="subproperty">type</b></td>
  <td><i>string</i></td>
  <td>의존성 유형. 사용 가능한 값은 [links](api/config/links.md) 객체에 저장되어 있습니다. 기본값은 다음과 같습니다: <ul> <li><b>"0"</b> - 'finish_to_start'.</li> <li><b>"1"</b> - 'start_to_start'.</li> <li><b>"2"</b> - 'finish_to_finish'.</li> <li><b>"3"</b> - 'start_to_finish'.</li> </ul></td>
  </tr>
  </tbody>
</table>

의존성 유형을 기본값('0','1','2') 이외의 방식으로 저장하고자 한다면, [links](api/config/links.md) 객체의 관련 속성 값을 변경할 수 있습니다. 예:

~~~js
gantt.config.links.start_to_start = "start2start";
~~~

참고로, 이러한 값은 의존성 유형이 저장되는 방식에만 영향을 미치며, 시각화 동작에는 영향을 주지 않습니다. 

## 선택적 속성 {#optional-properties}

<table>
  <tbody>
  <tr>
  <th>이름</th><th>유형</th><th>설명</th>
  </tr>
  <tr>
  <td><b class="subproperty">active</b></td>
  <td><i>boolean</i></td>
  <td>링크를 [비활성](guides/inactive-tasks-links.md)으로 만들려면 <i>false</i>로 설정합니다. 링크의 양쪽 끝 작업 중 하나라도 비활성이면 해당 링크도 비활성입니다.</td>
  </tr>
  <tr>
  <td><b class="subproperty">lag</b></td>
  <td><i>number</i></td>
  <td>[작업의 지연](guides/auto-scheduling.md#settinglagandleadtimesbetweentasks)</td>
  </tr>
  <tr>
  <td><b class="subproperty">readonly</b></td>
  <td><i>boolean</i></td>
  <td>링크를 [readonly](guides/readonly-mode.md)로 표시할 수 있습니다</td>
  </tr>
  <tr>
  <td><b class="subproperty">editable</b></td>
  <td><i>boolean</i></td>
  <td>링크를 [editable](guides/readonly-mode.md#details-of-the-editable_property-config-option)로 표시할 수 있습니다</td>
  </tr>
  </tbody>
</table>

## 예시 {#example}

~~~js
gantt.parse({
    tasks: [
        { id: 1, text: "Project #1", start_date: "2026-04-01", duration: 18 },
        { id: 2, text: "Task #1", start_date: "2026-04-02", duration: 8, parent: 1 }
    ],
    links: [
        { id: 1, source: 1, target: 2, type: "0" }
    ]
});

const link = gantt.getLink(1);

console.log(link.type); // "0"
console.log(link.source); // 1
~~~

