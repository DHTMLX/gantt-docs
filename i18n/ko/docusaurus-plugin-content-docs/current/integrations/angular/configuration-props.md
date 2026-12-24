---
title: Angular Gantt에서 DHTMLX Gantt 속성 사용
sidebar_label: 구성
description: "Angular Gantt 입력, 출력, 콜백 계약 및 Angular 전용 템플릿/커스터마이제이션 헬퍼의 전체 참조."
---

# Angular Gantt에서 DHTMLX Gantt 속성 사용

**PRO 전용**(평가판 빌드 포함) — 입력 `resources`, `resourceAssignments`, `baselines`, `resourceFilter`, `markers`, `groupTasks`. [래퍼 제공 여부 표](guides/editions-comparison.md#wrappers)를 참조하십시오.

Community 컴포넌트에는 이 입력들이 없습니다. Angular 템플릿 검사가 활성화된 상태에서 이 중 하나에 바인딩하면 `NG8002` 오류가 발생할 수 있습니다. 바인딩을 제거하거나 PRO를 사용하십시오. `GanttTaskFormService`도 PRO가 필요합니다. Community에서는 캘린더 설정이 적용되지 않으며, PRO 플러그인을 활성화해도 해당 플러그인은 작동하지 않습니다.

이 페이지는 `@dhtmlx/trial-angular-gantt`와 `@dhx/angular-gantt`의 공개 래퍼 표면을 문서화합니다.

## 사용 가능한 입력 {#available-inputs}

<table>
  <thead>
    <tr>
      <th>입력</th>
      <th>타입</th>
      <th>설명</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>tasks</td>
      <td>any[]</td>
      <td>차트/그리드에 렌더링되는 작업 컬렉션. 필수.</td>
    </tr>
    <tr>
      <td>links</td>
      <td>any[]</td>
      <td>의존성 컬렉션. 필수.</td>
    </tr>
    <tr>
      <td>resources</td>
      <td>any[] | null</td>
      <td>리소스 레이아웃 및 리소스 API 메서드를 위한 리소스 데이터 세트.</td>
    </tr>
    <tr>
      <td>resourceAssignments</td>
      <td>any[] | null</td>
      <td>리소스 할당 데이터 세트.</td>
    </tr>
    <tr>
      <td>baselines</td>
      <td>any[] | null</td>
      <td>기준선 데이터 세트.</td>
    </tr>
    <tr>
      <td>config</td>
      <td>Partial&lt;GanttConfigOptions&gt; | null</td>
      <td><code>gantt.config</code>에 병합됩니다.</td>
    </tr>
    <tr>
      <td>templates</td>
      <td>AngularGanttTemplates | null</td>
      <td><code>gantt.templates</code>에 병합됩니다. 템플릿 함수는 Angular 템플릿 서술자(descriptor)를 반환할 수 있습니다.</td>
    </tr>
    <tr>
      <td>plugins</td>
      <td>Record&lt;string, any&gt; | null</td>
      <td>플러그인 활성화 맵(예: [critical_path](/guides/critical-path/), [auto_scheduling](/guides/auto-scheduling/)).</td>
    </tr>
    <tr>
      <td>calendars</td>
      <td>Calendar[] | null</td>
      <td><code>id</code>로 동기화되는 작업 캘린더 정의.</td>
    </tr>
    <tr>
      <td>markers</td>
      <td>Marker[] | null</td>
      <td><code>id</code>로 동기화된 수직 타임라인 마커.</td>
    </tr>
    <tr>
      <td>locale</td>
      <td>string | null</td>
      <td><code>gantt.i18n.setLocale(...)</code>에 전달되는 로케일 이름.</td>
    </tr>
    <tr>
      <td>theme</td>
      <td>string | null</td>
      <td>가능한 경우 <code>gantt.setSkin(...)</code>에 전달되는 스킨 이름.</td>
    </tr>
    <tr>
      <td>data</td>
      <td>AngularGanttDataConfig | null</td>
      <td>전송 콜백: <code>load</code>, <code>save</code>, <code>batchSave</code>.</td>
    </tr>
    <tr>
      <td>events</td>
      <td>AngularGanttEvents | null</td>
      <td>Gantt 이벤트에 대한 핸들러 맵(이벤트 이름 -> 핸들러).</td>
    </tr>
    <tr>
      <td>customLightbox</td>
      <td>CustomLightboxConfig | null</td>
      <td>내장 라이트박스를 Angular 컴포넌트로 대체합니다.</td>
    </tr>
    <tr>
      <td>groupTasks</td>
      <td>any</td>
      <td><code>gantt.groupBy(...)</code>에 전달된 그룹화 구성; 비활성화하려면 <code>false</code>를 사용.</td>
    </tr>
    <tr>
      <td>filter</td>
      <td>TaskFilter</td>
      <td>Gantt 작업을 필터링하는 함수.</td>
    </tr>
    <tr>
      <td>resourceFilter</td>
      <td>ResourceFilter</td>
      <td>구성된 리소스 데이터스토어의 행을 필터링하기 위한 프레디케이트.</td>
    </tr>
    <tr>
      <td>htmlTemplatePolicy</td>
      <td>HtmlTemplatePolicy</td>
      <td>템플릿 함수에서 반환된 문자열 값을 렌더링하는 방식을 제어합니다. <code>"basic-sanitize"</code>(기본값)은 반환된 HTML을 허용 목록(allowlist) 방식으로 새니타이즈합니다. 안전한 서식, 클래스, 제한된 인라인 스타일, <code>data-*</code> 속성 및 <code>img</code>는 유지되고, 스크립트, 이벤트 핸들러 및 위험한 URL은 제거됩니다. <code>"escape"</code>는 문자열을 텍스트로 렌더링합니다. <code>"unsafe-html"</code>은 원시 문자열(버전 10 이전 동작)을 렌더링합니다. 커스텀 sanitizer 객체(<code>sanitize(html)</code> 함수가 있는 <code>mode: "sanitize"</code>)를 사용하면 DOMPurify 같은 라이브러리를 연결할 수 있습니다. 템플릿별로 제어하려면 내보낸 <code>allowRawHTML()</code> 헬퍼로 개별 템플릿 함수를 래핑하세요. 자세한 내용은 [마이그레이션 노트](/migration#91---100)를 참조하십시오.</td>
    </tr>
  </tbody>
</table>

## 출력과 인스턴스 접근 {#outputs-and-instance-access}

### `(ready)` {#ready}

래퍼는 초기화 및 초기 동기화 후 한 번 `ready`를 방출합니다.

이벤트 페이로드 모양:

~~~ts
{ instance: GanttStatic }
~~~

~~~html
<dhx-gantt [tasks]="tasks" [links]="links" (ready)="onReady($event)"></dhx-gantt>
~~~

### `@ViewChild`를 통한 `instance` {#instance-via-viewchild}

직접 명령형 접근이 필요할 때 `@ViewChild(DhxGanttComponent)`를 사용하세요.

~~~ts
@ViewChild(DhxGanttComponent) ganttCmp?: DhxGanttComponent;

showToday(): void {
  this.ganttCmp?.instance?.showDate(new Date());
}
~~~

## 데이터 컬렉션과 동기화 {#data-collections-and-synchronization}

Angular 상태나 RxJS 스토어가 신뢰의 원천일 때 이 입력들을 사용하세요:

- `tasks`, `links`
- 선택적 고급 저장소: `resources`, `resourceAssignments`, `baselines`

~~~html
<dhx-gantt
  [tasks]="tasks"
  [links]="links"
  [resources]="resources"
  [resourceAssignments]="resourceAssignments"
  [baselines]="baselines">
</dhx-gantt>
~~~

동기화 동작 요약:

- 작업/링크 업데이트는 일반 변경에 대해 차이 기반으로 처리됩니다.
- 차이 기반 처리가 안전하지 않거나 효과적이지 않으면 래퍼가 재설정/다시 파싱으로 전환할 수 있습니다.
- 리소스/할당/기준선 저장소는 Gantt 데이터 저장소를 통해 새로 고쳐집니다.

모델 트레이드오프에 대해서는 [데이터 바인딩 및 상태 관리 기초](integrations/angular/state/state-management-basics.md)를 참고하세요.

## 구성, 템플릿, 플러그인, 테마, 로케일 {#config-templates-plugins-theme-locale}

선언적 차트 구성을 위해 명령형 `instance` 호출 대신 이 입력들을 사용하세요.

~~~ts
config = {
  scales: [
    { unit: 'year', step: 1, format: '%Y' },
    { unit: 'month', step: 1, format: '%F, %Y' },
    { unit: 'day', step: 1, format: '%d %M' },
  ],
  columns: [
    { name: 'text', tree: true, width: '*' },
    { name: 'start_date', align: 'center' },
    { name: 'duration', align: 'center' },
    { name: 'add', width: 44 },
  ],
};

templates = {
  task_text: (_start: Date, _end: Date, task: any) => `#${task.id}: ${task.text}`,
};
~~~

~~~html
<dhx-gantt
  [config]="config"
  [templates]="templates"
  [plugins]="{ auto_scheduling: true }"
  [locale]="locale"
  [theme]="theme">
</dhx-gantt>
~~~

### 런타임 업데이트 동작 {#runtime-update-behavior}

- `locale`, `theme`, `config`, `templates`, `plugins`는 초기화 후에도 업데이트할 수 있습니다.
- `config.layout`의 형태가 변경되면(중첩된 값만이 아니라), 래퍼가 Gantt 레이아웃을 다시 초기화할 수 있습니다.
- 변경된 것이 없을 때는 불필요한 재적용을 피하도록 객체 참조를 안정적으로 유지하십시오.

### 줌 레벨 {#zoom-levels}

`config`의 `zoom` 속성은 [줌 확장](guides/zoom.md)에 전달됩니다. `levels`는 사용 가능한 스케일을 정의하고 `current`는 활성 스케일을 선택합니다. 두 값 모두 변경될 때 적용되므로 런타임에 줌 레벨 집합을 교체할 수 있습니다:

~~~ts
zoomLevels: ZoomLevel[] = quarterlyLevels;

config = { zoom: { levels: this.zoomLevels, current: "month" } };

switchLevels(): void {
  this.zoomLevels = monthlyLevels;
  // pass a new config object so the change is detected
  this.config = { zoom: { levels: this.zoomLevels, current: "month" } };
}
~~~

레벨을 교체하면 확장이 다시 초기화되면서 활성 레벨이 재설정됩니다. 래퍼가 다시 적용할 수 있도록 `current`를 config에 유지하십시오.

## `events` 입력 {#events-input}

다수의 Angular 출력 대신 단일 이벤트 맵을 사용하세요.

~~~ts
import type { AngularGanttEvents } from '@dhtmlx/trial-angular-gantt';

events: AngularGanttEvents = {
  onTaskCreated: (task) => {
    console.log('created', task);
    return true;
  },
  onAfterTaskUpdate: (id, task) => {
    console.log('updated', id, task);
  },
  onBeforeLightbox: (taskId) => {
    console.log('before lightbox', taskId);
    return true;
  },
};
~~~

래퍼는 타입이 지정된 일부 공통 이벤트와 임의의 이벤트 이름을 모두 같은 맵으로 수용합니다.

## 데이터 전송: `load`, `save`, `batchSave` {#data-transport-load-save-batchsave}

`data` 입력 형태:

~~~ts
interface AngularGanttDataConfig {
  load?: string | ((gantt: any) => any | Promise<any>);
  save?: string | ((entity: string, action: string, data: any, id: string | number) => any);
  batchSave?: (changes: BatchChanges) => void;
}
~~~

### `load` {#load}

- URL 문자열인 경우 래퍼는 `gantt.load(url)`를 호출합니다.
- 함수인 경우 래퍼는 그것을 gantt 인스턴스와 함께 호출하고 반환된 동기/비동기 데이터셋을 파싱합니다.

~~~ts
dataConfig = {
  load: async (gantt) => {
    const response = await fetch('/api/gantt');
    const dataset = await response.json();
    return dataset;
  },
};
~~~

`load`는 초기 로딩용으로 의도되었습니다. 래퍼는 컴포넌트 생애주기당 한 번 적용합니다.

### `save` {#save}

변경별 콜백 또는 전송(`gantt.createDataProcessor(save)`를 통해 연결됩니다).

~~~ts
dataConfig = {
  save: (entity, action, data, id) => {
    console.log(entity, action, data, id);
  },
};
~~~

### `batchSave` {#batchsave}

대량 변경에 대한 그룹화된 콜백(자동 스케줄링, 대량 편집, 연쇄 업데이트).

~~~ts
import type { BatchChanges } from '@dhtmlx/trial-angular-gantt';

dataConfig = {
  batchSave: (changes: BatchChanges) => {
    if (changes.tasks?.length) {
      console.log('task changes', changes.tasks);
    }
  },
};
~~~

큐 동작 요약:

- 단기 배칭(작은 디바운스 윈도우),
- 가장 최근 페이로드로 `create` + `update`를 하나의 `create`로 합치기,
- `create` + `delete` 쌍 제거,
- 페이로드에서 내부 `!nativeeditor_status` 제거.

## 고급 작업 폼 {#advanced-task-form}

유료 래퍼에서는 `[plugins]`를 통해 `task_form: true`를 전달합니다. 마운트하기 전에 `getDefaultTaskFormSections()`를 사용하여 기본 제공 레이아웃을 복사하세요. 컴포넌트에 `GanttTaskFormService`를 제공하고, 래퍼가 `ready`를 발생시킬 때 연결합니다. 이 서비스는 폼 상태를 signal로 노출하며, 저장하기 전에 작업을 검증할 수 있습니다.

~~~ts
import { Component, inject } from "@angular/core";
import {
    DhxGanttComponent,
    GanttTaskFormService,
    getDefaultTaskFormSections,
    type GanttStatic
} from "@dhx/angular-gantt";

@Component({
    selector: "app-task-chart",
    standalone: true,
    imports: [DhxGanttComponent],
    providers: [GanttTaskFormService],
    template: `
        <dhx-gantt [plugins]="plugins" [config]="config" (ready)="onReady($event)"></dhx-gantt>
    `
})
export class TaskChartComponent {
    readonly form = inject(GanttTaskFormService);
    readonly plugins = { task_form: true };
    readonly config = {
        lightbox: {
            sections: getDefaultTaskFormSections("task"),
            project_sections: getDefaultTaskFormSections("project"),
            milestone_sections: getDefaultTaskFormSections("milestone")
        }
    };

    onReady({ instance }: { instance: GanttStatic }) {
        this.form.connect(instance, {
            validate: task => task.text?.trim() ? null : { description: "Enter a task name" }
        });
    }
}
~~~

`form.isOpen()`을 읽어 폼이 열려 있는지 확인합니다. 섹션 이름을 키로 하는 오류를 반환하거나, 저장을 허용하려면 `null`을 반환합니다. 클래식 라이트박스를 선택하려면 `config.lightbox.advanced`를 `false`로 설정하세요. 레이아웃 옵션과 검증에 대해서는 [고급 작업 폼](guides/advanced-task-form.md)을 참고하십시오.

## `customLightbox` 입력 {#customlightbox-input}

내장 Gantt 라이트박스를 Angular 컴포넌트로 교체하려면 `customLightbox`를 사용합니다.

~~~ts
import type { CustomLightboxConfig } from '@dhtmlx/trial-angular-gantt';

customLightbox: CustomLightboxConfig = {
  component: TaskEditorComponent,
  onSave: ({ id, task }) => console.log('saved', id, task),
  onCancel: () => console.log('cancel'),
  onDelete: (id) => console.log('delete', id),
};
~~~

커스텀 컴포넌트 인스턴스는 래퍼로부터 다음 입력을 받습니다:

- `data` (`{ id, task }`)
- `onSave(updatedTask)`
- `onCancel()`
- `onDelete()`

## 템플릿과 Angular 컴포넌트 {#templates-and-angular-components}

템플릿 함수는 일반 문자열/HTML(네이티브 Gantt 동작) 또는 `templateComponent(...)`로 생성된 Angular 컴포넌트 서술자를 반환할 수 있습니다.

~~~ts
import { templateComponent } from '@dhtmlx/trial-angular-gantt';

templates = {
  task_text: (_start: Date, _end: Date, task: any) =>
    templateComponent(TaskBadgeTemplateComponent, { task }),
};

config = {
  columns: [
    {
      name: 'status',
      label: templateComponent(HeaderFilterComponent, {
        currentFilter: this.currentFilter,
      }),
      template: (task: any) => templateComponent(StatusCellComponent, { task }),
    },
  ],
};
~~~

그리드 헤더/셀, 작업 텍스트, 스케일 및 Gantt에서 템플릿을 지원하는 기타 영역에 이를 사용하세요.

## 그룹화, 리소스, 필터, 캘린더, 마커 {#grouping-resources-filters-calendars-markers}

이 입력들은 일반적으로 고급 타임라인 및 리소스 뷰에서 사용됩니다.

~~~html
<dhx-gantt
  [tasks]="tasks"
  [links]="links"
  [resources]="resources"
  [resourceAssignments]="resourceAssignments"
  [groupTasks]="groupConfig"
  [filter]="taskFilter"
  [resourceFilter]="resourceFilter"
  [calendars]="calendars"
  [markers]="markers"
  [config]="config">
</dhx-gantt>
~~~

참고:

- `filter`는 `(task: any) => boolean` 함수 또는 `null`을 받습니다. 설정되면 함수가 `true`를 반환하는 작업만 표시됩니다. 모든 작업을 표시하려면 `null`로 설정합니다.
- `resourceFilter`는 `config.resource_store`로 구성된 리소스 데이터스토어를 대상으로 작동합니다.
- `groupTasks`는 `false` 또는 그룹화 구성 객체로 토글할 수 있습니다.
- `calendars`와 `markers`는 `id`로 동기화되므로 ID를 안정적으로 유지해야 합니다.

### 작업 필터링 {#task-filtering}

표시될 작업을 제어하려면 `filter` 입력을 사용하세요. 래퍼는 내부적으로 `onBeforeTaskDisplay` 리스너를 부착하고 필터 참조가 바뀔 때 재렌더링을 트리거합니다.

~~~ts
import type { TaskFilter } from '@dhtmlx/trial-angular-gantt';

taskFilter: TaskFilter = null;

showCompleted(): void {
  this.taskFilter = (task) => !!task.completed;
}

resetFilter(): void {
  this.taskFilter = null;
}
~~~

~~~html
<dhx-gantt
  [tasks]="tasks"
  [links]="links"
  [filter]="taskFilter">
</dhx-gantt>
~~~

필터 로직이 변경되지 않았다면 참조를 안정적으로 유지하십시오. 래퍼는 참조 동일성으로 비교하며 참조가 바뀔 때만 다시 렌더링합니다.

## 내보낸 타입과 헬퍼 {#exported-types-and-helpers}

래퍼 패키지의 유용한 공개 내보내기:

- `DhxGanttComponent`
- `DhxGanttModule`
- `templateComponent(...)`
- `isAngularTemplateRenderable(...)`
- `AngularGanttDataConfig`
- `AngularGanttEvents`
- `BatchChanges`, `DataCallbackChange`
- `SerializedTask`, `SerializedLink`
- `TaskFilter`
- `ResourceFilter`
- `GanttStatic`
- `CustomLightboxConfig`
- `Calendar`, `Marker`
- `WBSConfig`, `WBSRequest`, `WBSResult`, `WBSOperationPlan` 및 관련 WBS 타입

[저장된 WBS 코드](guides/wbs-and-task-numbering.md)를 사용하려면 `[plugins]="{ wbs: true }"`를 전달하고, ready 상태의 Gantt 인스턴스에서 `instance.ext.wbs`를 호출하세요.

### `SerializedTask` 및 `Task` 비교 {#serializedtask-vs-task}

래퍼는 작업 관련 두 가지 타입을 내보냅니다:

- **`SerializedTask`** - 사용자가 소유한 데이터에 사용: 스토어 상태, API 응답, 초기 리터럴, `batchSave` 페이로드. 날짜는 `Date` 객체이거나 `date_format`과 매칭되는 문자열일 수 있습니다.
- **`Task`** (`@dhx/gantt`에서 다시 내보냄) - Gantt가 소유하는 데이터의 경우: 이벤트 핸들러 내부에서, Gantt가 구문 분석한 뒤의 데이터. 날짜는 `Date` 객체이며, `$` 접두 시스템 속성을 가집니다.

`SerializedLink`는 `SerializedTask`의 링크 쪽 대응물입니다.

## 계속하기 {#continue-with}

- [Angular Gantt 개요](integrations/angular/overview.md)
- [데이터 바인딩 및 상태 관리 기초](integrations/angular/state/state-management-basics.md)
- [RxJS 상태 관리 튜토리얼](integrations/angular/state/rxjs.md)
- [Angular와 함께하는 dhtmlxGantt(저수준 통합)](integrations/angular/js-gantt-angular.md)
