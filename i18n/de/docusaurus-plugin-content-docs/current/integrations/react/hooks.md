--- 
title: "React Gantt Hooks"
sidebar_label: "Hooks"
description: "Integrierte React-Hooks für DHTMLX Gantt – Ereignis-Abonnements, Ressourcenzuweisungen, Undo/Redo, Zoom, Auswahl, Datenspeicher und Berechnungen der Arbeitszeit."
---

# React Gantt Hooks

Der Wrapper `@dhx/react-gantt` bietet eine Reihe von React-Hooks, die Ihre Komponenten mit den internen APIs von Gantt verbinden, ohne direkten Zugriff auf die Gantt-Instanz zu benötigen. Diese Hooks verwalten das Lebenszyklus-Management automatisch – Abonnements werden beim Mount erstellt und beim Unmount wieder entfernt.

Alle Hooks akzeptieren einen `ganttRef`-Parameter – eine React-Referenz auf die `ReactGantt`-Komponente:

~~~tsx
import { useRef } from 'react';
import ReactGantt, { ReactGanttRef } from '@dhx/react-gantt';

function MyGanttApp() {
  const ganttRef = useRef<ReactGanttRef>(null);

  // pass ganttRef to any hook
  return <ReactGantt ref={ganttRef} tasks={tasks} links={links} />;
}
~~~

## useGanttEvent

Abonniert ein Gantt-Ereignis mit automatisierter Lebenszyklus-Verwaltung. Der Handler wird beim Mount angehängt und beim Unmount wieder abgehängt.

~~~ts
import { useGanttEvent } from '@dhx/react-gantt';
~~~

**Signatur:**
~~~ts
useGanttEvent(ganttRef, eventName, handler, options?)
~~~

**Parameters:**

- `ganttRef` – Verweis auf die ReactGantt-Komponente
- `eventName` – Der Gantt-Ereignisname (z. B. `'onAfterTaskUpdate'`, `'onStoreUpdated'`)
- `handler` – Callback-Funktion
- `options.target` – *(optional)* Zugriffsfunktion, die die Ereignisquelle aus der Gantt-Instanz ermittelt. Wird sie weggelassen, hängen die Ereignisse an der Gantt-Instanz selbst.
  
Funktioniert mit jedem Objekt, das `attachEvent`/`detachEvent` implementiert – die Gantt-Instanz, Erweiterungen, Datenspeicher und UI-Module:

~~~tsx
import { useGanttEvent } from '@dhx/react-gantt';

function MyComponent({ ganttRef }) {
  // Gantt-Instanz-Ereignisse (Standardziel)
  useGanttEvent(ganttRef, 'onAfterTaskUpdate', (id, task) => {
    console.log('Task updated:', id);
  });

  // Erweiterungs-Ereignisse – ein Ziel-Zugriff verwenden
  useGanttEvent(ganttRef, 'onAfterZoom', (level) => {
    console.log('Zoomed to level:', level);
  }, { target: (gantt) => gantt.ext.zoom });

  // Datastore-Ereignisse
  useGanttEvent(ganttRef, 'onStoreUpdated', () => {
    console.log('Resource store changed');
  }, { target: (gantt) => gantt.getDatastore('resource') });

  return null;
}
~~~

Wenn das Ereignis oder das Ziel nicht verfügbar ist (z. B. ein Plugin ist nicht aktiviert), tut der Hook nichts.

## useResourceAssignments

Zugriff auf Gantts Ressourcen-Zuweisungs- und Ressourcenverwaltungs-Methoden.

~~~ts
import { useResourceAssignments } from '@dhx/react-gantt';
~~~

**Returns:** 

- `getResourceAssignments(resourceId, taskId?)` – Brücke zu [](api/method/getresourceassignments.md). Gibt Zuweisungen für eine Ressource zurück, optional nach Task gefiltert.
- `getTaskResources(taskId)` – Brücke zu [](api/method/gettaskresources.md). Gibt eindeutige Ressourcen zurück, die einer Aufgabe zugewiesen sind.
- `getTaskAssignments(taskId)` – Brücke zu [](api/method/gettaskassignments.md). Gibt alle Zuweisungen für eine Aufgabe zurück.
- `getAllResources()` – Gibt alle Elemente aus dem Ressourcenspeicher zurück.
- `setTaskAssignments(taskId, assignments)` – Ersetzt alle Zuweisungen für eine Aufgabe. Jede Zuweisung sollte `resource_id` und optional `value` enthalten.

~~~tsx
import { useResourceAssignments } from '@dhx/react-gantt';

