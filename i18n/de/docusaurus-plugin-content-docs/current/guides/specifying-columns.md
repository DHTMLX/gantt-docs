---
title: "Spalten festlegen"
sidebar_label: "Spalten festlegen"
---

# Spalten festlegen

Grid-Spalten werden mit dem Parameter [columns](api/config/columns.md) konfiguriert. 

![gantt_left](/img/gantt_left.png)

~~~js
// Standard-Spalten-Definition
gantt.config.columns = [
    { name: "text",       label: "Task name",  width: "*", tree: true },
    { name: "start_date", label: "Start time", align: "center" },
    { name: "duration",   label: "Duration",   align: "center" },
    { name: "add",        label: "",           width: 44 }
];
~~~

Sie können sich das Video-Tutorial ansehen, das beschreibt, wie man Spalten des Grids festlegt.

<iframe width="676" height="400" src="https://www.youtube.com/embed/-BoznxJmJIo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


## Überblick {#overview}

Standardmäßig enthält das Grid vier Spalten:

1. Aufgabenname
2. Startdatum
3. Dauer 
4. '+'-Spalte. Eine spezielle Spalte mit dem <code>name="add"</code>, die das '+'-Zeichen anzeigt und es den Benutzern ermöglicht, Unteraufgaben zu einer Aufgabe hinzuzufügen. Die Schaltfläche wird für schreibgeschützte Aufgaben und in einem schreibgeschützten Diagramm deaktiviert mit der Klasse `gantt_add_disabled` angezeigt (siehe [Schreibgeschützter Modus](guides/readonly-mode.md)).

:::note
Hinweis: Sie müssen den [columns](api/config/columns.md) Parameter nicht angeben, um die Standardspalten im Grid zu zeigen.
:::

Der [columns](api/config/columns.md) Parameter ist ein Array, von dem jedes Objekt eine einzelne Spalte darstellt. 
Also beispielsweise, um 5 Spalten im Grid zu definieren: 'Task', 'Start Date', 'End Date', 'Holder', 'Progress', geben Sie den [columns](api/config/columns.md) Parameter wie folgt an:

~~~js
gantt.config.columns = [
    { name: "text",       label: "Task name",  tree: true, width: "*" },
    { name: "holder",     label: "Holder",     align: "center" },
    { name: "start_date", label: "Start time", align: "center" },
    { name: "end_date",   label: "End date",   align: "center" },
    { name: "progress",   label: "Progress",   align: "center" }
];

gantt.init("gantt_here");
~~~

