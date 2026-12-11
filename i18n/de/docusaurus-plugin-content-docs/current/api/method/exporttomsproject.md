---
sidebar_label: exportToMSProject
title: exportToMSProject method
description: "exportiert Daten aus dem Gantt-Diagramm nach MS Project"
---

# exportToMSProject

### Description

@short: Exportiert Daten aus dem Gantt-Diagramm nach MS Project

@signature: exportToMSProject: (_export_?: any) =\> void

### Parameters

- `export`	- Objekt - optional, ein Objekt mit Export-Einstellungen (siehe Details)

### Example

~~~jsx
gantt.exportToMSProject({
    name:'custom.xml'
});
~~~

### Details

:::note
Diese Methode ist in der **export**-Erweiterung definiert, daher müssen Sie das [export_api](guides/extensions-list.md#export-service) Plugin aktivieren. Lesen Sie die Details im Artikel [Export und Import aus MS Project](guides/export-msproject.md#export-to-ms-project).
:::

:::note
Hinweis: Wenn Sie eine Gantt-Version verwenden, die älter als 8.0 ist, müssen Sie die Datei `https://export.dhtmlx.com/gantt/api.js` auf Ihrer Seite einbinden, um den Online-Exportdienst zu aktivieren, z. B.:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~
 
:::


Die **exportToMSProject()** Methode nimmt als Parameter ein Objekt mit einer Reihe von Eigenschaften (alle Eigenschaften sind optional):

| Property | Description |
| --- | --- |
| **name** | (*string*) der Name der erzeugten Datei (standardmäßig 'gantt.xml'). |
| **auto_scheduling** | (*boolean*) legt den Planungsmodus für Aufgaben im exportierten Projekt fest. **true** markiert Aufgaben als automatisch geplant, **false** markiert Aufgaben als manuell geplant (Standardzustand). |
| **skip_circular_links** | (*boolean*) legt fest, ob zirkuläre Verknüpfungen entfernt werden (true – werden entfernt (Standardmodus), false – werden nicht entfernt). |
| **project** | (*object*) ermöglicht das Festlegen benutzerdefinierter Eigenschaften für die exportierte Projektentität. |
| **tasks** | (*object*) ermöglicht das Festlegen benutzerdefinierter Eigenschaften für die exportierten Aufgabenelemente. |
| **data** | (*object*) ermöglicht das Festlegen einer benutzerdefinierten Datenquelle, die im ausgegebenen Gantt-Diagramm dargestellt wird. Die Eigenschaften **start_date** und **end_date** müssen in einem Format angegeben werden, das sowohl Datum als auch Uhrzeit enthält (*%d-%m-%Y %H:%i*). |
| **callback** | (*function*) Wenn Sie eine URL zum Herunterladen des erzeugten XML erhalten möchten, kann die Eigenschaft *callback* verwendet werden. Sie erhält ein JSON-Objekt mit der Eigenschaft *url*. |
| **resources** | (*array*) ermöglicht den Export der Ressourcenliste in eine MS-Project-Datei. Wenn Ressourcenkalender verwendet werden, müssen Sie beim Export für eine Aufgabe in der Eigenschaft *CalendarUID* (im Objekt **tasks**) den Wert -1 angeben. Dann verwendet die Aufgabe den Ressourcenkalender. |
| **server** | (*string*) der API-Endpunkt für die Anfrage. Kann mit der lokalen Installation des Exportdienstes verwendet werden. Der Standardwert ist `https://export.dhtmlx.com/gantt`. |

Check the detailed descriptions of the export settings in the [related section](guides/export-msproject.md#export-settings).

### Related API
- [exportToPrimaveraP6](api/method/exporttoprimaverap6.md)
- [exportToExcel](api/method/exporttoexcel.md)
- [exportToICal](api/method/exporttoical.md)
- [exportToPDF](api/method/exporttopdf.md)
- [exportToPNG](api/method/exporttopng.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Related Guides
- [Export und Import aus MS Project](guides/export-msproject.md#export-to-ms-project)

