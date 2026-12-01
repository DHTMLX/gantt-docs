---
title: "Barrierefreiheit"
sidebar_label: "Barrierefreiheit"
description: "Konfigurieren Sie Tastaturnavigation, Screenreader-Unterstützung, Kontrast und nicht auf Farbe basierende Hinweise in DHTMLX Gantt."
---

# Barrierefreiheit

DHTMLX Gantt ist so konzipiert, dass es für alle nutzbar ist, auch für Personen, die auf Tastaturen, Screenreader,
Bildschirmlupen oder Anzeigemodi mit hohem Kontrast angewiesen sind.

:::info Zielkonformität
DHTMLX Gantt strebt **WCAG 2.2 Level AA** an. Der Accessibility Conformance Report beschreibt die
bewertete Konfiguration und die anwendbaren Kriterien für WCAG 2.2, Section 508 und EN 301 549.

Ein detaillierter, kriterienbasierter **Accessibility Conformance Report (VPAT® 2.5)** ist verfügbar:
[Accessibility Conformance Report](guides/accessibility-conformance-report.md).
:::

## Auf einen Blick

| Bereich | Unterstützung |
|---|---|
| Tastaturbedienung | Integrierte Tastenkombinationen über das Plugin `keyboard_navigation` |
| WAI-ARIA-Semantik | Integriert (Modell `grid` / `treegrid`), standardmäßig aktiviert |
| Screenreader | Die getesteten Screenreader und Browser finden Sie im Conformance Report |
| Visuelle Barrierefreiheit | Spezielle Hochkontrast-Themes, eine Option zur Kontrasterhöhung und nicht auf Farbe basierende Hinweise |
| Textgröße / Zoom | Die bewerteten Zoom- und Textabstandseinstellungen finden Sie im Conformance Report |
| Anpassung | Öffentliche API, um jede Screenreader-Beschreibung zu ändern und dynamische Änderungen anzukündigen |
| Standards | WCAG 2.2 AA, Section 508, EN 301 549 |

