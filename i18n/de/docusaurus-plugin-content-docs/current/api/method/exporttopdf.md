---
sidebar_label: exportToPDF
title: exportToPDF-Methode
description: "exportiert ein Gantt-Diagramm im PDF-Format"
---

# exportToPDF

### Description

@short: Exportiert ein Gantt-Diagramm ins PDF-Format

@signature: exportToPDF: (_export_?: any) =\> void

### Parameters

- `export`	- Objekt - optional, ein Objekt mit Export-Einstellungen (siehe Details)

### Example

~~~jsx
gantt.exportToPDF();
 
//oder
gantt.exportToPDF({
  name: "mygantt.pdf"
});

gantt.exportToPDF({
    name: "mygantt.pdf",
    header: "<h1>My company</h1>",
    footer: "<h4>Bottom line</h4>",
    locale: "en",
    start: "01-04-2026",
    end: "11-04-2026",
    skin: "terrace",
    data: { },
    server: "https://myapp.com/myexport/gantt",
    raw: true,
    callback: (res) => {
        alert(res.url);
    }
});
~~~

### Details

:::note
Diese Methode ist in der **export**-Erweiterung definiert, daher müssen Sie das Plugin [export_api](guides/extensions-list.md#export-service) aktivieren. Lesen Sie die Details im Artikel [](guides/export.md).
:::

:::note
Wenn Sie eine Gantt-Version älter als 8.0 verwenden, müssen Sie auf Ihrer Seite das Skript `https://export.dhtmlx.com/gantt/api.js` einbinden, um den Online-Exportdienst zu aktivieren, z. B.:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~

:::


Die Methode [](api/method/exporttopdf.md) nimmt als Parameter ein Objekt mit mehreren Eigenschaften entgegen (alle Eigenschaften sind optional):

| Property | Description |
| --- | --- |
| **name** | (*string*) der Name der Ausgabedatei |
| **skin** | (*'terrace', 'skyblue', 'meadow', 'broadway'*) das Skin des ausgegebenen Gantt-Diagramms |
| **locale** | (*string*) legt die Sprache fest, die im ausgegebenen Gantt-Diagramm verwendet wird |
| **start** | (*string*) legt das Startdatum des Datenbereichs fest, der im ausgegebenen Gantt-Diagramm dargestellt wird. Das Datumsformat wird durch die Konfiguration [](api/config/date_format.md) festgelegt |
| **end** | (*string*) legt das Enddatum des Datenbereichs fest, der im ausgegebenen Gantt-Diagramm dargestellt wird. Das Datumsformat wird durch die Konfiguration [](api/config/date_format.md) festgelegt |
| **data** | (*object*) legt eine benutzerdefinierte Datenquelle fest, die im ausgegebenen Gantt-Diagramm dargestellt wird |
| **header** | (*string*) gibt die Kopfzeile an, die dem ausgegebenen PDF-Bild hinzugefügt wird. Beachten Sie, dass hier beliebiges HTML verwendet werden kann |
| **footer** | (*string*) gibt die Fußzeile an, die dem ausgegebenen PDF-Bild hinzugefügt wird. Beachten Sie, dass hier beliebiges HTML verwendet werden kann |
| **server** | (*string*) legt den API-Endpunkt für die Anfrage fest. Kann mit einer lokalen Installation des Exportdienstes verwendet werden. Der Standardwert ist `https://export.dhtmlx.com/gantt` |
| **raw** | (*boolean*) legt fest, dass das gesamte Gantt-Markup unverändert mit allen benutzerdefinierten Elementen exportiert wird. Standardmäßig *false*. [Details lesen](guides/export.md#exportingcustommarkupandstyles) |
| **callback** | (*function*) Wenn Sie eine URL zum Herunterladen einer erzeugten PDF-Datei erhalten möchten, kann die Eigenschaft callback verwendet werden. Sie erhält ein JSON-Objekt mit der Eigenschaft url |
| **additional_settings** | (*object*) ein Objekt mit zusätzlichen Einstellungen. Das Objekt kann die folgenden Attribute enthalten:<ul><li><b>format</b> - (<i>string</i>) das Format der Ausgabedatei: <i>"A0", "A1", "A2", "A3", "A4", "A5", "A6", "Legal", "Ledger", "Letter", "Tabloid"</i></li><li><b>landscape</b> - (<i>boolean</i>) Hoch- oder Querformat der Ausgabedatei. Das Attribut funktioniert nur, wenn das Attribut "format" angegeben ist</li><li><b>width</b> - (<i>string\|number\|"content"</i>) die Breite der Ausgabeseite. Das Attribut wird beim Export mehrerer Seiten verwendet</li><li><b>height</b> - (<i>string\|number\|"content"</i>) die Höhe der Ausgabeseite. Das Attribut wird beim Export mehrerer Seiten verwendet</li><li><b>merge_pages</b> - (<i>boolean</i>) aktiviert den [mehrseitigen Export](#multi-page-export) in einer Datei; wenn auf <i>false</i> gesetzt, müssen Sie den Export mehrmals durchführen, um alle Gantt-Daten zu erhalten</li><li><b>fixed_headers</b> - (<i>boolean</i>) aktiviert die Anzeige der Grid- und Timeline-Kopfzeilen auf jeder Seite; standardmäßig <i>false</i>. Funktioniert nur bei aktivierter Einstellung <b>merge_pages</b></li><li><b>margins</b> - (<i>object</i>) das Objekt mit den oberen, unteren, linken und rechten Rändern der ausgegebenen PDF-Datei. [Details lesen](guides/export.md#margins-of-the-output-pdf-file)</li><li><b>header</b> - (<i>string</i>) gibt die Kopfzeile an, die jeder Seite der ausgegebenen PDF-Datei hinzugefügt wird. [Details lesen](guides/export.md#headerfooter-of-the-output-file)</li><li><b>footer</b> - (<i>string</i>) gibt die Fußzeile an, die jeder Seite der ausgegebenen PDF-Datei hinzugefügt wird. [Details lesen](guides/export.md#headerfooter-of-the-output-file)</li></ul> |

### Time restrictions

:::note
Der Exportdienst unterliegt Zeitbeschränkungen. 
:::

Wenn der Prozess länger als 20 Sekunden dauert, wird der Export abgebrochen und der folgende Fehler tritt auf:

~~~html
Error: Page render timeout: 20 seconds. Read more here: https://docs.dhtmlx.com/gantt/guides/export-common/#service-limits
~~~

Wenn mehrere Personen gleichzeitig Gantt exportieren, kann der Prozess mehr Zeit in Anspruch nehmen als üblich. Aber das ist in Ordnung, da die Zeit, die für die Exportanfrage eines bestimmten Benutzers aufgewendet wird, separat gezählt wird.

:::note
Wenn Sie große Diagramme exportieren müssen, können Sie ein [eigenständiges Exportmodul](https://dhtmlx.com/docs/products/dhtmlxGantt/export.shtml) verwenden. Das Exportmodul wird kostenlos bereitgestellt, falls Sie Gantt unter einer [Commercial](https://dhtmlx.com/docs/products/dhtmlxGantt/#licensing), [Enterprise](https://dhtmlx.com/docs/products/dhtmlxGantt/#licensing) oder [Ultimate](https://dhtmlx.com/docs/products/dhtmlxGantt/#licensing) Lizenz erhalten haben, oder Sie können das Modul [separat kaufen](https://store.payproglobal.com/checkout?currency=USD&products[1][id]=55210).
:::

### Multi-page export

Bitte beachten Sie, dass das Exportmodul nicht die technischen Möglichkeiten besitzt, Folgendes zu tun:

- die Abtrenntposition zu kontrollieren (damit Aufgaben möglicherweise mitten zwischen den Seiten geschnitten werden)
- Skalen auf jeder Seite anzuzeigen, ohne dass Aufgaben überlagert werden
- Kopf- und Fußzeile auf jeder Seite anzuzeigen, ohne die Aufgabenzeilen zu überlagern

Um die oben beschriebenen Aufgaben zu erfüllen, müssen Sie benutzerdefinierte Lösungen anwenden. Einige davon finden Sie unten.

#### Exportieren von Daten automatisch in einer Datei {#exporting-data-automatically-in-one-file}

Für den Multi-Page-Export in einer Datei können Sie entweder den Online-Exportdienst (mit [Zeitbeschränkungen](#time-restrictions)) verwenden oder das eigenständige [Exportmodul](https://dhtmlx.com/docs/products/dhtmlxGantt/export.shtml) (ohne Beschränkungen). Alles, was Sie tun müssen, ist das Attribut **merge_pages** des Objekts **additional_settings** zu verwenden:

~~~js
gantt.exportToPDF({
    additional_settings: {
        merge_pages: true, 
        format: "A4"
    }
});
~~~

Der Exportdienst eignet sich gut, wenn ein Diagramm nicht sehr groß ist. Ist es groß, werden die Daten teilweise exportiert. In diesem Fall können Sie [mehrere Datenausgaben manuell durchführen](#making-several-data-exports-manually) oder das Exportmodul verwenden. Das Exportmodul exportiert alle Daten von selbst und liefert eine einzige Datei mit allen Seiten.

**Zugehöriges Beispiel**: [Multi-page export in one file ](https://snippet.dhtmlx.com/2qzecnke)


Der Nachteil dieser Methode besteht darin, dass der Datenaustausch deutlich mehr Zeit in Anspruch nimmt als der Export aller Daten auf einer Seite. Um weniger Zeit für den Export der Gantt-Daten zu verwenden,
können Sie den Zoom-Level ändern und die Daten in Wochen, Monaten oder Jahren rendern, da Gantt weniger Breite einnimmt und Sie den Export weniger oft durchführen müssen.

Eine ausführliche Übersicht zum mehrseitigen Export in eine PDF-Datei finden Sie im [zugehörigen Blogartikel](https://dhtmlx.com/blog/maintenance-release-pdf-export-module-gantt-0-6-4-scheduler-0-6-5-suite-8-3-10-kanban-1-5-12/#:~:text=Multipage%20Export%20in%20One%20PDF%20File).

#### Mehrere Datenexporte manuell durchführen {#making-several-data-exports-manually}

Da Gantt-Diagramme meist größer als Standard-Seitengrößen sind, erfasst der Export jedes Mal nur den linken Teil.
Um alle Daten zu exportieren, sind mehrere Exporte nötig, wobei das Diagramm jeweils nach links verschoben wird.

Um das Gantt-Diagramm in der exportierten Datei zu verschieben, fügen Sie diese Stilregel zu **#gantt_here** über den Parameter **header** hinzu:

~~~js
const width = 1000;
const height = 1000;
const total_width = gantt.$task_bg.scrollWidth + gantt.$grid.scrollWidth;

for (let i = 0; i < total_width; i += width) {
    gantt.exportToPDF({
        header:`<style>#gantt_here{left:-${i}px;position: absolute;}</style>`,
        //raw: true,
        additional_settings: {
            width: width,
            height: height,
        }
    });
}
~~~

**Zugehöriges Beispiel**: [Export to the file of defined sizes ](https://snippet.dhtmlx.com/zbhc506m)

Wenn Sie Gantt in ein bestimmtes Format exportieren möchten (zum Beispiel 'A3'), beachten Sie, dass das Dateiformat in Millimetern definiert ist, die Größe in HTML jedoch in Pixeln angegeben wird.
Daher müssen Sie den Verschiebungswert von Millimetern in Pixel umrechnen. 

~~~js
const widthMM = 297;
const width = widthMM / (25.4 /* inch */ / 96 /* PDF PPI */);
~~~

**Zugehöriges Beispiel**: [Export to the file of defined format ](https://snippet.dhtmlx.com/qt54zfuw )

**Hinweis:** Wenn beim mehrseitigen Export nur eine PDF-Datei erzeugt wird, blockiert Ihr Browser möglicherweise Pop-ups, da mehrere Exporte gleichzeitig Pop-ups öffnen.
Aktivieren Sie Pop-ups und versuchen Sie den Export erneut.

![blocked_popup](/img/popup_blocked.png)


#### Timeline- und Grid-Kopfzeilen auf jeder Seite der exportierten Datei anzeigen {#displaying-timeline-and-grid-headers-on-every-page-in-the-exported-file}

Um Timeline- und Grid-Kopfzeilen auf jeder Seite der exportierten Datei anzuzeigen, aktivieren Sie die Option **fixed_headers** innerhalb von **additional_settings**.
Dies funktioniert nur, wenn **merge_pages** ebenfalls aktiviert ist:

~~~js
gantt.exportToPDF({
    additional_settings: {
        merge_pages: true, 
        fixed_headers: true,  
        format: "A4"
    }
});
~~~

**Zugehöriges Beispiel**: [Mehrseitiger Export mit Timeline- und Grid-Kopfzeilen auf jeder Seite](https://snippet.dhtmlx.com/w905ht5t)

**Zugehöriges Beispiel**: [Mehrseitiger Export mit Timeline- und Grid-Kopfzeilen auf jeder Seite für die Ressourcen-Panel-Ansicht](https://snippet.dhtmlx.com/xkmvduu5)

Wenn Sie dies ohne Konfiguration möchten, beispielsweise beim Export mehrerer Dateien und manuellem Zusammenführen, verwenden Sie dieses CSS:

~~~css
.grid_cell .gantt_grid_scale,
.timeline_cell .gantt_task_scale {
    position: fixed;
    top:0;
    z-index:99999;
}
~~~


### Related API

- [exportToMSProject](api/method/exporttomsproject.md)
- [exportToPrimaveraP6](api/method/exporttoprimaverap6.md)
- [exportToExcel](api/method/exporttoexcel.md)
- [exportToICal](api/method/exporttoical.md)
- [exportToPNG](api/method/exporttopng.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Related Guides

- [Export to PDF and PNG](guides/export.md)
- [How-tos: How to add resource chart or custom styles in the exported PDF file](guides/how-to.md#how-to-add-resource-chart-or-custom-styles-in-the-exported-pdf-file)