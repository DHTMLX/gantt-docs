---
title: "리소스 관리"
sidebar_label: "리소스 관리"
---

# 리소스 관리

:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다.
:::

Gantt는 리소스 부하를 강조하기 위한 미리 정의된 리소스 뷰를 제공하고, 부하 균등화를 위한 리소스별 프로젝트 분해 방법,
작업 및 리소스별 작업 시간 캘린더를 제공합니다.

![resource_panel](/img/resource_panel.png)

:::note
Gantt 자체가 리소스 부하를 계산하지 않으며 즉시 사용할 수 있는 메서드가 있는 것도 아니지만, Gantt는 사용자가 원하는 동작을 구현하기 위한 공개 API를 제공합니다.
:::

## 리소스 뷰 패널 {#resourceviewpanel}

dhtmlxGantt는 리소스 부하를 표시하기 위한 두 가지 유형의 미리 정의된 레이아웃 뷰를 제공합니다: 리소스 부하 다이어그램과 리소스 히스토그램.

### 리소스 부하 다이어그램 {#resourceloaddiagram}

그리드(grid)와 타임라인(timeline)에 해당하는 뷰를 포함합니다: "resourceGrid"와 "resourceTimeline".

![resource_panel](/img/resource_panel.png)

:::info 참고
"resourceGrid"(작업이 아닌 리소스의 열을 표시하기 위한 뷰)와 "resourceTimeline" 뷰에는 별도의 [config](guides/layout-config.md#configs-and-templates-of-views)를 전달해야 하며, 패널의 리소스 할당 표시를 구성하려면 [templates](guides/layout-config.md#configs-and-templates-of-views)도 전달해야 합니다.
:::

~~~js
gantt.config.layout = {
    css: "gantt_container",
    rows: [
        {
            // layout for default Grid and Timeline
            cols: [
                { view: "grid", group: "grids", scrollY: "scrollVer" },
                { resizer: true, width: 1 },
                { view: "timeline", scrollX: "scrollHor", scrollY: "scrollVer" },
                { view: "scrollbar", id: "scrollVer", group: "vertical" }
            ],
            gravity: 2
        },
        { resizer: true, width: 1 },
        {
            // layout for Grid and Timeline of resource panel
            config: resourceConfig, // config for Grid and Timeline
            cols: [
                { view: "resourceGrid", group: "grids", width: 435,
                    scrollY: "resourceVScroll"
                },
                { resizer: true, width: 1 },
                { view: "resourceTimeline", scrollX: "scrollHor",
                    scrollY: "resourceVScroll"
                },
                { view: "scrollbar", id: "resourceVScroll", group: "vertical" }
            ],
            gravity: 1
        },
        { view: "scrollbar", id: "scrollHor" }
    ]
};
~~~


**관련 샘플**: [리소스 부하 다이어그램](https://docs.dhtmlx.com/gantt/samples/11_resources/04_resource_usage_diagram.html)

일단 초기화되면, *resourceGrid*는 기본 그리드 뷰와 동일한 방식으로 작동하되 읽기 전용입니다. *resourceTimeline*은 기본 타임라인의 스케일 구성을 상속받아 두 계층을 갖습니다:

- 배경 행: [task_row_class](api/template/task_row_class.md)와 [timeline_cell_class](api/template/timeline_cell_class.md)를 상속합니다. *resourceTimeline*의 템플릿은 레이아웃 수준에서 재정의될 수 있습니다.
- 리소스 계층: *resourceTimeline*에 특화된 계층으로, 리소스에 할당된 작업이 있는 셀에 블록을 표시합니다. 블록의 스타일과 내용은 [resource_cell_class](api/template/resource_cell_class.md) 및 [resource_cell_value](api/template/resource_cell_value.md) 템플릿으로 지정할 수 있습니다:

~~~js
gantt.templates.resource_cell_value = function (start_date, end_date, resource, tasks) {
    let result = 0;
    // iterate all tasks
    tasks.forEach(function (item) {
        const assignments = gantt.getResourceAssignments(resource.id, item.id);
        // add values from all assignments
        assignments.forEach(function (assignment) {
            const task = gantt.getTask(assignment.task_id);
            result += assignment.value * 1;
        });
    });

    if (result % 1) {
        result = Math.round(result * 10) / 10;
    }
    return "<div>" + result + "</div>";
};
~~~

이 예제는 셀의 각 작업에서 해당 리소스에 대해 찾은 모든 할당의 값을 합산합니다. `getResourceAssignments`는 셀의 날짜 범위로 제한되지 않으므로, 합계는 작업이 걸쳐 있는 셀들에 나누어진 값이 아니라 해당 작업에 대해 리소스에 할당된 전체 값을 반영합니다. 따라서 작업이 닿는 모든 셀에 동일한 합계가 표시됩니다.

아래와 같이 동일한 템플릿을 사용하여 숫자 값 대신 완전히 사용자 정의한 마크업을 렌더링할 수도 있습니다:

~~~js
gantt.templates.resource_cell_value = function (start_date, end_date, resource, tasks) {
    // random bar heights, replace with real values in a production template
    const capacity1 = `height: ${Math.round(Math.random(100) * 44)}px;`;
    const capacity2 = `height: ${Math.round(Math.random(100) * 44)}px;`;

    // half of the cell width so both bars fit side by side
    const barWidth = `width: ${gantt.getScale().col_width / 2}px;`;

    // two bars rendered inside the cell
    var html = `
        <div style="height:44px; display:flex; align-items: flex-end;">
        <div style="background: plum; ${capacity1} ${barWidth}"></div>
        <div style="background: orange; ${capacity2} ${barWidth}"></div>
        </div>
    `
    return html;
};
~~~

리소스 할당을 지원하지 않는 이전 버전의 Gantt를 사용하거나, 리소스 할당에 의존하지 않고 리소스 부하를 시각화하려는 경우에는 대신 다음 방법을 사용할 수 있습니다:

~~~js
// assume each task takes 8 hours
gantt.templates.resource_cell_value = (start_date, end_date, resource, tasks, assignments) => 
    `<div>${tasks.length * 8}h</div>`;
~~~

이 예제는 실제 할당 값을 읽는 대신, 작업당 8시간의 고정 작업량을 가정하여 셀의 작업 수만으로 리소스의 부하를 추정합니다.


**관련 샘플**: [리소스 다이어그램 템플릿](https://docs.dhtmlx.com/gantt/samples/11_resources/05_resource_usage_templates.html)


### 리소스 히스토그램 {#resource-histogram}

이 레이아웃 뷰 유형은 간트 차트의 리소스 부하를 표시하기 위해 그리드와 타임라인에 대해 "resourceGrid"와 "resourceHistogram" 뷰를 각각 제공합니다.

![리소스 히스토그램](/img/resource_histogram.png)

:::info 참고
"resourceGrid"(작업이 아닌 리소스의 열을 표시하기 위한 뷰)와 "resourceHistogram" 뷰에는 별도의 [config](guides/layout-config.md#configs-and-templates-of-views)를 전달해야 하며, 패널의 리소스 할당 표시를 구성하려면 [templates](guides/layout-config.md#configs-and-templates-of-views)도 전달해야 합니다.
:::


~~~js
gantt.config.layout = { 
    css: "gantt_container",
    rows: [
        {
            // layout for default Grid and Timeline
            gravity: 2,
            cols: [
                { view: "grid", group: "grids", scrollY: "scrollVer" },
                { resizer: true, width: 1 },
                { view: "timeline", scrollX: "scrollHor", scrollY: "scrollVer" },
                { view: "scrollbar", id: "scrollVer", group: "vertical" }
            ]
        },
        { resizer: true, width: 1, next: "resources" },
        {
            // layout for Grid and Timeline of resource panel
            gravity: 1,
            id: "resources",
            config: resourceConfig, // config for Grid and Timeline
            templates: resourceTemplates, // templates for Grid and Timeline
            cols: [
                { view: "resourceGrid", group: "grids", scrollY: "resourceVScroll" },
                { resizer: true, width: 1 },
                { 
                    view: "resourceHistogram", 
                    capacity: 24, 
                    scrollX: "scrollHor", 
                    scrollY: "resourceVScroll" 
                },
                { view: "scrollbar", id: "resourceVScroll", group: "vertical" }
            ]
        },
        { view: "scrollbar", id: "scrollHor" }
    ]
};
~~~


**관련 샘플**: [리소스 히스토그램](https://docs.dhtmlx.com/gantt/samples/11_resources/09_resource_histogram.html)


리소스 부하 다이어그램과 마찬가지로, *resourceGrid*는 기본 그리드 뷰와 동일하게 작동하되 읽기 전용입니다. *resourceHistogram*에는 다음과 같은 추가 템플릿이 있습니다:

- *histogram_cell_class* - 리소스 패널의 셀에 적용되는 CSS 클래스

~~~js
gantt.templates.histogram_cell_class = function (start_date, end_date, resource, tasks) {
    // total hours assigned to the resource within this cell
    let result = 0;
    tasks.forEach(function (item) {
        const assignments = gantt.getResourceAssignments(resource.id, item.id);
        assignments.forEach(function (assignment) {
            result += assignment.value * 1;
        });
    });

    return result > 8 ? "column_overload" : "";
};
~~~

사용 중인 Gantt 버전이 리소스 할당을 지원하지 않거나 리소스 할당에 의존하고 싶지 않다면, 대신 다음과 같은 더 간단한 템플릿을 사용할 수 있습니다:

~~~js
// assume each task takes 8 hours per day
gantt.templates.histogram_cell_class = (start_date, end_date, resource, tasks, assignments) =>
    tasks.length * 8 > 8 ? "column_overload" : "";
~~~

이 변형은 실제 할당 값을 사용하는 대신, 각 작업이 하루에 8시간 걸린다고 가정하여 작업 수만으로 동일한 과부하 상태를 추정합니다.

- *histogram_cell_label* - 셀 내부의 레이블

~~~js
gantt.templates.histogram_cell_label =
    function (start_date, end_date, resource, tasks, assignments) {
        // total hours assigned to the resource within this cell
        const hours = assignments.reduce((sum, assignment) => sum + assignment.value * 1, 0);
        return `${hours}h`;
    };
~~~

리소스 할당을 지원하지 않는 이전 버전의 Gantt를 실행 중이거나 더 간단한 계산을 원한다면, 대신 다음 방법을 사용하세요:

~~~js
// assume each task takes 8 hours
gantt.templates.histogram_cell_label = (start_date, end_date, resource, tasks, assignments) => tasks.length * 8;
~~~

이 방법은 실제 할당 값을 가져오는 대신, 각 작업을 8시간 블록으로 간주하여 작업 수만으로 레이블을 계산합니다.

- *histogram_cell_allocated* - 히스토그램에서 채워진 영역의 높이. 값은 0에서 *maxCapacity* 사이로 설정할 수 있습니다.

~~~js
gantt.templates.histogram_cell_allocated =
    function (start_date, end_date, resource, tasks, assignments) {
        // height of the filled area matches the resource's total assigned hours for the cell
        return assignments.reduce((sum, assignment) => sum + assignment.value * 1, 0);
    };
~~~

사용 중인 Gantt 버전이 너무 오래되어 리소스 할당을 지원하지 않거나 리소스 할당에 의존하고 싶지 않다면, 채워지는 높이를 다음과 같이 근사할 수도 있습니다:

~~~js
// assume each task takes 8 hours
gantt.templates.histogram_cell_allocated = (start_date, end_date, resource, tasks, assignments) => tasks.length * 8;
~~~

이 대안은 리소스에 실제로 무엇이 할당되어 있는지와 관계없이 모든 작업을 8시간 블록으로 간주하여, 순전히 작업 수만으로 채워진 영역의 크기를 정합니다.

- *histogram_cell_capacity* - 리소스의 가용 용량을 나타내는 선의 높이. 값은 -1에서 *maxCapacity* 사이로 설정할 수 있습니다. 0 미만의 값은 선을 렌더링하지 않습니다.

~~~js
gantt.templates.histogram_cell_capacity = (start_date, end_date, resource, tasks, assignments) => 24;
~~~

**maxCapacity가 무엇인지**

히스토그램의 각 행이 막대 차트라고 간주하면, maxCapacity는 이 차트의 Y축 스케일의 높이입니다. 아래 그림에서 maxCapacity = 24입니다:


![maxCapacity](/img/maxcapacity.png)

따라서 *histogram_cell_allocated* 또는 *histogram_cell_capacity* 템플릿을 24라는 값으로 설정하면, 이는 행의 가장 높은 지점을 의미합니다.

기본적으로 **maxCapacity**는 모든 리소스에 대해 24입니다. 즉, *histogram_cell_capacity* 템플릿에서 24보다 큰 값을 반환하면 숫자는 올바르게 계산되지만, 리소스 패널 셀의 면적이 예상대로 채워지지 않을 수 있습니다.

![filled_capacity](/img/filled_capacity.png)

다만, 전체 히스토그램에 대해 한 번에, 그리고 리소스별로 따로 **maxCapacity**를 구성할 수 있는 기능이 있습니다. 아래 예를 확인해 보세요:

**관련 샘플**: [maxCapacity 구성](https://snippet.dhtmlx.com/glnqcsgq)

**maxCapacity**는 다음과 같이 히스토그램 수준에서 정의하거나:

~~~js
{ view: "resourceHistogram", capacity: 24, scrollX: "scrollHor", scrollY: "resourceVScroll" }
~~~

또는 리소스별로 개별 정의할 수 있습니다:

~~~js
resourcesStore.parse([
    { id: 1, text: "John", capacity: 8 },
    { id: 2, text: "Mike", capacity: 4 },
    { id: 3, text: "Anna", capacity: 8 },
    { id: 4, text: "Bill", capacity: 8 },
    { id: 5, text: "Floe", capacity: 8 }
]);
~~~

:::note
리소스 수준에서 정의된 용량은 주어진 리소스에 대한 히스토그램의 글로벌 용량을 재정의합니다.
:::

## 리소스 뷰 패널 사용하기 {#working-with-resource-view-panel}

기본적으로 두 뷰("resourceGrid"와 "resourceTimeline" 또는 "resourceGrid"와 "resourceHistogram") 모두
[gantt.config.resource_store](api/config/resource_store.md) 구성 옵션에 지정된 이름의 데이터 저장소에 바인딩됩니다.

### 데이터 저장소 자동 생성 {#auto-creation-of-data-store}

v8.0부터 리소스용 데이터 저장소는 간트 초기화 중 자동으로 생성되며, "onGanttReady"가 호출되는 시점에는 사용할 수 있게 됩니다. 간트가 생성한 데이터 저장소를 사용하려면 [gantt.getDatastore](api/method/getdatastore.md) 메서드를 적용합니다.

리소스 저장소에 추가 구성을 제공해야 하는 경우, 새로운 [gantt.config.resources](api/config/resources.md) 옵션을 사용할 수 있습니다:

~~~js
gantt.config.resources = {
    resource_store: {
        type: "treeDataStore",
        fetchTasks: true,
        initItem: item => {
            item.parent = item.parent || gantt.config.root_id;
            item[gantt.config.resource_property] = item.parent;
            item.open = true;
            return item;
        }
    }
};
~~~

**resource_store**에 전달된 설정은 간트가 기본 리소스 데이터 저장소를 생성하는 데 사용됩니다. 이미 코드에서 리소스 데이터 저장소를 생성한 경우, 간트는 대신 해당 저장소를 사용합니다.

리소스를 로드하려면, [여기](guides/resource-management.md#loading-resources-and-resource-assignments)에 설명된 대로 **gantt.parse()**/**gantt.load()** 메서드로 리소스를 전달하거나, 데이터 저장소에 접근하여 **datastore.parse()** 메서드로 채울 수 있습니다:

~~~js
gantt.attachEvent("onGanttReady", () => {
    const store = gantt.getDatastore(gantt.config.resource_store);
    store.parse([
        { id: 6, text: "John" },
        { id: 7, text: "Mike" },
        { id: 8, text: "Anna" },
        { id: 9, text: "Bill" }
    ]);
});
~~~

라이트박스의 리소스 컨트롤은 자동으로 리소스 목록에 연결됩니다:

~~~js
gantt.config.lightbox = {
    sections: [
        ...,
        { name: "resource_selector", label: "Resources", type: "resource_selector", map_to: "auto" } 
    ]
};
~~~


### 데이터 저장소 수동 생성 {#manual-creation-of-data-store}

데이터 저장소를 수동으로 초기화하는 것도 가능합니다. [createDatastore](api/method/createdatastore.md) 메서드를 사용합니다:

~~~js
const resourcesStore = gantt.createDatastore({
    name: gantt.config.resource_store,
    // 계층적 리소스가 있는 경우 treeDatastore를 사용
    // 할당을 사용하지 않거나 모든 것을 직접 렌더링하는 플랫 구조인 경우는 "type"을 생략
    type: "treeDatastore",
    initItem: item => {
        item.parent = item.parent || gantt.config.root_id;
        item[gantt.config.resource_property] = item.parent;
        item.open = true;
        return item;
    }
});
~~~

데이터 저장소를 채우려면 **datastore.parse** 메서드를 사용합니다:

~~~js
resourcesStore.parse([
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

라이트박스에서 리소스를 사용하려면, 데이터 저장소의 onParse 이벤트에서 [serverList](api/method/serverlist.md) 메서드를 통해 처리하는 것이 좋습니다:

~~~js
resourcesStore.attachEvent("onParse", () => {
    const people = [];
    resourcesStore.eachItem(res => {
        if (!resourcesStore.hasChild(res.id)) {
            const copy = gantt.copy(res);
            copy.key = res.id;
            copy.label = res.text;
            people.push(copy);
        }
    });
    gantt.updateCollection("resourceOptions", people);
});
~~~

### 리소스 패널 확장 {#expanding-resources-panel}

특정 리소스에 할당된 모든 작업을 표시하도록 리소스 패널을 확장하려면 데이터 저장소 초기화 시 **fetchTasks** 속성을 활성화하면 됩니다:

![확장된 리소스 패널](/img/expanded_resource_panel.png)

~~~js
gantt.config.resources = {
    resource_store: {
        type: "treeDataStore",
        fetchTasks: true, /*!*/
        initItem: item => {
            item.parent = item.parent || gantt.config.root_id;
            item[gantt.config.resource_property] = item.parent;
            item.open = !item.parent;
            return item;
        }
    }
};
~~~

또는

~~~js
gantt.$resourcesStore = gantt.createDatastore({
    name: gantt.config.resource_store,
    type: "treeDatastore",
    fetchTasks: true, /*!*/
    initItem: item => {
        item.parent = item.parent || gantt.config.root_id;
        item[gantt.config.resource_property] = item.parent;
        item.open = !item.parent;
        return item;
    }
});
~~~


**관련 샘플**: [리소스 패널에 할당된 모든 작업 표시](https://docs.dhtmlx.com/gantt/samples/11_resources/11_resource_histogram_display_tasks.html)


**fetchTasks** 속성을 *true*로 설정하면, Gantt는 리소스 뷰 패널에서 특정 리소스에 할당된 모든 작업을 렌더링합니다. 이 기능은 리소스 다이어그램과 리소스 히스토그램 레이아웃 유형 모두에서 작동합니다.

리소스에 할당된 모든 작업을 얻기 위한 축약 방법이 있습니다 - [getResourceAssignments](api/method/getresourceassignments.md).

~~~js
gantt.getResourceAssignments("6");
~~~

## 리소스 할당하기 {#assigningresources}

### 작업에 리소스 연결하기 {#connecting-resources-to-tasks}

[노력 기반 계산](guides/effort-driven-tasks.md)이 활성화된 경우, 할당의 `value`는 설정된 작업 단위(기본값은 시간/일)로 표현된 온전한 근무일 1일당 할당량입니다.

리소스 관계는 [resource_property](api/config/resource_property.md) 구성 옵션으로 정의됩니다:

~~~js
gantt.config.resource_property = "user_id";
// task.user_id <-> resource.id
~~~

리소스는 다음 방법 중 하나로 작업 객체의 속성을 통해 작업에 연결할 수 있습니다:

- 하나의 작업에 하나의 리소스 할당

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2018", duration: 8, progress: 0.6, 
    user_id: 5 // 5 is the id of the resource 
}
~~~

- 하나의 작업에 여러 리소스 할당

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2018", duration: 8, progress: 0.6, 
    users: [2, 3] // 2 and 3 are the ids of resources
}
~~~

이 형식은 [사용자 정의 다중 선택 컨트롤](guides/custom-editor.md#customthirdpartyeditor)과 함께 사용할 수 있습니다. 

- 여러 리소스를 할당하고 수량 지정

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [{resource_id: 2, value: 8}, {resource_id: 3, value: 4}]
}
~~~

리소스는 Task #1에 다음과 같이 할당됩니다: id="2"인 리소스의 수량은 8단위, id="3"인 리소스의 수량은 4단위입니다.
이 형식은 라이트박스의 [리소스 컨트롤](guides/resources.md) 및 [리소스 할당 컨트롤](guides/resource-assignments.md)에서 지원됩니다.

v8.0부터 리소스 할당을 별도의 목록으로 로드할 수 있으며, 간트가 작업에 자동으로 연결합니다:

~~~js
gantt.parse({
    tasks: [...],
    links: [...],
    resources: [...],
    assignments: [{id: 1, resource_id: 2, task_id: 5, value: 8}, ...]
});
~~~

데이터 형식에 관한 자세한 내용은 [여기](guides/resource-management.md#loading-resources-and-resource-assignments)를 참조하세요.

서버로 데이터를 보낼 때, DataProcessor는 설명된 속성의 값을 JSON으로 직렬화합니다. 서버에서 이러한 레코드를 쉽게 처리하려면 ["REST_JSON"](guides/server-side.md#restjson) 데이터프로세서 모드를 사용하세요.

경우에 따라 리소스 할당의 변경 내용을 작업 객체와 별도로 저장하고 싶을 수 있습니다. 이 경우 다음 구성을 활성화할 수 있습니다:

~~~js
gantt.config.resources = {
    dataprocessor_assignments: true,
    dataprocessor_resources: true,
};
~~~

자세한 내용은 [별도의 문서](guides/server-side.md#resources_crud)를 참조하세요.


### 리소스 할당의 시간 설정 {#resourceassignmenttime}

기본적으로 리소스는 작업의 전체 기간 동안 할당된 것으로 간주됩니다.

[일시 중지된 작업](guides/resource-leveling.md#assignments-and-resource-load)에서는 할당의 지연과 고정 기간이 일시 중지를 건너뛰고 작업 시간으로 계산됩니다. 비활성 작업은 리소스 부하 계산에서 제외됩니다. [비활성 작업과 링크](guides/inactive-tasks-links.md#how-gantt-determines-activity)를 참조하십시오.

v7.1부터는 리소스 할당 객체가 추가적인 선택적 매개변수를 받아 작업 내에서의 할당 날짜를 지정할 수 있습니다. 

추가 속성은 다음과 같습니다:

- **id** - (*string|number*) 할당의 아이디
- **start_date** - (*Date|string*) 할당이 시작되도록 예정된 날짜
- **end_date** - (*Date|string*) 할당이 완료될 예정인 날짜
- **delay** - (*number*) 할당 시작일과 작업 시작일의 차이
- **duration** - (*number*) 할당의 지속 시간
- **mode** - (*string*) 리소스 할당 시간의 계산 모드: "default"|"fixedDates"|"fixedDuration"

~~~js {8,13-15,20-22}
{
    id: 5, text: "Interior office", type: "task", start_date: "03-04-2025 00:00",
    duration: 7, parent: "2", progress: 0.6, priority: 1,
    users: [
        {
            resource_id: "3",
            value: 8,
            delay: 1 
        },
        {
            resource_id: "6",
            value: 3,
            start_date: "03-04-2025 00:00", 
            end_date: "05-04-2025 00:00", 
            mode: "fixedDates" 
        },
        {
            resource_id: "7",
            value: 3,
            delay: 1, 
            duration: 2, 
            mode: "fixedDuration" 
        }
    ]
}
~~~


**관련 샘플**: [특정 날짜에 리소스 값 할당](https://docs.dhtmlx.com/gantt/samples/11_resources/13_resource_assignments_for_days.html)


1. 리소스 할당의 *시작 및 종료 날짜*는 리소스 히스토그램 및 다이어그램에 반영됩니다.

2. 선택적 *id* 속성은 리소스 할당 객체에 추가될 수 있습니다:

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [{
        id: 5, 
        resource_id: 2,
        value: 8, 
        delay: 1
    }]
}
~~~

할당 객체는 간트 API를 통해 이 ID로 접근할 수 있습니다:

~~~js
const assignment = gantt.getDatastore("resourceAssignments").getItem(5);
~~~

:::info 참고
["resourceAssignments"](api/config/resource_assignment_store.md) 데이터스토어는 [process_resource_assignments](api/config/process_resource_assignments.md) 구성이 활성화될 때만 사용할 수 있습니다.
:::


3. 나머지 속성의 동작은 **mode** 속성의 값에 의해 정의됩니다:

- **_"default" 모드_**

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [
        { resource_id: 2, value: 8, delay: 1},
        { resource_id: 3, value: 6},
    ]
}
~~~

*mode*가 명시되지 않았거나 "default" 값으로 설정되면, 할당의 *start_date*와 *end_date*는 작업의 날짜에서 계산됩니다. 기본적으로 할당의 시작일은 작업의 시작일과 일치합니다. 끝 날짜에도 동일한 방식이 적용됩니다.

*delay* 속성은 <a href="https://support.microsoft.com/en-us/office/assignment-delay-fields-427ac799-225c-4e10-9dcb-f58e524c8173">MS Project</a>의 *Delay* 속성과 유사하게 작동합니다. 

지연이 지정되면 할당의 *start_date*는 다음과 같이 계산됩니다: 

`gantt.calculateEndDate({start_date:task.start_date, duration:assignment.delay, task:task})`.

리소스 할당은 작업 시작 시점에서 지정된 지연만큼 늦게 시작하고, 끝 날짜는 작업의 종료 날짜와 일치합니다.


작업 객체가 업데이트될 때마다, 할당의 시작/종료 날짜도 그에 따라 업데이트됩니다.

- **_"fixedDuration" 모드_**

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [
        { resource_id: 2, value: 8, duration: 1, delay: 0, mode: "fixedDuration" },
        { resource_id: 2, value: 2, duration: 1, delay: 1, mode: "fixedDuration" },
        { resource_id: 2, value: 3, delay: 2, mode: "default" }
    ]
}
~~~

할당의 *start_date*는 *"default"* 모드에서와 같은 방식으로 계산됩니다.

*end_date*는 더 이상 작업의 종료일과 연결되지 않습니다. 대신 다음과 같이 계산됩니다:

 `gantt.calculateEndDate({start_date:assignment.start_date, duration:assignment.delay, task:task})`.

작업 객체가 업데이트될 때마다 할당의 날짜가 재계산되며, 할당의 지속 시간은 변경되지 않습니다.

- **_"fixedDates" 모드_**

~~~js
{
    id: 1, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6,
    users: [{
        resource_id: 2, value: 8,
        start_date: "03-04-2025", end_date: "11-04-2025", mode: "fixedDates"
    }]
}
~~~

이 모드에서는 리소스 할당의 날짜가 데이터에 명시된 값과 정확히 같으며 작업이 수정될 때 변경되지 않습니다.

*delay* 필드는 *"fixedDates"* 모드가 사용될 때 할당 날짜에 영향을 주지 않습니다.


다음은 각 모드에서 할당 날짜가 계산되는 방식을 간단히 요약한 것입니다:

- default

  - assignment.start_date = task.start_date + assignment.delay
  - assignment.end_date = task.end_date

- fixedDuration

  - assignment.start_date = task.start_date + assignment.delay
  - assignment.end_date = assignment.start_date + assignment.duration

- fixedDates

  - assignment.start_date = assignment.start_date
  - assignment.end_date = assignment.end_date


### 리소스가 할당된 작업 가져오기 {#getting-tasks-a-resource-is-assigned-to} 

리소스에 할당된 모든 작업을 얻기 위한 축약 방법이 있습니다 - [getResourceAssignments](api/method/getresourceassignments.md).

~~~js
gantt.getResourceAssignments("6"); 
~~~

이 메서드는 리소스의 ID를 매개변수로 받아 해당 리소스에 할당된 작업들의 객체 배열을 반환합니다:

~~~js
[ 
    { task_id: 5, resource_id: "6", value: 5, delay: 0, duration: 7, 
        start_date: "03-04-2025 00:00", end_date: "12-04-2025 00:00", 
        id: 1617258553240, mode: "default" },
    { task_id: 18, resource_id: "6", value: 2, delay: 0, duration: 2, 
        start_date: "05-04-2025 00:00", end_date: "09-04-2025 00:00", 
        id: 1617258553250, mode: "default" },
    { task_id: 19, resource_id: "6", value: 3, delay: 0, duration: 4, 
        start_date: "09-04-2025 00:00", end_date: "13-04-2025 00:00", 
        id: 1617258553251, mode: "default" },
    { task_id: 21, resource_id: "6", value: 5, delay: 0, duration: 4, 
        start_date: "03-04-2025 00:00", end_date: "09-04-2025 00:00", 
        id: 1617258553254, mode: "default" }
]
~~~

각 객체는 다음 속성들을 포함합니다:

- *task_id* - 작업의 ID
- *resource_id* - 리소스의 ID
- *value* - 작업에 할당된 리소스의 수량
- *delay* - 할당 시작일과 작업 시작일의 차이
- *duration* - 할당의 지속 시간
- *start_date* - 할당이 시작될 예정인 날짜
- *end_date* - 할당이 완료될 예정인 날짜
- *id* - 할당의 ID
- *mode* - 리소스 할당 시간의 계산 모드: "default"|"fixedDates"|"fixedDuration"


### 작업의 리소스 할당 가져오기 {#getting-resource-assignments-of-a-task}

특정 작업의 파싱된 리소스 할당 정보를 얻으려면 [getTaskAssignments](api/method/gettaskassignments.md) 메서드를 사용합니다:

~~~js
gantt.getTaskAssignments(5);
~~~

이 메서드는 작업의 ID를 매개변수로 받아 해당 작업의 리소스 할당 정보를 담은 객체 배열을 반환합니다:

~~~js
[
    { task_id: 5, id: 1617254693938, delay: 0, duration: 2, 
        start_date: "03-04-2025 00:00", end_date: "05-04-2025 00:00", 
        mode: "fixedDuration", resource_id: 6, value: 3 },
    { task_id: 5, id: 1617254693946, delay: 3, duration: 1, 
        start_date: "06-04-2025 00:00", end_date: "07-04-2025 00:00", 
        mode: "fixedDuration", resource_id: 6, value: 6 }
]
~~~

반환 객체는 [getResourceAssignments](api/method/getresourceassignments.md) 메서드의 반환 객체와 동일한 속성 목록을 포함합니다.

### 라이트박스를 통한 연결 설정 {#setting-connection-via-lightbox}

리소스는 빌트인 라이트박스를 사용하여 작업 객체의 어떤 속성에도 할당될 수 있습니다.

~~~js
gantt.serverList("people", [
    { key: 1, label: "John" },
    { key: 2, label: "Mike" },
    { key: 3, label: "Anna" },
    { key: 4, label: "Bill" },
    { key: 7, label: "Floe" }
]);

gantt.locale.labels.section_owner = "Owner";

gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "owner", map_to: "owner_id", type: "select",
        options: gantt.serverList("people") },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

라이트박스의 리소스 컨트롤을 구성하는 방법은 [리소스 컨트롤](guides/resources.md) 및 [리소스 할당 컨트롤](guides/resource-assignments.md) 문서를 참조하세요.

### 컬렉션 로드 {#loading-collections}

서버 목록으로 지정된 컬렉션은 간트가 초기화된 후 동적으로 로드 및 업데이트될 수 있습니다:

~~~js
// init lightbox with an empty collection 
gantt.locale.labels.section_owner = "Owner";

gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "owner", map_to: "owner_id", type: "select",
        options: gantt.serverList("people") },
    { name: "time", type: "duration", map_to: "auto" }
];

// 옵션이 로드된 후 
gantt.updateCollection("people", [
    { key: 1, label: "John" },
    { key: 2, label: "Mike" },
    { key: 3, label: "Anna" },
    { key: 4, label: "Bill" },
    { key: 7, label: "Floe" }
]);
~~~

![resource_management](/img/resource_management.png)


**관련 샘플**: [Assigning owners to tasks](https://docs.dhtmlx.com/gantt/samples/11_resources/01_assigning_resources.html)


*serverList* 컬렉션을 통해 리소스를 정의하면 [나머지 데이터와 함께 로드](guides/supported-data-formats.md#jsonwithcollections)할 수 있으며, 그렇지 않으면 수동으로 로드해야 합니다.

라이트박스의 리소스 컨트롤 구성 방법에 대한 자세한 내용은 [리소스 컨트롤](guides/resources.md) 및 [리소스 할당 컨트롤](guides/resource-assignments.md) 문서를 참조하세요.

## 리소스 및 리소스 할당 로드 {#loading-resources-and-resource-assignments}

v8.0부터 리소스와 리소스 할당은 [gantt.parse()](api/method/parse.md) 또는 [gantt.load()](api/method/load.md) 메서드를 사용하여 간트에 로드할 수 있습니다:

~~~js
gantt.parse({
    tasks: [
        ...,
        {
            id: 5,
            text: "Interior office",
            type: "task",
            start_date: "03-04-2025 00:00",
            duration: 7,
            parent: "2",
            owner: [
                {
                    resource_id: "6",
                    value: 3,
                    start_date: "03-04-2025 00:00",
                    end_date: "05-04-2025 00:00",
                }
            ]
        },
        ...
    ],
    links: [],
    resources: [
        { id: 6, text: "John", unit: "hours/day" },
        { id: 7, text: "Mike", unit: "hours/day" },
        { id: 8, text: "Anna", unit: "hours/day" },
        { id: 9, text: "Bill", unit: "hours/day" },
        { id: 10, text: "Floe", unit: "hours/day" }
    ]
});
~~~

리소스 할당은 작업과는 별도로 메서드에 전달될 수 있습니다:

~~~js
gantt.parse({
    tasks: [
        ...,
        {
            id: 5,
            text: "Interior office",
            type: "task",
            start_date: "03-04-2025 00:00",
            duration: 7,
            parent: "2",
            priority: 1
        },
        ...
    ],
    links: [],
    assignments: [
        {
            id: 1,
            task_id: 5,
            resource_id: 6,
            value: 3,
            start_date: "03-04-2025 00:00",
            end_date: "05-04-2025 00:00"
        }
    ],
    resources: [
        { id: 6, text: "John", unit: "hours/day" },
        { id: 7, text: "Mike", unit: "hours/day" },
        { id: 8, text: "Anna", unit: "hours/day" },
        { id: 9, text: "Bill", unit: "hours/day" },
        { id: 10, text: "Floe", unit: "hours/day" }
    ]
});
~~~

## 리소스 할당 관리 {#managingresourceassignments}

### 리소스 할당 파싱 {#parsing-resource-assignments}

v7.1부터 [리소스 할당](guides/resource-management.md#resourceassignmenttime)은 데이터 저장소의 객체처럼 다룰 수 있습니다. 

새로운 [process_resource_assignments](api/config/process_resource_assignments.md) 속성을 사용하면 작업의 [gantt.config.resource_property](api/config/resource_property.md) 값을 내부 리소스 할당 객체로 파싱할 수 있습니다.
그 결과 데이터 저장소 객체를 통해 리소스 할당을 조작할 수 있습니다. 예를 들어 필요한 할당 객체를 얻거나 업데이트할 수 있습니다.

**참고**: 리소스 다이어그램과 히스토그램을 구성할 때 [리소스의 원하는 기간과 시간을 지정](guides/resource-management.md#resourceassignmenttime)하려면 이 기능이 필요합니다.

이 과정은 눈에 띄는 성능 오버헤드를 일으킬 수 있으며 큰 프로젝트는 더 느리게 작동하기 시작할 수 있습니다.
따라서 할당의 시간이나 지속 시간을 설정할 필요가 없다면, 다음 구성을 사용해 리소스 할당의 파싱을 비활성화할 수 있습니다:

~~~js
gantt.config.process_resource_assignments = false;
~~~

구성이 비활성화되면 `gantt.getDatastore("resourceAssignments")` 데이터스토어가 사용 가능하지 않으며, 할당 객체는 동적 속성을 가지지 않습니다. 리소스 다이어그램과 히스토그램은 리소스가 작업의 전체 기간 동안 할당된 것으로 간주합니다.

### 리소스 할당 업데이트 {#updating-resource-assignments}

리소스 할당은 자동으로 생성되는 [데이터 저장소](api/config/resource_assignment_store.md)에 저장됩니다. 

기본적으로 할당 저장소의 내용은 작업 객체에서 채워집니다. 즉, 작업 객체의 리소스 속성(예: task.users)을 수정하면, 변경 내용이 데이터 저장소에 자동으로 반영됩니다.

~~~js
task[gantt.config.resource_property] = [
    {
        resource_id: "6",
        value: 3,
        start_date: "03-04-2025 00:00",
        end_date: "05-04-2025 00:00",
    }
];

gantt.updateTask(taskId);
~~~

하지만 반대 방향으로 할당 데이터를 갱신해야 할 수도 있습니다. 즉, 데이터스토어 API를 통해 리소스 할당을 수정한 후 변경 내용을 작업 객체에 적용해야 할 수 있습니다. 이 경우 [gantt.updateTaskAssignments()](api/method/updatetaskassignments.md) 메서드를 호출하여 작업 객체의 리소스 속성을 데이터스토어의 값으로 업데이트해야 합니다:

~~~js
const assignmentStore = gantt.getDatastore(gantt.config.resource_assignment_store);

assignmentStore.addItem({
    resource_id: 5,
    task_id: 2,
    value: 4
});

assignmentStore.removeItem(assignment.id);
assignmentStore.updateItem(assignment.id);

// 저장소에서 할당이 업데이트된 후, 작업 객체에 변경 내용을 반영하려면 
// updateTaskAssignments를 호출해야 합니다:
gantt.updateTaskAssignments(taskId);
~~~

### 작업 드래그 중 리소스 할당 다시 렌더링 {#re-rendering-resource-assignments-during-task-drag}

작업을 드래그하는 동안 리소스 패널은 다시 렌더링되지만 리소스 할당은 변경되지 않습니다. 작업 드래그의 영향을 받는 
리소스 패널의 셀(기본적으로 작업 날짜 내부의 셀)만 다시 렌더링됩니다. 

모든 셀의 리소스 할당을 업데이트하려면 [process_resource_assignments](api/config/process_resource_assignments.md) 구성을 비활성화하거나, 아래 예제처럼 작업의 모든 리소스 할당을 수동으로 업데이트해야 합니다: 

~~~js
gantt.attachEvent("onTaskDrag", (id, mode, task, original) => {
    const assignments = gantt.getTaskAssignments(id);
    assignments.forEach(assignment => {
        if (assignment.mode === "default") {
            assignment.start_date = task.start_date;
            assignment.end_date = task.end_date;
        }
    });
});
~~~

## 작업 리소스 표시 {#showing-task-resource}

리소스 이름은 작업 설명의 일부 또는 그리드 셀 중 하나의 레이블로 표시될 수 있습니다.
Gantt는 서버 목록에서 특정 ID를 가진 항목을 얻기 위한 기본 제공 메서드가 없으므로, 이를 위한 작은 도우미를 구현해야 합니다:

~~~js
const byId = (list, id) => {
    const item = list.find(item => item.key === id);
    return item ? item.label || "" : "";
};
~~~

이후 템플릿에서 리소스 이름을 사용할 수 있습니다:

~~~js
gantt.config.columns = [
    { name: "owner", width: 80, align: "center",
        template: (item) => byId(gantt.serverList('people'), item.owner_id) },
    { name: "text", label: "Task name", tree: true, width: '*' },
    { name: "add", width: 40 }
];

gantt.templates.rightside_text =
    (start, end, task) => byId(gantt.serverList('people'), task.owner_id);
~~~


**관련 샘플**: [Assigning owners to tasks](https://docs.dhtmlx.com/gantt/samples/11_resources/01_assigning_resources.html)


## 편집 가능한 리소스 다이어그램 {#editable-resource-diagram}

리소스 다이어그램에서 리소스 할당을 편집 가능하도록 만들려면 다음 구성을 사용할 수 있습니다:

~~~js
gantt.config.resources = {
    editable_resource_diagram: true
};
~~~


**관련 샘플**: [특정 날짜에 리소스 값 할당](https://docs.dhtmlx.com/gantt/samples/11_resources/13_resource_assignments_for_days.html)


**editable_resource_diagram** 속성이 활성화되면 간트는 리소스 할당을 간트에서 편집할 수 있도록 [gantt.templates.resource_cell_value](api/template/resource_cell_value.md) 및 [gantt.templates.resource_cell_class](api/template/resource_cell_class.md) 템플릿을 자동으로 할당합니다.

이 템플릿에 사용자 정의 함수를 할당하면, 간트는 사용자가 정의한 템플릿을 사용합니다.

템플릿의 기본 구현은 **gantt.ext.resources** 객체에서 사용할 수 있습니다.

~~~js
gantt.templates.resource_cell_value = gantt.ext.resources.editableResourceCellTemplate;
gantt.templates.resource_cell_class = gantt.ext.resources.editableResourceCellClass;
~~~

일반적으로는 편집 가능한 다이어그램에 대해 이러한 템플릿을 수동으로 할당할 필요가 없으며, Gantt가 처리하게 되어 있습니다.

다음 예제에는 편집 가능한 셀을 가진 템플릿이 제공됩니다. 필요에 따라 이를 커스터마이즈할 수 있습니다:

**관련 샘플**: [사용자 정의 가능한 리소스 다이어그램 템플릿](https://snippet.dhtmlx.com/libwuna4?tag="gantt")

## 리소스의 사용자 정의 스타일링 {#custom-styling-of-resources}

색상을 지정하려면 보통 다음 템플릿이 필요합니다:

- [gantt.templates.grid_row_class](api/template/grid_row_class.md) - 왼쪽 그리드의 행 CSS
- [gantt.templates.task_row_class](api/template/task_row_class.md) - 타임라인의 배경 행([smart_rendering](api/config/smart_rendering.md)이 활성화된 경우 호출되지 않음)
- [gantt.templates.task_class](api/template/task_class.md) - 작업 막대 요소의 CSS 클래스


상황에 따라 다음 중 하나를 선택할 수 있습니다: 

- [각 리소스에 대한 미리 정의된 클래스](guides/colouring-tasks.md#redefiningthetaskstemplate) 사용하기
- 또는 리소스와 함께 배경 및 텍스트 색상 설정 등의 스타일을 로드하기. 이 경우 [페이지에서 동적으로 CSS를 생성](guides/colouring-tasks.md#loadingcolorswithdata)해야 합니다


**관련 샘플**: [Assigning owners to tasks](https://docs.dhtmlx.com/gantt/samples/11_resources/01_assigning_resources.html)


## 리소스 캘린더 {#resource-calendars}

Gantt는 사용자 지정 작업 시간 캘린더 기능을 지원합니다. 작업 시간 캘린더는 특정 리소스와 연결할 수 있습니다.

![resource_calendars](/img/resource_calendars.png)

캘린더는 속성 값을 통해 일대일 관계로 작업에 매핑됩니다:

~~~js
// 자원 값은 `task.resource_id` 속성에서 가져옵니다
gantt.config.resource_property = "resource_id";

gantt.config.resource_calendars = {
    "resource1" : "calendarId1",
    "resource2" : "calendarId2",
    "resource3" : "calendarId3"
};
~~~

어떤 속성이든 사용하여 리소스에 캘린더를 할당할 수 있습니다. 리소스 속성이 동적으로 변경되면 간트가 새로운 캘린더를 사용해 작업 시간을 자동으로 재계산합니다.


**관련 샘플**: [리소스 캘린더](https://docs.dhtmlx.com/gantt/samples/11_resources/02_resource_calendars.html)


하나의 작업에 여러 리소스를 할당할 수 있는 경우, Gantt는 할당된 모든 리소스를 위한 [공통 캘린더를 자동으로 생성](api/config/dynamic_resource_calendars.md)할 수 있습니다.

[관련 문서에서 자세한 정보를 확인](guides/working-time.md#assigningcalendartoresource)할 수 있습니다.


## 리소스 부하 균형 조정 {#balancingresourceload}

과부하를 줄이는 평준화된 일정을 계산하려면 [리소스 평준화를 지원하는 스케줄링 제공자](guides/planning-engine.md#resource-scheduling)를 사용하십시오. 결과로 생성되는 지연과 일시 중지를 Gantt가 저장하고 표시하는 방식은 [리소스 평준화와 일시 중지된 작업](guides/resource-leveling.md)을 참조하십시오.

[그룹화 확장 기능](guides/extensions-list.md#grouping)을 사용하면 **resource** 속성을 기준으로 전체 프로젝트를 분해할 수 있습니다. 

![resource_break_down](/img/resource_break_down.png)

이 기능은 캘린더에서의 리소스 부하를 균형 있게 맞추는 데 사용할 수 있습니다.


**관련 샘플**: [리소스별 분해](https://docs.dhtmlx.com/gantt/samples/11_resources/03_break_down_by_resource.html)


작업 그룹화에 대한 자세한 내용은 [관련 문서](guides/grouping.md)를 참조하십시오. 

### 여러 리소스별 작업 그룹화 {#grouping-tasks-by-multiple-resources} 

작업에 여러 리소스가 할당된 경우, 작업은 할당된 리소스별로 그룹화됩니다. 이는 두 명의 사람에게 할당된 작업이 각자에 대해 중복되어 렌더링되지 않는다는 것을 의미합니다. 대신 두 사람이 모두 할당된 상태로 한 번만 렌더링됩니다. 그룹화된 작업은 시작 날짜로 정렬됩니다.

![리소스 그룹화](/img/grouping_resources.png)


**관련 샘플**: [여러 리소스별 그룹화](https://docs.dhtmlx.com/gantt/samples/11_resources/08_resource_usage_groups.html)


- 로드된 데이터 세트의 작업에 여러 리소스가 할당된 경우, 간트는 자동으로 해당 작업에 대한 그룹을 만듭니다. 
- 할당된 리소스가 없는 작업의 경우, 간트는 기본 그룹 "Not assigned"를 생성합니다. **groupBy()** 메서드에 전달되는 데이터 세트에 이러한 그룹이 이미 존재하는 경우, 
해당 그룹이 자동으로 생성되지 않도록 *default:true* 구성을 지정해야 합니다.

:::note
다중 리소스로 그룹화된 작업을 드래그하는 것은 불가능하니 주의하십시오.
:::

