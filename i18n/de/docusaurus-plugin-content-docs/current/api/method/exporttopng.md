---
sidebar_label: exportToPNG
title: exportToPNG method
description: "exportiert ein Gantt-Diagramm im PNG-Format"
---

# exportToPNG

### Beschreibung

@short: Exportiert ein Gantt-Diagramm im PNG-Format

@signature: exportToPNG: (_export_?: any) => void

### Parameter

- `export` - Objekt - optional, ein Objekt mit Export-Einstellungen (siehe Details)

### Beispiel

~~~jsx
gantt.exportToPNG();

//oder
gantt.exportToPNG({
  name: "mygantt.png"
});

//oder
gantt.exportToPNG({
    name: "mygantt.png",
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
Diese Methode ist in der **Export-Erweiterung** definiert, daher müssen Sie das [export_api](guides/extensions-list.md#export-service) Plugin aktivieren. Lesen Sie die Details im [](guides/export.md) Artikel.
:::

:::note
Wenn Sie die Gantt-Version älter als 8.0 verwenden, müssen Sie die Datei `https://export.dhtmlx.com/gantt/api.js` auf Ihrer Seite einbinden, um den Online-Export-Service zu aktivieren, z.B.:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~
 
:::

Die [](api/method/exporttopng.md) Methode nimmt als Parameter ein Objekt mit einer Reihe von Eigenschaften (alle Eigenschaften sind optional):

| Property | Description |
| --- | --- |
| **name** | (*string*) der Name der Ausgabedatei |
| **skin** | (*'terrace', 'skyblue', 'meadow', 'broadway'*) das Skin des ausgegebenen Gantt-Diagramms |
| **locale** | (*string*) legt die Sprache fest, die im ausgegebenen Gantt-Diagramm verwendet wird |
| **start** | (*string*) legt das Startdatum des Datenbereichs fest, der im ausgegebenen Gantt-Diagramm dargestellt wird. Das Datumsformat wird durch die [](api/config/date_format.md)-Konfiguration festgelegt |
| **end** | (*string*) legt das Enddatum des Datenbereichs fest, der im ausgegebenen Gantt-Diagramm dargestellt wird. Das Datumsformat wird durch die [](api/config/date_format.md)-Konfiguration festgelegt |
| **data** | (*object*) legt eine benutzerdefinierte Datenquelle fest, die im ausgegebenen Gantt-Diagramm dargestellt wird |
| **header** | (*string*) legt die Kopfzeile fest, die dem ausgegebenen PDF-Bild hinzugefügt wird. Sie können hier beliebiges HTML verwenden |
| **footer** | (*string*) legt die Fußzeile fest, die dem ausgegebenen PDF-Bild hinzugefügt wird. Sie können hier beliebiges HTML verwenden |
| **server** | (*string*) legt den API-Endpunkt für die Anfrage fest. Kann mit der lokalen Installation des Exportdienstes verwendet werden. Der Standardwert ist `https://export.dhtmlx.com/gantt` |
| **raw** | (*boolean*) legt fest, dass das gesamte Gantt-Markup so exportiert wird, wie es ist, einschließlich aller benutzerdefinierten Elemente. Standardmäßig *false*. [Details lesen](guides/export.md#exportingcustommarkupandstyles) |
| **callback** | (*function*) Wenn Sie eine URL zum Herunterladen einer erzeugten PNG-Datei erhalten möchten, kann die Eigenschaft callback verwendet werden. Sie erhält ein JSON-Objekt mit der Eigenschaft url |
| **additional_settings** | (*object*) ein Objekt mit zusätzlichen Einstellungen. Das Objekt kann die folgenden Attribute enthalten:<ul><li><b>width</b> - (<i>number\|string</i>) die Breite der Ausgabeseite</li><li><b>height</b> - (<i>number\|string</i>) die Höhe der Ausgabeseite</li>Die Parameter <b>width</b> und <b>height</b> werden ignoriert, wenn <b>slice_archive</b> angegeben ist.<li><b>slice_archive</b> - (<i>boolean\|object</i>) ermöglicht es, ein großes Diagramm in Teilen zu speichern und die Teile als Archiv zu erhalten. Als Objekt übernimmt das Attribut die Optionen <b>width</b> und <b>height</b>. Wenn die Größe der Teile nicht definiert ist (d. h. <i>slice_archive: true</i>), betragen die Standardgrößen 1000×1000.</li><li><b>slice_check</b> - (<i>boolean</i>) fügt dem Archiv eine HTML-Seite hinzu. Auf dieser Seite können Sie prüfen, ob alle Teile korrekt exportiert wurden.</li></ul> |

## Exportieren großer Gantt-Diagramme in Teilen

Die maximalen Größen der exportierten Datei betragen 10000×10000.

Sie können eine der Größen erhöhen und die andere entsprechend verringern, indem Sie die Attribute width/height der Eigenschaft additional_settings verwenden. Falls das Produkt aus width und height größer als 100000000 (10000×10000) ist, wird das exportierte PNG-Bild zugeschnitten.

Es besteht die Möglichkeit, das Gantt-Diagramm in Teilen zu exportieren und diese im Archiv abzurufen, indem Sie das Attribut **slice_archive** der Eigenschaft **additional_settings** verwenden:

~~~js
gantt.exportToPNG({
    server: "https://export.dhtmlx.com/beta/gantt",
    additional_settings: {
        //width: 2000,
        //height: 2000,
        slice_archive: { width: 2000, height: 2000 },
        slice_check: true,
    }
});
~~~

**Verwandtes Beispiel:** [Export in PNG-Bilder](https://snippet.dhtmlx.com/2mprehlx)

Sie können die Größen der output PNG-Bilder entweder definieren, indem Sie das Attribut als Objekt mit den Optionen **width** und **height** festlegen:

~~~js
slice_archive: { width: 2000, height: 2000 }
~~~

Oder Sie setzen das Attribut auf true. In diesem Fall erhalten die exportierten Stücke des Gantt Standardgrößen: 1000×1000.

~~~js
slice_archive: true
~~~

## Zeitbeschränkungen

:::note
Der Export-Service unterliegt Zeitbeschränkungen.
:::

Wenn der Prozess länger als 20 Sekunden dauert, wird der Export abgebrochen und der folgende Fehler tritt auf:

~~~html
Error: Page render timeout: 20 seconds. Read more here: https://docs.dhtmlx.com/gantt/guides/export-common/#service-limits
~~~

Wenn mehrere Benutzer Gantt gleichzeitig exportieren, kann der Vorgang länger dauern als üblich. Das ist jedoch unproblematisch, da die Zeit, die für eine Export-Anfrage eines bestimmten Benutzers aufgewendet wird, separat gezählt wird.

:::note
Wenn Sie große Diagramme exportieren müssen, können Sie ein eigenständiges Export-Modul verwenden (Standalone Export-Modul). Das Export-Modul wird kostenfrei bereitgestellt, wenn Sie Gantt unter einer der Lizenzen [Commercial](https://dhtmlx.com/docs/products/dhtmlxGantt/#licensing), [Enterprise](https://dhtmlx.com/docs/products/dhtmlxGantt/#licensing) oder [Ultimate](https://dhtmlx.com/docs/products/dhtmlxGantt/#licensing) erhalten haben, oder Sie können das Modul separat erwerben ([buy the module separately](https://store.payproglobal.com/checkout?currency=USD&products[1][id]=55210)).
:::

### Verwandte API

- [exportToMSProject](api/method/exporttomsproject.md)
- [exportToPrimaveraP6](api/method/exporttoprimaverap6.md)
- [exportToExcel](api/method/exporttoexcel.md)
- [exportToICal](api/method/exporttoical.md)
- [exportToPDF](api/method/exporttopdf.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Verwandte Guides

- [Export nach PDF und PNG](guides/export.md)


