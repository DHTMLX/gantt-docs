---
sidebar_label: exportToExcel
title: exportToExcel method
description: "exportiert Daten aus dem Gantt-Diagramm in ein Excel-Dokument"
---

# exportToExcel

### Description {#description}

@short: Exportiert Daten aus dem Gantt-Diagramm in ein Excel-Dokument

@signature: exportToExcel: (_export_?: any) =\> void

### Parameters {#parameters}

- `export` - object - optional, ein Objekt mit Export-Einstellungen (siehe Details)

### Example {#example}

~~~jsx
gantt.exportToExcel({
    name: "document.xlsx", 
    columns:[
        { id: "text",  header: "Title", width: 150 },
        { id: "start_date",  header: "Start date", width: 250, type: "date" }
    ],
    server: "https://myapp.com/myexport/gantt",
    raw: true,
    callback: (res) => {
        alert(res.url);
    },
    visual: true,
    cellColors: true,
    data: { },
    date_format: "dddd d, mmmm yyyy"
});
~~~

### Details {#details}

:::note
Diese Methode ist in der **export**-Erweiterung definiert, daher müssen Sie das [export_api](guides/extensions-list.md#export-service)-Plugin aktivieren.
Lesen Sie die Details im Artikel [](guides/excel.md).
:::

:::note
Falls Sie eine Gantt-Version verwenden, die älter als 8.0 ist, müssen Sie die `https://export.dhtmlx.com/gantt/api.js` in Ihre Seite einbinden, um den Online-Export-Service zu aktivieren, z.B.:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~

:::

Die **exportToExcel()**-Methode nimmt als Parameter ein Objekt mit mehreren Eigenschaften (alle Eigenschaften sind optional):

| Property | Description |
| --- | --- |
| **name** | (*string*) legt den Namen der Ausgabedatei mit der Erweiterung '.xlsx' fest |
| **columns** | (*array*) ermöglicht die Konfiguration der Spalten des Output-Excel-Blatts. Die Eigenschaften der Spaltenobjekte sind:<ul><li><b>'id'</b> - (<i>string,number</i>) eine Eigenschaft des Events, die der Spalte zugeordnet wird</li><li><b>'header'</b> - (<i>string</i>) der Spaltenkopf</li><li><b>'width'</b> - (<i>number</i>) die Spaltenbreite in Pixeln</li><li><b>'type'</b> - (<i>string</i>) der Spaltentyp</li></ul> |
| **server** | (*string*) legt den API-Endpunkt für die Anfrage fest. Kann mit einer lokalen Installation des Exportdienstes verwendet werden. Der Standardwert ist `https://export.dhtmlx.com/gantt` |
| **raw** | (*boolean*) legt fest, wie die Gantt-Daten exportiert werden. Die Eigenschaft erfüllt zwei Aufgaben:<ul><li>Wenn eine Aufgabe über das Ereignis [`onBeforeTaskDisplay`](api/event/onbeforetaskdisplay.md) herausgefiltert wird, d. h. weder im Grid noch in der Timeline angezeigt wird, wird sie nicht in die Excel-Datei exportiert (standardmäßig werden alle Aufgaben exportiert). <br/> **Zugehöriges Beispiel**: [Gantt. Gefilterte Daten in PDF-, Excel- und MSProject-Dateien exportieren](https://snippet.dhtmlx.com/twfy116w)</li><li>Wenn eine Spalte über die Einstellung `hide:true` [ausgeblendet](guides/specifying-columns.md#visibility) ist, wird sie nicht in die Excel-Datei exportiert (standardmäßig werden alle Spalten exportiert). <br/> **Zugehöriges Beispiel**: [Gantt. Export nach Excel. Grid-Spalten im Raw-Modus ausblenden](https://snippet.dhtmlx.com/b7y0ps8m)</li></ul> Standardmäßig *false*. [Details lesen](guides/excel.md#exporting-filtered-tasks-and-hidden-columns) |
| **callback** | (*function*) Falls Sie eine URL zum Herunterladen einer generierten XLSX-Datei erhalten möchten, kann die callback-Eigenschaft verwendet werden. Sie erhält ein JSON-Objekt mit der Eigenschaft url |
| **visual** | (*boolean*) fügt dem exportierten Excel-Dokument das Timeline-Diagramm hinzu; standardmäßig *false*. Lesen Sie, [wie man der exportierten Datei Aufgabenfarben hinzufügt](guides/excel.md#adding-colors-of-tasks-to-export) |
| **cellColors** | (*boolean*) wenn auf *true* gesetzt, erhalten die Zellen des exportierten Dokuments die Farben, die durch die Vorlage [](api/template/timeline_cell_class.md) definiert sind; die Eigenschaften *color* und *background-color* werden exportiert |
| **data** | (*object*) legt eine benutzerdefinierte Datenquelle fest, die im ausgegebenen Gantt-Diagramm dargestellt wird |
| **date_format** | (*string*) legt das Format fest, in dem das Datum im exportierten Excel-Dokument angezeigt wird. Folgende Formatcodes können verwendet werden: |

<div class="auto-width-table">

| Formatcode           | Ausgabe              |
| --------------------- | ------------------- |
| d                     | 9                   |
| dd                    | 09                  |
| ddd                   | Mon                 |
| dddd                  | Monday              |
| mm                    | 01                  |
| mmm                   | Jan                 |
| mmmm                  | January             |
| mmmmm                 | J                   |
| yy                    | 12                  |
| yyyy                  | 2021                |
| mm/dd/yyyy            | 01/09/2021          |
| m/d/y                 | 1/9/21              |
| ddd, mmm d            | Mon, Jan 9          |
| mm/dd/yyyy h:mm AM/PM | 01/09/2021 6:20 PM  |
| dd/mm/yyyy hh:mm:ss   | 09/01/2012 16:20:00 |

</div>


#### Standard-Datumsparameter {#default-date-parameters}

Das Export-Modul erwartet, dass die Spalten **start_date** und **end_date** den Typ *Date* haben und die Spalte **duration** den Typ *number* hat. 

Bei der Anwendung [benutzerdefinierter Vorlagen](guides/specifying-columns.md#datamappingandtemplates) ist es notwendig, entweder einen Wert des erwarteten Typs zurückzugeben oder einen anderen Wert in der **name**-Eigenschaft der Spaltenkonfiguration zu definieren. Zum Beispiel:

~~~jsx {7,10-12}
gantt.config.columns = [
    ...
    { name: "start_date", align: "center", width: 100, resize: true, 
        editor: start_dateEditor },
    { name: "end_date", align: "center", width: 100, resize: true, 
        editor: end_dateEditor },
    { name: "duration_formatted", 
        align: "center", width: 40, resize: true, 
        editor: durationEditor, 
        template: (task) => { 
            return formatter.format(task.duration_formatted); 
        }
    },
    ...
];
~~~

Andernfalls werden die Gantt-Daten nicht exportiert. [Siehe das zugehörige Beispiel](https://snippet.dhtmlx.com/q1lhyvt3).

### Related API {#related-api}

- [exportToMSProject](api/method/exporttomsproject.md)
- [exportToPrimaveraP6](api/method/exporttoprimaverap6.md)
- [exportToICal](api/method/exporttoical.md)
- [exportToPDF](api/method/exporttopdf.md)
- [exportToPNG](api/method/exporttopng.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Related Guides {#related-guides}

- [Export und Import für Excel](guides/excel.md)