wobei 'text', 'holder', 'start_date', 'end_date', 'progress' [die Namen der Daten-Eigenschaften](guides/specifying-columns.md#datamappingandtemplates) sind.


## Anzeigen des Enddatums von Aufgaben {#displaying-end-date-of-tasks}

Wenn Aufgabendatenobjekte Start- und Enddaten im Format "%Y-%m-%d" oder "%d-%m-%Y" enthalten (d. h. ohne Stunden-Minuten-Teil), können die resultierenden Daten im Standardformat Werte aufweisen, die nicht erwartet werden. Für weitere Details zur Formatierung von Enddaten lesen Sie den Artikel [Task end date display & Inclusive end dates](guides/loading.md#taskenddatedisplayampinclusiveenddates).


## Ausblenden der "Add"-Schaltfläche für bestimmte Aufgaben {#hiding-the-add-button-for-certain-tasks}

Eine recht einfache Möglichkeit, zu verhindern, dass Benutzer Unteraufgaben zu bestimmten Aufgaben hinzufügen, besteht darin, die 'Add'-Schaltfläche über CSS auszublenden.


Zuerst weisen Sie jeder Aufgabenzeile eine CSS-Klasse zu, indem Sie die [grid_row_class](api/template/grid_row_class.md) Vorlage verwenden:

~~~js
gantt.templates.grid_row_class = ( start, end, task ) => {
    if ( task.$level > 1 ) {
        return "nested_task"
    }

    return "";
};
~~~
Dann blenden Sie die 'Add'-Schaltfläche für solche Zeilen aus:

~~~css
.nested_task .gantt_add {
    display: none !important;
}
~~~

**Zugehöriges Beispiel**: [Predefined Project Structure](https://docs.dhtmlx.com/gantt/samples/08_api/11_project_structure.html)


## Breite {#width}

Um die Breite einer Spalte festzulegen, verwenden Sie das Attribut [width](api/config/columns.md) im entsprechenden Spaltenobjekt:

~~~js
gantt.config.columns = [
    { name: "text",       label: "Task name",  width: "*", tree: true },
    { name: "start_date", label: "Start time", width: 150 },
    { name: "duration",   label: "Duration",   width: 120 }
];

gantt.init("gantt_here");
~~~

:::note
Verwenden Sie den '*'-Wert, um die Spalte den restlichen Platz einnehmen zu lassen.
:::

**Beachten Sie**, dass die Breite der Grid-Spalten von zwei Attributen abhängt: dem [width](api/config/columns.md) der Spalte und [grid_width](api/config/grid_width.md). Wenn die Summe der Breiten der Spalten nicht der Breite des Grids entspricht, ändert Gantt einen der Parameter.

- Beim Initialisieren des Gantt via [gantt.init()](api/method/init.md) hat die [width](api/config/columns.md) der Spalte Priorität. 

 
**Zugehöriges Beispiel**: [Column width priority over grid width at initialization](https://snippet.dhtmlx.com/itnvg6z9)

- Beim Rendern des Gantt über [gantt.render()](api/method/render.md) hat [grid_width](api/config/grid_width.md) Priorität. 

 
**Zugehöriges Beispiel**: [Grid width priority over column width during rendering](https://snippet.dhtmlx.com/4nb67z61)

- Wenn beim Initialisieren des Gantt via [gantt.init()](api/method/init.md) die Breite der Spalte entweder nicht angegeben oder auf `'*'` gesetzt ist, hat [grid_width](api/config/grid_width.md) Priorität. 

**Zugehöriges Beispiel**: [Grid width priority when column width is undefined or set to `'*'` at initialization](https://snippet.dhtmlx.com/qej8w5ix)

### Minimal-/Maximal-Spaltenbreite {#minmax-column-width}

Die Eigenschaften **min_width/max_width** können verwendet werden, um die Spaltenbreite bei Größenänderungen zu begrenzen:

~~~js
gantt.config.columns = [
    { name: "text",       label: "Task name",  width: "*", tree: true, min_width: 150, max_width: 300 },
    { name: "start_date", label: "Start time", width: 150 },
    { name: "duration",   label: "Duration",   width: 120 }
];

gantt.init("gantt_here");
~~~

:::note
Die Eigenschaft **min_width** einer Spalte hat Priorität gegenüber der Eigenschaft [min_grid_column_width](api/config/min_grid_column_width.md) des Gantt.
:::

### Minimale Grid-Breite beim Verändern der Größe {#minimal-grid-width-during-resizing}

Die minimale Breite, auf die das Grid beim Verändern der Größe verkleinert werden kann, wird über die Option [gantt.config.min_grid_column_width](api/config/min_grid_column_width.md) festgelegt. Die Option definiert die minimale Breite, auf die jede Spalte beim Verändern der Grid-Breite verkleinert werden kann:

~~~js
gantt.config.columns = [
    { name: "text",       label: "Task name",  width: 150, tree: true },
    { name: "start_date", label: "Start time", width: 100 },
    { name: "duration",   label: "Duration",   width: 50 }
];

gantt.config.min_grid_column_width = 30; // das Grid kann auf 90 px verkleinert werden

gantt.init("gantt_here");
~~~

**Zugehöriges Beispiel**: [Minimale Grid-Breite](https://snippet.dhtmlx.com/zdza8tws)

Beachten Sie, dass die minimale Breite des Grids beim Verändern der Größe auch von der minimalen Breite der 'add'-Spalte (standardmäßig 44) abhängt. Um das Grid auf einen Wert kleiner als 44 px zu verkleinern, geben Sie die [min_width](api/config/columns.md) Option im Objekt der 'add'-Spalte an:

~~~js
{ name: "add", label: "", min_width: 1 }
~~~


## Datenzuordnung und Vorlagen {#datamappingandtemplates}

Standardmäßig füllt dhtmlxGantt das Grid mit Daten-Eigenschaften, die den Namen der Spalten entsprechen.
Wenn Sie beispielsweise für eine Spalte **name:"holder"** festlegen, sucht dhtmlxGantt nach einer solchen Daten-Eigenschaft in den eingehenden JSON-Daten, und falls eine solche Eigenschaft existiert, wird sie in die Spalte geladen.

#### Verwendung von Vorlagen für Spalten-Daten {#using-templates-for-column-data}

Wenn Sie eine Mischung mehrerer Daten-Eigenschaften in einer Spalte darstellen möchten, können Sie jeden Namen für die Spalte verwenden, aber die Daten-Vorlage über das **template**-Attribut des [columns](api/config/columns.md) Parameters festlegen.
Beispielsweise können Sie für eine Spalte den Namen **name:"staff"** festlegen und eine Vorlagenfunktion definieren, die die Daten-Eigenschaften holder und progress zurückgibt, damit sie in die Spalte geladen werden. 

~~~js
gantt.config.columns = [
    { name: "text",        label: "Task name",  tree: true, width: "*" },
    { name: "start_date",  label: "Start time", align: "center" },
    { name: "staff",       label: "Holder(s)", template: (obj) => {
        return `${obj.holder} (${obj.progress})`;
    } }
];

gantt.init("gantt_here");
~~~


### Vorgänger- und Nachfolgerspalten {#dependencycolumns}

Fügen Sie Spalten mit den Namen `predecessors` und `successors` hinzu, um eingehende und ausgehende Abhängigkeiten als Text anzuzeigen.

~~~js
gantt.config.columns = [
    { name: "text", tree: true, width: "*" },
    { name: "predecessors", width: 130 },
    { name: "successors", width: 130 }
];
~~~

Gantt stellt für jede Spalte eine Anzeigevorlage und einen [Inline-Editor](guides/inline-editing.md#linkformatter) bereit. Wenn Sie einen Editor mit eigenem Link-Formatter konfigurieren, verwendet die Standardvorlage diesen Formatter. Sie können eine benutzerdefinierte Vorlage festlegen und den integrierten Editor beibehalten oder einen benutzerdefinierten Editor festlegen und die integrierte Vorlage beibehalten.

Setzen Sie `template: null`, um das eigene Feld der Aufgabe mit demselben Namen anzuzeigen. Setzen Sie `editor: null`, um die Spalte ohne Editor zu belassen.

### Format der Dauerspalte {#durationcolumn}

Eine Spalte mit dem Namen `duration` zeigt standardmäßig die gespeicherte Zahl an. Setzen Sie `default_formatter: true`, um den [Standard-Dauer-Formatter](guides/formatters-ext.md#durationformatter) zu verwenden, wenn die Spalte keine explizite Vorlage hat.

~~~js
{ name: "duration", align: "center", default_formatter: true }
~~~

Beispielsweise können die kostenpflichtigen Editionen `5 days` anstelle von `5` anzeigen. Die Community-Edition zeigt die Zahl ohne Einheit an. Eine explizite Vorlage hat Vorrang. Um eine Standardvorlage zu entfernen, nachdem das Grid die Definition gelesen hat, übergeben Sie ein neues Spaltenobjekt.

## Textausrichtung {#text-alignment} 

Um die horizontale Ausrichtung des Textes in einer Spalte festzulegen, verwenden Sie das [align](api/config/columns.md) Attribut im entsprechenden Spaltenobjekt:

~~~js
gantt.config.columns = [
    { name: "text",       label: "Task name",  align: "center", tree: true },
    { name: "start_date", label: "Start time", align: "center" },
    { name: "duration",   label: "Duration",   align: "center" }
];

gantt.init("gantt_here");
~~~


## WBS-Code {#wbscode}

Dieser Abschnitt verwendet die ältere WBS-Nummer in Anzeigereihenfolge. Zu hierarchiebasierten Nummern oder mit der Aufgabe gespeicherten Codes siehe [WBS-Codes und Aufgabennummerierung](guides/wbs-and-task-numbering.md).

Sie können eine Spalte hinzufügen, die die Outline-Nummern der Aufgaben (ihren WBS-Code) anzeigt. Dazu müssen Sie die [getWBSCode](api/method/getwbscode.md) Methode in der Spaltenvorlage verwenden.

~~~js
gantt.config.columns = [
    { name: "wbs",        label: "WBS",        width: 40,  template: gantt.getWBSCode }, 
    { name: "text",       label: "Task name",  width: 170, tree: true },
    { name: "start_date", label: "Start time", width: 90,  align: "center" },
    { name: "duration",   label: "Duration",   width: 60,  align: "center" },
    { name: "add",        width: 40 }
];
~~~


**Zugehöriges Beispiel**: [Show Task WBS Codes (Outline Numbers)](https://docs.dhtmlx.com/gantt/samples/07_grid/09_wbs_column.html)


### Ermitteln des WBS-Codes der Aufgabe {#getting-wbs-code-of-the-task}

Die [getWBSCode](api/method/getwbscode.md) Methode gibt den WBS-Code der benötigten Aufgabe zurück. Beispielsweise laden wir folgende Aufgaben in gantt:

~~~js
gantt.parse({
    tasks: [
        { id: 1, text: "Project", start_date: "28-03-2025", duration: 5, open: true },
        { id: 2, text: "Task #1", start_date: "01-04-2025", duration: 3, parent: 1 },
        { id: 3, text: "Task #2", start_date: "02-04-2025", duration: 4, parent: 1 }
    ],
    links: []
});
~~~

und wir möchten den WBS-Code der Aufgabe mit der id="3" erhalten. Dafür übergeben wir das Objekt einer Aufgabe als Parameter an die [getWBSCode](api/method/getwbscode.md) Methode. Sie gibt einen String mit dem WBS-Code der Aufgabe zurück:

~~~js
const wbsCode = gantt.getWBSCode(gantt.getTask(3)); // -> returns "1.2"
~~~

### Erhalten einer Aufgabe via WBS-Code {#getting-task-by-wbs-code}

Sie können auch das Objekt einer Aufgabe erhalten, indem Sie ihren WBS-Code an die [getWBSCode](api/method/gettaskbywbscode.md) Methode übergeben:

~~~js
const task = gantt.getTaskByWBSCode("1.2");
// => { id: 3, text: "Task #2", start_date: …}
~~~


### Aufgabennummernspalten {#task-number-columns}

Verwenden Sie eine Vorlage, um kanonische Outline-Nummern oder Zeilennummern anzuzeigen. Diese Werte folgen der Aufgabenhierarchie und bleiben stabil, wenn das Grid sortiert, gefiltert oder eingeklappt wird.

~~~js
gantt.config.columns = [
    { name: "outline", label: "Outline", template: gantt.getOutlineNumber },
    { name: "row_number", label: "Row", template: task => gantt.getRowNumber(task) || "" },
    { name: "text", tree: true, width: "*" }
];
~~~

Um einen gespeicherten Code mit der Standard-WBS-Konfiguration anzuzeigen, fügen Sie eine Spalte mit dem Namen `wbs_code` hinzu. Sie liest das gleichnamige Aufgabenfeld. Zu benutzerdefinierten Feldnamen und Aktualisierungen siehe [WBS-Codes und Aufgabennummerierung](guides/wbs-and-task-numbering.md).

## Zeitliche Einschränkungen für Aufgaben {#timeconstraintsfortasks}

Sie können separate Grid-Spalten hinzufügen, die es ermöglichen, den Typ der [Zeitbeschränkung](guides/auto-scheduling.md#timeconstraintsfortasks) für eine Aufgabe und das Datum der Einschränkung festzulegen, falls der gewählte Typ dies erfordert.
Diese Spalten tragen entsprechend die Namen "constraint_type" und "constraint_date". 

~~~js
gantt.config.columns = [
    { name: "constraint_type", align: "center", width: 100, resize: true,
        editor: constraintTypeEditor, template: (task) => { /* template logic */ }
    },
    { name: "constraint_date", align: "center", width: 120, resize: true,
        editor: constraintDateEditor, template: (task) => { /* template logic */ }
    },
    ...
];
~~~

Die Spalten sind mit Objekten von Inline-Editoren verknüpft, die es ermöglichen, den notwendigen Typ der Einschränkung für eine Aufgabe auszuwählen und ihr Datum direkt im Grid zu bearbeiten.

~~~js
const constraintTypeEditor = {
    type: "select", map_to: "constraint_type", options: [
        { key: "asap", label: gantt.locale.labels.asap },
        { key: "alap", label: gantt.locale.labels.alap },
        { key: "snet", label: gantt.locale.labels.snet },
        { key: "snlt", label: gantt.locale.labels.snlt },
        { key: "fnet", label: gantt.locale.labels.fnet },
        { key: "fnlt", label: gantt.locale.labels.fnlt },
        { key: "mso", label: gantt.locale.labels.mso },
        { key: "mfo", label: gantt.locale.labels.mfo }
    ]
};

const constraintDateEditor = {
    type: "date", 
    map_to: "constraint_date", 
    min: new Date(2025, 0, 1), 
    max: new Date(2030, 0, 1)
};
~~~


**Zugehöriges Beispiel**: [Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


## Spaltengrößen ändern {#resizing}

:::info
Diese Funktionalität ist nur in der PRO-Edition verfügbar
:::

Um Benutzern die Möglichkeit zu geben, eine Spalte durch Ziehen des rechten Spaltenrandes zu vergrößern/verkleinern, verwenden Sie das [resize](api/config/columns.md) Attribut im entsprechenden Spaltenobjekt:

~~~js
gantt.config.columns = [
    { name: "text",       resize: true, tree: true, width: "*" }, // 'resize' aktiv
    { name: "start_date", resize: true, min_width: 100 }, // durch 'min_width' begrenzt
    { name: "duration",   align: "center" },              // kein Resize
    { name: "add",        width: "44" }
];
~~~


**Zugehöriges Beispiel**: [Grid columns resize events](https://docs.dhtmlx.com/gantt/samples/02_extensions/04_grid_resize.html)


Um das gesamte Grid durch Ziehen des Grid-Randes in der Größe veränderbar zu machen, verwenden Sie die [gantt.config.layout](api/config/layout.md) Option und geben Grid- und Resizer-Objekte mit der nötigen Konfiguration darin an.

~~~js
gantt.config.layout = {
    css: "gantt_container",
    rows: [
        {
            cols: [
                { view: "grid", id: "grid", scrollX: "scrollHor",
                    scrollY: "scrollVer"
                },
                { resizer: true, width: 1 },
                { view: "timeline", id: "timeline", scrollX: "scrollHor",
                    scrollY: "scrollVer"
                },
                { view: "scrollbar", id: "scrollVer", scroll: "y" }
            ]
        },
        { view: "scrollbar", id: "scrollHor", scroll: "x", height: 20 }
    ]
};

gantt.init("gantt_here");
~~~

Um die Größe des Grids während der Größenänderung der Spalten beizubehalten, setzen Sie die Option [keep_grid_width](api/config/keep_grid_width.md) auf *true*:

~~~js
gantt.config.columns = [
    { name: "text",       width: "*", tree: true, resize: true },
    { name: "start_date", width: 100, align: "center" },
    { name: "duration",   width: 70, align: "center" },
    { name: "add",        width: 44 }
];

gantt.config.keep_grid_width = true; /*!*/
gantt.init("gantt_here");
~~~


**Zugehöriges Beispiel**: [Grid columns resize events](https://docs.dhtmlx.com/gantt/samples/02_extensions/04_grid_resize.html)


### Ereignisse {#events}

dhtmlxGantt bietet 6 Events zur Verarbeitung des Größenänderungsverhaltens: 

- [onColumnResizeStart](api/event/oncolumnresizestart.md) - wird ausgelöst, bevor der Benutzer beginnt, den Rand der Spalte zu ziehen, um die Spaltengröße zu ändern
- [onColumnResize](api/event/oncolumnresize.md) - wird ausgelöst, während der Benutzer den Rand der Spalte zieht, um die Spaltengröße zu ändern
- [onColumnResizeEnd](api/event/oncolumnresizeend.md) - wird ausgelöst, nachdem der Benutzer das Ziehen des Spaltenrandes zur Größenänderung beendet hat
- [onGridResizeStart](api/event/ongridresizestart.md) - wird ausgelöst, bevor der Benutzer beginnt, den Rand des Grids zu ziehen, um die Größe des Grids zu ändern
- [onGridResize](api/event/ongridresize.md) - wird ausgelöst, während der Benutzer den Rand des Grids zieht, um die Größe des Grids zu ändern
- [onGridResizeEnd](api/event/ongridresizeend.md) - wird ausgelöst, nachdem der Benutzer das Ziehen des Grid-Randes zur Größenänderung beendet hat


## Sichtbarkeit {#visibility}

Um die Sichtbarkeit einer Spalte zu steuern, verwenden Sie das Attribut [hide](api/config/columns.md) im entsprechenden Spaltenobjekt.

Die Sichtbarkeit kann dynamisch umgeschaltet werden, indem Sie den Wert der Eigenschaft 'hide' ändern und das Gantt-Diagramm aktualisieren:

~~~jsx title="Switching between basic and detailed view"
gantt.config.columns = [
    { name: "text",          label: "Task name", width: "*", tree: true, resize: true },
    { name: "start_date",    label: "Start time" },
    { name: "duration",      label: "Duration",      width: 60, hide: true }, 
    { name: "planned_start", label: "Planned start", width: 80, hide: true }, 
    { name: "planned_end",   label: "Planned end",   width: 80, hide: true },
    { name: "add",           label: "",              width: 36 }
];

const showDetails = false;

function toggleView() {
    showDetails = !showDetails;
    gantt.getGridColumn("duration").hide = !showDetails;
    gantt.getGridColumn("planned_start").hide = !showDetails;
    gantt.getGridColumn("planned_end").hide = !showDetails;

    if (showDetails) {
        gantt.config.grid_width = 600;
    } else {
        gantt.config.grid_width = 300;
    }

    gantt.render();
};

gantt.init("gantt_here");
~~~


**Zugehöriges Beispiel**: [Hiding grid columns](https://docs.dhtmlx.com/gantt/samples/02_extensions/07_managing_grid_columns.html)


Im folgenden Video-Guide wird gezeigt, wie Sie die Sichtbarkeit von Spalten im Grid verwalten können.

<iframe width="676" height="400" src="https://www.youtube.com/embed/rqYrqqoaI_U" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


## Ändern von Zellen nach dem Rendern {#modifyingcellsafterrendering}

In manchen Fällen müssen Sie das Aussehen oder Verhalten einer Grid-Zelle nach dem Rendern ändern. 

Seit v7.1 stellt die Bibliothek das Attribut **onrender** des Parameters [columns](api/config/columns.md) bereit, mit dem Sie die Zelle nach dem Rendern verändern können, zum Beispiel:

~~~js
gantt.config.columns = [
    { name: "text", tree: true, width: "*", resize: true },
    { name: "start_date", align: "center", resize: true },
    { name: "duration",   align: "center", onrender: (task, node) => {
        node.setAttribute("title", task.text);
    } },
    { name: "add", width: 44 }
];
~~~


Der **onrender**-Callback kann auch verwendet werden, um externe Komponenten in die Zellen des Grids einzufügen. Zum Beispiel verwenden Sie DHTMLX Gantt mit React und müssen eine React-Komponente in die Grid-Zellen von Gantt einfügen. Das folgende Codebeispiel zeigt, wie dies umgesetzt werden kann:

~~~js
gantt.config.columns = [
    { name: "text",       label: "Task name", tree: true, width: "*" },
    { name: "start_date", label: "Start time", align: "center" },
    { name: "duration",   label: "Duration",   align: "center" },
    { 
        name: "external", label: "Element 1",  align: "center",
        onrender: (item, node) => {
            return <DemoButton
                text="Edit 1"
                onClick={() => alert("Element as React Component")}
            />
        }
    }
];
~~~

Damit dies funktioniert und die React-Komponente angezeigt wird, muss die Konfiguration [gantt.config.external_render](api/config/external_render.md) definiert werden:

~~~js
import ReactDOM from 'react-dom';
import React from 'react';

gantt.config.external_render = { 
    // prüft, ob das Element ein React-Element ist
    isElement: (element) => {
        return React.isValidElement(element);
    },
    // rendert das React-Element in das DOM
    renderElement: (element, container) => {
        ReactDOM.render(element, container);
    }
};
~~~

Die Logik ist wie folgt:

- Zunächst wird das Rückgabeobjekt des **onrender**-Callbacks an die Funktion **isElement** übergeben, um zu prüfen, ob es sich um ein Objekt handelt, das vom verwendeten Framework/der verwendeten Bibliothek gerendert werden kann.
- Wenn **isElement** *true* zurückgibt, wird das Objekt an **renderElement** übergeben, das die Komponente innerhalb des DOM-Elements der Zelle initialisieren soll.


## Horizontaler Scrollbalken {#horizontal-scrollbar}

Sie können das Grid scrollbar machen, indem Sie die Eigenschaft **scrollable** der Konfigurationsoption [layout](guides/layout-config.md) verwenden.
[Lesen Sie mehr über das Verbinden von Layout-Views mit einer Scrollleiste](guides/layout-config.md#scrollbar).

Das Vorhandensein einer horizontalen Scrollleiste im Grid ermöglicht es Gantt, die Breite der Spalten während der Größenänderung des Grids automatisch anzupassen. [Lesen Sie mehr darüber, wie Sie diese Funktionalität aktivieren](api/config/grid_elastic_columns.md). 

Zusätzlich zum Attribut **scrollable** müssen Sie ein *horizontales Scrollleisten-Element* zum Layout hinzufügen und es wie folgt mit dem Grid verbinden:

~~~js
gantt.config.layout = {
    css: "gantt_container",
    cols: [
        {
            width: 400,
            minWidth: 200,
            maxWidth: 600,

            // Hinzufügen einer horizontalen Scrollleiste zum Grid über das Attribut scrollX
            rows: [
                { view: "grid", scrollX: "gridScroll", scrollable: true, /*!*/
                    scrollY: "scrollVer" /*!*/
                }, /*!*/
                { view: "scrollbar", id: "gridScroll" } /*!*/
            ]
        },
        { resizer: true, width: 1 },
        {
            rows: [
                { view: "timeline", scrollX: "scrollHor", scrollY: "scrollVer" },
                { view: "scrollbar", id: "scrollHor" }
            ]
        },
        { view: "scrollbar", id: "scrollVer" }
    ]
};
~~~

Da Sie separate Scrollleisten für Grid und Timeline anzeigen, möchten Sie möglicherweise deren Sichtbarkeit synchronisieren, sodass beide Scrollleisten gleichzeitig sichtbar oder versteckt sind. 


![scrollable_grid](/img/scrollable_grid.png)

Es lässt sich erreichen, indem Sie beide Scrollleisten derselben *Sichtbarkeitsgruppe* zuordnen:

~~~js
gantt.config.layout = {
    css: "gantt_container",
    cols: [
        {
            width: 400,
            minWidth: 200,
            maxWidth: 600,
            rows: [
                { view: "grid", scrollX: "gridScroll", scrollable: true,
                    scrollY: "scrollVer"
                },
                // horizontale Scrollleiste für das Grid
                { view: "scrollbar", id: "gridScroll", group: "horizontal" } 
            ]
        },
        { resizer: true, width: 1 },
        {
            rows: [
                { view: "timeline", scrollX: "scrollHor", scrollY: "scrollVer" },
                // horizontale Scrollleiste für die Timeline
                { view: "scrollbar", id: "scrollHor", group: "horizontal" } 
            ]
        },
        { view: "scrollbar", id: "scrollVer" }
    ]
};
~~~

Wenn mindestens eine der Scrollleisten der gleichen Gruppe sichtbar ist, werden alle Scrollleisten der Gruppe sichtbar sein.


**Zugehöriges Beispiel**: [Horizontal scroll inside Grid](https://docs.dhtmlx.com/gantt/samples/07_grid/10_scrollable_grid.html)


## Gestaltung {#styling}

Für Informationen zum Stylen von Zellen des Grids lesen Sie [Work with Gantt Styles](guides/styling-guide.md#styling-grid).