function ResourcePanel({ ganttRef, taskId }) {
  const { getTaskAssignments, getAllResources, setTaskAssignments } = 
    useResourceAssignments(ganttRef);

  const assignments = getTaskAssignments(taskId);
  const resources = getAllResources();

  function reassign() {
    setTaskAssignments(taskId, [
      { resource_id: 1, value: 8 },
      { resource_id: 3, value: 4 }
    ]);
  }

  return (
    <div>
      <p>Assigned: {assignments.map(a => a.resource_id).join(', ')}</p>
      <p>Available: {resources.map(r => r.text).join(', ')}</p>
      <button onClick={reassign}>Reassign</button>
    </div>
  );
}
~~~  

## useGanttDatastore

Nur-Lesezugriff auf jeden Gantt-Datenspeicher – Aufgaben, Verknüpfungen, Ressourcen, Zuweisungen, Baselines oder benutzerdefinierte Stores.

~~~ts
import { useGanttDatastore } from '@dhx/react-gantt';
~~~

**Signatur:**
~~~ts
const store = useGanttDatastore<T>(ganttRef, storeName)
~~~

**Returns:** 

- `getItem(id)` – gibt ein einzelnes Item anhand der ID zurück
- `getItems()` – gibt alle Items zurück
- `hasChild(id)` – prüft, ob ein Item Kinder hat (Tree-Datenspeicher)
- `getChildren(id)` – gibt Kind-IDs zurück (Tree-Datenspeicher)
- `eachItem(callback)` – iteriert durch alle Items im Datenspeicher
- `find(filter)` – gibt Items zurück, die einer Prädikatsfunktion entsprechen
- `count()` – gibt die Gesamtanzahl der Items zurück
- `exists(id)` – prüft, ob ein Item existiert

~~~tsx
import { useGanttDatastore, ResourceItem } from '@dhx/react-gantt';

function ResourceList({ ganttRef }) {
  const store = useGanttDatastore<ResourceItem>(ganttRef, 'resource');

  // Finde alle Blatt-Ressourcen (kein Gruppe)
  const individuals = store.find(r => !store.hasChild(r.id));

  // Durchlaufe alle Ressourcen
  store.eachItem(resource => {
    console.log(resource.text, store.hasChild(resource.id) ? '(group)' : '');
  });

  return (
    <ul>
      {individuals.map(r => <li key={r.id}>{r.text}</li>)}
    </ul>
  );
}
~~~  

## useUndoRedo

Verfolgt den Zustand des Undo/Redo-Stapels und stellt Aktionen bereit. Abonniert automatisch Task- und Link-Änderungsereignisse, um den Zustand aktuell zu halten.

~~~ts
import { useUndoRedo } from '@dhx/react-gantt';
~~~

**Returns:** 

- `canUndo` – `boolean`, wahr, wenn der Undo-Stack nicht leer ist
- `canRedo` – `boolean`, wahr, wenn der Redo-Stack nicht leer ist
- `undo()` – führt eine Undo-Operation aus
- `redo()` – führt eine Redo-Operation aus

Gibt den deaktivierten Zustand zurück (`canUndo: false, canRedo: false`), falls das Undo-Plugin nicht aktiviert ist.

~~~tsx
import { useUndoRedo } from '@dhx/react-gantt';

function UndoRedoButtons({ ganttRef }) {
  const { canUndo, canRedo, undo, redo } = useUndoRedo(ganttRef);

  return (
    <div>
      <button onClick={undo} disabled={!canUndo}>Undo</button>
      <button onClick={redo} disabled={!canRedo}>Redo</button>
    </div>
  );
}
~~~

:::note
Das Undo-Plugin muss im `plugins`-Prop aktiviert sein, damit dieser Hook funktioniert:
~~~tsx
<ReactGantt plugins={{ undo: true }} ... />
~~~
:::

## useZoom

Verwaltet Timeline-Zoomstufen und verfolgt den aktuellen Zoom-Status. Der Zoom-Extension wird automatisch initialisiert.

~~~ts
import { useZoom } from '@dhx/react-gantt';
~~~

**Signatur:**
~~~ts
const zoom = useZoom(ganttRef, levels?)
~~~

**Parameters:**

- `ganttRef` – Verweis auf die ReactGantt-Komponente
- `levels` – *(optional)* Array von Zoom-Stufen-Konfigurationen. Standardmäßig 5 integrierte Stufen: Tag, Woche, Monat, Quartal, Jahr.

**Returns:** 

