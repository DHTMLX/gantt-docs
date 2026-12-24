---
title: "리소스 할당 컨트롤"
sidebar_label: "리소스 할당 컨트롤"
---

# 리소스 할당 컨트롤

:::info
이 기능은 Gantt PRO 에디션에서만 사용할 수 있습니다.
:::

[작업에 여러 리소스와 해당 수량을 할당](guides/resource-management.md#assigningresources)하는 데 사용되는 확장 컨트롤입니다.

다음은 기본 구성으로 설정된 리소스 할당 컨트롤의 예시입니다: 

![리소스 할당 컨트롤](/img/resource_assignments_control.png)

~~~js
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "resource_selector", label: "Resources", type: "resource_selector", map_to: "auto" }, 
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

**관련 샘플**: [리소스 할당 컨트롤](https://docs.dhtmlx.com/gantt/samples/11_resources/07_assign_multiple_resources.html)

[컨트롤의 리소스 그리드 열을 구성](#configuring-resource-grid-columns-in-the-lightbox)하고 필요한 리소스 옵션을 제공할 수 있습니다:

![리소스 할당 컨트롤 옵션](/img/resource_assignments_control_options.png)

~~~js {38,39}
// resource options
const usageMap = [
    { key: 1, label: "wood", text: "wood", unit: "box" },
    { key: 2, label: "water", text: "water", unit: "liter" },
    { key: 3, label: "grain", text: "grain", unit: "lbs" }
];

// helper editors
const selectResEditor = { type: "select", map_to: "resource_id", options: usageMap };
const numberEditor = { type: "number", map_to: "value", min: 0, max: 100 };

// resource grid columns config
const resourceLightboxConfig = {
    columns: [
        {
               name: "resource", 
            label: "Resource", 
            editor: selectResEditor
            // more column's options
        },
        {
            name: "units", 
            label: "Units", 
            editor: numberEditor,
            // more column's options
        },
        {
            name: "delete", 
            label: "Delete", 
            // more column's options
        }
    ]
};

gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "time", type: "duration", map_to: "auto" },
    { name: "resource_selector", type: "resource_selector", map_to: "auto",
        config: resourceLightboxConfig }
];

gantt.locale.labels.section_resource_selector = "Resources";
~~~

