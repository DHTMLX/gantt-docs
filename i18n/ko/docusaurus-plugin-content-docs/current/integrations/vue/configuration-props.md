---
title: VueGantt에서 DHTMLX Gantt 속성 사용
sidebar_label: 구성
description: "VueGantt props, 데이터/생명주기 계약 및 내보낸 Vue 헬퍼/컴포저블에 대한 참조."
---

# VueGantt에서 DHTMLX Gantt 속성 사용하기

**PRO 전용**(평가판 빌드 포함) — `resources`, `resourceAssignments`, `baselines`, `resourceFilter`, `markers`, `groupTasks` props. [래퍼 가용성 표](guides/editions-comparison.md#wrappers)를 참조하십시오.

Community는 camelCase 및 kebab-case로 작성된 이 속성들을 무시하며 기능당 한 번 경고합니다. Community에서 `data.load`와 `data.batchSave`는 작업과 링크만 지원합니다. `useResourceAssignments`, `useEffortDriven`, `useWBS`, `useTaskForm`는 PRO가 필요하며, `useGanttActions`의 `undo`와 `redo`도 마찬가지입니다. Community에서 `useWorkTime`는 캘린더를 무시하며 PRO 플러그인을 활성화해도 작동하지 않습니다.

이 페이지는 `@dhtmlx/trial-vue-gantt` 및 `@dhx/vue-gantt`의 공개 Vue 래퍼 인터페이스를 문서화합니다.

[개요](integrations/vue/overview.md) 또는 [빠른 시작](integrations/vue/quick-start.md) 이후 참고 자료로 활용하십시오.

## 사용 가능한 Props {#available-props}

<table>
  <thead>
    <tr>
      <th>Prop</th>
      <th>유형</th>
      <th>설명</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>tasks</td>
      <td>Task[]</td>
      <td>차트/그리드에 렌더링되는 작업 컬렉션.</td>
    </tr>
    <tr>
      <td>links</td>
      <td>Link[]</td>
      <td>의존성 컬렉션.</td>
    </tr>
    <tr>
      <td>resources</td>
      <td>any[] | null</td>
      <td>리소스 레이아웃 및 리소스 관련 API 메서드를 위한 리소스 데이터셋.</td>
    </tr>
    <tr>
      <td>resourceAssignments</td>
      <td>any[] | null</td>
      <td>리소스 할당 데이터셋.</td>
    </tr>
    <tr>
      <td>baselines</td>
      <td>any[] | null</td>
      <td>기준선 데이터셋.</td>
    </tr>
    <tr>
      <td>markers</td>
      <td>Marker[] | null</td>
      <td>수직 타임라인 마커.</td>
    </tr>
    <tr>
      <td>calendars</td>
      <td>(WrapperCalendar | CalendarConfig)[] | null</td>
      <td>작업 캘린더 정의(래퍼 형식 또는 네이티브 Gantt 구성).</td>
    </tr>
    <tr>
      <td>data</td>
      <td>VueGanttDataConfig | null</td>
      <td>데이터 전송 콜백: <code>load</code>, <code>save</code>, <code>batchSave</code>.</td>
    </tr>
    <tr>
      <td>config</td>
      <td>Partial&lt;GanttConfigOptions&gt;</td>
      <td><code>gantt.config</code>에 병합됩니다.</td>
    </tr>
    <tr>
      <td>plugins</td>
      <td>GanttPlugins</td>
      <td>활성화할 [Gantt 확장](/guides/extensions-list/)(예: [auto_scheduling](/guides/auto-scheduling/)).</td>
    </tr>
    <tr>
      <td>templates</td>
      <td>Partial&lt;GanttTemplates&gt;</td>
      <td><code>gantt.templates</code>에 병합됩니다.</td>
    </tr>
    <tr>
      <td>locale</td>
      <td>string | Record&lt;string, any&gt;</td>
      <td>로케일 이름 또는 로케일 객체.</td>
    </tr>
    <tr>
      <td>theme</td>
      <td>string</td>
      <td>스킨 이름.</td>
    </tr>
    <tr>
      <td>filter</td>
      <td>((task: Task) =&gt; boolean) | null</td>
      <td>작업 필터 프레디케이트.</td>
    </tr>
    <tr>
      <td>resourceFilter</td>
      <td>((resource: any) =&gt; boolean) | null</td>
      <td>리소스 필터 프레디케이트.</td>
    </tr>
    <tr>
      <td>modals</td>
      <td>GanttModals | null</td>
      <td>내장 삭제 확인 대화 상자를 재정의합니다.</td>
    </tr>
    <tr>
      <td>groupTasks</td>
      <td>any</td>
      <td><code>gantt.groupBy</code>에 전달되는 그룹화 구성.</td>
    </tr>
    <tr>
      <td>inlineEditors</td>
      <td>Record&lt;string, Component&gt;</td>
      <td>인라인 편집기 유형 이름을 Vue 컴포넌트에 매핑합니다.</td>
    </tr>
    <tr>
      <td>customLightbox</td>
      <td>Component | null</td>
      <td>사용자 정의 Vue 작업 편집기 컴포넌트.</td>
    </tr>
    <tr>
      <td>events</td>
      <td>VueGanttEvents</td>
      <td>이벤트 이름과 핸들러를 연결하는 맵.</td>
    </tr>
    <tr>
      <td>htmlTemplatePolicy</td>
      <td>HtmlTemplatePolicy</td>
      <td>템플릿 함수에서 반환된 문자열 값을 렌더링하는 방식을 제어합니다. <code>"basic-sanitize"</code> (기본값)는 화이트리스트 방식으로 반환된 HTML을 정제합니다: 안전한 포맷, 클래스, 제한된 인라인 스타일, <code>data-*</code> 속성과 <code>img</code>는 유지되지만 스크립트, 이벤트 핸들러 및 위험한 URL은 제거됩니다. <code>"escape"</code>는 문자열을 텍스트로 렌더링하고, <code>"unsafe-html"</code>은 원시 문자열을 렌더링합니다(v10 이전 동작). 사용자 정의 새니타이저 객체(<code>mode: "sanitize"</code>와 <code>sanitize(html)</code> 함수)를 사용하면 DOMPurify와 같은 라이브러리를 연결할 수 있습니다. 템플릿별로 제어하려면 내보낸 <code>allowRawHTML()</code> 헬퍼로 개별 템플릿 함수를 래핑하십시오. [마이그레이션 노트](/migration#91---100)를 참고하십시오.</td>
    </tr>
  </tbody>
</table>

## 데이터 컬렉션 및 동기화 {#data-collections-and-synchronization}

Vue 상태를 원천으로 사용하는 경우 이 props를 사용하십시오:

- `tasks`, `links`
- 선택적 고급 데이터셋: `resources`, `resourceAssignments`, `baselines`

~~~vue
<VueGantt
  :tasks="tasks"
  :links="links"
  :resources="resources"
  :resourceAssignments="resourceAssignments"
  :baselines="baselines"
/>
~~~

동기화 동작 요약:

- 작업/링크 업데이트는 일반적으로 차이(diff) 기반입니다
- 큰 변경의 경우 래퍼가 reset/re-parse 방식으로 전환할 수 있습니다
- 고급 데이터셋은 데이터스토어를 통해 다시 구문 분석됩니다

모델 선택 및 콜백 전략에 대해서는 [데이터 바인딩 및 상태 관리 기초](integrations/vue/state/state-management-basics.md)를 참조하십시오.

## 구성, 템플릿, 플러그인, 테마, 로케일 {#config-templates-plugins-theme-locale}

명령형 API 호출 없이 일상적인 차트 설정을 하려면 이 props를 사용하십시오.

~~~vue
<script setup lang="ts">
const config = {
  scales: [
    { unit: "year", step: 1, format: "%Y" },
    { unit: "month", step: 1, format: "%F" }
  ],
  columns: [
    { name: "text", tree: true, width: "*" },
    { name: "start_date", align: "center" },
    { name: "duration", align: "center" },
    { name: "add", width: 44 }
  ]
};

const templates = {
  task_text: (_start, _end, task) => `#${task.id}: ${task.text}`
};
</script>

<template>
  <VueGantt
    :config="config"
    :templates="templates"
    :plugins="{ auto_scheduling: true }"
    theme="terrace"
    locale="en"
  />
</template>
~~~

### 줌 레벨 {#zoom-levels}

`config`의 `zoom` 속성은 [줌 확장](guides/zoom.md)에 전달됩니다: `levels`는 사용 가능한 스케일을 정의하고 `current`는 활성 스케일을 선택합니다. 둘 다 변경될 때 적용되므로 줌 레벨 세트를 런타임에 교체할 수 있습니다:

~~~vue
<script setup lang="ts">
import { computed, ref } from "vue";
import type { ZoomLevel } from "@dhx/vue-gantt";

const zoomLevels = ref<ZoomLevel[]>(quarterlyLevels);
const config = computed(() => ({
  zoom: { levels: zoomLevels.value, current: "month" }
}));
</script>

<template>
  <button @click="zoomLevels = monthlyLevels">Monthly scales</button>
  <VueGantt :config="config" />
</template>
~~~

레벨을 교체하면 확장이 다시 초기화되어 활성 레벨이 재설정됩니다 - 래퍼가 다시 적용할 수 있도록 config에 `current`를 유지하십시오.

## 이벤트, 생명주기 및 인스턴스 접근 {#events-lifecycle-and-instance-access}

### `events` {#events}

Gantt 이벤트 각각에 대해 래퍼 전용 props 대신 하나의 `events` 맵을 사용합니다:

~~~ts
const events = {
  onTaskCreated: task => {
    console.log(task);
    return true;
  },
  onBeforeLightbox: id => {
    console.log(id);
    return true;
  }
};
~~~

맵은 `VueGanttEvents`로 타입이 지정됩니다. 래퍼는 다음의 알려진 이벤트를 전체 타입 시그니처와 함께 선언합니다. 그 밖의 Gantt 이벤트 이름도 모두 허용됩니다(커스텀 이벤트는 문자열 키를 가진 핸들러로 타입이 지정됩니다).

| 이벤트 | 시그니처 | 비고 |
|-------|-----------|-------|
| `onBeforeLightbox` | `(taskId: string \| number) => boolean \| void` | 내장 라이트박스를 숨기려면 `false`를 반환합니다(예: 외부 편집기로 라우팅). |
| `onTaskCreated` | `(task: Task) => boolean \| void` | 작업 생성 취소 시 `false`를 반환합니다. |
| `onAfterTaskAdd` | `(id: string \| number, task: Task) => void` | 작업이 추가된 후 발생합니다. |
| `onAfterTaskUpdate` | `(id: string \| number, task: Task) => void` | 작업이 업데이트된 후 발생합니다. |
| `onAfterTaskDelete` | `(id: string \| number, task: Task) => void` | 작업이 삭제된 후 발생합니다. |
| `onAfterLinkAdd` | `(id: string \| number, link: Link) => void` | 의존성 링크가 추가된 후 발생합니다. |
| `onAfterLinkUpdate` | `(id: string \| number, link: Link) => void` | 의존성 링크가 업데이트된 후 발생합니다. |
| `onAfterLinkDelete` | `(id: string \| number, link: Link) => void` | 의존성 링크가 삭제된 후 발생합니다. |

전체 Gantt 이벤트 목록(위에 열거되지 않은 이벤트 포함)은 [Gantt 이벤트 개요](api/overview/events-overview.md)를 참조하십시오. 이러한 알려진 이벤트에 자동완성을 붙여 맵을 작성하려면 `defineGanttEvents(...)`를 사용하십시오.

### `@ready` {#ready}

`ready(instance)`는 초기화 및 첫 번째 동기화 이후 한 번 실행됩니다:

~~~vue
<VueGantt :events="events" @ready="onReady" />
~~~

### 컴포넌트 레퍼런스를 통한 `instance` {#instance-via-component-ref}

~~~ts
import { ref } from "vue";
import type { VueGanttRef } from "@dhtmlx/trial-vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);

function showToday() {
  ganttRef.value?.instance?.showDate(new Date());
}
~~~

props로는 처리하기 어려운 고급 작업에 이 방법을 사용하십시오.

## 데이터 전송: `load`, `save`, `batchSave` {#data-transport-load-save-batchsave}

`data` prop 형식:

~~~ts
interface VueGanttDataConfig {
  load?: string | ((gantt: GanttStatic) => DataSet | Promise<DataSet>);
  save?: string | RouterFunction;
  batchSave?: (changes: BatchChanges) => void;
}
~~~

### `load` {#load}

- URL 문자열 -> `gantt.load(url)`
- 함수 -> 동기식 또는 비동기 데이터셋 반환

### `save` {#save}

변경별 콜백 또는 dataProcessor를 통한 라우터 전송.

### `batchSave` {#batchsave}

대량 업데이트를 위한 그룹화된 콜백:

- `tasks`
- `links`
- `resources`
- `resourceAssignments`

~~~ts
const data = {
  batchSave: changes => {
    if (changes.tasks?.length) {
      console.log("task changes", changes.tasks);
    }
  }
};
~~~

자동 스케줄링이나 대량 편집과 같이 하나의 차트 동작이 많은 업데이트를 트리거할 수 있을 때는 `batchSave`를 사용하십시오.

## 커스터마이징 훅 {#customization-hooks}

### `customLightbox` {#customlightbox}

내장 작업 폼 UI를 Vue 컴포넌트로 교체합니다.

### `inlineEditors` {#inlineeditors}

Gantt의 인라인 편집기 타입 이름을 Vue 컴포넌트에 매핑합니다.

### `modals` {#modals}

삭제 확인을 재정의하고, `callback()`를 호출하여 삭제를 확정합니다.

~~~ts
const modals = {
  onBeforeTaskDelete: ({ task, callback }) => {
    if (window.confirm(`Delete task ${task.text}?`)) callback();
  }
};
~~~

실용적인 예제는 [맞춤화 패턴](integrations/vue/customization-patterns.md)을 참고하십시오.

## 그룹화, 필터링, 리소스, 캘린더, 마커 {#grouping-filtering-resources-calendars-markers}

이러한 props는 고급 타임라인 뷰에서 함께 자주 사용됩니다:

~~~vue
<VueGantt
  :groupTasks="groupConfig"
  :filter="taskFilter"
  :resourceFilter="resourceFilter"
  :calendars="calendars"
  :markers="markers"
  :resources="resources"
  :resourceAssignments="resourceAssignments"
/>
~~~

일반적인 사용법:

- 그룹화된 보기를 위한 `groupTasks`
- 집중 뷰를 위한 `filter` 및 `resourceFilter`
- 일정 규칙 및 타임라인 강조를 위한 `calendars`와 `markers`

## 내보낸 헬퍼와 컴포저블 {#exported-helpers-and-composables}

패키지는 기본 내보내기인 `VueGantt` 컴포넌트와 명명된 내보내기도 제공합니다.

`@dhtmlx/trial-vue-gantt` 또는 `@dhx/vue-gantt`에서 다음을 내보냅니다:

### 타입 내보내기 {#type-exports}

설치한 Vue 래퍼에서 타입을 가져옵니다. 래퍼는 코어 타입을 Vue에 특화된 타입과 함께 다시 내보냅니다. PRO 래퍼는 `@dhx/gantt`를 의존성으로 설치합니다.

**래퍼 소유 타입**

| 내보내기 | Description |
|--------|------------|
| `SerializedTask` | 날짜가 `Date \| string`인 사용자용 작업 형태. 스토어 상태, 초기 데이터, 그리고 `save`/`batchSave` 페이로드에 사용합니다. |
| `SerializedLink` | 사용자용 링크 형태. 스토어 상태 및 데이터 정의에서 `SerializedTask`와 함께 사용합니다. |
| `VueGanttRef` | 컴포넌트 ref를 통해 노출되는 값의 타입 - `{ instance: GanttStatic \| null }`. |
| `VueGanttDataConfig` | `data` prop의 형태 (`load`, `save`, `batchSave`). |
| `BatchChanges` | `data.batchSave`에 전달되는 인수 - 그룹화된 `tasks`/`links`/`resources`/`resourceAssignments` 변경 사항. |
| `DataCallbackChange` | `BatchChanges` 묶음 내의 개별 변경 항목 - `{ entity, action, data, id }`. |
| `Marker` | `markers` prop 항목의 형태. |
| `WrapperCalendar` | `calendars` prop에서 허용하는 래퍼 친화적 캘린더 형태(원시 `CalendarConfig`도 함께 사용 가능). |
| `GanttModals` | `modals` prop의 형태 - `onBeforeTaskDelete` 및 `onBeforeLinkDelete` 콜백 시그니처. |
| `CustomLightboxProps` | `customLightbox` 컴포넌트가 받는 props(`data`, `onSave`, `onCancel`, `onDelete`, `ganttInstance`). |
| `InlineEditorComponentProps` | 인라인 편집기 컴포넌트가 받는 props(`initialValue`, `task`, `save`, `cancel`, `ganttInstance`). |
| `VueGanttEvents` | `events` prop의 타입 - 알려진 이벤트와 문자열 키를 가진 커스텀 이벤트. |

**Gantt 엔진의 자주 쓰는 타입들**

래퍼는 기반이 되는 Gantt 엔진의 타입을 다시 내보냅니다. 아래 타입들은 래퍼 코드에서 가장 자주 등장하며, 각 행은 코어 타입이 Vue API의 어디에 나타나는지를 보여 줍니다.

| 내보내기 | 래퍼 코드에서 사용되는 위치 |
|--------|------------|
| `Task`, `Link` | 런타임의 작업/링크 형태들(`$` 접두사 속성 포함). 이벤트 핸들러, 템플릿 콜백 및 필터 함수 내부에서 사용됩니다. |
| `GanttStatic` | `ganttRef.value?.instance`의 타입 및 `@ready` 인수의 타입. |
| `GanttConfigOptions` | `config` prop에 전달되는 객체의 형태. |
| `GanttTemplates` | `templates` prop에 전달되는 객체의 형태. |
| `GanttPlugins` | `plugins` prop에 전달되는 객체의 형태. |
| `CalendarConfig` | 원시 Gantt 캘린더 형태 - `calendars` prop에서 `WrapperCalendar`의 대안으로 사용됩니다. |

Gantt 엔진의 다른 모든 타입도 래퍼에서 내보내집니다. 독립 실행형 라이브러리의 `@dhx/gantt`에서 임포트할 수 있는 이름이라면, 여기서는 `@dhx/vue-gantt`에서 임포트할 수 있습니다.

직접 소유한 데이터(Pinia 상태, `ref<>`, API 응답, 초기 리터럴)에는 `SerializedTask`와 `SerializedLink`를 사용하십시오. gantt가 소유한 데이터(이벤트 핸들러, 템플릿 콜백, 필터 함수 내부)에는 `Task`와 `Link`를 사용하십시오. 이때 런타임 작업 객체에는 내부의 `$` 접두사 속성이 포함됩니다.

### 헬퍼 팩토리 {#helper-factories}

- `defineGanttConfig(config)` — 타입이 보장된 구성 작성을 위한 헬퍼
- `defineGanttTemplates(templates)` — 타입이 보장된 템플릿 맵용 헬퍼
- `defineGanttEvents(events)` — 타입이 보장된 이벤트 맵 작성용 헬퍼
- `defineInlineEditors(inlineEditors)` — 타입이 보장된 인라인 편집기 맵용 헬퍼

이들은 **TypeScript 전용 항등(identity) 헬퍼**로, 런타임에는 `defineGanttTemplates(x)`가 `x`를 변경하지 않고 그대로 반환합니다. 동작 변화 없이 완전히 건너뛸 수 있습니다. 이들의 가치는 **객체 리터럴에 대한 타입 유지**에 있습니다: 변수에 직접 타입을 지정하지 않아도 `templates.task_text`, `config.scales[0].unit`, `events.onAfterTaskAdd` 등에서 자동완성을 받을 수 있습니다.

TypeScript에서 이를 건너뛰려면 변수에 직접 타입 주석을 달거나 prop에 리터럴을 인라인으로 직접 전달하면 됩니다:

~~~ts
// 옵션 1: 명시적 타입 주석
const templates: Partial<GanttTemplates> = {
  task_text: (_s, _e, task) => task.text
};

// 옵션 2: 리터럴에 대한 자동완성 도우미
const templates = defineGanttTemplates({
  task_text: (_s, _e, task) => task.text
});

// 옵션 3: 인라인 리터럴 - prop의 타입으로부터 추론
<VueGantt :templates="{ task_text: (_s, _e, task) => task.text }" />
~~~

### 컴포저블 {#composables}

래퍼는 인스턴스 측 호출을 래핑하는 컴포저블을 제공합니다. 각 컴포저블은 인스턴스를 사용할 수 있게 될 때까지 기다릴 수 있도록 `Ref<VueGanttRef | null>`를 받습니다.

#### `useGanttActions(ganttRef)` {#useganttactionsganttref}

래퍼에서 안전하게 사용할 수 있는 명령형 액션을 반환합니다:

| 메서드 | 시그니처 | 비고 |
|--------|-----------|-------|
| `undo()` | `() => void` | `plugins: { undo: true }` 필요. |
| `redo()` | `() => void` | `plugins: { undo: true }` 필요. |
| `render()` | `() => void` | 다시 그리기를 강제로 수행합니다 - 대량 변경 시에는 `instance.eachTask(...)`와 함께 사용하십시오. |
| `exportToPDF()` | `() => void` | `plugins: { export_api: true }` 필요. |
| `exportToPNG()` | `() => void` | `plugins: { export_api: true }` 필요. |
| `exportToExcel(config?)` | `(config?: object) => void` | `plugins: { export_api: true }` 필요. 내보내기 옵션은 `config`를 통해 전달합니다. |
| `exportToMSProject()` | `() => void` | `plugins: { export_api: true }` 필요. |

~~~ts
import { ref } from "vue";
import { useGanttActions, type VueGanttRef } from "@dhtmlx/trial-vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);
const actions = useGanttActions(ganttRef);

const exportPdf = () => actions.exportToPDF();
const exportExcel = () => actions.exportToExcel({ visual: "base-colors" });
~~~

#### `useWorkTime(ganttRef)` {#useworktimeganttref}

Gantt 작업 시간 API를 감싼 computed 래퍼를 반환합니다. 템플릿과 제약 계산에 유용합니다.

| 메서드 | 시그니처 |
|--------|-----------|
| `isWorkTime({ date, task?, unit? })` | `(args) => boolean` |
| `calculateEndDate({ start, duration, unit?, task? })` | `(args) => Date` |
| `calculateDuration({ start, end, task? })` | `(args) => number` |
| `getClosestWorkTime({ date, task?, unit, dir? })` | `(args) => Date` |

~~~ts
import { useWorkTime, type VueGanttRef } from "@dhtmlx/trial-vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);
const workTime = useWorkTime(ganttRef);

const templates = {
  scale_cell_class: (date: Date) =>
    workTime.value.isWorkTime({ date }) ? "" : "weekend"
};
~~~

#### `useGanttDatastore<T>(ganttRef, storeName)` {#useganttdatastoreganttref-storename}

임의의 Gantt 데이터스토어(예: `"task"`, `"link"`, `"resource"`)에 대한 계산된(computed) 리더를 반환합니다.

| 메서드 | 시그니처 |
|--------|-----------|
| `getItem(id)` | `(id: string \| number) => T \| null` |
| `getItems()` | `() => T[]` |
| `hasChild(id)` | `(id: string \| number) => boolean` |
| `getChildren(id)` | `(id: string \| number) => (string \| number)[]` |

~~~ts
import type { Task } from "@dhtmlx/trial-vue-gantt";
import { useGanttDatastore } from "@dhtmlx/trial-vue-gantt";

const taskStore = useGanttDatastore<Task>(ganttRef, "task");

const rootTasks = computed(() => taskStore.value.getChildren(0));
~~~

#### `useResourceAssignments(ganttRef)` {#useresourceassignmentsganttref}

리소스/작업 할당 데이터에 대한 계산된(computed) 리더를 반환합니다.

| 메서드 | 시그니처 |
|--------|-----------|
| `getResourceAssignments(resourceId, taskId?)` | `(resourceId: string \| number, taskId?: string \| number) => any[]` |
| `getTaskResources(taskId)` | `(taskId: string \| number) => any[]` |

~~~ts
import { useResourceAssignments } from "@dhtmlx/trial-vue-gantt";

const assignments = useResourceAssignments(ganttRef);

const showAssignments = (resourceId: string | number) => {
  console.log(assignments.value.getResourceAssignments(resourceId));
};
~~~

#### `useGanttEvent(ganttRef, eventName, handler)` {#usegantteventganttref-eventname-handler}

생명주기에 안전한 방식으로 단일 Gantt 이벤트를 연결합니다. 핸들러는 컴포넌트 언마운트 시 자동으로 분리되며, `ganttRef`, `eventName`, 또는 `handler`가 변경되면 다시 연결됩니다. 수동 제어를 위해 `{ detach }`를 반환합니다.

~~~ts
import { useGanttEvent } from "@dhtmlx/trial-vue-gantt";

const { detach } = useGanttEvent(ganttRef, "onTaskDblClick", id => {
  console.log("dbl-click", id);
});

// 필요 시 조기 해제
// detach();
~~~

한 번만 등록되는 리스너가 `events` 맵에 잘 맞지 않는 경우에 사용합니다(예: 로컬 상태에 따라 업데이트되거나 구독을 취소해야 하는 리스너).

### 고급 작업 폼 {#advanced-task-form}

유료 래퍼에서는 `:plugins`를 통해 `task_form: true`를 전달합니다. 마운트하기 전에 `getDefaultTaskFormSections()`를 사용하여 기본 제공 레이아웃을 복사하세요. `useTaskForm`을 사용하면 폼 상태를 ref로 접근하고 저장하기 전에 작업을 검증할 수 있습니다.

~~~vue
<script setup lang="ts">
import { ref } from "vue";
import VueGantt, { getDefaultTaskFormSections, useTaskForm } from "@dhx/vue-gantt";
import type { VueGanttRef } from "@dhx/vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);
const { isOpen, taskId } = useTaskForm(ganttRef, {
    validate: task => task.text?.trim() ? null : { description: "Enter a task name" }
});

const plugins = { task_form: true };
const config = {
    lightbox: {
        sections: getDefaultTaskFormSections("task"),
        project_sections: getDefaultTaskFormSections("project"),
        milestone_sections: getDefaultTaskFormSections("milestone")
    }
};
</script>

<template>
    <p v-if="isOpen">Editing task {{ taskId }}</p>
    <VueGantt ref="ganttRef" :plugins="plugins" :config="config" />
</template>
~~~

섹션 이름을 키로 하는 오류를 반환하거나, 저장을 허용하려면 `null`을 반환합니다. 클래식 라이트박스를 선택하려면 `config.lightbox.advanced`를 `false`로 설정하세요. 레이아웃 옵션과 검증에 대해서는 [고급 작업 양식](guides/advanced-task-form.md)을 참고하십시오.

## 다음에 읽을 내용 {#what-to-read-next}

- [Vue Gantt 개요](integrations/vue/overview.md)
- [맞춤화 패턴](integrations/vue/customization-patterns.md)
- [Vue Gantt의 데이터 바인딩 및 상태 관리](integrations/vue/state/state-management-basics.md)
- [Vue Gantt + Pinia 튜토리얼](integrations/vue/state/pinia.md)
