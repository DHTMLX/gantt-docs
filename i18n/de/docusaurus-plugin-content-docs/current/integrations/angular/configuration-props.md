---
title: Verwendung der DHTMLX Gantt-Eigenschaften in Angular Gantt
sidebar_label: Konfiguration
description: "Vollständige Referenz der Angular Gantt-Eingaben, Ausgaben, Callback-Verträge und Angular-spezifische Template-/Anpassungshilfen."
---

# Verwendung der DHTMLX Gantt-Eigenschaften in Angular Gantt

**Nur PRO** (einschließlich Evaluierungs-Builds) – die Eingaben `resources`, `resourceAssignments`, `baselines`, `resourceFilter`, `markers` und `groupTasks`. Siehe die [Tabelle zur Verfügbarkeit in den Wrappern](guides/editions-comparison.md#wrappers).

Die Community-Komponente enthält diese Eingaben nicht. Ist die Template-Prüfung von Angular aktiviert, kann das Binden an eine davon `NG8002` erzeugen. Entfernen Sie die Bindung oder verwenden Sie PRO. `GanttTaskFormService` erfordert ebenfalls PRO. In Community haben Kalendereinstellungen keine Wirkung, und das Aktivieren eines PRO-Plugins aktiviert dieses nicht.

Diese Seite dokumentiert die öffentliche Wrapper-Oberfläche von `@dhtmlx/trial-angular-gantt` und `@dhx/angular-gantt`.

## Verfügbare Eingaben {#available-inputs}

<table>
  <thead>
    <tr>
      <th>Eingabe</th>
      <th>Typ</th>
      <th>Beschreibung</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>tasks</td>
      <td>any[]</td>
      <td>Aufgabensammlung, die im Diagramm/Grid gerendert wird. Erforderlich.</td>
    </tr>
    <tr>
      <td>links</td>
      <td>any[]</td>
      <td>Abhängigkeits-Sammlung. Erforderlich.</td>
    </tr>
    <tr>
      <td>resources</td>
      <td>any[] | null</td>
      <td>Ressourcendatensatz für Ressourcen-Layouts und Ressourcen-API-Methoden.</td>
    </tr>
    <tr>
      <td>resourceAssignments</td>
      <td>any[] | null</td>
      <td>Datensatz der Ressourcen-Zuweisungen.</td>
    </tr>
    <tr>
      <td>baselines</td>
      <td>any[] | null</td>
      <td>Baseline-Datensatz.</td>
    </tr>
    <tr>
      <td>config</td>
      <td>Partial&lt;GanttConfigOptions&gt; | null</td>
      <td>In <code>gantt.config</code> zusammengeführt.</td>
    </tr>
    <tr>
      <td>templates</td>
      <td>AngularGanttTemplates | null</td>
      <td>In <code>gantt.templates</code> zusammengeführt; Template-Funktionen können Angular-Template-Deskriptoren zurückgeben.</td>
    </tr>
    <tr>
      <td>plugins</td>
      <td>Record&lt;string, any&gt; | null</td>
      <td>Zuordnung zur Plugin-Aktivierung (zum Beispiel: [critical_path](/guides/critical-path/), [auto_scheduling](/guides/auto-scheduling/)).</td>
    </tr>
    <tr>
      <td>calendars</td>
      <td>Calendar[] | null</td>
      <td>Arbeitskalender-Definitionen, die nach <code>id</code> synchronisiert werden.</td>
    </tr>
    <tr>
      <td>markers</td>
      <td>Marker[] | null</td>
      <td>Vertikale Timeline-Marker, synchronisiert über <code>id</code>.</td>
    </tr>
    <tr>
      <td>locale</td>
      <td>string | null</td>
      <td>Locale-Name, der an <code>gantt.i18n.setLocale(...)</code> übergeben wird.</td>
    </tr>
    <tr>
      <td>theme</td>
      <td>string | null</td>
      <td>Skin-Name, der an <code>gantt.setSkin(...)</code> übergeben wird, sofern verfügbar.</td>
    </tr>
    <tr>
      <td>data</td>
      <td>AngularGanttDataConfig | null</td>
      <td>Transport-Callbacks: <code>load</code>, <code>save</code>, <code>batchSave</code>.</td>
    </tr>
    <tr>
      <td>events</td>
      <td>AngularGanttEvents | null</td>
      <td>Zuordnung von Ereignisnamen zu Handlern für Gantt-Ereignisse.</td>
    </tr>
    <tr>
      <td>customLightbox</td>
      <td>CustomLightboxConfig | null</td>
      <td>Ersetzt die integrierte Lightbox durch eine Angular-Komponente.</td>
    </tr>
    <tr>
      <td>groupTasks</td>
      <td>any</td>
      <td>Gruppierungs-Konfiguration, die an <code>gantt.groupBy(...)</code> übergeben wird; verwenden Sie <code>false</code> zum Deaktivieren.</td>
    </tr>
    <tr>
      <td>filter</td>
      <td>TaskFilter</td>
      <td>Eine Funktion zur Filterung der Gantt-Aufgaben.</td>
    </tr>
    <tr>
      <td>resourceFilter</td>
      <td>ResourceFilter</td>
      <td>Prädikat zum Filtern von Zeilen im konfigurierten Ressourcen-Datenspeicher.</td>
    </tr>
    <tr>
      <td>htmlTemplatePolicy</td>
      <td>HtmlTemplatePolicy</td>
      <td>Steuert, wie Zeichenfolgen, die von Template-Funktionen zurückgegeben werden, gerendert werden. <code>"basic-sanitize"</code> (Standard) bereinigt das zurückgegebene HTML anhand einer Allowlist: sichere Formatierungen, Klassen, eingeschränkte Inline-Stile, <code>data-*</code>-Attribute und <code>img</code> bleiben erhalten, während Skripte, Event-Handler und gefährliche URLs entfernt werden. <code>"escape"</code> rendert die Zeichenfolge als Text; <code>"unsafe-html"</code> rendert die rohe Zeichenfolge (Verhalten vor Version 10); ein benutzerdefiniertes Sanitizer-Objekt (<code>mode: "sanitize"</code> mit einer <code>sanitize(html)</code>-Funktion) ermöglicht es Ihnen, eine Bibliothek wie DOMPurify zu verwenden. Zur Steuerung je Template umschließen Sie einzelne Template-Funktionen mit dem exportierten Helfer <code>allowRawHTML()</code>. Siehe [Migrationshinweise](/migration#91---100).</td>
    </tr>
  </tbody>
</table>

## Outputs und Instanzzugriff {#outputs-and-instance-access}

### `(ready)` {#ready}

Der Wrapper gibt `ready` einmal nach der Initialisierung und der anfänglichen Synchronisierung aus.

Payload-Form des Events:

~~~ts
{ instance: GanttStatic }
~~~

~~~html
<dhx-gantt [tasks]="tasks" [links]="links" (ready)="onReady($event)"></dhx-gantt>
~~~

### `instance` über `@ViewChild` {#instance-via-viewchild}

Verwenden Sie `@ViewChild(DhxGanttComponent)`, wenn Sie direkten imperativen Zugriff benötigen.

~~~ts
@ViewChild(DhxGanttComponent) ganttCmp?: DhxGanttComponent;

showToday(): void {
  this.ganttCmp?.instance?.showDate(new Date());
}
~~~

## Datensammlungen und Synchronisierung {#data-collections-and-synchronization}

Verwenden Sie diese Eingaben, wenn der Angular-Zustand oder ein RxJS-Store Ihre Quelle der Wahrheit ist:

- `tasks`, `links`
- optionale fortgeschrittene Stores: `resources`, `resourceAssignments`, `baselines`

~~~html
<dhx-gantt
  [tasks]="tasks"
  [links]="links"
  [resources]="resources"
  [resourceAssignments]="resourceAssignments"
  [baselines]="baselines">
</dhx-gantt>
~~~

Das Synchronisierungsverhalten im Überblick:

- Aufgaben-/Link-Updates basieren bei Routineänderungen auf Differenzen (diff-basiert),
- der Wrapper kann auf Reset/Neu-Parsen umschalten, wenn ein Diff nicht sicher bzw. nicht effektiv ist,
- Ressourcen-/Zuweisungs-/Baseline-Speicher werden über Gantt-Datenspeicher aktualisiert.

Verwenden Sie für Modellabwägungen [Datenbindung und Grundlagen der Zustandsverwaltung](integrations/angular/state/state-management-basics.md).

## Konfiguration, Vorlagen, Plugins, Theme, Locale {#config-templates-plugins-theme-locale}

Verwenden Sie diese Eingaben für deklarative Diagrammkonfiguration statt imperativer `instance`-Aufrufe.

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

### Aktualisierungsverhalten zur Laufzeit {#runtime-update-behavior}

- `locale`, `theme`, `config`, `templates` und `plugins` können nach der Initialisierung aktualisiert werden.
- Wenn sich die Form von `config.layout` ändert (nicht nur verschachtelte Werte), kann der Wrapper das Gantt-Layout neu initialisieren.
- Halten Sie die Objektidentität stabil, wenn sich nichts geändert hat, um unnötige Neu-Anwendungen zu vermeiden.

### Zoom-Stufen {#zoom-levels}

Die Eigenschaft `zoom` von `config` wird an die [Zoom-Erweiterung](guides/zoom.md) übergeben: `levels` definiert die verfügbaren Skalen und `current` wählt die aktive aus. Beide werden angewendet, wenn sie sich ändern, sodass der Satz der Zoom-Stufen zur Laufzeit ersetzt werden kann:

~~~ts
zoomLevels: ZoomLevel[] = quarterlyLevels;

config = { zoom: { levels: this.zoomLevels, current: "month" } };

switchLevels(): void {
  this.zoomLevels = monthlyLevels;
  // pass a new config object so the change is detected
  this.config = { zoom: { levels: this.zoomLevels, current: "month" } };
}
~~~

Beim Ersetzen der Stufen wird die Erweiterung neu initialisiert, wodurch die aktive Stufe zurückgesetzt wird – behalten Sie `current` in der Konfiguration, damit der Wrapper sie erneut anwendet.

## `events`-Eingabe {#events-input}

Verwenden Sie eine einzige Event-Map statt vieler Angular-Outputs.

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

Der Wrapper akzeptiert über dieselbe Map sowohl eine typisierte Teilmenge gängiger Events als auch beliebige Event-Namen.

## Daten-Transport: `load`, `save`, `batchSave` {#data-transport-load-save-batchsave}

Form der `data`-Eingabe:

~~~ts
interface AngularGanttDataConfig {
  load?: string | ((gantt: any) => any | Promise<any>);
  save?: string | ((entity: string, action: string, data: any, id: string | number) => any);
  batchSave?: (changes: BatchChanges) => void;
}
~~~

### `load` {#load}

- URL-Zeichenfolge -> Wrapper ruft `gantt.load(url)` auf.
- Funktion -> Wrapper ruft sie mit der Gantt-Instanz auf und parst das zurückgegebene Sync/Async-Dataset.

~~~ts
dataConfig = {
  load: async (gantt) => {
    const response = await fetch('/api/gantt');
    const dataset = await response.json();
    return dataset;
  },
};
~~~

`load` ist für das initiale Laden vorgesehen. Der Wrapper wendet es einmal pro Komponentenlebenszyklus an.

### `save` {#save}

Callback pro Änderung oder Transport (verbunden über `gantt.createDataProcessor(save)`).

~~~ts
dataConfig = {
  save: (entity, action, data, id) => {
    console.log(entity, action, data, id);
  },
};
~~~

### `batchSave` {#batchsave}

Gebündelter Callback für Änderungen mit hohem Volumen (Auto-Scheduling, Massenbearbeitungen, verkettete Updates).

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

Das Warteschlangenverhalten im Überblick:

- kurzfristiges Bündeln (kleines Entprellfenster),
- Zusammenführen von `create` + `update` zu einem `create` mit dem neuesten Payload,
- Entfernen von `create` + `delete`-Paaren,
- Entfernen des internen `!nativeeditor_status` aus Payloads.

## Erweitertes Aufgabenformular {#advanced-task-form}

Übergeben Sie im kostenpflichtigen Wrapper `task_form: true` über `[plugins]`. Verwenden Sie `getDefaultTaskFormSections()`, um vor dem Mounten ein integriertes Layout zu kopieren. Stellen Sie `GanttTaskFormService` in der Komponente bereit und verbinden Sie ihn, wenn der Wrapper `ready` auslöst. Der Service stellt den Formularstatus als Signals bereit und kann Aufgaben vor dem Speichern validieren.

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

Lesen Sie `form.isOpen()`, um zu prüfen, ob das Formular geöffnet ist. Geben Sie Fehler mit dem Abschnittsnamen als Schlüssel zurück, oder geben Sie `null` zurück, um das Speichern zu erlauben. Um die klassische Lightbox auszuwählen, setzen Sie `config.lightbox.advanced` auf `false`. Layout-Optionen und Validierung finden Sie unter [Erweitertes Aufgabenformular](guides/advanced-task-form.md).

## `customLightbox`-Eingabe {#customlightbox-input}

Verwenden Sie `customLightbox`, um die integrierte Gantt-Lightbox durch eine Angular-Komponente zu ersetzen.

~~~ts
import type { CustomLightboxConfig } from '@dhtmlx/trial-angular-gantt';

customLightbox: CustomLightboxConfig = {
  component: TaskEditorComponent,
  onSave: ({ id, task }) => console.log('saved', id, task),
  onCancel: () => console.log('cancel'),
  onDelete: (id) => console.log('delete', id),
};
~~~

Die Instanz der benutzerdefinierten Komponente erhält diese Eingaben vom Wrapper:

- `data` (`{ id, task }`)
- `onSave(updatedTask)`
- `onCancel()`
- `onDelete()`

## Vorlagen und Angular-Komponenten {#templates-and-angular-components}

Template-Funktionen können reguläre Strings/HTML (natives Gantt-Verhalten) oder Angular-Komponentendeskriptoren zurückgeben, erstellt mit `templateComponent(...)`.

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

Verwenden Sie dies für Grid-Header/Zellen, Aufgabentext, Skalen und andere templatefähige Oberflächen, die von Gantt unterstützt werden.

## Gruppierung, Ressourcen, Filter, Kalender, Marker {#grouping-resources-filters-calendars-markers}

Diese Eingaben werden typischerweise in fortgeschrittenen Timeline- und Ressourcenansichten verwendet.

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

Hinweise:

- `filter` akzeptiert eine Funktion `(task: any) => boolean` oder `null`. Wenn gesetzt, werden nur Aufgaben angezeigt, für die die Funktion `true` ergibt. Auf `null` setzen, um alle Aufgaben anzuzeigen.
- `resourceFilter` arbeitet mit dem Ressourcen-Datenspeicher, der durch `config.resource_store` konfiguriert ist.
- `groupTasks` kann mit `false` oder einem Gruppierungskonfigurationsobjekt umgeschaltet werden.
- `calendars` und `markers` werden über `id` synchronisiert; halten Sie die IDs daher stabil.

### Aufgabenfilterung {#task-filtering}

Verwenden Sie die `filter`-Eingabe, um zu steuern, welche Aufgaben sichtbar sind. Der Wrapper hängt unter der Haube einen `onBeforeTaskDisplay`-Listener an und löst eine Neudarstellung aus, wenn sich die Referenz des Filters ändert.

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

Behalten Sie eine stabile Referenz bei, wenn sich die Filterlogik nicht geändert hat – der Wrapper vergleicht nach Identität und rendert nur dann neu, wenn sich die Referenz ändert.

## Exportierte Typen und Hilfsfunktionen {#exported-types-and-helpers}

Nützliche öffentliche Exporte aus dem Wrapper-Paket:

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
- `WBSConfig`, `WBSRequest`, `WBSResult`, `WBSOperationPlan` und verwandte WBS-Typen

Um mit [gespeicherten WBS-Codes](guides/wbs-and-task-numbering.md) zu arbeiten, übergeben Sie `[plugins]="{ wbs: true }"` und rufen Sie `instance.ext.wbs` auf der einsatzbereiten Gantt-Instanz auf.

### `SerializedTask` vs. `Task` {#serializedtask-vs-task}

Der Wrapper exportiert zwei aufgabenbezogene Typen:

- **`SerializedTask`** - verwenden Sie ihn für Daten, die Ihnen gehören: Store-Zustand, API-Antworten, anfängliche Literale, `batchSave`-Payloads. Datumswerte können `Date`-Objekte oder Strings sein, die dem `date_format` entsprechen.
- **`Task`** (reexportiert aus `@dhx/gantt`) - für Daten, die Gantt besitzt: innerhalb von Event-Handlern, nachdem Gantt geparst hat. Datumswerte sind `Date`-Objekte. Verfügt über Systemeigenschaften mit `$`-Präfix.

`SerializedLink` ist das Gegenstück zu `SerializedTask` auf der Link-Seite.

## Weiter mit {#continue-with}

- [Angular Gantt Überblick](integrations/angular/overview.md)
- [Datenbindung und Grundlagen der Zustandsverwaltung](integrations/angular/state/state-management-basics.md)
- [RxJS Zustandsverwaltungs-Tutorial](integrations/angular/state/rxjs.md)
- [dhtmlxGantt mit Angular (Low-Level-Integration)](integrations/angular/js-gantt-angular.md)
