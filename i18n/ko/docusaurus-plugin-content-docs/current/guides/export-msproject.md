---
title: "MS Project에서의 내보내기 및 가져오기"
sidebar_label: "MS Project"
---

# MS Project에서의 내보내기 및 가져오기

dhtmlxGantt 라이브러리는 Gantt 차트의 데이터를 MS Project로 내보낼 수 있게 해줍니다. 또한 MS Project에서 Gantt로 데이터를 가져올 수도 있습니다.

:::note
온라인 내보내기 서비스는 무료입니다. 라이선스 조건은 [라이선스 및 워터마크](guides/export-common.md#license-and-watermark)를 참조하십시오.
:::

여러 개의 내보내기 서비스가 있습니다. 컴퓨터에 설치하고 Gantt 차트를 MS Project로 로컬에서 내보낼 수 있습니다. 내보내기 서비스는 Gantt 패키지에 포함되어 있지 않다는 점에 유의하시고, 각 서비스의 이용 약관을 알아보려면 [해당 문서](https://dhtmlx.com/docs/products/dhtmlxGantt/export.shtml)를 읽으십시오.

:::info
바로 사용할 수 있는 도구가 필요하다면 GanttPRO - 당사의 Gantt 스케줄러 컴포넌트를 사용하는 [프로젝트 관리 Gantt 차트 소프트웨어](https://ganttpro.com/)를 사용해 보십시오.
:::

## 온라인 내보내기 서비스 제한 {#online-export-service-restrictions}

MS Project 가져오기 및 내보내기에서는 [작업 일시 중지](guides/resource-leveling.md)가 생략됩니다.

:::note
온라인 내보내기 서비스에는 시간 제한과 요청 크기 제한이 있습니다. [온라인 내보내기 서비스 제한](guides/export-common.md#service-limits)을 참조하십시오.
:::

## 내보내기 모듈 사용 {#using-export-modules}

대용량 차트를 내보내거나, 온라인 내보내기 서비스의 제한 없이 내보내거나, 데이터를 사내 네트워크에 보관하려면 자체 서버에 [내보내기 모듈](guides/export-modules.md)을 설치하십시오. [MS Project 및 Primavera P6용 내보내기 모듈](guides/msp-export-module.md) 사용에 대한 자세한 내용을 확인하십시오.

## MS Project로 내보내기 {#export-to-ms-project}

Gantt 컴포넌트는 Gantt 차트의 링크, 작업 및 리소스를 MS Project로 내보낼 수 있습니다.

Gantt 차트의 데이터를 MS Project로 내보내려면 다음과 같이 수행합니다:

- 내보내기/가져오기 기능을 사용하려면 [`plugins()`](api/method/plugins.md) 메서드를 통해 `export_api` 플러그인을 활성화합니다:

~~~js
gantt.plugins({
    export_api: true
});
~~~

온라인 내보내기 서비스 또는 로컬 내보내기 모듈을 사용할 수 있게 됩니다.

:::note
Gantt 버전이 8.0 미만인 경우 내보내기 기능을 활성화하려면 페이지에 `https://export.dhtmlx.com/gantt/api.js`를 포함해야 합니다. 예를 들면:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~
:::

- [`exportToMSProject()`](api/method/exporttomsproject.md) 메서드를 호출하여 Gantt 차트의 데이터를 내보냅니다.

~~~js
gantt.exportToMSProject();
~~~

이 메서드는 원격 서비스로 요청을 보내며, XML Project 파일을 출력하거나 생성된 파일을 다운로드할 수 있는 URL을 반환합니다.


**관련 샘플**: [Export data: MS Project, PrimaveraP6, Excel & iCal](https://docs.dhtmlx.com/gantt/samples/08_api/08_export_other.html)


### 내보내기 설정 {#export-settings}

`exportToMSProject()` 메서드는 여러 속성을 가진 객체를 매개변수로 받습니다. 모든 속성은 선택적입니다:

- `name` - (string) 생성되는 파일의 이름(기본값은 `gantt.xml`).

~~~js
gantt.exportToMSProject({
    name:'custom.xml'
});
~~~

- `auto_scheduling` - (boolean) 내보낸 프로젝트의 작업 일정 모드를 나타냅니다. `true`면 작업이 자동 스케줄링으로 표시되고, `false`면 작업이 수동 스케줄링으로 표시됩니다(기본 상태).

~~~js
gantt.exportToMSProject({
    auto_scheduling: false
});
~~~

- `skip_circular_links` - (boolean) 순환 링크를 제거할지 여부를 나타냅니다(`true`면 제거되며 이것이 기본 모드이고, `false`면 제거되지 않습니다).

~~~js
gantt.exportToMSProject({
    skip_circular_links: false
});
~~~

- `project` - (object) 내보낸 프로젝트 엔티티에 커스텀 속성을 설정할 수 있습니다.

~~~js
gantt.exportToMSProject({
    project: {
        'Author': 'I am!',
        'MinutesPerDay': () => gantt.config.hours_per_day * 60
    }
});
~~~

이 객체의 속성은 [Project 엔티티](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/bb968652(v=office.12))의 해당 속성에 대응합니다. 지원되는 속성 목록은 [여기](guides/msp-import-properties.md#project-properties)에서 확인할 수 있습니다. 속성은 고정 값이거나 내보내기 호출 시 실행될 함수일 수 있습니다.

- `tasks` - (object) 내보낸 작업 항목에 커스텀 속성을 설정할 수 있습니다.

~~~js
gantt.exportToMSProject({
    tasks: {
        'StartVariance': (task) => {
            if (task.startVariance) {
                return task.startVariance;
            }

            return 0;
        },
        'PercentWorkComplete': (task) => task.progress + 0.1,
        'Custom': (task) => 'Custom value',
        'Custom 2': 'My Custom value'
    }
});
~~~

이 객체의 속성은 [Task 엔티티](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/bb968652(v=office.12))의 해당 속성에 대응합니다. 지원되는 [속성](guides/msp-import-properties.md#task-properties) 목록은 여기에서 확인할 수 있습니다. 속성은 고정 값이거나 내보내기 호출 시 데이터세트의 각 작업마다 호출될 함수일 수 있습니다.

- `data` - (object) 출력 Gantt 차트에 표시될 커스텀 데이터 소스를 설정할 수 있습니다.

:::note
`start_date` 및 `end_date` 속성은 날짜와 시간을 모두 포함하는 형식으로 지정되어야 합니다.
:::

~~~js
const customData = {
    tasks: [
        { id: "10", text: "Project #5", start_date: "2027-04-01 00:00", duration: 3, parent: 0 },
        { id: "1", text: "Task #67", start_date: "2027-04-02 00:00", duration: 2, parent: "10" },
        { id: "2", text: "Task #89", start_date: "2027-04-01 00:00", duration: 2, parent: "10" }
    ],
    links: [
        { id: 1, source: 1, target: 2, type: "1" }
    ]
};

gantt.exportToMSProject({
    data: customData
});
~~~

**관련 샘플**: [Gantt. Export custom data](https://snippet.dhtmlx.com/10ytgdxs)

- `callback` - (function) 생성된 XML 파일의 다운로드 URL을 받으려면 `callback` 속성을 사용할 수 있습니다. `url` 속성이 들어 있는 JSON 객체를 받습니다:

~~~js
gantt.exportToMSProject({
    callback: (response) => {
        alert(response.url);
    }
});
~~~
 
- `resources` - (array) MS Project 파일로 리소스 목록을 내보낼 수 있습니다.

~~~js
gantt.exportToMSProject({
    resources: [
        { id: "1", name: "John", type: "work" },
        { id: "2", name: "Mike", type: "work" },
        { id: "3", name: "Anna", type: "work" }
    ]
});
~~~

가능한 리소스 유형은 `work`, `cost`, `material`입니다. 리소스 할당은 작업 구성의 `ResourceAssignments` 속성을 사용하여 지정합니다:

~~~js {13}
const users = [// resources
    { key: '0', label: "N/A" },
    { key: '1', label: "John" },
    { key: '2', label: "Mike" },
    { key: '3', label: "Anna" }
];

gantt.exportToMSProject({
    resources: users
        .filter((user) => user.key !== '0') //skip the default option
        .map((user) => ({ id: user.key, name: user.label, type: "work" })),
    tasks: {
        ResourceAssignments: (task) => task.user
    }
});
~~~

`ResourceAssignments` 속성은 작업 객체를 매개변수로 받아 문자열/숫자 값 또는 문자열/숫자 값의 배열을 반환하는 함수로 설정됩니다:

~~~js
tasks: {
    ResourceAssignments: (task) => [task.user, task.office]
}
~~~

`ResourceAssignments` 속성에 다음 객체를 반환하여 리소스 할당의 `units` 매개변수를 지정할 수 있습니다:

~~~js
{
    resource_id: "id",
    units: "units value"
}
~~~

- **리소스 캘린더**

기본적으로 각 작업에는 캘린더가 부여됩니다. 리소스 캘린더가 사용되는 경우 내보내기 중에 [`tasks`](#export-settings) 객체에서 작업의 `CalendarUID` 속성에 -1을 지정해야 합니다. 그러면 작업은 리소스 캘린더를 사용하게 됩니다.

[리소스 캘린더](api/config/resource_calendars.md)를 내보내는 동안 [`resources`](#export-settings) 배열에 있는 객체 안에서 리소스 캘린더를 지정할 수 있습니다:

~~~js
gantt.exportToMSProject({
    resources: [
        {
            id: "10",
            name: "John",
            type: "work",
            calendar: gantt.config.resource_calendars[10]
        }
    ]
});
~~~

- `server` - (string) 요청의 API 엔드포인트. 로컬에 설치된 내보내기 서비스와 함께 사용할 수 있습니다. 기본값은 `https://export.dhtmlx.com/gantt`입니다.

~~~js
gantt.exportToMSProject({
    server: "https://myapp.com/myexport/gantt"
});
~~~

## MS Project에서의 가져오기 {#import-from-ms-project}

XML 또는 MPP MS Project 파일을 변환하려면 내보내기 서비스에 다음 요청을 보내야 합니다:

 - 요청 URL - `https://export.dhtmlx.com/gantt`
 - 요청 메서드 - `POST`
 - Content-Type - `multipart/form-data`

요청 매개변수:

 - `file` - MPP 또는 XML MS Project 파일
 - `type` - `msproject-parse`
 - `data` - (*선택 사항*) 설정이 포함된 JSON 문자열

예:

~~~html
<form action="https://export.dhtmlx.com/gantt" method="POST" 
    enctype="multipart/form-data">
    <input type="file" name="file" />
    <input type="hidden" name="type" value="msproject-parse">
    <button type="submit">Get</button>
</form>
~~~

또는 다음과 같이 [`importFromMSProject()`](api/method/importfrommsproject.md) 클라이언트 측 API를 사용할 수 있습니다:

~~~js
gantt.importFromMSProject({
    data: file,
    taskProperties: ["Notes", "Name"],
    callback: (project) => {
        if (project) {
            gantt.clearAll();
            if (project.config.duration_unit) {
                gantt.config.duration_unit = project.config.duration_unit;
            }
            gantt.parse(project.data);
        }
    }
});
~~~


**관련 샘플**: [MS Project 파일 가져오기](https://docs.dhtmlx.com/gantt/samples/08_api/18_load_from_mpp.html)


여기서 *file*은 XML 또는 MPP 프로젝트 파일을 담고 있어야 하는 [File](https://developer.mozilla.org/en-US/docs/Web/API/File) 인스턴스입니다.

:::note
`gantt.importFromMSProject()`는 HTML5 File API 지원이 필요합니다.
:::


### 응답 {#response}

응답은 아래 구조의 JSON을 포함합니다:

~~~js
{
   data: {},
   config: {},
   resources: [],
   worktime: {},
   calendars: []
}
~~~


- `data` - (*object*) Gantt [데이터 객체](guides/supported-data-formats.md). 각 작업은 다음 속성을 가집니다: `id`, `open`, `parent`, `progress`, `start_date`, `text`, `resource`. 날짜는 `%Y-%m-%d %H:%i` 형식의 문자열로 표현됩니다. 
- `config` - (*object*) 프로젝트 파일에서 가져온 설정이 포함된 Gantt [구성](api/overview/properties-overview.md) 객체.
- `resources` - (*array*) 객체 배열(각 객체는 다음 속성을 가집니다: (*id: string, name: string, type: string, calendar: string*)). 프로젝트 파일의 리소스 목록을 나타냅니다.
- `worktime` - (*object*) 프로젝트 캘린더의 작업 시간 설정을 담은 객체. 다음 속성을 포함할 수 있습니다:
    - `id` - (*string | number*) 선택적, 캘린더 ID
    - `hours` - (*array*) 전역 작업 시간이 포함된 배열로, 작업의 시작 및 종료 시간을 설정합니다
    - `dates` - (*array*) 날짜 배열로, 포함될 수 있는 값은:
        - 일주일의 7개 요일(`0`(일요일)부터 `6`(토요일)까지). `1`/`true`는 작업일, `0`/`false`는 비작업일
        - 기타 레코드는 날짜입니다 
- `calendars` - (*array*) 새 캘린더를 만들기 위한 캘린더 구성 객체를 담고 있는 배열.
    - `calendarConfig` - (*object*) 캘린더 구성 객체로 다음 속성을 포함할 수 있습니다:
        - `id` - (*string | number*) 선택적, 캘린더 ID
        - `name` - (*string*) 캘린더 이름
        - `hours` - (*array*) 전역 작업 시간이 포함된 배열로, 작업의 시작 및 종료 시간을 설정합니다
        - `dates` - (*array*) 날짜 배열로, 포함될 수 있는 값은:
            - 일주일의 7개 요일(`0`(일요일)부터 `6`(토요일)까지). `1`/`true`는 작업일, `0`/`false`는 비작업일
            - 기타 레코드는 날짜
  
### 가져오기 설정 {#import-settings}

#### 지속 시간 단위 설정 {#setting-the-duration-unit}

예상 지속 시간 단위를 설정하려면 `durationUnit` (`minute`, `hour`, `day`, `week`, `month`, `year`) 문자열도 서버로 보낼 수 있습니다.

~~~html
<form action="https://export.dhtmlx.com/gantt" method="POST" 
    enctype="multipart/form-data">
    <input type="file" name="file" />
    <input type="hidden" name="type" value="msproject-parse">
    <input type="hidden" name="data"
        value='{ "durationUnit": "hour" }' />
    <button type="submit">Get</button>
</form>
~~~

또는

~~~js
gantt.importFromMSProject({
    data: file,
    durationUnit: "hour",
    callback: (project) => {}
});
~~~

#### 프로젝트 속성 얻기 {#getting-properties-of-the-project}

프로젝트 필드를 얻으려면 필요한 필드들의 배열을 포함하는 `projectProperties` 입력을 서버로 보낼 수 있습니다. 이는 [Project 엔티티](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/bb968652(v=office.12))의 임의 속성을 추출하여 출력의 `config` 속성에 넣습니다. 지원되는 [속성](guides/msp-import-properties.md#project-properties) 목록은 여기에서 확인할 수 있습니다.

 - `projectProperties` - 응답에 포함될 프로젝트 속성의 배열을 지정합니다.

~~~html
<form action="https://export.dhtmlx.com/gantt" method="POST" 
    enctype="multipart/form-data">
    <input type="file" name="file" />
    <input type="hidden" name="type" value="msproject-parse">
    <input type="hidden" name="data"
        value='{ "projectProperties": ["Author", "Title"] }' />
    <button type="submit">Get</button>
</form>
~~~

또는

~~~js
gantt.importFromMSProject({
    data: file,
    durationUnit: "hour",
    projectProperties: ["Author", "Title"],
    callback: (project) => {
        const projectConfig = project.config;
        alert(projectConfig.$custom_properties.Author);
    }
});
~~~

#### 작업 속성 얻기 {#getting-tasks-properties}

작업 필드를 얻으려면 필요한 필드들의 배열을 포함하는 `taskProperties` 입력을 서버로 보낼 수 있습니다. 이는 [Task 엔티티](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/bb968652(v=office.12))의 임의 속성을 추출합니다. 지원되는 [속성](guides/msp-import-properties.md#task-properties) 목록은 다음에서 확인할 수 있습니다:

 - `taskProperties` - 가져올 추가 작업 속성의 배열을 지정합니다.


~~~html
<form action="https://export.dhtmlx.com/gantt" method="POST" 
    enctype="multipart/form-data">
    <input type="file" name="file" />
    <input type="hidden" name="type" value="msproject-parse">
    <input type="hidden" name="data"
        value='{ "taskProperties": ["Contact", "Priority"] }' />
    <button type="submit">Get</button>
</form>
~~~
또는
~~~js
gantt.importFromMSProject({
    data: file,
    durationUnit: "hour",
    taskProperties: ["Contact", "Priority"],
    callback: (project) => {
        gantt.parse(project.data);
    }
});
gantt.attachEvent("onTaskLoading", (task) => {
    if (task.$custom_data) {
        task.contact = task.$custom_data["Contact"];
        task.priority = task.$custom_data["Priority"];
        delete task.$custom_data;
    }
    return true;
});
~~~

**관련 샘플**: [Gantt. 추가 및 확장 작업 속성과 리소스 속성이 있는 MSP 파일 가져오기 및 내보내기](https://snippet.dhtmlx.com/rveo6ukz)

#### 작업 유형 얻기 {#getting-task-types}

다음 로직으로 작업 유형을 얻을 수 있습니다: `Project` 유형의 작업은 `Summary: "1"` 속성을 가지고, `Milestone` 유형의 작업은 `Milestone: "1"` 속성을 가집니다. 이 속성들로 데이터를 가져온 후, 이 속성들에 따라 작업 유형을 설정해야 합니다.

가져오기 함수 호출은 다음과 같습니다:

~~~js
gantt.importFromMSProject({
    data: file,
    taskProperties: [
        "Summary",
        "Milestone"
    ],
    callback: (project) => {
        if (project) {
            gantt.clearAll();
            if (project.config.duration_unit) {
                gantt.config.duration_unit = project.config.duration_unit;
            }
            gantt.parse(project.data);
        }
    }
});
~~~

그 후 수신된 속성에 따라 작업 유형을 다음과 같이 변환할 수 있습니다:

~~~js
gantt.attachEvent("onTaskLoading", (task) => {
    if (task.$custom_data) {
        if (task.$custom_data.Summary === "1") {
            task.type = "project";
        }
        if (task.$custom_data.Milestone === "1") {
            task.type = "milestone";
        }
        // delete task.$custom_data;
    }
    return true;
});
~~~

**관련 샘플**: [Gantt. Import MSP files. Get task type from properties](https://snippet.dhtmlx.com/sjka4br8)

#### 캘린더 추가 및 조정 {#adding-and-adjusting-calendars}

가져오기 중에 캘린더가 자동으로 추가되지는 않는다는 점에 주의하십시오. [`addCalendar()`](api/method/addcalendar.md) 메서드를 사용하여 추가해야 합니다. 그런 다음 [`setWorkTime()`](api/method/setworktime.md) 메서드를 통해 캘린더 설정을 지정해야 합니다. 예를 들면:

~~~js
gantt.importFromMSProject({
    data: file,
    taskProperties: ["Notes", "Name"],
    callback: (project) => {
        if (project) {
            // 달력 추가를 위한 설정
            project.calendars.forEach((calendar) => {
                let addedCalendar;
                // 글로벌 달력의 작업 시간 설정 추가
                if (calendar.id === project.config.global_calendar_id) {
                    addedCalendar = gantt.getCalendar("global");
                } else {
                    // Gantt는 `hours` 매개변수가 빈 배열이면 달력을 추가하지 않습니다
                    let calendarHours = calendar.hours;
                    if (!calendarHours.length) {
                        calendarHours = undefined;
                    }
                    gantt.addCalendar({
                        id: calendar.id,
                        hours: calendarHours,
                        name: calendar.name
                    });

                    addedCalendar = gantt.getCalendar(calendar.id);
                }
                const worktimeDates = calendar.dates;
                for (const dateKey in worktimeDates) {
                    const calendarDate = new Date(+dateKey);
                    if (dateKey < 10) {
                        addedCalendar.setWorkTime({
                            day: dateKey,
                            hours: worktimeDates[dateKey]
                        });
                    } else {
                        addedCalendar.setWorkTime({
                            date: calendarDate,
                            hours: worktimeDates[dateKey]
                        });
                    }
                }
            });
        }
    }
});
~~~

**관련 샘플**: [Gantt. Calendars settings for export/import in MSProject and Primavera6](https://snippet.dhtmlx.com/668xqts7)

#### 리소스 캘린더 {#resource-calendars}

리소스 캘린더가 있는 경우, [`resource_calendars`](api/config/resource_calendars.md) 구성으로 지정해야 합니다:

~~~js
gantt.importFromMSProject({
    data: file,
    taskProperties: ["Notes", "Name"],
    callback: (project) => {
        if (project) {
            // 달력 설정
            project.calendars.forEach((calendar) => {
                // 달력을 추가하고 작업 시간 설정 적용
            });

            // 리소스 달력 설정
            gantt.config.resource_calendars = {};

            project.resources.forEach((resource) => {
                if (resource.calendar) {
                    gantt.config.resource_calendars[resource.id] = resource.calendar;
                }
            });
        }
    }
});
~~~

**관련 샘플**: [Gantt. Resource calendars settings for export/import in MSProject and Primavera6](https://snippet.dhtmlx.com/10czv54b)

#### 리소스 및 리소스 할당 {#resources-and-resource-assignments}

파일 내 리소스가 있는 경우 가져오기 시 `resources` 배열에 포함됩니다. `resources` 속성의 `calendar` 매개변수는 리소스 캘린더를 지정합니다:

~~~js
{
    resources: [
        { id: "6", name: "John", type: "work", calendar: "8" },
        // 더 많은 리소스들
    ]
}
~~~

리소스 할당이 있는 경우, `assignments` 배열로 가져오며, 할당 객체는 `resource_id: string` 및 `value: number` 매개변수를 포함합니다. 예를 들면:

~~~js
{
    tasks: [
        { id: "5", text: "Interior office", type: "task", start_date: "2027-04-03 00:00", duration: 7 },
        // 더 많은 작업들
    ],
    links: [],
    assignments: [
        { id: "1", task_id: 5, resource_id: 6, value: 3 },
        // 더 많은 할당
    ],
    resources: [
        { id: "6", text: "John", unit: "hours/day" },
        { id: "7", text: "Mike", unit: "hours/day" },
        // 더 많은 리소스
    ]
}
~~~

리소스 할당의 추가 속성 및 사용자 정의 속성을 가져오려면 필요한 필드의 배열 또는 값이 있는 모든 할당 필드를 가져오는 "populated" 문자열을 `assignmentProperties` 입력으로 전달합니다. 값은 각 할당의 `$custom_data` 객체에 담겨 반환됩니다. 이 입력은 v10.0.4부터 MS Project 파일에서 사용할 수 있으며 내보내기 모듈 버전 2.5.0.0 이상이 필요합니다:

~~~js
gantt.importFromMSProject({
    data: file,
    assignmentProperties: ["Cost", "Text1"],
    callback: (project) => {
        project.data.assignments.forEach((assignment) => {
            if (assignment.$custom_data) {
                assignment.cost = assignment.$custom_data["Cost"];
                assignment.comment = assignment.$custom_data["Text1"];
                delete assignment.$custom_data;
            }
        });
        gantt.parse(project.data);
    }
});
~~~

## 요청 크기 제한 및 대용량 파일 가져오기 {#limits-on-request-size-and-import-of-large-files}

온라인 내보내기 서비스에는 대용량 MS Project 파일을 위한 별도의 엔드포인트 `https://export.dhtmlx.com/gantt/project`가 있습니다. 이 엔드포인트는 최대 40 MB의 요청을 받으며, 기본 엔드포인트 `https://export.dhtmlx.com/gantt`는 최대 10 MB의 요청을 받습니다. [온라인 내보내기 서비스 제한](guides/export-common.md#service-limits)을 참조하십시오.

10 MB 제한을 초과하는 프로젝트를 내보내거나 가져오려면 구성 객체의 `server` 속성에 엔드포인트를 지정하십시오:

~~~js
gantt.importFromMSProject({
    server: "https://export.dhtmlx.com/gantt/project",
    data: file,
    callback: (project) => {
        // 일부 로직
    }
});
~~~

이 엔드포인트는 MS Project 및 Primavera P6의 내보내기와 가져오기만 지원합니다. 다른 메서드, 예를 들어 `gantt.exportToPDF({server:"https://export.dhtmlx.com/gantt/project"})`는 서버 오류를 반환하게 됩니다.

자체 내보내기 모듈로 대용량 파일을 가져오려면 [대용량 파일 가져오기](guides/msp-export-module.md#import-of-large-files)를 참조하십시오.

## dhtmlxGantt vs MS Project 시간 계산 {#dhtmlxgantt-vs-ms-project-time-calculation}

dhtmlxGantt와 MS Project의 날짜 계산 방식에는 근본적인 차이가 있으며, 경우에 따라 서로 다른 결과를 낳습니다.

차이점은 gantt에서 사용하는 구성의 조합에 따라 달라지기도 합니다. 하지만 계산 결과에 영향을 줄 수 있는 gantt의 설정을 변경할 수 있습니다:

1. 먼저, dhtmlxGantt와 [MS Project](https://blog.epmainc.com/start-and-end-date-do-not-align-task-duration/) 간의 지속 시간 변환에 차이가 있습니다.

MS Project로 gantt를 내보낼 때 `HoursPerDay`와 `MinutesPerDay`를 지정하여 이를 피할 수 있습니다:

~~~js
gantt.exportToMSProject({
    project: {
        HoursPerDay: () => 24,
        MinutesPerDay: () => 24 * 60
    }
});
~~~

**관련 샘플**: [Export to MSProject without the "work_time" settings](https://snippet.dhtmlx.com/92fje5jq)

2. 둘째, 프로젝트에서 [work_time](guides/working-time.md) 설정이 비활성화되어 있을 수 있습니다:

~~~js
gantt.config.work_time = false;
~~~

참고로, 작업 시간 계산이 비활성화되더라도 gantt의 구성에는 여전히 기본 캘린더 설정(하루 8시간, 월-금 근무)이 있습니다. 그리고 gantt에서 작업 시간이 비활성화되어 있더라도 내보내기 클라이언트는 항상 기본 캘린더를 MS Project로 전송합니다. 따라서 MS Project는 작업 기간을 다르게 계산합니다.

해결 방법으로 기본 캘린더를 비우면, 이 캘린더가 MS Project로 전송되더라도 gantt에서와 같은 방식으로 작업 기간이 계산되도록 할 수 있습니다:

~~~js
gantt.setWorkTime({ day: 0, hours: [0, 24] });
gantt.setWorkTime({ day: 1, hours: [0, 24] });
gantt.setWorkTime({ day: 2, hours: [0, 24] });
gantt.setWorkTime({ day: 3, hours: [0, 24] });
gantt.setWorkTime({ day: 4, hours: [0, 24] });
gantt.setWorkTime({ day: 5, hours: [0, 24] });
gantt.setWorkTime({ day: 6, hours: [0, 24] });
~~~

3. 또한, [`gantt.config.duration_unit`](api/config/duration_unit.md)을 `day`로 지정했을 때 요약 항목의 날짜 차이가 벌어지는 경우가 있습니다:

~~~js
gantt.config.duration_unit = "day";
~~~

이 경우 gantt는 기간을 총 일수로 반올림합니다. 그러나 MS Project는 반올림하지 않고 소수 형태의 기간을 표시합니다. 예를 들어 최상위 프로젝트의 기간은 gantt에서는 439이지만 MS Project에서는 438.58입니다.

이 문제의 유일한 해결 방법은 [`duration_unit`](api/config/duration_unit.md)을 시간 단위로 전환하는 것입니다:

~~~js
gantt.config.duration_unit = "hour";
~~~

**관련 샘플**: [Export to MSProject without the "work_time" settings](https://snippet.dhtmlx.com/92fje5jq)