- `currentLevel` – Name der aktiven Zoom-Stufe
- `levels` – die Zoom-Stufen-Konfigurationen
- `zoomIn()` – zoomt auf eine detailliertere Stufe
- `zoomOut()` – zoomt auf eine weniger detaillierte Stufe
- `setLevel(name)` – springt zu einer bestimmten Zoom-Stufe nach Namen

~~~tsx
import { useZoom } from '@dhx/react-gantt';

function ZoomControls({ ganttRef }) {
  const { currentLevel, levels, zoomIn, zoomOut, setLevel } = useZoom(ganttRef);

  return (
    <div>
      <button onClick={zoomOut}>-</button>
      <select value={currentLevel} onChange={e => setLevel(e.target.value)}>
        {levels.map(l => (
          <option key={l.name} value={l.name}>{l.label || l.name}</option>
        ))}
      </select>
      <button onClick={zoomIn}>+</button>
    </div>
  );
}
~~~

Sie können benutzerdefinierte Zoom-Stufen bereitstellen:

~~~tsx
const customLevels = [
  {
    name: 'sprint',
    label: 'Sprint (2 Wochen)',
    scale_height: 60,
    min_column_width: 70,
    scales: [
      { unit: 'month', step: 1, format: '%F %Y' },
      { unit: 'week', step: 2, format: 'Sprint %W' },
    ],
  },
  // ...weitere Stufen
];

const zoom = useZoom(ganttRef, customLevels);
~~~

## useSelection

Verfolgt, welcher Task im Gantt-Diagramm aktuell ausgewählt ist.

~~~ts
import { useSelection } from '@dhx/react-gantt';
~~~

**Returns:** 

- `selectedId` – Die ID des aktuell ausgewählten Tasks, oder `null`, wenn nichts ausgewählt ist

~~~tsx
import { useSelection } from '@dhx/react-gantt';

function TaskDetails({ ganttRef }) {
  const { selectedId } = useSelection(ganttRef);

  if (!selectedId) return <p>Wählen Sie einen Task, um Details zu sehen.</p>;

  return <p>Ausgewählter Task: {selectedId}</p>;
}
~~~

## useWBS

Verwenden Sie `useWBS(ganttRef)`, um [gespeicherte WBS-Codes](guides/wbs-and-task-numbering.md) im React-Wrapper zu lesen und zu bearbeiten. Aktivieren Sie die Erweiterung mit `plugins={{ wbs: true }}`.

~~~tsx
import { useRef } from "react";
import ReactGantt, { useWBS, type ReactGanttRef } from "@dhx/react-gantt";

export function ProjectGantt() {
  const ganttRef = useRef<ReactGanttRef | null>(null);
  const { available, generate } = useWBS(ganttRef);

  return (
    <>
      <button disabled={!available} onClick={() => generate({ mode: "assignMissing" })}>
        Assign missing codes
      </button>
      <ReactGantt ref={ganttRef} plugins={{ wbs: true }} />
    </>
  );
}
~~~

Der Hook stellt die Operationen für gespeicherte Codes, Nachschlagefunktionen für Gliederungsnummern und `lastOperation` bereit, das aktualisiert wird, wenn eine angewendete WBS-Operation Codes ändert. Verwenden Sie die Gantt-Instanz, um Zeilennummern zu lesen.

## useWorkTime

Brücke zu den integrierten Arbeitszeitberechnungsfunktionen von Gantt. Verwenden Sie dies, um Nicht-Arbeitszeiten hervorzuheben und Datumsberechnungen zu tätigen, die Arbeitskalender berücksichtigen.

~~~ts
import { useWorkTime } from '@dhx/react-gantt';
~~~

**Returns:**

- `isWorkTime({ date, unit?, task? })` – Brücke zu [](api/method/isworktime.md)
- `calculateEndDate({ start, duration, unit?, task? })` – Brücke zu [](api/method/calculateenddate.md)
- `calculateDuration({ start, end, task? })` – Brücke zu [](api/method/calculateduration.md)
- `getClosestWorkTime({ date, unit, task?, dir? })` – Brücke zu [](api/method/getclosestworktime.md)

~~~tsx
import ReactGantt, { GanttTemplates, ReactGanttRef, useWorkTime } from '@dhx/react-gantt';

function GanttWithWeekends() {
  const ganttRef = useRef<ReactGanttRef>(null);
  const { isWorkTime } = useWorkTime(ganttRef);

  const templates: GanttTemplates = {
    timeline_cell_class: (task, date) => {
      return isWorkTime({ date, task }) ? '' : 'weekend';
    }
  };

  return <ReactGantt ref={ganttRef} templates={templates} tasks={tasks} />;
}
~~~

