---
title: Using DHTMLX Gantt Properties in ReactGantt
sidebar_label: Configuration
description: "Full reference of wrapper props mapped to Gantt config, templates, events, and data stores"
---

# Using DHTMLX Gantt Properties in ReactGantt

**PRO only** (including evaluation builds) — the props `resources`, `resourceAssignments`, `baselines`, `resourceFilter`, `markers` and `groupTasks`. See the [wrapper availability table](guides/editions-comparison.md#wrappers).

Community ignores these props and warns once per feature, even if TypeScript accepts the prop. In Community, `data.batchSave` receives only task and link changes. Templates for PRO features have no effect. In Community, calendar settings have no effect and enabling a PRO plugin does not activate it.

This page describes the props accepted by React Gantt and how they map to DHTMLX Gantt features.

## Available Props

<table>
  <thead>
  <tr>
  <th>Prop</th>
  <th>Type</th>
  <th>Description</th>
  </tr>
  </thead>
  <tbody>
  <tr>
  <td>tasks</td>
  <td>Task[]</td>
  <td>An array of [task objects](guides/supported-data-formats.md).</td>
  </tr>
  <tr>
  <td>links</td>
  <td>Link[]</td>
  <td>An array of [link objects](guides/supported-data-formats.md).</td>
  </tr>
  <tr>
  <td>templates</td>
  <td>GanttTemplates</td>
  <td>Overrides [gantt.templates](api/other/templates.md), for example: [task_text](api/template/task_text.md), [task_class](api/template/task_class.md), [scale_cell_class](api/template/scale_cell_class.md).</td>
  </tr>
  <tr>
  <td>config</td>
  <td>GanttConfig</td>
  <td>Merged into [gantt.config](api/overview/properties-overview.md), for example: [scales_config](api/config/scales.md), [columns_config](api/config/columns.md), [autosize_config](api/config/autosize.md). Gantt gets its own copy of each value, so the prop can come from frozen state, and Gantt doesn't change your objects (see [Configuration & Props](integrations/react/overview.md#configuration--props)).</td>
  </tr>
  <tr>
  <td>calendars</td>
  <td>Calendar[]</td>
  <td>An array of work calendars. Example: [Working Calendars](integrations/react/overview.md#working-calendars).</td>
  </tr>
  <tr>
  <td>resources</td>
  <td>Resource[]</td>
  <td>An array of [resource objects](/guides/resource-management#manual-creation-of-data-store).</td>
  </tr>
  <tr>
  <td>baselines</td>
  <td>Baseline[]</td>
  <td>An array of [baseline objects](/guides/inbuilt-baselines#loading-baselines-with-tasks).</td>
  </tr>
  <tr>
  <td>markers</td>
  <td>Marker[]</td>
  <td>An array of marker objects for [timeline markers](/guides/markers).</td>
  </tr>
  <tr>
  <td>plugins</td>
  <td>GanttPlugins</td>
  <td>[Gantt extensions](/guides/extensions-list/) that need to be activated (for example: [critical_path](/guides/critical-path/), [auto_scheduling](/guides/auto-scheduling/)).</td>
  </tr>
  <tr>
  <td>data</td>
  <td>( load?: string, save?: string|RouterFunction, batchSave?: BatchChanges)</td>
  <td>Allows loading data via the built-in Gantt transport and provides callbacks for changes made to Gantt data.</td>
  </tr>
  <tr>
  <td>locale</td>
  <td>string</td>
  <td>Sets [gantt.i18n.setLocale(locale)](/guides/localization/). Defaults to "en".</td>
  </tr>
  <tr>
  <td>theme</td>
  <td>string</td>
  <td>Applies [gantt.setSkin(theme)](/guides/skins/). Defaults to "terrace".</td>
  </tr>
  <tr>
  <td>customLightbox</td>
  <td>ReactElement | null</td>
  <td>A React component that replaces the built-in Lightbox (see [Custom Lightbox](/guides/custom-edit-form/).)</td>
  </tr>
  <tr>
  <td>inlineEditors</td>
  <td>( [editorType: string]: React.ComponentType )</td>
  <td>Allows mapping your React-based inline editors to DHTMLX's inline editor interface.</td>
  </tr>
  <tr>
  <td>groupTasks</td>
  <td>GroupConfig | boolean | null</td>
  <td>Grouping configuration object or false/null to disable grouping (see [Grouping Tasks ](api/method/groupby.md).).</td>
  </tr>
  <tr>
  <td>syncTaskOrder</td>
  <td>"changes" | "never"</td>
  <td>Controls how the row order of the <code>tasks</code> array reaches the chart. <code>"changes"</code> (default) applies the order of the array when the application changes it; <code>"never"</code> keeps the row order of the chart. See [Row order of the tasks array](integrations/react/overview.md#taskorder).</td>
  </tr>
  <tr>
  <td>filter</td>
  <td>((task: Task) =&gt; boolean) | null</td>
  <td>A function used to filter Gantt tasks.</td>
  </tr>
  <tr>
  <td>resourceFilter</td>
  <td>((resource: Resource) =&gt; boolean) | null</td>
  <td>A function used to filter resources for the [Resource Panel](/guides/resource-management/).</td>
  </tr>
  <tr>
  <td>modals</td>
  <td>GanttModals</td>
  <td>Allows replacing <code>onBeforeTaskDelete</code> and <code>onBeforeLinkDelete</code> modals with custom components.</td>
  </tr>
  <tr>
  <td>htmlTemplatePolicy</td>
  <td>HtmlTemplatePolicy</td>
  <td>Controls how string values returned from template functions are rendered. <code>"basic-sanitize"</code> (default) allowlist-sanitizes the returned HTML: safe formatting, classes, limited inline styles, <code>data-*</code> attributes and <code>img</code> are kept, while scripts, event handlers and dangerous URLs are removed. <code>"escape"</code> renders the string as text; <code>"unsafe-html"</code> renders the raw string (pre-v10 behavior); a custom sanitizer object (<code>mode: "sanitize"</code> with a <code>sanitize(html)</code> function) lets you plug in a library such as DOMPurify. For per-template control, wrap individual template functions with the exported <code>allowRawHTML()</code> helper. See [Migration notes](/migration#91---100).</td>
  </tr>
  <tr>
  <td>(Event Props)</td>
  <td>Function</td>
  <td>The wrapper also supports passing event handler props that correspond to DHTMLX Gantt events. For example, onTaskClick, onAfterTaskAdd, etc. If the prop name matches the event name, it's attached automatically.</td>
  </tr>
  </tbody>
</table>

## Type Exports

The `@dhx/react-gantt` package re-exports several TypeScript types that you can use to annotate your application code:

| Export | Description |
|--------|------------|
| `Task` | Internal Gantt task object. Dates are `Date` objects; includes `$`-prefixed system properties. Use inside event handlers and when working with data that Gantt owns. |
| `Link` | Internal Gantt link object. Use inside event handlers and when working with data that Gantt owns. |
| `SerializedTask` | User-facing task shape for store state, initial data, and save callback payloads. Date properties accept `Date \| string`. |
| `SerializedLink` | User-facing link shape for store state, initial data, and save callback payloads. |

**When to use `SerializedTask` / `SerializedLink` vs `Task` / `Link`:**

- **`SerializedTask` / `SerializedLink`** - for data you own: store state, API responses, initial data literals. Date fields accept strings (e.g. ISO dates).
- **`Task` / `Link`** - for data Gantt owns: inside event handlers, after Gantt parses the data. Date fields are `Date` objects. `Task` includes `$`-prefixed internal properties.

## Example Usage

~~~jsx
<ReactGantt
  tasks={tasks}
  links={links}
  theme="material"
  locale="en"
  config={{
    scales: [
      { unit: "year", step: 1, format: "%Y" },
      { unit: "month", step: 1, format: "%M" }
    ],
    columns: [
      { name: "text", tree: true, width: '*' },
      { name: "start_date", align: "center" },
      { name: "duration", align: "center" },
      { name: "add" }
    ],
    // any other gantt.config you want
  }}
  onTaskClick={(id, e) => {
    console.log('Task clicked:', id);
    return true; 
  }}
  templates={{
    task_text: (start, end, task) => `#${task.id}: ${task.text}`,
  }}
/>
~~~

## Zoom Levels

The `zoom` property of `config` is passed to the [Zoom extension](guides/zoom.md): `levels` defines the available scales and `current` selects the active one. Both are applied when they change, so the set of zoom levels can be replaced at runtime:

~~~tsx
const [zoomLevels, setZoomLevels] = useState<ZoomLevel[]>(quarterlyLevels);

<button onClick={() => setZoomLevels(monthlyLevels)}>Monthly scales</button>
<ReactGantt
  tasks={tasks}
  config={{ zoom: { levels: zoomLevels, current: "month" } }}
/>
~~~

Replacing the levels re-initializes the extension, which resets the active level - keep `current` in the config so the wrapper re-applies it.

:::tip
[useZoom](integrations/react/hooks.md#usezoom) covers the same scenario with ready-made zoom state and controls, and preserves the active level across a change of the levels by itself.
:::

## Using Event Props

You can pass any DHTMLX Gantt event as a prop. For example:

~~~js
<ReactGantt

  onTaskClick={(id, e) => {
    console.log('Task clicked:', id);
    return true; 
  }}

/>
~~~
Internally, the wrapper calls [gantt.attachEvent("onBeforeTaskAdd", handler)](api/method/attachevent.md) if you pass a prop named `onBeforeTaskAdd`. For a full event list, see [DHTMLX Gantt API](api/overview/events-overview.md).


## Combining Props and the DHTMLX API

The `@dhx/react-gantt` library is designed to be as declarative as possible for day-to-day usage - most use cases can be addressed through the standard props (such as tasks, links, resources, templates, etc.). However, there may be scenarios where you need a deeper access to the Gantt engine. For example, for:

- [Worktime calculations](guides/working-time.md)
- [Auto scheduling](guides/auto-scheduling.md) logic or advanced features like [resource computations](guides/resource-management.md)
- Calling any of specialized methods of the [Gantt API](api/api-overview.md)

In these cases, you can use two additional approaches to tap into the underlying DHTMLX Gantt functionality:

- **[React hooks](integrations/react/hooks.md)** specifically provided by the wrapper to bridge Gantt's data stores and scheduling logic

- **Direct access** to the Gantt instance via a ref if the built-in hooks don't cover all your needs

### Using built-in hooks

The `@dhx/react-gantt` library provides hooks for event subscriptions, resource management, datastore access, undo/redo, zoom, selection, and work time calculations.

See the dedicated **[Hooks](integrations/react/hooks.md)** page for the complete reference, including:

- [useGanttEvent](integrations/react/hooks.md#useganttevent) - event subscriptions with lifecycle management
- [useResourceAssignments](integrations/react/hooks.md#useresourceassignments) - resource assignment queries and mutations
- [useGanttDatastore](integrations/react/hooks.md#useganttdatastore) - read-only datastore access
- [useUndoRedo](integrations/react/hooks.md#useundoredo) - undo/redo state and actions
- [useZoom](integrations/react/hooks.md#usezoom) - zoom control and state
- [useSelection](integrations/react/hooks.md#useselection) - task selection tracking
- [useWorkTime](integrations/react/hooks.md#useworktime) - work time calculations

### Advanced task form

In the paid wrapper, enable `task_form` through the `plugins` prop. Use `getDefaultTaskFormSections()` to copy a built-in layout before mounting. The `useTaskForm` hook exposes form state and actions and can validate tasks before saving.

~~~tsx
import { useRef } from "react";
import ReactGantt, { getDefaultTaskFormSections, useTaskForm } from "@dhx/react-gantt";
import type { ReactGanttRef } from "@dhx/react-gantt";

const plugins = { task_form: true };
const config = {
    lightbox: {
        sections: getDefaultTaskFormSections("task"),
        project_sections: getDefaultTaskFormSections("project"),
        milestone_sections: getDefaultTaskFormSections("milestone")
    }
};

function TaskChart() {
    const ganttRef = useRef<ReactGanttRef>(null);
    const form = useTaskForm(ganttRef, {
        validate: task => task.text?.trim() ? null : { description: "Enter a task name" }
    });

    return <>
        {form.isOpen && <p>Editing task {form.taskId}</p>}
        <ReactGantt ref={ganttRef} plugins={plugins} config={config} />
    </>;
}
~~~

Return errors keyed by section name, or return `null` to allow saving. To select the classic lightbox, set `config.lightbox.advanced` to `false`. See [Advanced Task Form](guides/advanced-task-form.md) for layout options and validation.

### Direct access to Gantt instance with ref

While hooks handle most advanced needs, you might still want direct access to the entire Gantt instance. For that, the ref approach remains available:

~~~tsx
import { useRef, useEffect } from 'react';
import ReactGantt, { ReactGanttRef } from '@dhx/react-gantt';

export function DirectRefExample({ tasks, links }) {
  const ganttRef = useRef<ReactGanttRef>(null);

  useEffect(() => {
    const gantt = ganttRef.current?.instance;
    if (!gantt) return;
    gantt.showDate(new Date());
  }, []);

  return <ReactGantt ref={ganttRef} tasks={tasks} links={links} />;
}
~~~

:::note
If you alter tasks or links via the direct Gantt instance while also feeding them as React props, keep them in sync. Otherwise, the next React re-render may overwrite your manual changes.
:::

See [Accessing the Underlying Gantt API](integrations/react/overview.md#accessingtheunderlyingganttapi) for more details.

