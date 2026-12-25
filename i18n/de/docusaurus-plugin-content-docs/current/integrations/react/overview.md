---
title: React Gantt Überblick
sidebar_label: Überblick
description: "Übersicht über den offiziellen React-Wrapper: Funktionen, Props, Theming, Ereignisse und Zugriff auf die zugrunde liegende Gantt-API"

---

# React Gantt Überblick

:::note
Der PRO-Wrapper ist unter [Commercial-, Enterprise- und Ultimate-Lizenzen](https://dhtmlx.com/docs/products/licenses.shtml) verfügbar.
Für Community (MIT) siehe die [Tabelle zur Wrapper-Verfügbarkeit](guides/editions-comparison.md#wrappers). Wenn Sie eine Legacy-GPL-Edition (v9.x und älter) oder die Individual-Edition von Gantt nutzen, lesen Sie bitte den Artikel [Erste Schritte](integrations/react/js-gantt-react.md) für React.
:::

## Übersicht {#overview}

DHTMLX Gantt ist eine reine JavaScript-Komponente, die in jeder Browserumgebung funktionieren kann. Die Commercial-Edition und höhere Editionen von Gantt beinhalten eine **React Gantt**-Komponente, die DHTMLX Gantt kapselt und Ihnen erlaubt, sie nativ mit React zu verwenden.

Der Wrapper ermöglicht es, ein voll funktionsfähiges Gantt-Diagramm in Ihren React-Anwendungen zu erstellen, basierend auf dem vertrauten Props/State-Modell. Hinter den Kulissen verwaltet er eine Standard-DHTMLX-Gantt-Instanz und übersetzt Ihre React-Props (wie Aufgaben und Config) in die entsprechenden Gantt-Initialisierungs- und Datenstrukturen.

**Kernfunktionen**

- Deklarative Datenverwaltung: Übergeben Sie ein Array von Aufgaben, Links, Ressourcen usw. als Props.
- Konfigurierbar: Ordnen Sie React-Props dem zugrunde liegenden *gantt.config*, *gantt.templates*, *gantt.plugins* usw. zu.
- Zugriff auf die vollständige Gantt-API: Verwenden Sie eine Ref, um Methoden wie [getTask](api/method/gettask.md), [updateTask](api/method/updatetask.md) oder [addTaskLayer](api/method/addtasklayer.md) aufzurufen.
- Einfache Anpassung: Verwenden Sie React-Komponenten für Templates, Lightbox-Formulare oder Inline-Editoren.

Wenn Sie neu bei DHTMLX Gantt sind, sehen Sie sich die [DHTMLX Gantt-Dokumentation](guides.md) an, um einen Überblick über Funktionen wie [Arbeitszeitberechnung](guides/working-time.md), [Auto-Scheduling](guides/auto-scheduling.md), [Ressourcenverwaltung](guides/resource-management.md) und mehr zu erhalten.


:::tip KI-gestützte Entwicklung
Wenn Sie einen KI-Codierungsassistenten verwenden, kann der [DHTMLX React Gantt Agent-Skill](integrations/ai-tools/agent-skills.md#available-skills) dabei helfen, korrekte Integrationsmuster zu befolgen und häufige Fehler zu vermeiden. Für eine Echtzeit-API-Referenz verbinden Sie den [DHTMLX MCP-Server](integrations/ai-tools/mcp-server.md). Für die Generierung mit Lovable siehe den [Lovable-KI-Leitfaden](integrations/ai-tools/lovable-ai.md) und den [React Gantt Lovable Starter](https://github.com/DHTMLX/react-gantt-lovable-starter).
:::


## Installation und NPM-Zugang {#installation-and-npm-access}

Für aktuelle Installationsanweisungen für die Community-, Evaluations- und Professional-Builds, einschließlich der Konfiguration der npm-Registry und Offline-Beispielen, siehe die [Installationsanleitung](integrations/react/installation.md).

Das Community-Paket (`@dhtmlx/react-gantt-community`) installiert `dhtmlx-gantt`. Der PRO-Wrapper installiert `@dhx/gantt`. Die öffentliche npm-Testversion enthält den Core.

Sobald Sie das Paket installiert haben, können Sie den Wrapper in Ihrem React-Code wie folgt importieren:

~~~ts
// Evaluation build (public npm)
import ReactGantt from '@dhtmlx/trial-react-gantt';
import '@dhtmlx/trial-react-gantt/dist/react-gantt.css';

// Professional build (private npm)
import ReactGantt from '@dhx/react-gantt';
import '@dhx/react-gantt/dist/react-gantt.css';
~~~

## Versionsanforderungen {#version-requirements}

- React `v18.0.0` oder neuer

## Grundlegende Verwendung {#basic-usage}

Hier ist ein minimales Beispiel, das zeigt, wie man das Gantt-Diagramm importiert und rendert:

~~~jsx
import { useState } from 'react';
import ReactGantt from '@dhx/react-gantt';
import '@dhx/react-gantt/dist/react-gantt.css';
import { demoData } from './DemoData'

export default function BasicGantt() {
  const [theme, setTheme] = useState("terrace");
  const [tasks, setTasks] = useState(demoData.tasks);
  const [links, setLinks] = useState(demoData.links);

  return (
    <div style={ { height: '500px' }}>
      <ReactGantt
        tasks={tasks}
        links={links}
        theme={theme}
      />
    </div>
  );
}
~~~

Beachten Sie, dass das obige Snippet zeigt, wie man die kommerzielle Gantt-Version einbindet. Um die Trial-Quellcodes zu verwenden, fügen Sie das Paket wie folgt hinzu:

~~~js
import ReactGantt from '@dhtmlx/trial-react-gantt';
import '@dhtmlx/trial-react-gantt/dist/react-gantt.css';
~~~

Wobei **demoData** folgendes [Format](guides/loading.md) hat:

~~~js
export const demoData = {
  tasks: [
    { id: 1, text: "Product Launch", type: "project", open: true, parent: 0},
    { id: 2, text: "Planning Phase", type: "project", open: true, parent: 1},
   	{ id: 3, text: "Requirement Gathering", type: "task", progress: 0.2, 
      start_date: "01-06-2025", duration: 3, parent: 2},
    { id: 4, text: "Technical Feasibility", type: "task", progress: 0.4, 
      start_date: "04-06-2025", duration: 2, parent: 2},
    { id: 5, text: "Implementation Phase", type: "project", progress: 0.1, 
      open: true, start_date: "08-06-2025", duration: 10, parent: 1},
    { id: 6, text: "Prototype Development", type: "task", progress: 0.0, 
     start_date: "08-06-2025", duration: 4, parent: 5},
    { id: 7, text: "Feature Testing", type: "task", progress: 0.0, 
     start_date: "12-06-2025", duration: 4, parent: 5},
    { id: 8, text: "Go-Live Milestone", type: "milestone", progress: 0, 
     start_date: "18-06-2025", duration: 0, parent: 1}
  ],
  links: [
    { id: 1, source: 3, target: 4, type: "0" },
    { id: 2, source: 4, target: 5, type: "0" },
    { id: 3, source: 6, target: 7, type: "0" },
    { id: 4, source: 7, target: 8, type: "0" }
  ]
};
export {demoData};
~~~


## Bindung von Daten {#bindingdata}

Der **React Gantt**-Wrapper bietet flexible Wege zum Laden und Speichern von Daten. Grundsätzlich gibt es zwei primäre Ansätze, um Änderungen an Ihren Gantt-Daten zu verwalten:

- **React (oder ein Zustandsmanager) als Quelle der Wahrheit**
- **Gantt als Quelle der Wahrheit**

Beide Ansätze sind gültig, aber wählen Sie einen aus und verfolgen Sie ihn konsequent, um unerwartetes Verhalten zu vermeiden.

Wenn Sie extern verwaltete Daten typisieren (Store-Zustand, API-Antworten, anfängliche Daten), verwenden Sie `SerializedTask` für Aufgaben und `SerializedLink` für Links. Diese Typen akzeptieren Datumswerte als Zeichenfolgen und schließen die internen Eigenschaften von Gantt aus. Verwenden Sie `Task` und `Link` nur für Daten innerhalb von Gantt-Ereignis-Handlern, wo Gantt die Werte bereits geparst hat.

:::info Auf der Suche nach einer tieferen Erklärung?

Dieser Abschnitt bietet eine grobe Übersicht über die beiden Bindungsmodelle.
Für eine detailliertere Anleitung, einschließlich vollständiger Beispiele, siehe [](integrations/react/state/state-management-basics.md).
:::

### React (oder ein Zustandsmanager) als Quelle der Wahrheit {#react-or-a-state-manager-as-the-source-of-truth}

In diesem Muster erhält **ReactGantt** alle Aufgaben- und Link-Daten über Props (aus `useState`, Redux, Zustand, usw.). Jedes Mal, wenn der Benutzer Aufgaben oder Links im Diagramm ändert, ruft Gantt den Callback `data.save` auf. In diesem Callback aktualisieren Sie Ihren Anwendungszustand. Wenn sich der Zustand ändert, rendert React **ReactGantt** neu, und die Gantt-Instanz wird mit den neuesten Daten synchronisiert.

~~~tsx
import { useMemo, useState } from 'react';
import ReactGantt, { type Task, type Link } from '@dhtmlx/trial-react-gantt';
import '@dhtmlx/trial-react-gantt/dist/react-gantt.css';

export function MyGanttApp({ initialTasks, initialLinks }: {
  initialTasks: Task[];
  initialLinks: Link[];
}) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [links, setLinks] = useState<Link[]>(initialLinks);

  const data = useMemo(
    () => ({
      save: (entity: string, action: string, item: any, id: string | number) => {
        if (entity === 'task') {
          setTasks((prev) => {
            if (action === 'create') return [...prev, item as Task];
            if (action === 'update') return prev.map((task) =>
              task.id === id ? (item as Task) : task
            );
            if (action === 'delete') return prev.filter((task) => task.id !== id);
            return prev;
          });
        }

        if (entity === 'link') {
          setLinks((prev) => {
            if (action === 'create') return [...prev, item as Link];
            if (action === 'update') return prev.map((link) =>
              link.id === id ? (item as Link) : link
            );
            if (action === 'delete') return prev.filter((link) => link.id !== id);
            return prev;
          });
        }
      },
    }),
    []
  );

  return (
    <ReactGantt
      tasks={tasks}
      links={links}
      data={data}
    />
  );
}
~~~

Diese Vorgehensweise macht Ihren React-(oder globalen) Zustand zur einzigen Quelle der Wahrheit. Sie funktioniert ganz selbstverständlich mit Zustandsmanagern wie Redux Toolkit, Zustand, MobX, Jotai, XState oder Valtio – Sie ersetzen einfach `useState` durch Ihre Store-Hooks/Selektoren und verlagern die Aktualisierungslogik in den Store.

Für weitere Beispiele (einschließlich Integrationen mit bestimmten Managern) siehe [React-State als Quelle der Wahrheit](integrations/react/state/state-management-basics.md#reactstateasthesourceoftruth).

#### Zeilenreihenfolge des Arrays tasks {#taskorder}

Die Prop `syncTaskOrder` steuert, wie die Zeilenreihenfolge des Arrays `tasks` in das Diagramm gelangt:

| Wert | Verhalten |
|---|---|
| `"changes"` | Der Standardwert. Ein Zweig übernimmt die Reihenfolge des Arrays `tasks`, wenn das Array selbst die Reihenfolge dieses Zweigs geändert hat. Eine Aufgabe, die die Anwendung hinzufügt oder unter einen anderen Parent stellt, als das Diagramm zeigt, übernimmt ihre Position aus dem Array. |
| `"never"` | React Gantt ändert die Zeilenreihenfolge nicht, und eine neue Aufgabe kommt ans Ende ihres Zweigs. |

~~~tsx
<ReactGantt tasks={tasks} links={links} syncTaskOrder="never" />
~~~

Beim Wert `"changes"` kommt eine neue Aufgabe vor die nächste Aufgabe desselben Zweigs im Array `tasks`. Eine Aufgabe ohne nachfolgende Aufgabe in ihrem Zweig kommt ans Ende des Zweigs. Eine Aufgabe, die eine neue ID erhält, behält also ihre Position, eine in die Mitte des Arrays eingefügte Aufgabe landet an dieser Position, und eine an das Array angehängte Aufgabe landet am Ende ihres Zweigs.

Eine Aufgabe, die der Benutzer in einen anderen Zweig gezogen hat, bleibt bei beiden Werten dort, wo der Benutzer sie abgelegt hat, wenn die Anwendung den neuen Parent zurückschreibt, ohne die Reihenfolge des Arrays zu ändern.

Beachten Sie Folgendes:

- Solange die Prop `groupTasks` aktiv ist, bestimmt die Gruppierung die Zeilenreihenfolge. Die Reihenfolge des Arrays wird angewendet, wenn die Gruppierung deaktiviert wird.
- Eine Zeilenreihenfolge, die der Benutzer im Diagramm herstellt und die die Anwendung nicht in ihr Array übernimmt, bleibt bestehen, bis die Anwendung die Reihenfolge dieses Zweigs in ihrem Array ändert. Beispiele sind Drag-and-drop mit der Konfiguration [order_branch](api/config/order_branch.md) oder Sortieren mit [sort()](api/method/sort.md) bzw. per Klick auf eine Spaltenüberschrift im Grid. Drag-and-drop mit `order_branch` funktioniert mit dem Standardwert. Verwenden Sie `"never"` nur, wenn das Diagramm und nicht das Array die Zeilenreihenfolge bestimmt.
- React Gantt wendet die Reihenfolge mit [sort()](api/method/sort.md) an, daher wird das Ereignis [onAfterSort](api/event/onaftersort.md) ausgelöst, wenn sich die Reihenfolge ändert. Die Umordnung löst die Ereignisse [onBeforeTaskMove](api/event/onbeforetaskmove.md) und [onAfterTaskMove](api/event/onaftertaskmove.md) nicht aus, wird nicht über `data.save` oder `data.batchSave` gesendet und nicht zum Undo-Verlauf hinzugefügt.

### Gantt als Quelle der Wahrheit {#gantt-as-the-source-of-truth}

In diesem Ansatz behält **Gantt selbst** die autoritative Kopie der Daten. Sie initialisieren oder laden Aufgaben und Links weiterhin (über Props oder URLs), doch sobald das Diagramm läuft, kümmert sich Gantt intern um Änderungen und leitet Aktualisierungen an Ihr Backend oder einen benutzerdefinierten Handler weiter, ohne bei jeder Bearbeitung den React-State zu durchlaufen.

~~~tsx
import ReactGantt from '@dhtmlx/trial-react-gantt';
import '@dhtmlx/trial-react-gantt/dist/react-gantt.css';

export function GanttTransportExample() {
  return (
    <ReactGantt
      data={{
        load: '/api/gantt/data',  // Gantt lädt Aufgaben/Verknüpfungen von diesem Endpunkt
        save: '/api/gantt/data',  // Gantt sendet Änderungen hierher zurück
      }}
    />
  );
}
~~~

In diesem Modus:

- die lokale Gantt-Instanz bleibt der primäre Inhaber der aktuellen Daten
- React rendert nicht bei jeder Änderung von Aufgaben oder Links neu
- Bulk-Operationen wie Auto Scheduling sind kostengünstiger, weil sie keine wiederholten React-Updates auslösen.

Wenn Sie dennoch eine Repräsentation von Aufgaben/Links im React-State halten, achten Sie darauf, den internen State von Gantt nicht mit veralteten Daten zu überschreiben.

Für weitere Details siehe [Gantt als Quelle der Wahrheit](integrations/react/state/state-management-basics.md#ganttasthesourceoftruth).

## Konfiguration & Props {#configuration--props}

Der React-Wrapper akzeptiert die `config`-Prop (zu [gantt.config](api/overview/properties-overview.md) gemappt) und die `templates`-Prop (zu [gantt.templates](api/overview/templates-overview.md) gemappt).


~~~js
<ReactGantt
  tasks={tasks}
  links={links}
  config= {{
    scales: [
      { unit: "year", step: 1, format: "%Y" },
      { unit: "month", step: 1, format: "%F, %Y" },
      { unit: "day", step: 1, format: "%d %M" },
    ],
    columns: [
      { name: "text", tree: true, width: "*", resize: true },
      { name: "start_date", align: "center", resize: true },
      { name: "duration", align: "center", resize: true },
      {
        name: "custom",
        align: "center",
        template: (task) => <AlertButton task={task} onClick={handleButtonClick} />,
        resize: true,
      },
      { name: "add", width: 44 },
    ],
  }}
  templates= {{
    task_text: (start, end, task) => `#${task.id}: ${task.text}`,
    task_class: (start, end, task) => {
      return task.priority === 'high' ? 'highlight-task' : '';
    },
  }}
/>
~~~

ReactGantt übergibt Gantt eine eigene Kopie jedes `config`-Werts. Die Prop `config` kann also direkt aus eingefrorenem State stammen (zum Beispiel aus einem Valtio-Snapshot oder aus Immer- und Redux-Toolkit-State im Entwicklungsmodus), und Gantt schreibt nicht in Ihre Objekte. Funktionen (Templates, Skalenformate), Klasseninstanzen, `Date`-Werte und React-Elemente in `config` funktionieren wie gewohnt. Beachten Sie Folgendes:

- Um die Konfiguration zu ändern, übergeben Sie einen neuen `config`-Wert. Wenn Sie das übergebene Objekt direkt ändern und `render()` aufrufen, erreicht die Änderung Gantt nicht.
- Lesen Sie Laufzeitwerte aus der Gantt-Instanz, nicht aus Ihrem Config-Objekt. Nachdem der Benutzer beispielsweise die Größe einer Spalte geändert hat, steht ihre Breite in `ref.current.instance.config.columns` (oder kommt mit dem Ereignis [onColumnResizeEnd](api/event/oncolumnresizeend.md)). Das in `config` übergebene Objekt behält die von der Anwendung festgelegte Breite.
- Wenn sich `config` ändert, werden nur die geänderten Werte angewendet. Zur Laufzeit geänderte Werte bleiben erhalten: eine geänderte Spaltenbreite, die Skalen der aktuellen Zoomstufe oder ein über `ref.current.instance.config` gesetzter Wert. Um einen solchen Wert zurückzusetzen, setzen Sie ihn auf der Instanz oder übergeben Sie einen geänderten Wert.
- Eine eingefrorene Klasseninstanz in der `config` einer Layout-Zelle (zum Beispiel ein `formatter` eines Spalteneditors in `config.columns` einer Grid-Zelle) löst weiterhin einen Fehler aus. Legen Sie solche Spalten in `config.columns` ab oder frieren Sie die Instanz nicht ein (in Valtio mit `ref()` umschließen).

### Verwendung von React-Komponenten in Templates {#using-react-components-in-templates} 

Wenn Sie Templates in Props angeben, können Sie React-Elemente aus Ihren Template-Funktionen zurückgeben:

~~~js
function PriorityBadge({ priority }) {
  return <span style={{color: 'red' }}>{priority}</span>;
}

<ReactGantt
  templates={{
    task_text: (start, end, task) => {
      return <PriorityBadge priority={task.priority} />;
    }
  }}
/>
~~~

:::note
Intern manipuliert DHTMLX Gantt das DOM auf eine Weise, die nicht dem React-Ansatz entspricht. Wenn Sie React-Komponenten aus Templates zurückgeben, werden sie über Portale in das HTML von Gantt eingebettet. Beachten Sie, dass bei großen Datensätzen das Rendern komplexer React-Komponenten die Leistung beeinflussen kann.
:::

Sie können viele Aspekte mithilfe von Templates überschreiben:

- [task_text](api/template/task_text.md), [task_class](api/template/task_class.md) für die Balken
- [Formatierung der Skala](guides/configuring-time-scale.md#dateformat) für Timeline-Header
- [Spalten-Templates](guides/specifying-columns.md#datamappingandtemplates) für die linken Grid-Zellen
- und vieles mehr. Weitere Informationen finden Sie in den [verfügbaren Guides](guides.md) zu Gantt

Die vollständige Liste der von React Gantt unterstützten Props finden Sie im folgenden Artikel: [](integrations/react/configuration-props.md)

## Themen & Styling {#themes--styling}

Gantt wird mit mehreren integrierten Themen ausgeliefert, die über die **theme**-Prop aktiviert und dynamisch gewechselt werden können:

~~~jsx
import { useEffect, useRef } from 'react';
import ReactGantt from "@dhx/react-gantt";
import "@dhx/react-gantt/dist/react-gantt.css";

export default function BasicInitDemo() {
  const [theme, setTheme] = useState("terrace"); 
  const tasks = [...];
  const links = [...];

  const switchTheme = () => {
    setTheme((prevTheme) => (prevTheme === "terrace" ? "dark" : "terrace"));
  };


  return (
    <div style={{height: '600px'}}>
      <div>
        <button onClick={switchTheme}>Switch Theme</button>
      </div>
      <ReactGantt
        tasks={tasks}
        links={links}
        theme={theme}  /*!*/
      />
    </div>
  );
}
~~~

Detailbeschreibungen der vorhandenen Themen finden Sie in [diesem Artikel](guides/skins.md).

Themen können zusätzlich mit benutzerdefinierten Stilen und durch Überschreiben von CSS-Variablen angepasst werden:

~~~css
:root {
    --dhx-gantt-task-background: #d96c49;
    --dhx-gantt-task-color: #fff;
    --dhx-gantt-task-border-radius: 8px;
}
~~~

Für weitere Konfigurationen lesen Sie bitte den Guide [Anpassung von Skins](guides/custom-skins.md).

## Ersatz der Lightbox {#replacing-the-lightbox}

DHTMLX Gantt wird mit einem integrierten, konfigurierbaren Aufgaben-Editor namens [Lightbox](guides/default-edit-form.md) geliefert.

Falls nötig, können Sie ihn durch ein React-basiertes Modal oder eine andere Komponente ersetzen, und zwar auf eine der folgenden Arten:

### Durch Bereitstellen einer benutzerdefinierten Komponente über die `customLightbox`-Prop {#by-providing-a-custom-component-via-the-customlightbox-prop}

Dazu übergeben Sie eine Komponente über die **customLightbox**-Prop:

~~~js
import React, { useState } from 'react';

export interface CustomLightboxProps {
  data: any;
  gantt: any;
  onSave: (task: any) => void;
  onCancel: () => void;
  onDelete: () => void;
}

const CustomLightbox: React.FC<CustomLightboxProps> = ({
  data,
  gantt,
  onSave,
  onCancel,
  onDelete
}) => {
  const [description, setDescription] = useState<string>(data.text || '');

  const handleSaveClick = () => {
    onSave({ ...data, text: description });
  };

  const modalStyles = {
   ...
  };

  return (
    <div>
      <div style={modalStyles.overlay} onClick={onCancel} />
      <div style={modalStyles.content}>
        <h3>Edit Task</h3>
        <div>
          <label>Description:</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{width: '100%', padding: '8px', marginTop: '10px' }}
          />
        </div>
        <div style={modalStyles.buttonGroup}>
          <button onClick={handleSaveClick}>Save</button>
          <button onClick={onCancel}>Cancel</button>
          <button onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default CustomLightbox;
~~~

Danach können Sie die hinzugefügte Komponente wie folgt verwenden:

~~~js
import { useEffect, useRef } from 'react';
import ReactGantt from "@dhx/react-gantt";
import "@dhx/react-gantt/dist/react-gantt.css";
import CustomLightbox from "./EditorModal";

export default function BasicInitDemo() {
  const ganttRef = useRef(null);

  const tasks = [...];
  const links = [...];

  useEffect(() => {
    //const gantt = ganttRef.current?.instance;
    
  }, []);

  return (
    <ReactGantt 
      ref={ganttRef}
      tasks={tasks}
      links={links}
      customLightbox={<CustomLightbox />} />
  );
}
~~~

### Durch Verwendung der Ereignis-Prop onBeforeLightbox {#by-using-onbeforelightbox-event-prop}

Für komplexere Szenarien können Sie das [onBeforeLightbox](api/event/onbeforelightbox.md)-Ereignis erfassen (ausgelöst, wenn die Lightbox aufgerufen wird) und das Standardverhalten überschreiben:

~~~js
import { useEffect, useRef } from 'react';
import ReactGantt from "@dhx/react-gantt";
import "@dhx/react-gantt/dist/react-gantt.css";
import { useNavigate } from 'react-router-dom';


export default function BasicInitDemo() {
  const ganttRef = useRef<any>(null);

  const tasks = [...];
  const links = [...];
  const navigate = useNavigate();

  const handleTaskEdit = (id: any) => {
    const ganttInstance = ganttRef.current?.instance;
    navigate(`/editor/${id}`, { state: { task: ganttInstance.getTask(id) } });
  };

  return (
    <ReactGantt 
      ref={ganttRef}
      tasks={tasks}
      links={links}
      onBeforeLightbox={handleTaskEdit} />
  );
}
~~~

### Durch die Verwendung der JS Gantt-API {#by-using-js-gantt-api}

Weitere Details zum Überschreiben oder Erweitern der integrierten Lightbox finden Sie unter [Benutzerdefinierte Lightbox](guides/custom-edit-form.md).

## Ersatz integrierter Modals {#replacing-built-in-modals}

Die Standard-UI enthält zwei modale Popups:

- der Bestätigungsdialog vor dem Löschen einer Aufgabe
- der Bestätigungsdialog vor dem Löschen einer Verknüpfung

Beide können über die `modals`-Prop von ReactGantt überschrieben werden:

~~~js
<ReactGantt
  ...
  modals={{
    onBeforeTaskDelete: ({
      task,
      callback,
      ganttInstance,
    }: {
      task: Task;
      callback: () => void;
      ganttInstance: GanttStatic;
    }) => void,
    onBeforeLinkDelete: ({
      link,
      callback,
      ganttInstance,
    }: {
      link: Link;
      callback: () => void;
      ganttInstance: GanttStatic;
    }) => void,
  }}
  ...
/>

~~~

Sie können diese Props verwenden, um Ihre benutzerdefinierten Modals zu aktivieren, wann immer Gantt einen Bestätigungsdialog aufruft.
Durch Aufrufen des in den Argumenten bereitgestellten `callback()` wird die Löschung der entsprechenden Aufgabe oder Verknüpfung abgeschlossen. Um die Löschung abzubrechen, schließen Sie einfach das Modal, ohne den Callback aufzurufen.

## Verwendung von React-Komponenten im Grid {#using-react-components-in-grid}

### In den Headern {#in-headers}

Die Eigenschaft **label** einer Grid-Spalte kann entweder ein `string` oder ein `ReactElement` sein. Dadurch können Sie React-basierte Filter, Buttons oder andere UI direkt in den Spaltenkopf einbetten:

~~~js
const config: GanttConfig = {
  columns: [
    { name: "text", label: "Name", tree: true, width: 180, 
        resize: true },
    // Einbettung eines React-Elements direkt
    { name: "start_date", label: <DateFilter />, width: 150, 
        align: "center", resize: true },
    // Alternativ mit einer Funktion, die ein React-Element zurückgibt:
    { name: "end_date", label: () => <DateFilter />, width: 150, 
        align: "center", resize: true },
    ...
  ],
  row_height: 40,
  grid_width: 550,
};
~~~

Wenn der Wrapper ein React-Element im Label oder in einer anderen Template-Eigenschaft erkennt, wird dieses Element mithilfe eines React-Portals in der Header-Zelle des Grids gerendert.

### In Zellen {#in-cells}

Grid-Zellen werden durch die Eigenschaft **template** der Spalte definiert. Diese Template-Funktion erhält ein Aufgabenobjekt und muss entweder einen reinen `string` oder ein `ReactElement` zurückgeben:

~~~jsx
import { useRef } from 'react';

function AlertButton({ task, onClick }) {
  return <button onClick={onClick}>{`Task ID: ${task.id}`}</button>;
}

export default function GanttWithGridCells({ handleButtonClick, ganttRef }) {
  const config = {
    columns: [
      { name: "text", tree: true, width: 180, resize: true },
      { name: "start_date", width: 150, align: "center", resize: true },
      { name: "duration", width: 80, align: "center", resize: true },
      {
        name: "custom",
        align: "center",
        label: <span>My Column</span>,
        width: 140,
        // Rückgabe eines React-Elements
        template: (task) => (
          <AlertButton
            task={task}
            onClick={() => {
              handleButtonClick(task);
              // Erzwinge ggf. Neurendern der Aufgabe
              ganttRef.current?.instance.updateTask(task.id);
            }}
          />
        ),
        resize: true,
      },
      { name: "add", width: 44 },
    ],
    row_height: 40,
    grid_width: 550,
  };

  return <ReactGantt ref={ganttRef} config={config} /* ...andere Props */ />;
}
~~~

Indem Sie ein React-Element aus Ihrer Column-Template-Funktion zurückgeben, können Sie in jeder Zelle des Gantt-Grids vollständig interaktive Inhalte erstellen (Buttons, Dropdowns, Badges usw.). Intern wird der Wrapper diese Elemente über Portale in die DOM-Knoten injizieren, die Gantt verwaltet.

### In Inline-Editoren {#in-inline-editors}

DHTMLX Gantt unterstützt [Inline-Bearbeitung für Grid-Zellen](guides/inline-editing.md). In diesem React-Wrapper können Sie eigene benutzerdefinierte React-Editoren bereitstellen, indem Sie ein Editor-Objekt in der **column**-Config angeben und dann einem Editor-Namen in der `inlineEditors`-Prop eine React-Komponente zuordnen. Siehe das Beispiel unten.


Definieren Sie eine React-basierte Inline-Editor-Komponente:

~~~jsx
import React, {
    useState,
    forwardRef,
    useImperativeHandle
} from 'react';
import { InlineEditorMethods, InlineEditorProps } from '@dhx/react-gantt';


const MyInlineEditor = forwardRef<InlineEditorMethods, InlineEditorProps>(
    ({ initialValue, task, save, cancel, ganttInstance }, ref) => {
        const [value, setValue] = useState(initialValue || "");

        useImperativeHandle(ref, (): InlineEditorMethods => ({
            getValue: () => value,
            setValue: (val: any) => setValue(val),
            isValid: () => true, 
            focus: () => {

            },
            isChanged: (originalValue: any) => {
                return originalValue !== value;
            },

            save: () => {  }
        }));

        return (
            <input
                type="text"
                value={value}
                onChange={e => setValue(e.target.value)}
                autoFocus
            />
        );
    }
);

export default MyInlineEditor;
~~~

Verwenden Sie den benutzerdefinierten Editor in Ihrer Gantt-Konfiguration:

~~~jsx
import ReactGantt from "@dhx/react-gantt";
import MyInlineEditor from "./CustomInlineEditor";

function Demo() {
  const config = {
    columns: [
      { name: "text", tree: true, width: 180, resize: true },
      {
        name: "duration",
        width: 80,
        align: "center",
        editor: { type: "customInputEditor", map_to: "text" }, /*!*/
        resize: true
      },
      { name: "start_date", width: 150 },
      { name: "add", width: 44 }
    ]
  };

  return (
    <ReactGantt
      config={config}
      inlineEditors={{
        customInputEditor: MyInlineEditor  /*!*/
      } }
      tasks={[/*...*/]}
      links={[/*...*/]}
    />
  );
}
~~~

Wenn der Benutzer eine Spaltenzelle doppelt anklickt, zeigt Gantt Ihre Editor-Komponente direkt an Ort und Stelle an. Der Wrapper ruft intern die Methoden (getValue, setValue, etc.) auf, die Sie über `useImperativeHandle(ref, ...)` freigeben, um sicherzustellen, dass die Gantt-Instanz mit den Änderungen in Ihrer Komponente synchron bleibt.

Der Wert von `type` des Editor-Objekts muss mit dem Schlüssel in `inlineEditors` übereinstimmen. 

Die Eigenschaft `map_to` gibt die Eigenschaft des Aufgabenobjekts an, aus der der Editor Werte liest und in die er sie schreibt. Bitte lesen Sie den Artikel zur [Inline-Bearbeitung](guides/inline-editing.md) für weitere Details.

Wenn Sie einen Editor implementieren, der mehr als das Speichern eines Wertes in einer Aufgabeneigenschaft macht, müssen Sie die erforderliche Logik in der **save**-Funktion implementieren und die `map_to`-Option des Eingabefelds auf **"auto"** setzen. In diesem Fall wird die Gantt-Instanz das Aufgabenobjekt nicht ändern, sondern ruft die **save**-Funktion auf, wenn es Zeit ist, die im Editor vorgenommenen Änderungen anzuwenden. Der `initialValue` des Editors wird als `null` übergeben.

:::note
Beachten Sie, dass Sie Nicht-React-Inline-Editoren über die Eigenschaft [editor_types](guides/inline-editing.md#custominlineeditor) der **config**-Eigenschaft definieren können.
:::

#### Editor-Komponenten-Eigenschaften {#editor-component-properties}

- <span class="subproperty">**initialValue**</span> - (*any*) - der anfängliche Wert des Editors
- <span class="subproperty">**task**</span> - (*Task*) - die Aufgabe, die bearbeitet wird
- <span class="subproperty">**save**</span> - (*function*) - teilt dem Gantt mit, zu speichern und den Editor zu schließen
- <span class="subproperty">**cancel**</span> - (*function*) - teilt dem Gantt mit, den Editor ohne Speichern zu schließen
- <span class="subproperty">**ganttInstance**</span> - (*GanttStatic*) - die aktuelle Instanz des zugrunde liegenden Gantt-Objekts


## Filtern {#filtering}

Verwenden Sie die `filter`-Prop, um einen Filter für die Aufgaben festzulegen, die angezeigt werden sollen:

~~~jsx
const [filter, setFilter] = useState<((task: Task) => boolean) | null>(null);

function showCompleted() {
  setFilter(() => (task: Task) => task.progress === 1);
}
function resetFilter() {
  setFilter(null);
}

return (
  <ReactGantt
    ...
    filter={filter}
    ...
  />
);

~~~

Um Ressourcen im [Ressourcenpanel](guides/resource-management.md) zu filtern, verwenden Sie die `resourceFilter`-Prop:

~~~js
function handleResourceSelectChange(resourceId: string | null) {
  setSelectedResource(resourceId);
  if (resourceId === null) {
    setResourceFilter(null);
  } else {
    setResourceFilter(
      () => (resource: ResourceItem) => String(resource.id) === String(resourceId)
    );
  }
}

return (
  <ReactGantt
    ref={ganttRef}
    tasks={tasks}
    links={links}
    resources={resources}
    resourceFilter={resourceFilter}
    config={config}
    templates={templates}
    plugins={{auto_scheduling: true }}
  />
);

~~~

## Arbeitskalender {#working-calendars}

Um Arbeitszeitberechnungen in **ReactGantt** zu ermöglichen, stellen Sie sicher, dass Sie [work_time](api/config/work_time.md) aktivieren:

~~~js
  const config: GanttConfig = {
    ...
    work_time: true
  };
~~~

Arbeitskalender können über die `calendars`-Prop an **ReactGantt** übergeben werden:

~~~jsx
const calendars: Calendar[] = [
  {
    id: "global",
    hours: ["8:00-12:00", "13:00-17:00"], // globale Arbeitszeiten für Werktage
    days: {
      weekdays: {
        0: false, // 0 = Sonntag, 6 = Samstag
        1: true,
        2: true,
        3: true,
        4: true,
        5: true,
        6: false
      },
      dates: {
        "2025-04-06": true,  // Arbeitszeiten für ein bestimmtes Datum überschreiben
        "2025-04-08": false
      }
    }
  }
];

return (
  <div style={{height: '100%', display: 'flex', flexDirection: 'column' }}>
    <ReactGantt
      ...
      calendars={calendars}
      ...
    />
  </div>
);

~~~

Um Arbeitszeit in der Gantt-Timeline hervorzuheben oder Arbeitszeitberechnungen durchzuführen, können Sie den bereitgestellten Hook `useWorkTime` verwenden:

~~~jsx
import ReactGantt, { useWorkTime, Calendar } from "@dhx/react-gantt";

export default function GanttTemplatesDemo() {
  const ganttRef = useRef<ReactGanttRef>(null);

  const { isWorkTime } = useWorkTime(ganttRef);
  const templates: GanttTemplates = {
    timeline_cell_class: (task: Task, date: Date) => {
      return isWorkTime({ date, task }) ? "" : "weekend";
    }
  };

  const calendars: Calendar[] = [
    {
      id: "global",
      hours: ["8:00-12:00", "13:00-17:00"], // globale Arbeitszeiten für Werktage
      days: {
        weekdays: {
          0: false, // 0 = Sonntag, 6 = Samstag
          1: true,
          2: true,
          3: true,
          4: true,
          5: true,
          6: false
        },
        dates: {
          "2025-04-06": true,  // überschreibt Arbeitszeiten für ein bestimmtes Datum
          "2025-04-08": false
        }
      }
    }
  ];

  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column' }}>
      <ReactGantt
        ...
        calendars={calendars}
        templates={templates}
        config={config}
        ref={ganttRef}
      />
    </div>
  );
};

~~~

Alternativ können Sie auf das [innere Gantt-Objekt](#accessingtheunderlyingganttapi) zugreifen und direkt die [Arbeitszeit](guides/working-time.md)-Methoden verwenden.

## Gruppierung von Aufgaben {#groupingtasks}

Verwenden Sie die `groupTasks`-Prop, um [Aufgaben](guides/grouping.md) nach einer der Eigenschaften der Aufgabe zu gruppieren:

~~~js
  const [grouping, setGrouping] = useState<GroupConfig | boolean>({
    relation_property: 'status',
    groups:[
      {id: 1, name: "New"},
      {id: 2, name: "In Progress"},
      {id: 3, name: "Done"}
    ],
    group_id: "key",
    group_text: "label"
  });

  return (
  <ReactGantt
    ref={ganttRef}
    tasks={tasks}
    links={links}
    groupTasks={grouping}
  />
);
~~~

Um die Gruppierung zu deaktivieren, setzen Sie `groupTasks` auf `false`:

~~~js
setGrouping(false);
~~~


## Vertikale Marker im Timeline-Bereich {#vertical-markers-in-timeline-area}

[Vertikale Marker](guides/markers.md) können zu **ReactGantt** über die `markers`-Eigenschaft hinzugefügt werden:

~~~jsx
  const projectStartMarker = {
    id: "marker1",
    start_date: new Date(2025, 3, 2),
    text: "Project start!",
    css: "project-start"
  };
  const projectEndMarker = {
    id: "marker2",
    start_date: new Date(2025, 3, 16),
    text: "Project end",
    css: "project-end"
  };

  const [markers, setMarkers] = useState<Marker[]>([
    projectStartMarker,
    projectEndMarker
  ]);

  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column' }}>
      <ReactGantt
        ...
        markers={markers}
        ...
      />
    </div>
  );
~~~

:::note
Hinweis: Die **text**-Eigenschaft des Marker-Objekts akzeptiert entweder einen HTML-String oder ein React-Element
:::

## Zugriff auf die zugrunde liegende Gantt-API {#accessingtheunderlyingganttapi}

In den meisten Fällen reichen die Props von ReactGantt aus, um Ihr Diagramm zu konfigurieren. Manchmal benötigen Sie jedoch direkten Zugriff auf die DHTMLX Gantt-API für fortgeschrittene Operationen (z. B. Arbeitszeitberechnungen, gantt.showDate, gantt.unselectTask oder benutzerdefiniertes Zoomen).

### Verwendung eingebauter Hooks {#using-built-in-hooks}

ReactGantt bietet Hooks für Ereignis-Abonnements, Ressourcenverwaltung, Undo/Redo, Zoom, Auswahl, Datenspeicherzugriff und Berechnungen der Arbeitszeit. Die vollständige API finden Sie in der **[Hooks-Referenz](integrations/react/hooks.md)**.

### Verwendung einer Ref {#using-a-ref}

Für Fälle, in denen deklarative Props und integrierte Hooks nicht ausreichen, ermöglicht der Wrapper den Zugriff auf die interne Gantt-Instanz über `ref`:

~~~js
import React, { useRef, useEffect } from 'react';
import ReactGantt, { ReactGanttRef } from '@dhx/react-gantt';

export function DirectRefExample({ tasks, links }) {
  const ganttRef = useRef<ReactGanttRef>(null);

  useEffect(() => {
    const gantt = ganttRef.current?.instance;
    if (!gantt) return;

    // hier können Sie JEDE Gantt-API-Methode aufrufen
    console.log('All tasks:', gantt.getTaskByTime());
    gantt.showDate(new Date());
  }, []);

  return (
    <ReactGantt
      ref={ganttRef}
      tasks={tasks}
      links={links}
    />
  );
}
~~~


Siehe die DHTMLX Gantt [API-Referenz](api/overview/methods-overview.md) für die vollständige Liste der Methoden.

#### Konflikte mit React-Props vermeiden {#avoid-conflicts-with-react-props}

- Wenn Sie manuell `gantt.parse({ tasks, links })` oder `gantt.addTask()` in Ihrem Code aufrufen, achten Sie darauf, die React-Props synchron zu halten. Ansonsten könnte beim nächsten Rendern durch React Ihre manuelle Änderung überschrieben werden.
- Der empfohlene Ansatz ist, sich auf die Wrapper-Props für Aufgaben und Links zu verlassen oder diese in Ihrem React-State zu verwalten. Lassen Sie dann den Wrapper erneut parsen.


## Kompatibilität mit SSR-Frameworks (Next.js, Remix) {#compatibility-with-ssr-frameworks-nextjs-remix}

:::note
Ab ReactGantt v9.0.12 ist der Wrapper SSR-ready. Sie können ihn in Next.js oder Remix importieren, ohne SSR zu deaktivieren. Falls Sie ältere Versionen verwenden, müssen Sie SSR für jede Route oder Komponente, die ReactGantt verwendet, deaktivieren oder verzögert ausführen.
:::

:::note
Während des Server-Side-Renderings gibt die Komponente lediglich einen Platzhalter `<div>` aus; das eigentliche Gantt-Markup wird während der clientseitigen Hydration erzeugt.
:::

#### Next.js {#nextjs}

ReactGantt ist SSR-kompatibel, aber Ihre eigene Komponente muss in den meisten realen Szenarien eine Client-Komponente sein.

Sie müssen am Anfang Ihrer Komponente `"use client"` hinzufügen, wann immer Sie einen `ref` verwenden, um auf die Gantt-Instanz zuzugreifen, Event-Handler oder Callbacks übergeben, React-Elemente aus Templates zurückgeben, 

Dies ist typischerweise so konfiguriert:

~~~jsx
'use client';

import "@dhx/react-gantt/dist/react-gantt.css";
import ReactGantt from '@dhx/react-gantt';

export default function GanttPage() {
  return (
    <div style={{ height: '100vh' }}>
      <ReactGantt tasks={/* ... */} links={/* ... */} />
    </div>
  );
}
~~~

Wenn Sie Legacy-Versionen (v9.0.11 oder älter) verwenden, müssen Sie Ihre ReactGantt-Komponente dynamisch importieren und SSR deaktivieren:

~~~jsx
import dynamic from 'next/dynamic';

const GanttDemo = dynamic(() => import('../components/GanttDemo'), {
  ssr: false
});

export default function GanttPage() {
  return (
    <div style={{ height: '100vh' }}>
      <GanttDemo />
    </div>
  );
}
~~~


#### Remix {#remix}

Ab v9.0.12 ist kein `<ClientOnly>`-Wrapper mehr nötig:

~~~js

import "@dhx/react-gantt/dist/react-gantt.css";
import ReactGantt from '@dhx/react-gantt';

export default function GanttPage() {
  return (
    <div style={{ height: '100vh' }}>
      <ReactGantt tasks={/* ... */} links={/* ... */} />
    </div>
  );
}
~~~


Wenn Sie ältere Versionen (v9.0.11 oder älter) verwenden, müssen Sie die Gantt-Komponente nur auf dem Client bedingt rendern:

~~~jsx
import { ClientOnly } from 'remix-utils/client-only';
import ReactGantt from '@dhx/react-gantt';

export default function GanttPage() {

  return (
    <div style={{height: '100vh' }}>
      <ClientOnly fallback={<p>Loading...</p>}>
        {() => <ReactGantt
          tasks={/* ... */}
          links={/* ... */}
        />}
      </ClientOnly>
    </div>
  );
}
~~~

## Nächste Schritte {#next-steps}

- Für weitere Informationen zur Konfiguration von ReactGantt siehe [diesen Artikel](integrations/react/configuration-props.md)
- Für fortgeschrittene Nutzung siehe die [DHTMLX Gantt-Dokumentation](guides.md)
