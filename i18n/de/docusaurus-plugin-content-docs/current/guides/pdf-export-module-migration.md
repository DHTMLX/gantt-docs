---
title: "Migration des PDF/PNG/Excel-Moduls"
sidebar_label: "Migration des PDF/PNG/Excel-Moduls"
---

# Migration des PDF/PNG/Excel-Moduls

Diese Seite listet die Änderungen im [Export-Modul für PDF, PNG, Excel und iCal](guides/pdf-export-module.md) auf, die beim Update eine Maßnahme erfordern können. Die vollständige Liste der Änderungen finden Sie unter [Neuigkeiten im PDF-Export-Modul](guides/pdf-export-module-whatsnew.md).

Das Modul liest seine Einstellungen aus Umgebungsvariablen. Die README-Datei des Moduls beschreibt sie alle.

## 0.8 -> 0.9 {#08---09}

Version 0.9.0 ändert mehrere Standardwerte. Prüfen Sie jeden der folgenden Abschnitte, bevor Sie ein Modul aktualisieren, das auf Ihrem Server läuft.

### Anfragen für MS Project und Primavera P6 {#msp-service-endpoint}

Das PDF/PNG/Excel-Modul konvertiert keine MS-Project- und Primavera-P6-Dateien. Es leitet diese Anfragen an die Adresse in der Umgebungsvariable `MSP_SERVICE_ENDPOINT` weiter. Siehe [Zusammenspiel der beiden Module](guides/export-modules.md#service-topology).

Ab 0.9.0 hat die Variable keinen Standardwert. Wenn sie nicht gesetzt ist, sendet das Modul nichts und gibt den folgenden Fehler zurück:

~~~
MSP service endpoint is not configured
~~~

Legen Sie die Variable auf eine dieser Adressen fest:

- den Online-Exportdienst, um das Verhalten der früheren Versionen beizubehalten:

  ~~~
  MSP_SERVICE_ENDPOINT=https://export.dhtmlx.com/msproject
  ~~~

  Das Modul sendet dann die Gantt-Daten und die hochgeladenen MS-Project- und Primavera-P6-Dateien an den Online-Exportdienst.

- die Stammadresse Ihres eigenen [MS Project/P6-Moduls](guides/msp-export-module.md), um die Daten in Ihrem Netzwerk zu behalten:

  ~~~
  MSP_SERVICE_ENDPOINT=http://localhost:5128
  ~~~

Die Datei `docker-compose.yml` des Moduls enthält diese Variable als auskommentierte Zeile.

Die Änderung betrifft nicht die Anfragen, die Sie direkt an das MS Project/P6-Modul senden, mit dessen Adresse im Parameter `server` von `exportToMSProject()`, `importFromMSProject()`, `exportToPrimaveraP6()` und `importFromPrimaveraP6()`.

### Render-Timeouts {#render-timeouts}

Ab 0.9.0 entnimmt das Modul die Render-Timeouts seinen Einstellungen. Wenn eine Variable nicht gesetzt ist, gilt ihr Standardwert:

| Variable | Standardwert | Was begrenzt wird |
|---|---|---|
| `PAGE_RENDER_TIMEOUT` | `300000` (5 Minuten) | Ein PDF- oder PNG-Rendervorgang, ein Excel-Export oder -Import von Gantt |
| `PROTOCOL_TIMEOUT` | `600000` (10 Minuten) | Ein Befehl, den das Modul an Chrome sendet |

- Die Werte sind in Millisekunden angegeben.
- Legen Sie `0` fest, um ein Timeout zu deaktivieren.
- Ein leerer Wert, zum Beispiel `PAGE_RENDER_TIMEOUT=`, verwendet den Standardwert.
- Halten Sie `PROTOCOL_TIMEOUT` gleich oder größer als `PAGE_RENDER_TIMEOUT`.
- Wenn Ihre `docker-compose.yml` oder Ihr Startbefehl eine Variable setzt, gilt dieser Wert anstelle des Standardwerts.

Wenn ein Rendervorgang länger als `PAGE_RENDER_TIMEOUT` dauert, wird der Export abgebrochen. Der Gantt-Export meldet den Fehler `Page render timeout`, der PDF- und PNG-Export von Scheduler meldet den Fehler `Timeout trigger`. Wenn Ihre Exporte großer Diagramme mit diesen Fehlern fehlschlagen, erhöhen Sie das Timeout.

Ein Gantt-PDF-Export mit `merge_pages` und ein Gantt-PNG-Export mit `slice_archive` melden nicht immer einen Fehler: Sie können nur die Seiten oder Bilder zurückgeben, die vor dem Timeout fertig waren. Wenn eine solche Datei weniger Seiten oder Bilder enthält als erwartet, erhöhen Sie das Timeout.

Das Modul führt standardmäßig jeweils nur einen Export aus (`EXPORT_CONCURRENCY=1`), und die anderen Exporte warten darauf. Bei einem Modul, das viele Benutzer gemeinsam nutzen, verhindert ein kürzeres Timeout, zum Beispiel `PAGE_RENDER_TIMEOUT=20000`, dass ein langsamer Export die anderen blockiert.

### Beschränkungen der Exportgröße {#export-limits}

Version 0.9.0 führt Beschränkungen für den PDF- und PNG-Export ein. Sie gelten nicht für den Excel- und iCal-Export. Setzen Sie eine Beschränkung auf `0`, um sie aufzuheben.

| Variable | Standardwert | Was begrenzt wird | Name im Fehler |
|---|---|---|---|
| `EXPORT_MAX_TASKS` | `100000` | Die Anzahl der Aufgaben in einem Gantt-Export nach PDF oder PNG | `Task count` |
| `EXPORT_MAX_LINKS` | `200000` | Die Anzahl der Links in einem Gantt-Export nach PDF oder PNG | `Link count` |
| `EXPORT_MAX_COLUMNS` | `500` | Die Anzahl der Grid-Spalten in einem Gantt-Export nach PDF oder PNG | `Column count` |
| `EXPORT_MAX_PDF_PAGES` | `2000` | Die Anzahl der Seiten, die ein Gantt-PDF-Export mit `merge_pages` erzeugt | `PDF page count` |
| `EXPORT_MAX_SLICE_COUNT` | `10000` | Die Anzahl der Bilder in einem Gantt-PNG-Export mit `slice_archive` | `PNG slice count` |
| `EXPORT_MAX_RENDER_DIMENSION` | `10000` | Die angeforderte Breite und Höhe eines PDF- oder PNG-Exports und die Größe eines einzelnen PNG-Bildes in Pixel | - |

Das Modul prüft die Anzahl der Aufgaben, Links und Spalten nur in den Daten des Diagramms. Der Export mit `raw: true` sendet Markup anstelle von Daten, daher gelten diese drei Beschränkungen dafür nicht.

Wenn ein Export eine der Anzahlbeschränkungen überschreitet, schlägt er mit einem Fehler fehl, der den Namen der Anzahl enthält, zum Beispiel:

~~~
Task count (120000) exceeds the server limit of 100000. Reduce the export or raise the corresponding limit.
~~~

Einige dieser Fehler beginnen mit `Internal server error.`, und der Name der Anzahl folgt. Erhöhen Sie die Variable in derselben Zeile der Tabelle.

`EXPORT_MAX_RENDER_DIMENSION` verursacht keinen Fehler:

- Ein größerer Wert für `width` oder `height` in der Exportanfrage wird auf die Beschränkung reduziert.
- Ein einzelnes PNG-Bild, das größer als die Beschränkung ist, wird auf diesen Wert gekürzt.
- Ein einseitiger PDF-Export ohne `width`, `height` und `format` übernimmt die Größe des Diagramms.

Chrome kann in PNG-Bildern, die breiter als etwa 10000 Pixel sind, leere Bereiche hinterlassen. Erhöhen Sie diese Beschränkung für den PNG-Export daher mit Vorsicht.

### Beschränkung der Warteschlange {#queue-limit}

Die Variable `EXPORT_MAX_QUEUE` legt fest, wie viele Exportanfragen warten können, während andere Exporte laufen. Ab 0.9.0 ist ihr Standardwert `100`. Die Datei `docker-compose.yml` des Moduls setzt denselben Wert.

Wenn die Warteschlange voll ist, weist das Modul neue Anfragen mit dem HTTP-Status `503` und einem Header `Retry-After` ab. Jede wartende Anfrage belegt Speicher. Wenn Ihre Benutzer oft gleichzeitig exportieren und der Server über genügend Speicher verfügt, erhöhen Sie den Wert. Legen Sie `0` fest, um die Beschränkung aufzuheben.

### Skripte in exportierten Inhalten {#scripts-in-exported-content}

Ab 0.9.0 hat die Seite, die das Modul rendert, eine Content Security Policy. Auf dieser Seite werden nur die Skripte des Moduls ausgeführt. Der Browser blockiert:

- `<script>`-Elemente im exportierten Inhalt, zum Beispiel in `header` oder `footer`;
- Inline-Event-Handler, zum Beispiel `onclick` oder `onerror`;
- `<object>`- und `<embed>`-Elemente.

Stile, Schriftarten und Bilder werden weiterhin geladen. Wenn Sie ein Skript verwendet haben, um das exportierte Diagramm zu ändern, ändern Sie das Diagramm in Ihrer Anwendung, bevor Sie die Exportmethode aufrufen. Exportieren Sie dann sein Markup unverändert mit `raw: true` und senden Sie die Stile im `header`. Siehe [Exportieren von benutzerdefiniertem Markup und Stilen](guides/export.md#exportingcustommarkupandstyles) und [Benutzerdefinierter Stil für die Ausgabedatei](guides/export.md#customstylefortheoutputfile).

### HTML in Aufgabenfeldern, Spaltenüberschriften und Skalenbeschriftungen {#html-sanitizing}

Dieser Abschnitt gilt für den Gantt-Export nach PDF und PNG. Wenn Ihr Export Markup in Aufgabenfeldern, Grid-Spaltenüberschriften oder Skalenbeschriftungen verwendet, prüfen Sie, ob das Markup in der exportierten Datei erhalten bleibt.

Das Modul wendet diese Regeln an:

- der Aufgabentext, die Aufgabenfelder, die mit `$` beginnen, die Beschriftungen der Grid-Spalten sowie die Beschriftungen und Formate der Zeitachsenskalen behalten das Formatierungs-Markup, das der Aufgabentext erlaubt;
- die anderen String-Felder von Aufgaben, einschließlich der Werte, die die Grid-Spalten anzeigen, erlauben mehr Markup. Grid-Zellen können außerdem die Elemente `u`, `s`, `sub`, `sup`, `small`, `mark`, `del`, `ins`, `abbr`, `label` und `input` (zum Beispiel Checkboxen), die Attribute `title`, `data-*` und `aria-*` sowie Bilder mit `data:`-URLs verwenden;
- die Felder `id` und `parent` ändern sich nicht;
- die Felder `resource_id`, `calendar_id`, `owner_id` und `constraint_type` behalten ihre Werte, wenn sie keine Markup-Zeichen enthalten, sodass Werte wie `R&D` weiterhin zu Ihren Listen passen.

Diese Regeln gelten nicht für den Export mit `raw: true`.

Wenn eine Grid-Spalte in der exportierten Datei Markup verliert, verwenden Sie die oben aufgeführten Elemente und Attribute oder wenden Sie die Formatierung mit CSS-Klassen an.

### Update von 0.8.1 oder älter {#from-081}

Version 0.8.2 hat diese Änderungen eingeführt. Prüfen Sie sie, wenn Sie von 0.8.1 oder einer älteren Version aktualisieren:

- **Externe Ressourcen.** Das Modul lädt keine Stylesheets, Schriftarten und Bilder von privaten, Loopback-, Link-Local- und Cloud-Metadaten-Adressen. Ressourcen aus dem öffentlichen Internet werden wie bisher geladen. Um Ressourcen von einem Server in Ihrem Netzwerk zu laden, fügen Sie dessen Host zu `EXPORT_ALLOWED_RESOURCE_HOSTS` hinzu (dann werden nur die aufgeführten Hosts geladen) oder legen Sie `EXPORT_BLOCK_PRIVATE_NETWORK=false` fest.
- **Chrome-Sandbox.** Das Modul startet Chrome mit dessen Sandbox. Wenn der Server die Sandbox nicht zulässt, startet das Modul Chrome ohne sie und schreibt eine Warnung. Die Variable `CHROME_SANDBOX_MODE` (`auto`, `on` oder `off`) steuert dies.
- **Docker-Volume.** In `docker-compose.yml` ist das Datenvolume unter `FILES_ROOT` (`/home/pptruser/data`) eingebunden, sodass gespeicherte Exporte nach einem Neustart des Containers erhalten bleiben. Wenn Sie eine eigene Compose-Datei verwenden, binden Sie das Volume unter demselben Pfad ein.