Verwenden Sie diese Seite, um die Komponente anhand Ihrer eigenen Barrierefreiheits-Checkliste zu prüfen und um zu erfahren, wie
Sie Gantt für einen barrierefreien Einsatz konfigurieren. Zum praktischen Ausprobieren siehe das Live-Beispiel
[Accessibility sample](https://docs.dhtmlx.com/gantt/samples/01_initialization/22_accessibility.html).

## Geltungsbereich

Dieser Leitfaden behandelt das Gantt-Widget selbst: das **Datengitter / die Baumstruktur**, die **Timeline** mit Aufgabenbalken und
Abhängigkeitslinks, den **Zeitskalen-Header**, das **Ressourcen-Panel** und die
**Lightbox** (Aufgabeneditor). Wie bei jeder einbettbaren Komponente hängt die Barrierefreiheit der endgültigen Seite auch
von der Host-Anwendung ab (siehe [Verantwortlichkeiten der Host-Seite](#hostpageresponsibilities)).

## Einrichten eines barrierefreien Gantt {#recommendedconfiguration}

Die ARIA-Ausgabe ist standardmäßig aktiviert. Aktivieren Sie die Tastaturnavigation, wählen Sie eine Kontrastoption und aktivieren Sie
nicht auf Farbe basierende Hinweise. Dieses Beispiel verwendet den Standard-Skin Terrace. Prüfen Sie die endgültige Seite mit den
Steuerelementen, Templates und Stilen Ihrer Anwendung.

~~~js
gantt.plugins({ keyboard_navigation: true });

gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;

gantt.init("gantt_here");
~~~

### Grid-Einrichtung für die Link-Verwaltung per Tastatur {#gridsetup}

Für die umfassendste Tastatur- und Screenreader-Unterstützung richten Sie das Aufgaben-Grid so ein, dass Abhängigkeitslinks
ohne Maus gelesen und erstellt werden können:

- Aktivieren Sie das **Inline-Editing**, damit Grid-Zellen über die Tastatur bearbeitet werden können (siehe
  [Inline-Editing](guides/inline-editing.md)).
- Fügen Sie eine **`predecessors`**-Spalte und optional eine **`successors`**-Spalte hinzu. Diese Spalten erhalten automatisch ein Standard-Template
  und einen Inline-Editor: Ein Screenreader liest die Abhängigkeiten als Text vor (zum Beispiel
  *"Predecessors: Office facing finish-to-start"*), und ein Benutzer kann einen Link erstellen oder ändern, indem er den Code der
  zugehörigen Aufgabe in die Zelle eingibt. Das ist eine tastaturbasierte Alternative ohne Ziehen zum Ziehen von Link-Pfeilen
  (WCAG 2.5.7 Dragging Movements).

Die Standard-Editoren sind `predecessor` und `successor`. Ein benutzerdefiniertes Template oder ein benutzerdefinierter Editor überschreibt den jeweiligen
Standard. Setzen Sie `template: null` oder `editor: null`, um den entsprechenden Standard zu deaktivieren. Details finden Sie unter
[Spalten festlegen](guides/specifying-columns.md#dependencycolumns).

~~~js
gantt.config.columns = [
    { name: "text", label: "Task name", tree: true, width: 200, resize: true },
    { name: "start_date", label: "Start", align: "center", width: 100, resize: true },
    { name: "duration", label: "Duration", align: "center", width: 70, resize: true },
    { name: "predecessors", label: "Predecessors", width: 120, align: "left", resize: true },
    { name: "successors", label: "Successors", width: 120, align: "left", resize: true },
    { name: "add", width: 44 }
];
~~~

Die folgenden Abschnitte beschreiben die einzelnen Funktionen im Detail.

## WAI-ARIA-Attribute {#wai-aria-attributes}

DHTMLX Gantt bietet WAI-ARIA-Unterstützung, die die Verwendung spezieller Attribute im Markup der Komponente ermöglicht.
Diese zusätzlichen Attribute machen die Komponente für Screenreader erkennbar. Weitere
Informationen finden Sie in der [offiziellen Spezifikation](https://www.w3.org/WAI/standards-guidelines/aria/) von WAI-ARIA.

Die Komponente stellt sich assistiven Technologien als interaktiver Baum von Zeilen dar, der durch eine Timeline
mit Aufgabenbalken gespiegelt wird. Die Semantik wird für jeden strukturellen Teil des Widgets angewendet, sodass jeder Teil mit der
richtigen Rolle und dem richtigen Zustand angesagt wird.

### Zeilen des Datengitters / der Baumstruktur

| Element | Rolle / Attribut | Zweck |
|---|---|---|
| Aufgaben-Grid | `role="treegrid"` mit `aria-rowcount` / `aria-colcount` | Das Grid als Ganzes |
| `.gantt_row` | `role="row"` + `aria-label` | Eine Aufgabenzeile mit gesprochener Zusammenfassung (Typ, Name, Daten, Dauer, Fortschritt) |
| `.gantt_row` | `aria-level` | Tiefe der Aufgabe in der Hierarchie |
| `.gantt_row` | `aria-expanded` | Zustand geöffnet/geschlossen eines Zweigs mit untergeordneten Elementen |
| `.gantt_row` | `aria-selected` | Auswahlzustand der Zeile |
| `.gantt_row` | `aria-posinset` / `aria-setsize` | Position der Zeile innerhalb ihrer Ebene |
| `.gantt_grid_head_cell` | `role="columnheader"` + `aria-label` | Eine Spaltenüberschrift des Grids und ihr Name |

### Timeline und Ressourcen-Panel

| Element | Rolle / Attribut | Zweck |
|---|---|---|
| `.gantt_task_line` | `role="img"` + `aria-label` | Ein Aufgabenbalken mit beschreibender Bezeichnung |
| `.gantt_scale_cell` | `role="columnheader"` | Eine Header-Zelle der Zeitskala |
| Ressourcenzellen | `role="grid"` / `row` / `gridcell` | Die Ressourcenauslastung wird als Text bereitgestellt (zum Beispiel "John: 5 of 8 hours on 21 Apr"), nicht über Balkenhöhe oder Farbe |

### Lightbox (Aufgabeneditor)

Die Lightbox wird als modaler Dialog geöffnet (`role="dialog"`, `aria-modal="true"`). Der Fokus wird beim Öffnen in den Dialog
verschoben, während der Dialog geöffnet ist darin gehalten (Fokus-Trap) und beim Schließen auf die ursprüngliche Aufgabe zurückgesetzt,
sodass Tastatur- und Screenreader-Benutzer nie ihre Position verlieren.

### ARIA-Ausgabe aktivieren / deaktivieren

Die ARIA-Ausgabe wird über einen zentralen Schalter gesteuert und ist **standardmäßig aktiviert**:

~~~js
gantt.config.accessibility.aria = true;
gantt.config.accessibility.announcements = true;
gantt.config.accessibility.grid_semantics = true;
~~~

Alle drei Flags sind standardmäßig `true`. Die Wirkung der einzelnen Einstellungen finden Sie in der
[Referenz der Accessibility-Konfiguration](api/config/accessibility.md).

:::note
Die ältere Konfiguration [wai_aria_attributes](api/config/wai_aria_attributes.md) wird aus Gründen der Abwärtskompatibilität weiterhin unterstützt.
Wenn Sie sie explizit setzen, hat sie Vorrang vor `accessibility.aria`; andernfalls entscheidet `accessibility.aria`.
Den aufgelösten Zustand können Sie jederzeit mit `gantt.ext.accessibility.isEnabled()` prüfen.
:::

## Screenreader-Unterstützung

Die Testmethoden sowie die verwendeten Screenreader, Browser und Plattformen finden Sie im
[Accessibility Conformance Report](guides/accessibility-conformance-report.md).

Standardmäßig liest ein Screenreader eine Aufgabe als **Typ + Name + Daten + Dauer + Fortschritt**, zum Beispiel
*"Task: Interior office, Start date: 3 Apr, End date: 11 Apr, Duration: 7, 60% complete"*. Meilensteine sind
ein einzelner Zeitpunkt und werden daher kürzer gelesen: *"Milestone: Release, Start date: 15 Apr"*. Die Hierarchie wird
über `aria-level` und `aria-expanded` bereitgestellt und die Auswahl über `aria-selected`, sodass Struktur
und Zustand des Projekts auch ohne Sehen vermittelt werden.

### Anpassen der Screenreader-Ansagen {#customizing-what-screen-readers-announce}

Die öffentliche API `gantt.ext.accessibility` ermöglicht es, jede Screenreader-Beschreibung zu ändern. Jede Bezeichnung ist eine
Funktion, die ein Element erhält und reinen Text zurückgibt (HTML wird entfernt und Anführungszeichen werden automatisch
maskiert); Sie überschreiben nur das, was Sie ändern möchten.

| Bezeichnung | Erhält | Beschreibt |
|---|---|---|
| `labels.taskBar(task)` | die Aufgabe | den Balken auf der Timeline |
| `labels.taskRow(task)` | die Aufgabe | die Zeile im Grid |
| `labels.link(link)` | den Link | einen Abhängigkeitspfeil |
| `labels.timelineCell(date, scale, precomputedText?)` | Datum, Skala und optionalen Anzeigetext | eine Header-Zelle der Zeitskala |
| `labels.resourceCell(resource, date, value)` | Ressource, Datum und `{ used, capacity? }` | eine Zelle im Ressourcen-Panel |
| `labels.resourceRow(resource)` | die Ressource | eine Zeile im Ressourcen-Grid |
| `labels.gridCell(column, textValue, task)` | Spalte, Zellentext, Aufgabe | eine Zelle im Aufgaben-Grid (JavaScript) |

Zellen des Histogramms können die Kapazität in ihren Bezeichnungen enthalten. Zellen der Lastmatrix liefern die verwendeten Stunden, und
Histogrammzellen ohne positive Kapazität verwenden dieselbe Formulierung nur mit Stunden. Die Standardbezeichnung für
Zellen des Aufgaben-Grids beschreibt Abhängigkeiten in den Spalten `predecessors` und
`successors` nach Aufgabenname, Link-Typ und Lag, auch wenn ein benutzerdefiniertes Template den angezeigten Wert liefert.

~~~js
// Describe a task row for a medical schedule
gantt.ext.accessibility.labels.taskRow = (task) =>
    `Appointment: ${task.text}, ${task.duration} days, ${Math.round(task.progress * 100)}% complete`;

// A simpler bar description
gantt.ext.accessibility.labels.taskBar = (task) => task.text;
~~~

:::note
Die Bezeichnungsfunktionen erzeugen den Text, der beim Rendern in das HTML-Attribut `aria-label` geschrieben wird. Wenn Sie
eine Bezeichnung **nach** `gantt.init()` ersetzen, rufen Sie anschließend `gantt.render()` auf, damit die Änderung den Screenreader
erreicht. Wenn Sie sie **vor** `gantt.init()` setzen, ist kein zusätzlicher Aufruf erforderlich.
:::

### Ankündigen dynamischer Änderungen

Für Ereignisse, die *stattfinden* und für die es kein dauerhaftes Element zum Beschriften gibt (ein Drag-Ergebnis, eine neue Sortierung, ein
Status gespeichert/fehlgeschlagen), verwenden Sie `announce()`. Die Methode schreibt Text in eine visuell verborgene ARIA-Live-Region, die der Screenreader
laut vorliest:

~~~js
gantt.ext.accessibility.announce("Task moved to 21 Jul - 25 Jul");
gantt.ext.accessibility.announce("Saving failed", { assertive: true }); // interrupts current speech
~~~

Standardmäßig ist die Nachricht **polite** (der Screenreader beendet zuerst den aktuellen Satz);
`{ assertive: true }` unterbricht und sollte zeitkritischen Nachrichten vorbehalten bleiben. Gantt kündigt bereits
zwei Dinge standardmäßig an: das **Drag-Ergebnis** (Verschieben / Größenänderung / Fortschritt liest die aktualisierte Zeilenbeschreibung
der Aufgabe vor) und die **Sortierrichtung** (ein Klick auf eine Spaltenüberschrift des Grids liest
*"&lt;column&gt;, sorted ascending/descending"* vor).

### Übersetzbare Screenreader-Namen {#translatable-screen-reader-names}

Statische Screenreader-Namen befinden sich in der Locale und werden daher zusammen mit der übrigen Benutzeroberfläche übersetzt. Überschreiben Sie sie
wie jede andere Locale-Bezeichnung:

~~~js
gantt.locale.labels.aria_grid = "Project tasks";
~~~

Zu den Schlüsseln gehören `aria_task_duration`, `aria_task_progress`, `aria_grid`, `aria_sort_ascending` /
`aria_sort_descending`, `aria_resource_load`, `aria_toggle_row` und die `aria_link_*`-Namen der Link-Typen.
Alle werden in jeder mitgelieferten Locale übersetzt bereitgestellt.

## Tastaturnavigation

Aktivieren Sie die Tastaturnavigation mit der Methode [gantt.plugins](api/method/plugins.md):

~~~js
gantt.plugins({ keyboard_navigation: true });

// optional: navigate individual grid cells instead of whole rows
gantt.config.keyboard_navigation_cells = true;
~~~

`Tab` folgt den fokussierbaren Ansichten und Steuerelementen in Ihrem Layout. Pfeiltasten sowie `Home` / `End` bewegen sich
innerhalb der fokussierten Ansicht. Der [Leitfaden zur Tastaturnavigation](guides/keyboard-navigation.md) behandelt Ressourcen-Panels,
geteilte Grids und Ressourcenzuweisungen. Gängige Tastenkombinationen im Aufgaben-Grid sind:

| Tasten | Aktion |
|---|---|
| `↑` / `↓` | Zur vorherigen / nächsten Aufgabe wechseln |
| `Page Up` / `Page Down` | Zur ersten / letzten Aufgabe springen |
| `Space` | Aufgabe auswählen / Auswahl aufheben |
| `Ctrl` + `←` / `→` | Zweig einklappen / ausklappen |
| `Enter` | Lightbox öffnen (Aufgabe bearbeiten) |
| `Ctrl` + `Enter` | Aufgabe hinzufügen |
| `Delete` | Aufgabe löschen |

Das Bearbeiten von **Datum und Dauer** einer Aufgabe ohne Maus erfolgt über die Lightbox (Öffnen mit `Enter`), die
vollständig per Tastatur bedienbare Steuerelemente für Datum und Dauer bietet. Benutzerdefinierte Inline-Tastenkombinationen (zum Beispiel das Verschieben
eines ausgewählten Balkens entlang der Timeline) können mit `gantt.ext.keyboardNavigation.addShortcut(...)` hinzugefügt werden.

Die vollständige Referenz der Tastenkombinationen, das Fokusverhalten, die Bereiche und die API für benutzerdefinierte Tastenkombinationen sind im Artikel
[Tastaturnavigation](guides/keyboard-navigation.md) beschrieben.

## Sehbehinderung und Farbe

### Kontrastthemen {#highcontrastthemes}

DHTMLX Gantt unterstützt Themes, die kontrastreiche Farben verwenden, um die Benutzeroberfläche deutlicher abzusetzen und besser
sichtbar zu machen. Sie sind hilfreich für Benutzer mit besonderen visuellen Anforderungen.

Es gibt zwei spezielle Hochkontrast-Skins:

- contrast black skin

![contrast_black_skin](/img/contrast_black_skin.png)

~~~html
<link rel="stylesheet" href="../../codebase/dhtmlxgantt_contrast_black.css"
    type="text/css" media="screen" title="no title" charset="utf-8">
~~~

[High contrast theme - Black](https://docs.dhtmlx.com/gantt/samples/06_skins/07_high_contrast_black.html)

- contrast white skin

![contrast_white_skin](/img/contrast_white_skin.png)

~~~html
<link rel="stylesheet" href="../../codebase/dhtmlxgantt_contrast_white.css"
    type="text/css" media="screen" title="no title" charset="utf-8">
~~~

[High contrast theme - White](https://docs.dhtmlx.com/gantt/samples/06_skins/08_high_contrast_white.html)

Der Conformance Report bezieht das integrierte **dunkle** Theme in die Bewertung des minimalen Textkontrasts ein.
Informationen zum Wechseln der Themes finden Sie unter [Skins](guides/skins.md).

### Kontrasterhöhung und Hinweise für Farbenblinde

Sie können den Textkontrast im hellen Standard-Skin erhöhen und visuelle Hinweise für bestimmte Zustände hinzufügen:

~~~js
gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;
~~~

- **`increase_contrast`** (standardmäßig aus) erhöht den Textkontrast im Skin Terrace gemäß WCAG-2.2-Kriterium 1.4.3.
- **`colorblind_friendly`** (standardmäßig aus) fügt nicht auf Farbe basierende Hinweise hinzu:
  eine Linie an der Fortschrittsgrenze, eine Schraffur auf Projektbalken, eine Umrandung/einen Schatten bei kritischen Aufgaben und eine
  Schraffur bei überlasteten Ressourcenzellen.

Beide Optionen werden beim nächsten `gantt.render()` wirksam.

Für einen benutzerdefinierten nicht auf Farbe basierenden Hinweis auf Wochenenden oder arbeitsfreie Zeit fügen Sie mit `timeline_cell_class`
eine Klasse hinzu und gestalten Sie sie in Ihrer Anwendung. Siehe [Hervorheben von Zeitabschnitten](guides/highlighting-time-slots.md).

### Weitere Unterstützung bei Sehbehinderung

- **Status und Hierarchie.** Textbezeichnungen, ARIA-Zustände und die integrierten nicht auf Farbe basierenden Hinweise vermitteln diese Details.
- **Zoom und Reflow.** Das Layout aus Grid und Timeline bleibt bedienbar, wenn die Seite bis auf 400 % vergrößert wird.
- **Textabstand.** Das Anwenden der WCAG-Textabstandsüberschreibungen schneidet keinen Text in Grid-Zellen oder auf
  Balken ab und lässt ihn nicht überlappen.
- **Sichtbarer Fokus.** Die fokussierte Zeile, Zelle oder der fokussierte Balken zeigt einen dauerhaften 2-px-Fokusindikator; dieser bleibt
  unter `forced-colors: active` (Windows-Hochkontrastmodus) sichtbar.

## Verantwortlichkeiten der Host-Seite {#hostpageresponsibilities}

Einige Anforderungen an die Barrierefreiheit liegen auf Seitenebene und nicht in der Komponente. Um auf Ihrer Seite die volle WCAG-2.2-AA-Konformität
zu erreichen, stellen Sie sicher, dass das Host-Dokument:

- eine Dokumentsprache festlegt, z. B. `<html lang="en">`;
- eine Seiten-`<h1>` bereitstellt und das Gantt in ein geeignetes Landmark (z. B. `<main>`) einbettet;
- dem Gantt-Container einen zugänglichen Namen gibt, wenn sich mehrere Widgets eine Seite teilen.

## Tests und Methodik

Die Barrierefreiheit wird kontinuierlich validiert:

1. **Automatisierte Tests** mit [axe-core](https://github.com/dequelabs/axe-core) anhand repräsentativer
   Beispiele: grundlegende Initialisierung, Hochkontrast-Skins, die Lightbox, Tastaturnavigation und das Ressourcen-Panel.
2. **Manuelle Tests**: Tastatur-Durchläufe und Screenreader-Tests, die im Conformance Report dokumentiert sind.
3. **Konformitätsberichte**: Die Ergebnisse werden öffentlich im
   [Accessibility Conformance Report](guides/accessibility-conformance-report.md) veröffentlicht.

## Ressourcen

- [Accessibility Conformance Report (VPAT 2.5)](guides/accessibility-conformance-report.md)
- [Accessibility sample (live)](https://docs.dhtmlx.com/gantt/samples/01_initialization/22_accessibility.html)
- [Tastaturnavigation](guides/keyboard-navigation.md)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA Authoring Practices: Grid / Treegrid](https://www.w3.org/WAI/ARIA/apg/patterns/)