## useEffortDriven {#useeffortdriven}

Verwenden Sie `useEffortDriven(ganttRef)` mit einem Diagramm, das für [aufwandsgesteuerte Aufgaben](guides/effort-driven-tasks.md) konfiguriert ist. Rufen Sie die zurückgegebenen Helfer aus Callbacks auf, nachdem das Diagramm gemountet wurde.

| Helper | Wirkung |
| --- | --- |
| `isEnabled()` | Gibt zurück, ob Aufwandsberechnungen aktiviert sind. |
| `getTaskWork(id)`, `setWork(id, work)` | Liest oder setzt den Aufwand einer Aufgabe in der konfigurierten Arbeitseinheit. |
| `getSchedulingMode(id)`, `setSchedulingMode(id, mode)` | Liest oder setzt den `SchedulingMode` einer Aufgabe (`"fixed_duration"`, `"fixed_units"` oder `"fixed_work"`). |
| `isEffortDriven(id)`, `setEffortDriven(id, enabled)` | Liest oder setzt das Flag "aufwandsgesteuert" der Aufgabe. |

Übergeben Sie die Aufgaben-ID des Diagramms als String oder Zahl. Setter rufen `updateTask()` auf und haben keine Wirkung, wenn das Diagramm oder die Aufgabe nicht verfügbar ist. Das alleinige Ändern von Modus oder Flag berechnet den Aufwand nicht neu. Übergeben Sie an `getTaskWork()` die ID einer vorhandenen Aufgabe.

~~~tsx
import { useRef } from "react";
import ReactGantt, {
    useEffortDriven,
    type ReactGanttProps,
    type ReactGanttRef
} from "@dhx/react-gantt";

function EffortChart({ config, tasks, resources }: Pick<ReactGanttProps, "config" | "tasks" | "resources">) {
    const ganttRef = useRef<ReactGanttRef>(null);
    const effort = useEffortDriven(ganttRef);

    return (
        <>
            <button onClick={() => effort.setWork(1, 40)}>Set work to 40 hours</button>
            <ReactGantt ref={ganttRef} config={config} tasks={tasks} resources={resources} />
        </>
    );
}
~~~

Dieses Beispiel geht davon aus, dass Aufgabe `1` existiert und `config.effort` Aufwandsberechnungen in Stunden aktiviert.

## Composing hooks

Erstellen Sie domänenspezifische Hooks, indem Sie die integrierten Hooks kombinieren. Zum Beispiel ein Hook für Ressourcendiagramme:

~~~ts
import { useMemo, useCallback } from 'react';
import { useGanttDatastore, useResourceAssignments, useWorkTime } from '@dhx/react-gantt';

export function useResourceHistogram(ganttRef) {
  const resourceStore = useGanttDatastore(ganttRef, 'resource');
  const { getResourceAssignments } = useResourceAssignments(ganttRef);
  const { isWorkTime } = useWorkTime(ganttRef);

  const isGroupResource = useCallback((resource) => {
    return resourceStore.hasChild(resource.id);
  }, [resourceStore]);

  const getAllocatedValue = useCallback((tasks, resource) => {
    return tasks.reduce((sum, task) => {
      const assignments = getResourceAssignments(resource.id, task.id);
      return sum + assignments.reduce((acc, a) => acc + Number(a.value), 0);
    }, 0);
  }, [getResourceAssignments]);

  const getCapacity = useCallback((date, resource) => {
    if (isGroupResource(resource)) return -1;
    return isWorkTime({ date }) ? 8 : 0;
  }, [isGroupResource, isWorkTime]);

  return { getAllocatedValue, getCapacity, isGroupResource };
}
~~~

## Direkter Zugriff auf die Gantt-Instanz

Während Hooks die meisten fortgeschrittenen Anforderungen abdecken, können Sie die gesamte Gantt-Instanz weiterhin direkt über eine Referenz zugreifen:

~~~tsx
import { useRef, useEffect } from 'react';
import ReactGantt, { ReactGanttRef } from '@dhx/react-gantt';

function DirectRefExample({ tasks, links }) {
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
Wenn Sie Aufgaben oder Verknüpfungen über die direkte Gantt-Instanz ändern, während sie auch als React-Props bereitgestellt werden, halten Sie sie synchron. Andernfalls könnte das nächste React-Rendering Ihre manuellen Änderungen überschreiben.
:::