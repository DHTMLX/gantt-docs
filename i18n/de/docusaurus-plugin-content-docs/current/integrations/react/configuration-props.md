---
title: Verwendung der DHTMLX Gantt-Eigenschaften in ReactGantt
sidebar_label: Konfiguration
description: "Vollständige Referenz der Wrapper-Props, die der Gantt-Konfiguration, Templates, Events und Datenspeichern zugeordnet sind"
---

# Verwendung der DHTMLX Gantt-Eigenschaften in ReactGantt

**Nur PRO** (einschließlich Evaluations-Builds) — die Props `resources`, `resourceAssignments`, `baselines`, `resourceFilter`, `markers` und `groupTasks`. Siehe die [Tabelle zur Wrapper-Verfügbarkeit](guides/editions-comparison.md#wrappers).

Community ignoriert diese Props und gibt pro Funktion einmal eine Warnung aus, selbst wenn TypeScript die Prop akzeptiert. In Community erhält `data.batchSave` nur Änderungen an Aufgaben und Links. Vorlagen für PRO-Funktionen haben keine Wirkung. In Community haben Kalendereinstellungen keine Wirkung, und das Aktivieren eines PRO-Plugins aktiviert es nicht.

Diese Seite beschreibt die von React Gantt akzeptierten Props und wie sie DHTMLX Gantt-Funktionen zugeordnet werden.

## Verfügbare Props {#available-props}

<table>
  <thead>
  <tr>
  <th>Prop</th>
  <th>Typ</th>
  <th>Beschreibung</th>
  </tr>
  </thead>
  <tbody>
  <tr>
  <td>tasks</td>
  <td>Task[]</td>
  <td>Ein Array von [Aufgabenobjekten](guides/supported-data-formats.md).</td>
  </tr>
  <tr>
  <td>links</td>
  <td>Link[]</td>
  <td>Ein Array von [Link-Objekten](guides/supported-data-formats.md).</td>
  </tr>
  <tr>
  <td>templates</td>
  <td>GanttTemplates</td>
  <td>Überschreibt [gantt.templates](api/other/templates.md), z. B.: [task_text](api/template/task_text.md), [task_class](api/template/task_class.md), [scale_cell_class](api/template/scale_cell_class.md).</td>
  </tr>
  <tr>
  <td>config</td>
  <td>GanttConfig</td>
  <td>In [gantt.config](api/overview/properties-overview.md) zusammengeführt, z. B.: [scales_config](api/config/scales.md), [columns_config](api/config/columns.md), [autosize_config](api/config/autosize.md). Gantt erhält eine eigene Kopie jedes Werts, daher kann die Prop aus eingefrorenem State stammen, und Gantt ändert Ihre Objekte nicht (siehe [Konfiguration & Props](integrations/react/overview.md#configuration--props)).</td>
  </tr>
  <tr>
  <td>calendars</td>
  <td>Calendar[]</td>
  <td>Ein Array von Arbeitskalendern. Beispiel: [Arbeitskalender](integrations/react/overview.md#working-calendars).</td>
  </tr>
  <tr>
  <td>resources</td>
  <td>Resource[]</td>
  <td>Ein Array von [Ressourcenobjekten](/guides/resource-management#manual-creation-of-data-store).</td>
  </tr>
  <tr>
  <td>baselines</td>
  <td>Baseline[]</td>
  <td>Ein Array von [Baseline-Objekten](/guides/inbuilt-baselines#loading-baselines-with-tasks).</td>
  </tr>
  <tr>
  <td>markers</td>
  <td>Marker[]</td>
  <td>Ein Array von Marker-Objekten für [Timeline-Marker](/guides/markers).</td>
  </tr>
  <tr>
  <td>plugins</td>
  <td>GanttPlugins</td>
  <td>[Gantt-Erweiterungen](/guides/extensions-list/), die aktiviert werden müssen (z. B.: [critical_path](/guides/critical-path/), [auto_scheduling](/guides/auto-scheduling/)).</td>
  </tr>
  <tr>
  <td>data</td>
  <td>( load?: string, save?: string|RouterFunction, batchSave?: BatchChanges)</td>
  <td>Erlaubt das Laden von Daten über den integrierten Gantt-Transport und bietet Callback-Funktionen für Änderungen an den Gantt-Daten.</td>
  </tr>
  <tr>
  <td>locale</td>
  <td>string</td>
  <td>Legt [gantt.i18n.setLocale(locale)](/guides/localization/) fest. Standardmäßig ist es "en".</td>
  </tr>
  <tr>
  <td>theme</td>
  <td>string</td>
  <td>Wendet [gantt.setSkin(theme)](/guides/skins/) an. Standardmäßig ist es "terrace".</td>
  </tr>
  <tr>
  <td>customLightbox</td>
  <td>ReactElement | null</td>
  <td>Eine React-Komponente, die die integrierte Lightbox ersetzt (siehe [Benutzerdefinierte Lightbox](/guides/custom-edit-form/).)</td>
  </tr>
  <tr>
  <td>inlineEditors</td>
  <td>( [editorType: string]: React.ComponentType )</td>
  <td>Ermöglicht die Zuordnung Ihrer React-basierten Inline-Editoren zur DHTMLX-Inline-Editor-Schnittstelle.</td>
  </tr>
  <tr>
  <td>groupTasks</td>
  <td>GroupConfig | boolean | null</td>
  <td>Gruppierungskonfigurationsobjekt oder false/null zum Deaktivieren der Gruppierung (siehe [Aufgaben gruppieren](api/method/groupby.md).).</td>
  </tr>
  <tr>
  <td>syncTaskOrder</td>
  <td>"changes" | "never"</td>
  <td>Steuert, wie die Zeilenreihenfolge des Arrays <code>tasks</code> in das Diagramm gelangt. <code>"changes"</code> (Standard) übernimmt die Reihenfolge des Arrays, wenn die Anwendung sie ändert; <code>"never"</code> behält die Zeilenreihenfolge des Diagramms bei. Siehe [Zeilenreihenfolge des Arrays tasks](integrations/react/overview.md#taskorder).</td>
  </tr>
  <tr>
  <td>filter</td>
  <td>((task: Task) =&gt; boolean) | null</td>
  <td>Eine Funktion, die verwendet wird, um Gantt-Aufgaben zu filtern.</td>
  </tr>
  <tr>
  <td>resourceFilter</td>
  <td>((resource: Resource) =&gt; boolean) | null</td>
  <td>Eine Funktion, die verwendet wird, um Ressourcen für das [Ressourcen-Panel](/guides/resource-management/) zu filtern.</td>
  </tr>
  <tr>
  <td>modals</td>
  <td>GanttModals</td>
  <td>Ermöglicht das Ersetzen der modalen Dialoge von <code>onBeforeTaskDelete</code> und <code>onBeforeLinkDelete</code> durch benutzerdefinierte Komponenten.</td>
  </tr>
  <tr>
  <td>htmlTemplatePolicy</td>
  <td>HtmlTemplatePolicy</td>
  <td>Steuert, wie Zeichenfolgen, die von Template-Funktionen zurückgegeben werden, gerendert werden. <code>"basic-sanitize"</code> (Standard) bereinigt das zurückgegebene HTML anhand einer Positivliste: sichere Formatierung, Klassen, eingeschränkte Inline-Stile, <code>data-*</code>-Attribute und <code>img</code> bleiben erhalten, während Skripte, Ereignis-Handler und gefährliche URLs entfernt werden. <code>"escape"</code> rendert die Zeichenfolge als Text; <code>"unsafe-html"</code> rendert die Rohzeichenfolge (Verhalten vor v10); ein benutzerdefiniertes Sanitizer-Objekt (<code>mode: "sanitize"</code> mit einer <code>sanitize(html)</code>-Funktion) erlaubt es, eine Bibliothek wie DOMPurify einzubinden. Zur Steuerung pro Template umschließen Sie einzelne Template-Funktionen mit der exportierten Hilfsfunktion <code>allowRawHTML()</code>. Siehe [Migrationshinweise](/migration#91---100).</td>
  </tr>
  <tr>
  <td>(Event-Props)</td>
  <td>Funktion</td>
  <td>Der Wrapper unterstützt außerdem das Übergeben von Event-Handler-Props, die DHTMLX Gantt-Ereignissen entsprechen. Zum Beispiel onTaskClick, onAfterTaskAdd usw. Wenn der Prop-Name dem Ereignisnamen entspricht, wird der Handler automatisch angehängt.</td>
  </tr>
  </tbody>
</table>

## Typ-Exporte {#type-exports}

Das Paket `@dhx/react-gantt` re-exportiert mehrere TypeScript-Typen, die Sie verwenden können, um Ihren Anwendungs-Code zu annotieren:

| Export | Beschreibung |
|--------|------------|
| `Task` | Internes Gantt-Aufgaben-Objekt. Datumswerte sind `Date`-Objekte; umfasst `$`-präfixierte System-Eigenschaften. Verwenden Sie es in Ereignis-Handlern und beim Arbeiten mit Daten, die Gantt besitzt. |
| `Link` | Internes Gantt-Link-Objekt. Verwenden Sie es in Ereignis-Handlern und beim Arbeiten mit Daten, die Gantt besitzt. |
| `SerializedTask` | Vom Benutzer sichtbare Aufgaben-Struktur für Store-Zustand, anfängliche Daten und Payloads von Save-Callbacks. Datumsfelder akzeptieren `Date \| string`. |
| `SerializedLink` | Vom Benutzer sichtbare Link-Struktur für Store-Zustand, anfängliche Daten und Payloads von Save-Callbacks. |

**Wann `SerializedTask` / `SerializedLink` statt `Task` / `Link` verwendet werden sollte:**

- **`SerializedTask` / `SerializedLink`** – für Daten, die Sie besitzen: Store-Zustand, API-Antworten, anfängliche Daten-Literale. Datumsfelder akzeptieren Strings (z. B. ISO-Daten).
- **`Task` / `Link`** – für Daten, die Gantt besitzt: innerhalb von Ereignis-Handlern, nachdem Gantt die Daten geparst hat. Datumsfelder sind `Date`-Objekte. `Task` enthält `$`-präfixierte interne Eigenschaften.

## Beispielverwendung {#example-usage}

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

## Zoom-Stufen {#zoom-levels}

Die Eigenschaft `zoom` von `config` wird an die [Zoom-Erweiterung](guides/zoom.md) übergeben: `levels` definiert die verfügbaren Skalen und `current` wählt die aktive aus. Beide werden angewendet, wenn sie sich ändern, sodass der Satz der Zoom-Stufen zur Laufzeit ersetzt werden kann:

~~~tsx
const [zoomLevels, setZoomLevels] = useState<ZoomLevel[]>(quarterlyLevels);

<button onClick={() => setZoomLevels(monthlyLevels)}>Monthly scales</button>
<ReactGantt
  tasks={tasks}
  config={{ zoom: { levels: zoomLevels, current: "month" } }}
/>
~~~

Das Ersetzen der Stufen initialisiert die Erweiterung neu, wodurch die aktive Stufe zurückgesetzt wird - behalten Sie `current` in der Konfiguration, damit der Wrapper sie erneut anwendet.

:::tip
[useZoom](integrations/react/hooks.md#usezoom) deckt dasselbe Szenario mit fertigem Zoom-Zustand und Steuerelementen ab und behält die aktive Stufe bei einem Wechsel der Stufen von selbst bei.
:::

## Verwendung von Event-Props {#using-event-props}

Sie können jedes DHTMLX Gantt-Ereignis als Prop übergeben. Zum Beispiel:

~~~js
<ReactGantt

  onTaskClick={(id, e) => {
    console.log('Task clicked:', id);
    return true; 
  }}

/>
~~~
Intern ruft der Wrapper [gantt.attachEvent("onBeforeTaskAdd", handler)](api/method/attachevent.md) auf, wenn Sie eine Prop mit dem Namen `onBeforeTaskAdd` übergeben. Für eine vollständige Ereignisliste siehe [DHTMLX Gantt API](api/overview/events-overview.md).


## Kombination von Props und der DHTMLX API {#combining-props-and-the-dhtmlx-api}

Die Bibliothek `@dhx/react-gantt` ist darauf ausgelegt, im Alltag so deklarativ wie möglich zu sein – die meisten Anwendungsfälle lassen sich über die Standard-Props lösen (wie tasks, links, resources, templates usw.). Es kann jedoch Situationen geben, in denen Sie tieferen Zugriff auf die Gantt-Engine benötigen. Beispielsweise für:

- [Arbeitszeitberechnungen](guides/working-time.md)
- [Auto-Scheduling](guides/auto-scheduling.md)-Logik oder fortgeschrittene Funktionen wie [Ressourcenberechnungen](guides/resource-management.md)
- Aufruf spezieller Methoden der [Gantt API](api/api-overview.md)

In diesen Fällen können Sie zwei zusätzliche Ansätze verwenden, um Zugriff auf die zugrunde liegende DHTMLX Gantt-Funktionalität zu erhalten:

- **[React-Hooks](integrations/react/hooks.md)**, die speziell vom Wrapper bereitgestellt werden, um eine Brücke zu den Datenspeichern und der Planungslogik von Gantt zu schlagen

- **Direkter Zugriff** auf die Gantt-Instanz über eine Ref, falls die integrierten Hooks nicht alle Bedürfnisse abdecken

### Verwendung integrierter Hooks {#using-built-in-hooks}

Die Bibliothek `@dhx/react-gantt` stellt Hooks für Ereignisabonnements, Ressourcenverwaltung, Zugriff auf Datenspeicher, Undo/Redo, Zoom, Selektion und Arbeitszeitberechnungen bereit.

Siehe die eigene Seite **[Hooks](integrations/react/hooks.md)** für die vollständige Referenz, einschließlich:

- [useGanttEvent](integrations/react/hooks.md#useganttevent) – Ereignisabonnements mit Lifecycle-Management
- [useResourceAssignments](integrations/react/hooks.md#useresourceassignments) – Abfragen und Mutationen von Ressourcen-Zuweisungen
- [useGanttDatastore](integrations/react/hooks.md#useganttdatastore) – schreibgeschützter Zugriff auf den Datenspeicher
- [useUndoRedo](integrations/react/hooks.md#useundoredo) – Undo/Redo-Status und -Aktionen
- [useZoom](integrations/react/hooks.md#usezoom) – Zoom-Steuerung und -Status
- [useSelection](integrations/react/hooks.md#useselection) – Verfolgung der Aufgaben-Selektion
- [useWorkTime](integrations/react/hooks.md#useworktime) – Arbeitszeitberechnungen

### Erweitertes Aufgabenformular {#advanced-task-form}

Aktivieren Sie im kostenpflichtigen Wrapper `task_form` über die Prop `plugins`. Verwenden Sie `getDefaultTaskFormSections()`, um vor dem Mounten ein integriertes Layout zu kopieren. Der Hook `useTaskForm` stellt Formularstatus und Aktionen bereit und kann Aufgaben vor dem Speichern validieren.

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

Geben Sie Fehler zurück, die den Abschnittsnamen als Schlüssel verwenden, oder geben Sie `null` zurück, um das Speichern zu erlauben. Um die klassische Lightbox auszuwählen, setzen Sie `config.lightbox.advanced` auf `false`. Layout-Optionen und Validierung finden Sie unter [Erweitertes Aufgabenformular](guides/advanced-task-form.md).

### Direkter Zugriff auf die Gantt-Instanz mit Ref {#direct-access-to-gantt-instance-with-ref}

Während Hooks die meisten fortgeschrittenen Bedürfnisse abdecken, möchten Sie möglicherweise dennoch direkten Zugriff auf die gesamte Gantt-Instanz haben. Dafür bleibt der Ref-Ansatz verfügbar:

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
Wenn Sie Aufgaben oder Links über die direkte Gantt-Instanz ändern und sie gleichzeitig als React-Props liefern, halten Sie sie synchron. Andernfalls könnte das nächste React-Re-Render Ihre manuellen Änderungen überschreiben.
:::

Siehe [Zugriff auf die zugrunde liegende Gantt-API](integrations/react/overview.md#accessingtheunderlyingganttapi) für weitere Details.

