---
title: 在 VueGantt 中使用 DHTMLX Gantt 属性
sidebar_label: 配置
description: "VueGantt props、数据/生命周期契约以及导出的 Vue 助手/组合式函数参考。"
---

# 在 VueGantt 中使用 DHTMLX Gantt 属性

**仅限 PRO**（包括评估版构建）——props `resources`、`resourceAssignments`、`baselines`、`resourceFilter`、`markers` 和 `groupTasks`。请参阅[包装器可用性表](guides/editions-comparison.md#wrappers)。

Community 版会忽略这些 camelCase 和 kebab-case 形式的属性，并针对每项功能发出一次警告。在 Community 版中，`data.load` 和 `data.batchSave` 仅支持任务和链接。`useResourceAssignments`、`useEffortDriven`、`useWBS` 和 `useTaskForm` 需要 PRO 版，`useGanttActions` 上的 `undo` 和 `redo` 也是如此。在 Community 版中，`useWorkTime` 会忽略日历，启用 PRO 插件也不会激活它。

本页记录 `@dhtmlx/trial-vue-gantt` 和 `@dhx/vue-gantt` 公开的 Vue 包装器接口。

阅读[概览](integrations/vue/overview.md)或[快速上手](integrations/vue/quick-start.md)之后，可将本页用作参考。

## 可用 props {#available-props}

<table>
  <thead>
    <tr>
      <th>Prop</th>
      <th>类型</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>tasks</td>
      <td>Task[]</td>
      <td>在图表/网格中呈现的任务集合。</td>
    </tr>
    <tr>
      <td>links</td>
      <td>Link[]</td>
      <td>依赖项集合。</td>
    </tr>
    <tr>
      <td>resources</td>
      <td>any[] | null</td>
      <td>用于资源布局和资源相关 API 方法的资源数据集。</td>
    </tr>
    <tr>
      <td>resourceAssignments</td>
      <td>any[] | null</td>
      <td>资源分配数据集。</td>
    </tr>
    <tr>
      <td>baselines</td>
      <td>any[] | null</td>
      <td>基线数据集。</td>
    </tr>
    <tr>
      <td>markers</td>
      <td>Marker[] | null</td>
      <td>纵向时间线标记。</td>
    </tr>
    <tr>
      <td>calendars</td>
      <td>(WrapperCalendar | CalendarConfig)[] | null</td>
      <td>工作日历定义（包装器格式或原生 Gantt 配置）。</td>
    </tr>
    <tr>
      <td>data</td>
      <td>VueGanttDataConfig | null</td>
      <td>数据传输回调：<code>load</code>、<code>save</code>、<code>batchSave</code>。</td>
    </tr>
    <tr>
      <td>config</td>
      <td>Partial&lt;GanttConfigOptions&gt;</td>
      <td>合并至 <code>gantt.config</code>。</td>
    </tr>
    <tr>
      <td>plugins</td>
      <td>GanttPlugins</td>
      <td>要激活的 [Gantt 扩展](/guides/extensions-list/)（例如 [auto_scheduling](/guides/auto-scheduling/)）。</td>
    </tr>
    <tr>
      <td>templates</td>
      <td>Partial&lt;GanttTemplates&gt;</td>
      <td>合并至 <code>gantt.templates</code>。</td>
    </tr>
    <tr>
      <td>locale</td>
      <td>string | Record&lt;string, any&gt;</td>
      <td>本地化名称或本地化对象。</td>
    </tr>
    <tr>
      <td>theme</td>
      <td>string</td>
      <td>皮肤名称。</td>
    </tr>
    <tr>
      <td>filter</td>
      <td>((task: Task) =&gt; boolean) | null</td>
      <td>任务筛选谓词。</td>
    </tr>
    <tr>
      <td>resourceFilter</td>
      <td>((resource: any) =&gt; boolean) | null</td>
      <td>资源筛选谓词。</td>
    </tr>
    <tr>
      <td>modals</td>
      <td>GanttModals | null</td>
      <td>覆盖内置的删除确认对话框。</td>
    </tr>
    <tr>
      <td>groupTasks</td>
      <td>any</td>
      <td>传递给 <code>gantt.groupBy</code> 的分组配置。</td>
    </tr>
    <tr>
      <td>inlineEditors</td>
      <td>Record&lt;string, Component&gt;</td>
      <td>将内联编辑器类型名称映射到 Vue 组件。</td>
    </tr>
    <tr>
      <td>customLightbox</td>
      <td>Component | null</td>
      <td>自定义 Vue 任务编辑器组件。</td>
    </tr>
    <tr>
      <td>events</td>
      <td>VueGanttEvents</td>
      <td>事件名到处理程序的映射。</td>
    </tr>
    <tr>
      <td>htmlTemplatePolicy</td>
      <td>HtmlTemplatePolicy</td>
      <td>控制模板函数返回的字符串值如何呈现。<code>"basic-sanitize"</code>（默认）对返回的 HTML 进行白名单式清理：保留安全格式、类、受限的行内样式、<code>data-*</code> 属性和 <code>img</code>，移除脚本、事件处理程序和危险 URL。<code>"escape"</code> 将字符串渲染为文本；<code>"unsafe-html"</code> 直接渲染原始字符串（v10 之前的行为）；自定义清理器对象（<code>mode: "sanitize"</code>，并提供 <code>sanitize(html)</code> 函数）可让你接入诸如 DOMPurify 之类的库。若要对每个模板进行单独控制，请使用导出的 <code>allowRawHTML()</code> 助手对单独的模板函数进行包裹。另请参阅 [Migration notes](/migration#91---100)。</td>
    </tr>
  </tbody>
</table>

## 数据集合与同步 {#data-collections-and-synchronization}

当 Vue 状态为您的数据源时，请使用这些属性：

- `tasks`, `links`
- 可选的高级数据集：`resources`、`resourceAssignments`、`baselines`

~~~vue
<VueGantt
  :tasks="tasks"
  :links="links"
  :resources="resources"
  :resourceAssignments="resourceAssignments"
  :baselines="baselines"
/>
~~~

同步行为要点：

- 任务/链接更新通常基于差异比较（diff）
- 对于大规模变更，包装器可以切换为重置/重新解析
- 高级数据集通过其数据存储重新解析

关于模型选择和回调策略，请参见 [数据绑定与状态管理基础](integrations/vue/state/state-management-basics.md)。

## 配置、模板、插件、主题、语言环境 {#config-templates-plugins-theme-locale}

使用这些 props 进行日常的图表设置，而无需使用命令式 API 调用。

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

### 缩放级别 {#zoom-levels}

`config` 的 `zoom` 属性会传递给[缩放扩展](guides/zoom.md)：`levels` 定义可用的刻度，`current` 选择当前活动的刻度。两者在更改时都会被应用，因此可以在运行时替换这组缩放级别：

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

替换级别会重新初始化该扩展，从而重置当前活动级别——请在配置中保留 `current`，以便包装器重新应用它。

## 事件、生命周期与实例访问 {#events-lifecycle-and-instance-access}

### `events` {#events}

使用一个 `events` 映射，而不是为每个 Gantt 事件单独定义包装器专用的 props：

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

该映射的类型为 `VueGanttEvents`。包装器声明了以下已知事件及其完整类型签名；任何其他 Gantt 事件名称也会被接受（自定义事件的类型为以字符串为键的处理器）。

| 事件 | 签名 | 备注 |
|-------|-----------|-------|
| `onBeforeLightbox` | `(taskId: string \| number) => boolean \| void` | 返回 `false` 以抑制内置灯箱（例如跳转到外部编辑器）。 |
| `onTaskCreated` | `(task: Task) => boolean \| void` | 返回 `false` 以取消任务创建。 |
| `onAfterTaskAdd` | `(id: string \| number, task: Task) => void` | 任务添加后触发。 |
| `onAfterTaskUpdate` | `(id: string \| number, task: Task) => void` | 任务更新后触发。 |
| `onAfterTaskDelete` | `(id: string \| number, task: Task) => void` | 任务删除后触发。 |
| `onAfterLinkAdd` | `(id: string \| number, link: Link) => void` | 依赖链接添加后触发。 |
| `onAfterLinkUpdate` | `(id: string \| number, link: Link) => void` | 依赖链接更新后触发。 |
| `onAfterLinkDelete` | `(id: string \| number, link: Link) => void` | 依赖链接删除后触发。 |

如需查看完整的 Gantt 事件列表（包括上面未列出的事件），请参阅 [Gantt 事件总览](api/overview/events-overview.md)。使用 `defineGanttEvents(...)` 编写事件映射时，可获得这些已知事件的自动补全。

### `@ready` {#ready}

`ready(instance)` 在初始化完成并完成首次同步后触发一次：

~~~vue
<VueGantt :events="events" @ready="onReady" />
~~~

### 通过组件引用访问 `instance` {#instance-via-component-ref}

~~~ts
import { ref } from "vue";
import type { VueGanttRef } from "@dhtmlx/trial-vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);

function showToday() {
  ganttRef.value?.instance?.showDate(new Date());
}
~~~

对于无法通过 props 实现的高级操作，请使用此方式。

## 数据传输：`load`、`save`、`batchSave` {#data-transport-load-save-batchsave}

`data` prop 的形状：

~~~ts
interface VueGanttDataConfig {
  load?: string | ((gantt: GanttStatic) => DataSet | Promise<DataSet>);
  save?: string | RouterFunction;
  batchSave?: (changes: BatchChanges) => void;
}
~~~

### `load` {#load}

- URL 字符串 -> `gantt.load(url)`
- 函数 -> 返回同步或异步数据集

### `save` {#save}

针对每次变更的回调，或通过 dataProcessor 进行的路由传输。

### `batchSave` {#batchsave}

用于大批量更新的分组回调：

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

当一个图表操作可能触发多次更新时，请使用 `batchSave`。

## 自定义钩子 {#customization-hooks}

### `customLightbox` {#customlightbox}

用一个 Vue 组件替换内置的任务表单界面。

### `inlineEditors` {#inlineeditors}

将 Gantt 内联编辑器类型名称映射到 Vue 组件。

### `modals` {#modals}

覆盖删除确认对话框，并调用 `callback()` 以确认删除。

~~~ts
const modals = {
  onBeforeTaskDelete: ({ task, callback }) => {
    if (window.confirm(`Delete task ${task.text}?`)) callback();
  }
};
~~~

有关实际示例，请参阅[自定义模式](integrations/vue/customization-patterns.md)。

## 分组、筛选、资源、日历、标记 {#grouping-filtering-resources-calendars-markers}

这些 props 在高级时间线视图中经常一起使用：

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

常见用法：

- 将 `groupTasks` 用于分组视图
- 使用 `filter` 与 `resourceFilter` 筛选出需要关注的数据子集
- 使用 `calendars` 与 `markers` 表示日程规则与时间线高亮

## 导出的助手与组合式函数 {#exported-helpers-and-composables}

本包同时导出默认的 `VueGantt` 组件以及命名导出。

来自 `@dhtmlx/trial-vue-gantt` 或 `@dhx/vue-gantt`：

### 类型导出 {#type-exports}

请从你安装的 Vue 包装器中导入类型。它会将核心类型与 Vue 特定类型一并重新导出。PRO 包装器会将 `@dhx/gantt` 作为依赖项安装。

**包装器拥有的类型**

| 导出 | 描述 |
|--------|------------|
| `SerializedTask` | 面向用户的任务形状，日期为 `Date \| string`。用于 store 状态、初始数据，以及 `save`/`batchSave` 的载荷。 |
| `SerializedLink` | 面向用户的链接形状。与 `SerializedTask` 一起用于 store 状态和数据定义。 |
| `VueGanttRef` | 通过组件 ref 暴露的值的类型 - `{ instance: GanttStatic \| null }`。 |
| `VueGanttDataConfig` | `data` prop 的形状（`load`、`save`、`batchSave`）。 |
| `BatchChanges` | 传给 `data.batchSave` 的参数 - 按 `tasks`/`links`/`resources`/`resourceAssignments` 分组的变更。 |
| `DataCallbackChange` | 在一个 `BatchChanges` 桶中的单个变更条目 - `{ entity, action, data, id }`。 |
| `Marker` | `markers` prop 中各项的形状。 |
| `WrapperCalendar` | `calendars` prop 接受的包装器友好型日历形状（也接受原始的 `CalendarConfig`）。 |
| `GanttModals` | `modals` prop 的形状 - `onBeforeTaskDelete` 与 `onBeforeLinkDelete` 的回调签名。 |
| `CustomLightboxProps` | 你的 `customLightbox` 组件接收的 props（`data`、`onSave`、`onCancel`、`onDelete`、`ganttInstance`）。 |
| `InlineEditorComponentProps` | 你的内联编辑器组件接收的 props（`initialValue`、`task`、`save`、`cancel`、`ganttInstance`）。 |
| `VueGanttEvents` | `events` prop 的类型 - 已知事件以及字符串键名的自定义事件。 |

**来自 Gantt 引擎的常用类型**

包装器会重新导出底层 Gantt 引擎的类型。下表中的类型在包装器代码中最常用——每行将核心类型映射到它在 Vue API 中出现的位置。

| 导出 | 在包装器代码中的出现位置 |
|--------|------------|
| `Task`, `Link` | 运行时的任务/链接形状（包含以 `$` 为前缀的属性）。在事件处理程序、模板回调和筛选函数中使用。 |
| `GanttStatic` | `ganttRef.value?.instance` 的类型以及 `@ready` 参数的类型。 |
| `GanttConfigOptions` | 传给 `config` prop 的对象形状。 |
| `GanttTemplates` | 传给 `templates` prop 的对象形状。 |
| `GanttPlugins` | 传给 `plugins` prop 的对象形状。 |
| `CalendarConfig` | 原始 Gantt 日历形状——在 `calendars` prop 中可替代 `WrapperCalendar`。 |

Gantt 引擎的所有其他类型也会从包装器导出——如果你在独立库中可以从 `@dhx/gantt` 导入某个名称，那么在这里也可以从 `@dhx/vue-gantt` 导入。

使用 `SerializedTask` 与 `SerializedLink` 处理你自己拥有的数据（Pinia 状态、`ref<>`、API 响应、初始字面量）。使用 `Task` 与 `Link` 处理 Gantt 拥有的数据（在事件处理程序、模板回调、筛选函数中），此时运行时任务对象包含内部的 `$` 前缀属性。

### 助手工厂 {#helper-factories}

- `defineGanttConfig(config)` 用于编写类型化的配置
- `defineGanttTemplates(templates)` 用于类型化的模板映射
- `defineGanttEvents(events)` 用于编写类型化的事件映射
- `defineInlineEditors(inlineEditors)` 用于类型化的内联编辑器映射

这些都是**仅用于 TypeScript 的恒等辅助函数**——在运行时，`defineGanttTemplates(x)` 将原样返回 `x`。你可以完全跳过它们而不改变任何行为。它们的价值在于**保留对象字面量的类型**：你可以在 `templates.task_text`、`config.scales[0].unit`、`events.onAfterTaskAdd` 等上获得自动完成，而无需手动注解变量。

如果你在 TypeScript 中跳过它们，要么自行对变量进行注解，要么直接在 prop 上内联传递字面量：

~~~ts
// 方案 1：显式类型注解
const templates: Partial<GanttTemplates> = {
  task_text: (_s, _e, task) => task.text
};

// 方案 2：用于字面量自动完成的助手
const templates = defineGanttTemplates({
  task_text: (_s, _e, task) => task.text
});

// 方案 3：内联字面量 - 通过属性类型进行推断
<VueGantt :templates="{ task_text: (_s, _e, task) => task.text }" />
~~~

### 组合式函数 {#composables}

包装器暴露的组合式函数用于包装常见的实例端调用。每一个都需要一个 `Ref<VueGanttRef | null>`，以便等待实例变为可用。

#### `useGanttActions(ganttRef)` {#useganttactionsganttref}

返回可在包装器中安全使用的命令式操作：

| 方法 | 签名 | 备注 |
|--------|-----------|-------|
| `undo()` | `() => void` | 需要 `plugins: { undo: true }`。 |
| `redo()` | `() => void` | 需要 `plugins: { undo: true }`。 |
| `render()` | `() => void` | 强制重绘 - 与 `instance.eachTask(...)` 搭配用于批量变更。 |
| `exportToPDF()` | `() => void` | 需要 `plugins: { export_api: true }`。 |
| `exportToPNG()` | `() => void` | 需要 `plugins: { export_api: true }`。 |
| `exportToExcel(config?)` | `(config?: object) => void` | 需要 `plugins: { export_api: true }`。通过 `config` 传递导出选项。 |
| `exportToMSProject()` | `() => void` | 需要 `plugins: { export_api: true }`。 |

~~~ts
import { ref } from "vue";
import { useGanttActions, type VueGanttRef } from "@dhtmlx/trial-vue-gantt";

const ganttRef = ref<VueGanttRef | null>(null);
const actions = useGanttActions(ganttRef);

const exportPdf = () => actions.exportToPDF();
const exportExcel = () => actions.exportToExcel({ visual: "base-colors" });
~~~

#### `useWorkTime(ganttRef)` {#useworktimeganttref}

返回一个封装 Gantt 工作时间 API 的计算（computed）包装器。在模板和约束计算中很有用。

| 方法 | 签名 |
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

返回任意 Gantt 数据存储的计算读取器（例如 `"task"`、`"link"`、`"resource"`）。

| 方法 | 签名 |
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

返回资源/任务分配数据的计算读取器。

| 方法 | 签名 |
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

以生命周期安全的方式绑定单个 Gantt 事件。该处理程序在组件卸载时自动解除绑定；如果 `ganttRef`、`eventName` 或 `handler` 发生变化，则会重新绑定。返回 `{ detach }` 以便手动控制。

~~~ts
import { useGanttEvent } from "@dhtmlx/trial-vue-gantt";

const { detach } = useGanttEvent(ganttRef, "onTaskDblClick", id => {
  console.log("dbl-click", id);
});

// 可选：提前分离
// detach();
~~~

当一次性监听器无法很好地纳入 `events` 映射时（例如需要根据本地状态更新或取消订阅的监听器），请使用它。

### 高级任务表单 {#advanced-task-form}

在付费包装器中，通过 `:plugins` 传入 `task_form: true`。在挂载前使用 `getDefaultTaskFormSections()` 复制内置布局。使用 `useTaskForm` 以 ref 形式访问表单状态，并在保存前验证任务。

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

返回以部分名称为键的错误，或返回 `null` 以允许保存。若要选择经典灯箱，请将 `config.lightbox.advanced` 设置为 `false`。有关布局选项和验证，请参阅[高级任务表单](guides/advanced-task-form.md)。

## 下一步阅读 {#what-to-read-next}

- [Vue Gantt 概览](integrations/vue/overview.md)
- [自定义模式](integrations/vue/customization-patterns.md)
- [数据绑定与状态管理基础](integrations/vue/state/state-management-basics.md)
- [将 Vue Gantt 与 Pinia 结合使用](integrations/vue/state/pinia.md)