**관련 샘플**: [Resource Assignments control](https://snippet.dhtmlx.com/id54i1b3)

:::note
 또한 [작업에 여러 리소스를 할당하기 위한 커스텀 컨트롤](guides/custom-editor.md#customthirdpartyeditor)을 만들 수도 있습니다.
:::

## 초기화 {#initialization}

라이트박스에 **resource_selector** 컨트롤을 추가하려면 아래 절차를 따르세요:

1\. 라이트박스 구성에 섹션을 추가합니다:

~~~js
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "resource_selector", type: "resource_selector", map_to: "auto" },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

:::note
기본적으로 리소스 컨트롤은 [](api/config/resource_property.md) 구성에 지정된 속성에 매핑되므로 **map_to** 옵션은 생략될 수 있습니다.
:::

2\. 섹션의 레이블을 설정합니다:

~~~js
gantt.locale.labels.section_resource_selector = "Resources";
~~~

## 속성 {#properties}

다음 속성은 **resource_selector** 컨트롤에 대해 가장 중요하고 일반적으로 설정됩니다:

- **name** - (*string*) 섹션의 이름 
- **map_to** - (*string*) 섹션에 매핑될 데이터 속성의 이름
- **type** - (*string*) [섹션 컨트롤](guides/default-edit-form.md#lightboxcontrols)의 유형
- **label** - (*string*) 섹션의 레이블
- **config** - (*object*) 필요한 열을 표시하기 위한 라이트박스의 리소스 그리드 구성
- **templates** - (*object*) 라이트박스의 리소스 그리드용 템플릿
    
:::note
초기 *start_date*, *end_date*, 및 *duration* 속성은 `null` 값을 가질 수 있습니다. 이 경우 작업 객체의 해당 값으로 초기화됩니다.
:::

## 라이트박스에서 리소스 그리드 열 구성 {#configuring-resource-grid-columns-in-the-lightbox}

Hours/Day 열의 기본 너비는 90px이고 Delete 열은 60px입니다. Hours/Day 에디터는 숫자 입력을 유지하며, 스테퍼 너비가 90px보다 좁으면 증가 및 감소 버튼을 표시하지 않습니다.

[노력 기반 스케줄링](guides/effort-driven-tasks.md)이 활성화된 경우, 할당의 `value`는 온전한 근무일 1일당 작업 단위(기본값은 시간/일)를 나타냅니다. 지연 및 일시 중지가 할당의 작업 시간에 미치는 영향은 [할당과 리소스 부하](guides/resource-leveling.md#assignments-and-resource-load)를 참조하십시오.

라이트박스에 있는 리소스 테이블 열의 기본 구성은 아래와 같습니다:

~~~js
// helper editors
const selectResEditor = { 
  type: "select", map_to: "resource_id", options: gantt.serverList("resourceOptions")
};
const numberEditor = { type: "number", map_to: "value", min: 0, max: 100 };

const dateToStr = gantt.date.date_to_str("%d-%m-%Y");
const resourceStore = gantt.getDatastore(gantt.config.resource_store);
// default columns definition
const defaultResourceLightboxConfig = {
    scale_height: 35, // height of the grid scale
    row_height: 35, // height of assignment rows
    // configures the columns of the grid
    columns: [
        {
            name: "resource", label: "Resource", align: "center", width: 80, 
            editor: selectResEditor, template: function (assignment) {
            let defaultValue = "Unassigned";
            const resource = resourceStore .getItem(assignment.resource_id);
            return resource ? resource.text : defaultValue;
            }
        },
        {
            name: "hours/Day", label: "Hours/Day", align: "center", width: 90,
            editor: numberEditor, template: function (assignment) {
            return assignment.value ? +assignment.value : ``;
            }
        },
        {
            name: "start", label: "Start", align: "center", width: 100, 
            template: function (assignment) { 
            return assignment.start_date ? dateToStr(assignment.start_date) : ``;
            }
        },
        { 
            name: "end", label: "End", align: "center", width: 100, 
            template: function (assignment) {
            return assignment.end_date ? dateToStr(assignment.end_date) : ``;
            }
        },
        { 
            name: "duration", label: "Duration", align: "center", width: 80, 
            template: function (assignment) {
            if (assignment.duration) {
                return `${assignment.duration} day${assignment.duration == 1 ? '' : 's'}`;
            } else {
                return ``;
            }
            }
        },
        {
            name: "delete", label: "Delete", align: "center", width: 60,
            template: function (assignment) {
                return `<div
                    data-assignment-id='${assignment.id}'
                    data-assignment-delete='${assignment.id}'
                    class='dhx_gantt_icon dhx_gantt_icon_delete'
                    >
                    </div>`;
            }
        }
    ],
    //Configures the default adding assignment(assignment that will be added by "Add Assignment button")
    resource_default_assignment: {
        duration: null,
        value: 8,
        start_date: null,
        end_date: null,
        mode: "default"
    }
};
~~~

### Details {#details}

**columns** 배열의 각 객체는 단일 열을 정의합니다. 객체는 다음 속성을 가질 수 있습니다:

- **name?** - (*string | number*) - 열의 ID를 정의합니다;
- **align?** - (*string*) 수평 제목 정렬을 설정합니다. 가능한 값: *'left'*, *'center'*, 또는 *'right'*;
- **hide?** - (*boolean*) - 열을 숨기거나 표시합니다(PRO);
- **label?** - (*string | number | any*) - 열의 제목을 지정합니다;
- **max_width?** - (*number*) - 열의 최대 너비를 설정합니다;
- **min_width?** - (*number*) - 열의 최소 너비를 설정합니다;
- **width?** - (*number | string*) - 열의 너비를 정의합니다;
- **template? (assignment): any** - 데이터 템플릿을 설정합니다.
    - **assignment** - (*Assignment*) - Assignment 객체;
- **onrender? (assignment, node): any** - 선택적이며, 셀을 DOM에 렌더링하기 위한 콜백 함수입니다. 이 함수는 assignment 객체와 그 그리드 셀의 DOM 요소를 매개변수로 받아 프레임워크의 컴포넌트를 반환할 수 있습니다. 자세한 내용은 [여기](guides/specifying-columns.md#modifyingcellsafterrendering)를 참조하십시오.
    - **assignment** - (*Assignment*) - Assignment 객체;
    - **_node_** - (*HTMLElement*) - 그리드 셀의 HTML 요소;
- **editor?** - (*object*) - 연결된 [인라인 편집기](guides/inline-editing.md);
    - **_type_** - (*string*) 인라인 편집기의 유형;
    - **_map_to_** - (*string*) 인라인 편집기로 업데이트할 Assignment 속성;
    - **_min?_** - (*Date | number*) - 날짜 및 기간 유형의 최소값;
    - **_max?_** - (*Date | number*) - 날짜 및 기간 유형의 최대값;
    - **_options?_** - (*Array &lt;any&gt;*) - 선택형 타입의 옵션 배열;
    - **_formatter?_** - (*DurationFormatter | LinkFormatter*) 날짜 및 선행 작업 유형의 포맷터.

리소스 라이트박스 구성에서 다음 속성을 지정하면 기본으로 추가되는 할당을 변경할 수 있습니다:

- **resource_default_assignment** - (*object*) 기본 할당(“Add Assignment” 버튼으로 추가되는 할당)의 구성 객체
    - **start_date** - (*Date | string | null*) 할당 시작 예정일
    - **end_date** - (*Date | string | null*) 할당 완료 예정일
    - **value** - (*number | string*) 작업에 할당된 리소스의 수량
    - **duration** - (*number | null*) 할당의 지속 시간
    - **mode** - (*string*) 리소스 할당의 시간 계산 모드: "default" | "fixedDates" | "fixedDuration"
<br>

:::note
**template** 속성은 데이터 항목 객체를 매개변수로 받아 최종 데이터 템플릿을 반환하는 함수입니다. 이 함수 정의를 통해 거의 모든 콘텐츠를 표현할 수 있습니다.
:::


## 데이터로 컨트롤 채우기 {#populating-control-with-data}

Gantt에서 생성된 기본 리소스 데이터스토어를 사용하는 경우, **resource_selector** 컨트롤은 **gantt.serverList("resourceOptions")** 컬렉션과 연결됩니다. 이 컬렉션은 리소스 데이터스토어의 리소스로 채워집니다. 옵션에 접근하려면 아래 코드를 사용하세요:

~~~js
const options = gantt.serverList("resourceOptions");
~~~

리소스가 데이터스토어에 로드되기 전에는 options 배열이 비어 있다는 점에 유의하세요.

이 컬렉션은 아래와 같이 사용자 정의 옵션 목록으로 업데이트할 수 있습니다:

~~~js
gantt.updateCollection("resourceOptions", [...]);
~~~

그 이후에 gantt에 리소스를 로드하면 gantt가 이 컬렉션을 업데이트하여 변경 사항을 덮어쓴다는 점에 유의하세요.

## 서버의 데이터로 컨트롤 채우기 {#populating-control-with-data-from-the-server}

서버의 데이터로 컨트롤을 채우려면 리소스 편집기의 옵션에서 [serverList()](api/method/serverlist.md) 메서드를 사용합니다:

~~~js
const resourceEditor = { 
    type: "select", map_to: "resource_id", options: gantt.serverList("resourceOptions")
};

const defaultResourceLightboxConfig = {
    // other settings
    ...
    // an array with the columns configs
    columns:[
        {
              name: "resource", 
            label: "Resource", 
            align: "center",  
            editor: resourceEditor
        },
        // more columns configs
    ]
}
~~~

`gantt.serverList("resourceOptions")`의 내용은 옵션을 사용할 수 있게 되었을 때 [updateCollection()](api/method/updatecollection.md) 메서드를 사용하여 정의할 수 있습니다:

~~~js
gantt.updateCollection("resourceOptions", [
    // resource objects
    { id: 1, text: "QA", parent: null },
    { id: 2, text: "Development", parent: null },
    { id: 3, text: "Sales", parent: null },
    { id: 4, text: "Other", parent: null },
    { id: 5, text: "Unassigned", parent: 4 },
    { id: 6, text: "John", parent: 1 },
    { id: 7, text: "Mike", parent: 2 },
    { id: 8, text: "Anna", parent: 2 },
    { id: 9, text: "Bill", parent: 3 },
    { id: 10, text: "Floe", parent: 3 }
]);
~~~



