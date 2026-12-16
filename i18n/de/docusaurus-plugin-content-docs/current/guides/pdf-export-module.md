--- 
title: "Export-Modul für PDF, PNG, Excel und iCal" 
sidebar_label: "PDF/PNG/Excel-Modul" 
---

# Export-Modul für PDF, PNG, Excel und iCal

Dieses Exportmodul kann Daten in PDF-, PNG-, Excel- und iCal-Dateien exportieren. Es kann auf jeder Plattform als Node.js-Anwendung oder als Docker-Image installiert werden.

Es enthält keine Import-/Export-Funktionalität für MS Project- und Primavera-Dateien. Falls Sie eine solche Funktionalität benötigen, sollten Sie das entsprechende Exportmodul [das entsprechende Exportmodul](guides/msp-export-module.md) oder unseren Online-Server verwenden.

:::note
Standardmäßig leitet dieses Modul Anfragen für MS Project und Primavera P6 an den Online-Exportdienst unter `https://export.dhtmlx.com/msproject` weiter. Um sie an Ihr eigenes MS-Project-Exportmodul zu senden, legen Sie die Umgebungsvariable `MSP_SERVICE_ENDPOINT` fest. Siehe [Zusammenspiel der beiden Module](guides/export-modules.md#service-topology).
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
