---
title: "Neuigkeiten im PDF-Export-Modul"
sidebar_label: "PDF/PNG/Excel-Modul"
---

Neuigkeiten im PDF-Export-Modul
===============================

## 0.9.0 {#090}

Version 0.9.0 ändert mehrere Standardwerte. Lesen Sie vor dem Update [Migration des PDF/PNG/Excel-Moduls](guides/pdf-export-module-migration.md#08---09).

- **Inkompatible Änderung**: Import und Export für MS Project und Primavera P6 werden standardmäßig nicht mehr an den Online-Exportdienst gesendet. Um ihn weiterhin zu verwenden, legen Sie `MSP_SERVICE_ENDPOINT=https://export.dhtmlx.com/msproject` fest, oder geben Sie die Adresse Ihres eigenen MS-Project-Exportmoduls an
- Die Render-Timeouts hängen nicht mehr von der Anfrage ab. Wenn sie nicht gesetzt sind, beträgt `PAGE_RENDER_TIMEOUT` bei jeder Installation 5 Minuten und `PROTOCOL_TIMEOUT` 10 Minuten. Legen Sie `0` fest, um ein Timeout zu deaktivieren
- Beschränkungen für den PDF- und PNG-Export hinzugefügt (Variablen `EXPORT_MAX_*`). Ein Export mit zu vielen Aufgaben, Links, Grid-Spalten, PDF-Seiten oder PNG-Ausschnitten schlägt mit einem Fehler fehl. Eine angeforderte Breite oder Höhe und ein einzelnes PNG-Bild, die größer als die Größenbeschränkung sind (standardmäßig 10000 px), werden auf diesen Wert gekürzt
- `EXPORT_MAX_QUEUE` hat jetzt den Standardwert `100`, wenn die Variable nicht gesetzt ist. Wenn die Warteschlange voll ist, erhalten neue Exportanfragen HTTP `503`
- Skripte und Inline-Event-Handler in exportierten Inhalten werden nicht mehr ausgeführt
- Verbesserte HTML-Bereinigung beim Gantt-Export nach PDF und PNG. Grid-Zellen erlauben mehr Formatierungs-Markup
- Verbesserte Validierung der Scheduler-Parameter `mode` und `zoom` sowie der Download-Pfade gespeicherter Exporte. Links zu früher gespeicherten Exporten funktionieren weiterhin
- Der Excel-Export und -Import von Gantt zeigt dieselbe Timeout-Meldung wie der PDF- und PNG-Export von Gantt
- Behebung des Problems, dass beim Excel-Export und -Import das Timeout einer früheren Anfrage verwendet wurde
- Behebung des Problems, dass von Spalten-Templates zurückgegebene Zahlen beim Excel-Export leer waren. Sie werden als Text geschrieben
- Behebung des Problems, dass das Layout von rechts nach links (RTL) beim PDF- und PNG-Export von Scheduler nicht angewendet wurde
- Behebung des iCal-Exports von Event-Feldern mit Sonderzeichen und des Werts `TZID=undefined`
- Abhängigkeitspakete aktualisiert
- Seit 0.8.2 enthalten, aber bisher nicht angekündigt: Blockieren externer Ressourcen auf privaten, Loopback-, Link-Local- und Cloud-Metadaten-Adressen; Chrome-Sandbox mit automatischem Fallback; längere IDs gespeicherter Exporte; das Datenvolume `docker-compose` unter `FILES_ROOT`; eine Behebung eines Speicherlecks unter Last

## 0.8.4

- Behebung des Scheduler-PDF-Exports mit Wasserzeichen, bei dem die Seite etwa doppelt so hoch wie der Scheduler war und darunter ein leerer Bereich blieb
- Behebung des Scheduler-PDF- und PNG-Exports, bei dem die Seite mindestens 720 px hoch war, wenn der Scheduler niedriger war, sodass darunter leerer Platz blieb
- Behebung des Scheduler-7.x-PDF- und PNG-Exports, der die Breite des angeforderten `format` und der `orientation` in allen Ansichten außer Month ignorierte
- Behebung des Parameters `zoom` beim Scheduler-PDF- und PNG-Export, der die Seitenbreite nicht änderte
- Scheduler-Testseiten, einschließlich `/test`, auf Scheduler 7.2 aktualisiert

## 0.8.3

- Basis-Docker-Image auf Debian 13 (trixie) aktualisiert
- Abhängigkeitspakete zum Erstellen des Docker-Images aktualisiert

## 0.8.2

- Docker-Image auf Debian 12 (bookworm) aktualisiert
- Nicht verwendetes Paket libgconf-2-4 aus dem Docker-Image entfernt
- Feste Benutzer-ID für `pptruser` im Docker-Image festgelegt, damit eingebundene Volumes nach einem Neuaufbau beschreibbar bleiben

## 0.8.1

- Behebung des fehlerhaften PDF- und PNG-Exports für Gantt v6.0 und älter, der in 0.8.0 eingeführt wurde
- Behebung verwaister Chrome-Prozesse, die sich unter Last ansammelten und schließlich dazu führen konnten, dass der Exportdienst nicht mehr reagierte

## 0.8.0

- PDF/PNG Rendering-Engine auf Puppeteer migriert
- Kopfzeile und Fußzeile, die bei jeder Seite im Mehrseiten-PDF-Export angezeigt werden, erscheinen nun über dem Seiteninhalt
- Die korrekte DPI-Skalierung für den Scheduler im PDF- und PNG-Export festgelegt
- Docker-Image-Größe reduziert

## 0.7.7

- Behebung: Die Parameter `width` und `height` werden beim Mehrseiten-PDF-Export ignoriert, wenn der Parameter `format` angegeben ist
- Behebung: Leere Seiten beim Einzelseiten-Export werden nicht mehr hinzugefügt, wenn `merge_pages` aktiviert ist
- Behebung: Temporäre Dateien werden nach dem Export gelöscht
- Behebung: HTML-Fehlausrichtung in komplexen Layouts
- Verbesserung der Seiten-Größenberechnung für den Gantt-PDF-Export
- Automatisierte Tests hinzugefügt, um den PDF- und PNG-Export für Gantt und Scheduler zu vergleichen

## 0.7.6

- Verbesserte Sanitierung von HTML-Inhalten für den PDF- und PNG-Export von Gantt und Scheduler
- Behebung von Remote-Code-Ausführung- und File-Read-Sicherheitslücken

## 0.7.5

- Behebung der ReDoS-Sicherheitslücke beim Excel-Import

## 0.7.4

- Behebung der Hintergrundfarbe in den Mehrseiten-PDF-Kopfzeilen und -Fußzeilen
- Behebung des PDF- und PNG-Exports auf älteren Scheduler-Versionen (4.2-5.1)
- Behebung des Scheduler-PDF-Exports mit Wasserzeichen

## 0.7.3

- Vorlagen für Gantt 9.1 aktualisiert

## 0.7.2

- Abhängigkeit von externen Google-Schriftarten für Gantt 9.0 entfernt
- PNG-Export verbessert, wenn die `slice_archive`-Konfiguration verwendet wird
- Verbesserte Unterstützung für Sonderzeichen im Dateinamen unter Windows
- Verbesserung der Timeout-Meldung beim PDF/PNG-Export
- Behebung des PDF-Exports im Landschaftsmodus mit der `merge_pages`-Konfiguration
- Behebung von Fehlern bei der Verwendung von HTML in den header- und footer-Parametern im Mehrseiten-Export
- Behebung des PDF- und PNG-Exports unter Windows, wenn der Export-Modulpfad Leerzeichen enthält
- Behebung des Zoomens des Inhalts von Kopf- bzw. Fußzeile im Mehrseiten-Export
- Behebung der `slice_checker`-Option bei Verwendung eines benutzerdefinierten Namens im PNG-Export
- Behebung von Hängen des PNG-Exports in einigen Szenarien
- Behebung des Abbruchs des PDF/PNG-Exports, wenn mehrere Exportanfragen innerhalb derselben Millisekunde unter Windows eingehen

## 0.7.1

- Excel-Export: Unterstützung für gesplittete Aufgaben in der gerenderten Timeline-Darstellung (`visual: true`)
- Excel-Export: Behebung der Aufgaben-Darstellung, wenn `end_date` früher als `start_date` in der gerenderten Timeline-Darstellung ist
- Excel-Export: Keine Anzeige der Daten von ungeplanten Aufgaben

## 0.7.0
  
- Electron-Version auf 29 aktualisiert
- Benutzerdefinierten Randabstand für den PDF-Export hinzugefügt
- Unterstützung für Kopfzeile und Fußzeile auf jeder Seite (einschließlich einer Möglichkeit, die Seitennummer anzugeben)
- Unterstützung für A0, A1, A2 und Ledger-Formate hinzugefügt
- Vorlagen für Gantt und Scheduler aktualisiert
- Der Stilbefehl `background-clip: text` und andere Stilregeln sollten funktionieren, da Chrome 122 unterstützt wird
- Behebung des PDF-Exports mit komplexem benutzerdefiniertem Layout
- Behebung des Teilinhaltsexports bei Verwendung des Ressourcenpanels
- Behebung leerer Seiten in PDFs, wenn im `header`-Parameter h1, h2 und ähnliche Tags hinzugefügt werden
- Behebung eines Exports-Hangs bei der Verwendung von benutzerdefinierten Daten mit den `raw: true`- und `merge_pages: true`-Konfigurationen
- Behebung des Electron-Starts unter Windows (EINVAL-Fehler)

## 0.6.7

- Vorlagen für DHTMLX Gantt 9.0 Raw-Export aktualisiert
- Behebungen für die sticky-Scale-Zellen beim `raw`-Export

## 0.6.6

- Ungeplante Aufgaben beim Export nach Excel mit der 'visual'-Konfiguration ignorieren
- Vorlagen für DHTMLX Gantt 9.0 hinzugefügt

## 0.6.5

- Korrekturen für DHTMLX Scheduler 7.0-Template

## 0.6.4

- Multipage-Export in einer PDF-Datei hinzugefügt (Diagramm für das angegebene Format in Blöcken exportieren und anschließend die Seiten zu einer Datei zusammenführen)
- Funktion, um Gitter- und Timeline-Kopfzeilen pro Seite anzuzeigen, wenn die Mehrseiten-Export-Funktionalität in einer Datei verwendet wird

## 0.6.3

- Basisbild für die Node.js-Umgebung auf Node.js 20 für die Docker-Images aktualisiert
- Dockerfile optimiert und Größe des Docker-Images reduziert

## 0.6.2

- Vorlage für DHTMLX Scheduler 7.0 hinzugefügt

## 0.6.0

- Endpunkt des MS Project / Primavera P6-Exportdienstes geändert
- Behebung des Excel-Exports: korrekte Hervorhebung der Timeline-Zellen mit dem Parameter `visual:true`
- Pakete zum Erstellen des Dockerfiles aktualisiert

## 0.5.9

- Node.js-Version für das Docker-Image aktualisiert
- Nicht verwendete Datei im Docker-Image entfernt, um die Sicherheitswarnung zu beheben
- Behebung des Fehlers, wenn der Export nicht funktioniert, wenn der Formatter in den Grid-Spalten vorhanden ist

## 0.5.8

- Hauptseite für das Export-Modul mit dem Link zum Testen der Export-Funktionalität (prüfen Sie die URL im Dropdown vor dem Testen).
Beispiel: [https://export.dhtmlx.com](https://export.dhtmlx.com)
- Neue Funktion: [Import und Export von Gantt für Node.js](guides/export-nodejs.md)
- Fehlerbehebung beim Excel-Export mit dem Parameter `visual:true`. Jetzt können Sie Daten mit mehreren Skalen exportieren, unterschiedliche Dauer-Einheiten verwenden, und Aufgaben müssen nicht am Anfang der Timeline-Zellen beginnen und enden

## 0.5.7

- Verbesserte Kompatibilität mit Node.js 14
- Korrekturen für benutzerdefinierte Lokalisierungen
- Hinzugefügt: der `init`-Prozess für das Docker-Image

## 0.5.6

- Behebung einiger Speicherlecks im Betrieb auf Headless-Servern (ohne grafische Oberfläche) und im Docker

## 0.5.5

- Verbesserung der Arbeit der Anwendung im Docker-Image

## 0.5.0

- Wechsel von PhantomJS zu Electron für den PDF- und PNG-Export
