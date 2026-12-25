--- 
title: "Export-Modul für PDF, PNG, Excel und iCal" 
sidebar_label: "PDF/PNG/Excel-Modul" 
---

# Export-Modul für PDF, PNG, Excel und iCal

Dieses Exportmodul kann Daten in PDF-, PNG-, Excel- und iCal-Dateien exportieren. Es kann auf jeder Plattform als Node.js-Anwendung oder als Docker-Image installiert werden.

Es enthält keine Import-/Export-Funktionalität für MS Project- und Primavera-Dateien. Falls Sie eine solche Funktionalität benötigen, sollten Sie das entsprechende Exportmodul [das entsprechende Exportmodul](guides/msp-export-module.md) oder unseren Online-Server verwenden.

:::note
Dieses Modul leitet Anfragen für MS Project und Primavera P6 an die Adresse in der Umgebungsvariable `MSP_SERVICE_ENDPOINT` weiter. Ab Version 0.9.0 hat die Variable keinen Standardwert: Legen Sie sie auf den Online-Exportdienst unter `https://export.dhtmlx.com/msproject` oder auf Ihr eigenes MS-Project-Exportmodul fest. Die Versionen 0.8.4 und älter verwenden den Online-Exportdienst, wenn die Variable nicht gesetzt ist. Siehe [Zusammenspiel der beiden Module](guides/export-modules.md#service-topology).
:::


## Installationsanleitung

Zunächst müssen Sie Node.js herunterladen und installieren. Die Installationsanleitung finden Sie [auf deren Website](https://nodejs.org/en/).

Sie können das Exportmodul im Client-Bereich im Download-Tab herunterladen. Siehe unten das Bild:

![PDF-Exportmodul herunterladen](/img/pdf_export_module_download.png)

Nachdem Sie diese Datei heruntergeladen haben, entpacken Sie sie an einem beliebigen Ort, öffnen Sie dann die Befehlszeile und wechseln Sie zum Ordner des Exportmoduls. Zum Beispiel:

~~~
cd C:\export_module
~~~

Dann müssen Sie die Module der Anwendung installieren:

~~~
npm install
~~~

In der Version 0.7.7 und älter müssen Sie [zusätzliche Komponenten auf dem Computer ohne grafische Oberfläche installieren](#using-server-without-graphical-interface).

Um das Exportmodul zu starten, verwenden Sie den folgenden Befehl:

~~~
npm start
~~~

Um zu testen, wie es funktioniert, können Sie die folgende URL öffnen: **http://localhost:3200/test**.

Oder öffnen Sie die Hauptseite und klicken Sie auf den Link Test: **http://localhost:3200**.

## Konfiguration {#configuration}

Das Modul liest seine Einstellungen aus Umgebungsvariablen, zum Beispiel:

~~~
PAGE_RENDER_TIMEOUT=600000 npm start
~~~

In Docker legen Sie die Variablen im Abschnitt `environment` von `docker-compose.yml` oder mit der Option `-e` von `docker run` fest. Die README-Datei des Moduls beschreibt alle Einstellungen.

Version 0.9.0 fügt diese Einstellungen hinzu oder ändert ihre Standardwerte. Prüfen Sie sie, wenn Sie das Modul aktualisieren:

| Variable | Standardwert | Beschreibung |
|---|---|---|
| `MSP_SERVICE_ENDPOINT` | keiner | Die Adresse für Anfragen für MS Project und Primavera P6. Siehe [Anfragen für MS Project und Primavera P6](guides/pdf-export-module-migration.md#msp-service-endpoint) |
| `PAGE_RENDER_TIMEOUT` | `300000` | Das Zeitlimit für einen Rendervorgang in Millisekunden. `0` deaktiviert es. Siehe [Render-Timeouts](guides/pdf-export-module-migration.md#render-timeouts) |
| `PROTOCOL_TIMEOUT` | `600000` | Das Zeitlimit für einen Befehl an Chrome in Millisekunden. `0` deaktiviert es |
| `EXPORT_MAX_QUEUE` | `100` | Die Anzahl der Anfragen, die auf einen Export warten können. `0` hebt die Beschränkung auf. Siehe [Beschränkung der Warteschlange](guides/pdf-export-module-migration.md#queue-limit) |
| `EXPORT_MAX_RENDER_DIMENSION`, `EXPORT_MAX_SLICE_COUNT`, `EXPORT_MAX_PDF_PAGES`, `EXPORT_MAX_TASKS`, `EXPORT_MAX_LINKS`, `EXPORT_MAX_COLUMNS` | Siehe [Beschränkungen der Exportgröße](guides/pdf-export-module-migration.md#export-limits) | Beschränkungen für den PDF- und PNG-Export. `0` hebt eine Beschränkung auf |

## Verwendung des Servers ohne grafische Oberfläche {#using-server-without-graphical-interface}

Dieser Abschnitt gilt für die Version 0.7.7 und älter, die das Diagramm mit Electron rendert. Die Version 0.8.0 und neuer rendert das Diagramm mit Puppeteer in headless Chrome und benötigt kein Xvfb.

Wenn Sie das Exportmodul auf einem Headless-Server verwenden möchten, müssen Sie zusätzliche Komponenten installieren. Hier ist der Befehl für Debian-basierte Distributionen:

~~~
apt-get install -y xvfb libgtk2.0-0 libgtk-3-0 libgbm-dev 
libnotify-dev libnss3 libxss1 libasound2 libxtst6 xauth
~~~

Hier ist der Befehl für RPM-basierte Distributionen:

~~~
yum install -y xorg-x11-server-Xvfb gtk2-devel gtk3-devel 
libnotify-devel GConf2 nss libXScrnSaver alsa-lib
~~~

Dann müssen Sie es mit einem weiteren Befehl ausführen:

~~~
npm run start:docker
~~~

oder

~~~
xvfb-run node index.js
~~~

## Problemlösung

### Alte Node.js-Version

Das Exportmodul ist mit Node.js v22.12 und neuer kompatibel. Wenn Sie eine ältere Version haben, aktualisieren Sie Node.js.

### Export nach MS Project gibt "MSP service endpoint is not configured" zurück {#ms-project-export-returns-msp-service-endpoint-is-not-configured}

Version 0.9.0 und neuer sendet Anfragen für MS Project und Primavera P6 nirgendwohin, bis Sie die Umgebungsvariable `MSP_SERVICE_ENDPOINT` festlegen. Siehe [Anfragen für MS Project und Primavera P6](guides/pdf-export-module-migration.md#msp-service-endpoint).

### Export schlägt mit "Page render timeout" oder "Timeout trigger" fehl {#export-fails-with-page-render-timeout-or-timeout-trigger}

Der Export hat länger als `PAGE_RENDER_TIMEOUT` gedauert. Der Gantt-Export meldet `Page render timeout`, der PDF- und PNG-Export von Scheduler meldet `Timeout trigger`. In Version 0.9.0 und neuer beträgt der Standardwert 5 Minuten, wenn die Variable nicht gesetzt ist. Erhöhen Sie den Wert für große Diagramme. Ein Gantt-PDF-Export mit `merge_pages` und ein Gantt-PNG-Export mit `slice_archive` können anstelle des Fehlers eine unvollständige Datei zurückgeben. Siehe [Render-Timeouts](guides/pdf-export-module-migration.md#render-timeouts).

### Export schlägt mit "exceeds the server limit" fehl {#export-fails-with-exceeds-the-server-limit}

Der PDF- oder PNG-Export hat mehr Aufgaben, Links, Grid-Spalten, PDF-Seiten oder PNG-Ausschnitte, als das Modul zulässt. Der Fehler enthält den Namen der Anzahl, zum Beispiel `Task count`. Suchen Sie diesen Namen in der Tabelle unter [Beschränkungen der Exportgröße](guides/pdf-export-module-migration.md#export-limits) und erhöhen Sie die Variable in derselben Zeile.

### Exportanfragen geben HTTP 503 zurück {#export-requests-return-http-503}

Die Warteschlange der wartenden Exporte ist voll. Senden Sie die Anfrage später erneut oder erhöhen Sie `EXPORT_MAX_QUEUE`. Siehe [Beschränkung der Warteschlange](guides/pdf-export-module-migration.md#queue-limit).

### Export nach PDF endet nie

Wenn Sie Windows mit benutzerdefinierten DPI-Einstellungen oder Schriftarten verwenden, gibt es in der Electron-Komponente der Version 0.6.7 und älter einen Fehler. Damit es funktioniert, müssen Sie eine frühere Version installieren:

~~~
npm install electron@6.1
~~~

### Export nach PDF/PNG funktioniert nicht auf Mac M1

Dieses Problem tritt in der Version 0.6.7 und älter auf. Um es zu lösen, aktualisieren Sie das Exportmodul.

Die Electron-Version, die diese Versionen verwenden, hat keine Builds für die Architektur Darwin-ARM64. Wenn Sie das Modul nicht aktualisieren können, können Sie als Workaround versuchen, Electron 11 zu installieren:

~~~
npm install electron@11
~~~

Die grundlegende Exportfunktionalität sollte funktionieren, aber wir haben nicht geprüft, ob alle Funktionen mit dieser Version korrekt funktionieren.

### Export nach PDF funktioniert nicht

Es kann verschiedene Gründe dafür geben. Prüfen Sie die Fehlermeldungen.

Wenn Sie eine der folgenden Fehlermeldungen erhalten:

* Failed to get crash dump id

* Electron crashed!

* Chrome launch failed

höchstwahrscheinlich bedeutet das, dass der Browser, der das Diagramm rendert, auf Ihrem Server nicht starten kann:

- Version 0.8.0 und neuer rendert das Diagramm mit Puppeteer und schreibt `Chrome launch failed` in seine Konsolenausgabe. Prüfen Sie, ob auf dem Server die Systembibliotheken vorhanden sind, die Chrome benötigt; siehe [Chrome startet unter Linux nicht](https://pptr.dev/troubleshooting#chrome-doesnt-launch-on-linux) in der Puppeteer-Dokumentation.
- Version 0.7.7 und älter rendert das Diagramm mit Electron. Wenn das Exportmodul auf einem Headless-Server funktioniert, müssen Sie [die notwendigen Komponenten für den PDF- und PNG-Export installieren](#using-server-without-graphical-interface).

Oder Sie können ein Docker-Image erstellen: Es enthält alle Komponenten, die das Exportmodul benötigt.

### Verwendung eines Docker-Images

Builden Sie das Docker-Image mit dem folgenden Befehl:

~~~
docker build -t dhtmlx/scheduler-gantt-export ./
~~~

Führen Sie das Docker-Image mit dem folgenden Befehl aus:

~~~
docker run -d -p 3200:3200 dhtmlx/scheduler-gantt-export
~~~

3200 ist der Port, auf dem der Docker-Dienst läuft.
