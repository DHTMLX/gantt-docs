---
title: "Migration von älteren Versionen"
sidebar_label: "Migration von älteren Versionen"
---

# Migration von älteren Versionen

## 10.1.1 -> 10.1.2 {#1011---1012}

### Abhängigkeiten der Wrapper {#wrapper-core-dependency}

Die PRO-Wrapper und die privaten Evaluation-Wrapper für React, Vue und Angular installieren jetzt das passende Core-Paket als Abhängigkeit. Behalten Sie Ihre bestehenden JavaScript- und CSS-Importe bei. Die öffentliche npm-Testversion enthält den Core weiterhin.

Wenn Sie aus [Backup-Archiven](guides/using-packages-after-subscription-expires.md) installieren, führen Sie den passenden `@dhx/gantt`-Tarball zusammen mit dem Wrapper-Tarball in `package.json` auf. Legen Sie bei pnpm außerdem in `pnpm-workspace.yaml` einen Override für `@dhx/gantt` fest.

Führen Sie `npm ls @dhx/gantt @dhx/trial-gantt dhtmlx-gantt` aus, um zu prüfen, ob eine zweite Kopie vorhanden ist. Wenn Ihre Anwendung auch direkt vom Core abhängt, verwenden Sie dieselbe Edition und Version wie der Wrapper.

## 10.0 -> 10.1 {#100---101}

### Entfernung der veralteten Scheduling-Engine {#legacy-scheduling-engine}

Gantt 10.1 entfernt die v1-Scheduling- und Analyse-Engines sowie die zugehörigen Fallback-Einstellungen.
Wenn Sie `_engine` oder `_analysis_engine` setzen, entfernen Sie diese Schlüssel und behalten Sie Ihre
übrigen Scheduling-Optionen bei.

Vorher:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    _engine: "v1",
    _analysis_engine: "v1"
};
~~~

Nachher:

~~~js
gantt.config.auto_scheduling = { enabled: true };
~~~

Die integrierte Engine ist die Standard-Engine. Wie Sie einen zusätzlichen Provider registrieren und auswählen, finden Sie unter [PlanningEngine](guides/planning-engine.md).

### Task- und Link-Felder mit neuer Bedeutung {#new-task-fields}

Gantt 10.1 liest diese Felder in jedem Diagramm. Kein Plugin und keine Einstellung schaltet sie ein.

| Feld | Bedeutung in 10.1 |
| --- | --- |
| `active` bei einer Aufgabe oder einem Link | `false` macht das Element inaktiv. Gantt wendet den Stil für inaktive Elemente an, schließt das Element von der automatischen Planung und vom kritischen Pfad aus und lässt eine inaktive Aufgabe bei den Terminen einer aktiven übergeordneten Sammelaufgabe und bei der Ressourcenauslastung unberücksichtigt. `false` bei einer Aufgabe gilt auch für ihre untergeordneten Aufgaben und für die mit ihr verbundenen Links. |
| `pauses` bei einer Aufgabe | Pausendatensätze in der Form `{ at, length }`. Bei regulären Aufgaben mit den Dauereinheiten Minute, Stunde oder Tag passt Gantt die Arbeit bei der Berechnung des Enddatums an die Pausen an und zeichnet den Balken in Segmenten. |
| `leveling_delay` bei einer Aufgabe | Eine Verzögerung durch den Ressourcenausgleich. Die integrierte Auto-Scheduling-Engine verschiebt die Aufgabe um diesen Wert. |

Wenn Ihre Daten bereits einen dieser Namen für etwas anderes verwenden, benennen Sie das Feld um, bevor Sie
die Daten laden, und verwenden Sie beim Speichern den neuen Namen. Andernfalls können sich Aussehen, Termine
oder Planung bestehender Aufgaben und Links nach dem Upgrade ändern.

~~~js
data.tasks.forEach(task => {
    if ("active" in task) {
        task.enabled = task.active;
        delete task.active;
    }
});
gantt.parse(data);
~~~

Siehe [Inaktive Tasks und Links](guides/inactive-tasks-links.md) und
[Ressourcenausgleich und pausierte Aufgaben](guides/resource-leveling.md).

### Spalten mit den Namen predecessors oder successors {#dependency-column-defaults}

Eine Spalte mit dem Namen `predecessors` oder `successors` listet nun Abhängigkeiten auf und erhält einen Inline-Editor,
wenn die entsprechenden Eigenschaften weggelassen werden. Wenn die Spalte zuvor eine benutzerdefinierte Aufgabeneigenschaft
anzeigte und keinen Editor hatte, behalten Sie dieses Verhalten bei, indem Sie beide Standardwerte ausschalten:

~~~js
{ name: "predecessors", label: "Predecessors", template: null, editor: null }
~~~

Sie können die Spalte auch umbenennen und den alten Wert mit einem Template anzeigen. Siehe
[Spalten festlegen](guides/specifying-columns.md#dependencycolumns).

### Serialisierungsreihenfolge bei gespeicherten WBS-Codes {#wbs-serialization-order}

Bei aktiviertem `wbs`-Plugin liefert `gantt.serialize()` die Aufgaben in der kanonischen Baumreihenfolge,
auch nach einer Sortierung in der Anzeige. Wenn eine Anwendung, die diese Daten weiterverarbeitet, auf die vorherige Anzeigereihenfolge angewiesen ist, fordern Sie sie
ausdrücklich an:

~~~js
gantt.serialize("json", { order: "display" });
~~~

Die Standard-Aufgabendaten für iCal, MS Project, Primavera P6, JSON-Export und den PDF/PNG-Export ohne Raw-Modus
verwenden bei aktiviertem WBS ebenfalls die kanonische Reihenfolge. Diese Exporte rufen intern `serialize()` auf.
Die obige Option gilt nur für Ihren direkten Serialisierungsaufruf. Der Excel-Export verwendet standardmäßig ausdrücklich
die Anzeigereihenfolge, und der PDF/PNG-Export im Raw-Modus erfasst das gerenderte Diagramm.

Siehe [WBS-Codes und Aufgabennummerierung](guides/wbs-and-task-numbering.md).

### Tab-Reihenfolge in Gantt-Layouts {#keyboard-layout-tab-order}

Bei aktivierter Tastaturnavigation kann die Tab-Taste mehrere getrennte Stationen innerhalb von Gantt erreichen. Layouts
können das Aufgaben-Grid, benutzerdefinierte Steuerelemente, ein Ressourcen-Grid und eine Ressourcen-Timeline enthalten. Wenn Ihre
Hostseite Tab so behandelt, als würde ein Tastendruck das Diagramm verlassen, lassen Sie den Fokus in der natürlichen Reihenfolge durch das
Layout wandern. Siehe [Tastaturnavigation](guides/keyboard-navigation.md#focus-on-gantt).

### Add-Button und Tastenkombinationen bei schreibgeschützten Aufgaben {#readonly-task-add-button}

In 10.0 fügte die "+"-Schaltfläche einer Aufgabe mit `readonly: true` eine Teilaufgabe hinzu. Auch Enter, Strg+Enter,
Umschalt+Links und Umschalt+Rechts wirkten auf eine solche Aufgabe. In 10.1 bleibt die Schaltfläche an ihrem Platz, ist aber
deaktiviert, und diese Aktionen bewirken bei einer schreibgeschützten Aufgabe nichts. Wenn Ihre Anwendung es Benutzern erlaubt, Teilaufgaben
unter einer schreibgeschützten Aufgabe hinzuzufügen, stellen Sie ein eigenes Steuerelement bereit, das die API aufruft. Um die
deaktivierte Schaltfläche auszublenden, verwenden Sie dieses CSS:

~~~css
.gantt_add_disabled {
    display: none;
}
~~~

Siehe [Nur-Lese-Modus](guides/readonly-mode.md#readonlymodeforspecifictaskslinks).

### TypeScript-Konfiguration der Lightbox-Abschnitte {#lightbox-section-types}

Die Standardeinstellungen der Lightbox-Abschnitte akzeptieren nun `LightboxSectionEntry[] | LightboxTabSections`.
Ein Array kann neben Feldern auch Zeilen- oder Spaltenlayouts enthalten. Dieser Typ gilt auch für
Anwendungen, die die klassische Lightbox verwenden. Grenzen Sie den Wert ein, bevor Sie Array-Methoden aufrufen.

Vorher:

~~~ts
gantt.config.lightbox.sections!.push(section);
~~~

Nachher:

~~~ts
const sections = gantt.config.lightbox.sections;
if (Array.isArray(sections)) {
    sections.push(section);
}
~~~

Wenn Sie Feldeigenschaften in einem Array lesen, verwenden Sie `"name" in entry`, um den Eintrag auf ein
Feld einzugrenzen. Wenn Sie einen benutzerdefinierten Aufgabentyp-Schlüssel aus der Lightbox-Konfiguration lesen, grenzen Sie den Wert ein,
bevor Sie ihn als Abschnittsliste behandeln, da die Index-Signatur auch Boolesche Werte und
`undefined` erlaubt. Layout-Beispiele finden Sie unter [Erweitertes Aufgabenformular](guides/advanced-task-form.md).

## 10.0.3 -> 10.0.4 {#1003---1004}

### React Gantt verwendet eine eigene Kopie der config-Prop {#react-config-copy}

Vor v10.0.4 verwendete [React Gantt](integrations/react.md) die Objekte der `config`-Prop direkt und schrieb in sie. Ab v10.0.4 erhält Gantt für jeden `config`-Wert eine eigene Kopie (siehe [Konfiguration & Props](integrations/react/overview.md#configuration--props)). Passen Sie Ihre Anwendung an, wenn sie eines der folgenden Dinge tut:

1. Sie liest die Werte, die Gantt zurückschreibt, aus Ihrem eigenen Config-Objekt, zum Beispiel die Breite einer in der Größe geänderten Spalte. Lesen Sie sie stattdessen von der Gantt-Instanz oder aus dem zugehörigen Event:

~~~js
// before v10.0.4
const width = config.columns[0].width;

// from v10.0.4
const width = ganttRef.current.instance.config.columns[0].width;
// or use the onColumnResizeEnd event
~~~

2. Sie ändert das übergebene Objekt direkt und ruft `render()` auf. Übergeben Sie stattdessen einen neuen `config`-Wert:

~~~js
// before v10.0.4
config.columns[0].label = "Name";
ganttRef.current.instance.render();

// from v10.0.4
setConfig({
  ...config,
  columns: config.columns.map((column) =>
    column.name === "text" ? { ...column, label: "Name" } : column
  ),
});
~~~

3. Sie legt ein [serverList()](api/method/serverlist.md)-Array in `config` ab, zum Beispiel als `options` eines Lightbox-Abschnitts oder eines Spalten-Editors. [updateCollection()](api/method/updatecollection.md) und die `collections` der geladenen Daten füllen die Server-Liste direkt, sodass die von Gantt verwendete Kopie die neuen Optionen nicht erhält. Halten Sie die Optionen im Anwendungszustand und übergeben Sie einen neuen `config`-Wert, wenn sie sich ändern.

## 9.1 -> 10.0 {#91---100}

### Migration von der GPL-Edition zur Community-(MIT-)Edition {#gpl-to-mit}

Ab Version 10 ist die kostenlose Edition von DHTMLX Gantt die **Community-Edition**, die unter der **MIT-Lizenz** vertrieben wird. Sie ersetzt die frühere kostenlose **GPL**-Distribution desselben `dhtmlx-gantt`-Pakets. GPL v2 gilt weiterhin für die vorherigen kostenlosen Versionen (v9.x und älter), die in einem eigenen Branch des [Haupt-GitHub-Repositories](https://github.com/DHTMLX/gantt) verfügbar bleiben, aber nicht mehr aktiv gewartet werden.

Um ein bestehendes Projekt von der GPL-Edition zur Community-Edition zu migrieren:

- **Prüfen Sie die Paketversion.** `dhtmlx-gantt` v10 und höher ist die Community-Edition (MIT); v9.x und älter ist die GPL-Edition.
- **Aktualisieren Sie die Lizenzhinweise** in Ihrem Projekt, falls Sie irgendwo die Gantt-Lizenz referenzieren – die kostenlose Edition ist jetzt MIT, nicht GPL.
- **Überprüfen Sie den Lizenzwert zur Laufzeit** - [`gantt.license`](api/other/license.md) gibt `"mit"` für die Community-Edition zurück (früher wurde `"gpl"` für die vorherige kostenlose Edition zurückgegeben).
- **Testen Sie das Export-Verhalten.** Der Online-Exportservice fügt kostenlosen Exporten weiterhin ein Wasserzeichen hinzu; dies bleibt unverändert und ist nicht mehr an die GPL-Lizenz gebunden (der Export-Service ist ein separates Produkt).
- **Überprüfen Sie die Funktionsunterschiede.** Die Community-Edition ist **keine** strikte Obermenge der alten GPL-Edition. Sie **fügt** Projekte (Sammelaufgaben), Meilensteine, benutzerdefinierte Aufgabentypen und Unterstützung für mehrere Gantt-Instanzen pro Seite hinzu, **entfernt** aber Undo/Redo, Marker, Mehrfachauswahl, ungeplante Aufgaben, die Platzhalterzeile für neue Aufgaben, Arbeitszeitkalender und WBS-Codes. Siehe [Community- und PRO-Bibliotheksversionen](guides/editions-comparison.md) für den vollständigen Funktionsvergleich.

### XSS-Schutz in Framework-Wrappern {#xss-protection-in-framework-wrappers}

Ab Version 10.0 bereinigen die Wrapper [React Gantt](integrations/react.md), [Vue Gantt](integrations/vue.md) und [Angular Gantt](integrations/angular.md) standardmäßig die Zeichenkettenwerte, die von benutzerdefinierten Template-Funktionen zurückgegeben werden, statt sie als rohes HTML einzufügen. Dadurch werden XSS-Schwachstellen verhindert, die durch über Templates gerenderte, nicht bereinigte Daten entstehen.

Es gilt für:

- Funktionen, die über die `templates`-Prop übergeben werden
- `config.columns[].template`-Funktionen
- `config.scales[].format`-Funktionen

Standardmäßig (`htmlTemplatePolicy="basic-sanitize"`) wird das zurückgegebene HTML anhand einer Positivliste bereinigt: gängige Formatierungen (`<b>`, `<span>`, `<div>`, ...), `class`, ein begrenzter Satz von Inline-Stilen, `data-*`-Attribute und `<img>` mit einer sicheren `src` bleiben erhalten, während `<script>`, Inline-Ereignishandler und gefährliche URLs entfernt werden. Templates, die einfaches Markup zurückgeben, funktionieren weiterhin; nur unsichere Konstrukte werden entfernt.

#### Wiederherstellung des vorherigen Raw-HTML-Verhaltens {#restoring-the-previous-raw-html-behavior}

Setzen Sie die Prop `htmlTemplatePolicy` auf `"unsafe-html"`, um Template-Strings genau wie zuvor ohne Verarbeitung zu rendern:

~~~jsx
<ReactGantt htmlTemplatePolicy="unsafe-html" /* ... */ />
~~~

~~~vue
<VueGantt htmlTemplatePolicy="unsafe-html" /* ... */ />
~~~

~~~html
<dhx-gantt htmlTemplatePolicy="unsafe-html" /* ... */></dhx-gantt>
~~~

#### Raw-HTML pro Template {#per-template-raw-html}

Umschließen Sie ein einzelnes Template mit `allowRawHTML`, um die Bereinigung nur für dieses Template zu umgehen – bereinigen Sie Benutzerdaten dann selbst mit der exportierten Hilfsfunktion `escapeHTML`:

~~~jsx
import { allowRawHTML, escapeHTML } from "@dhx/react-gantt";
// oder "@dhx/vue-gantt" / "@dhx/angular-gantt"

<ReactGantt
    templates={{
        task_text: allowRawHTML((start, end, task) => `<b>${escapeHTML(task.text)}</b>`)
    }}
/>
~~~

#### Eigene Sanitizer oder Textdarstellung {#custom-sanitizer-or-text-rendering}

Verwenden Sie `htmlTemplatePolicy={{ mode: "sanitize", sanitize }}`, um einen Sanitizer wie DOMPurify zu integrieren, oder `"escape"`, um Template-Strings als reinen Text zu rendern. Details finden Sie unter [Anwendungssicherheit](guides/app-security.md#framework-wrapper-xss-protection).


### Auto-Scheduling-Engine-Update {#auto-scheduling-v2}

Version 10.0 führt eine überarbeitete Auto-Scheduling-Engine ein. Sie behebt eine Reihe lange bestehender Fehler, hauptsächlich rund um Slack-Berechnungen und die Planung von Projekten (Sammelaufgaben), wenn [move_projects](api/config/auto_scheduling.md#move_projects) aktiviert ist.

Die öffentliche API und das sichtbare Verhalten bleiben gleich, mit Ausnahme von Fällen, die zuvor falsch funktioniert haben. Die Änderungen, die bestehenden Code betreffen können, sind unten aufgeführt.

In v10.0 wurde die neue Engine standardmäßig verwendet. Die folgenden Opt-out-Flags waren in v10.0 für Anwendungen verfügbar, die während der Übergangsphase die vorherige Engine benötigten:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    _engine: "v1",          // vorherige Scheduling-Engine
    _analysis_engine: "v1"  // vorherige Slack-/Critical-Path-Berechnung
};
~~~

Diese Flags wurden in [v10.1 entfernt](#legacy-scheduling-engine).

#### Verhaltensänderungen {#behavior-changes}

| Bereich | Vorher (v9.x) | Seit v10.0 | Was zu tun ist |
|---|---|---|---|
| Wiederholte Aufrufe von `gantt.autoSchedule()` | Aufgaben konnten sich in Projekten, die mehrere Kalender kombinieren, weiter in die Zukunft verschieben | Das erneute Ausführen von Auto-Scheduling bei unveränderten Daten behält dieselben Termine bei | Keine Aktion erforderlich |
| Slack- und Critical-Path-Werte | Konnten sich ändern, wenn `move_projects` / `gap_behavior` geändert wurde | Hängen nur von den Daten ab, nicht von Scheduling-Modus-Optionen | Keine Aktion erforderlich |
| `getTotalSlack()` / `getFreeSlack()` für Aufgaben, die von der Berechnung ausgeschlossen sind (Abhängigkeits-Schleifen, abgeschlossene Aufgaben) | Konnten `undefined` zurückgeben | Geben `0` zurück | Code aktualisieren, der `undefined` und `0` unterschiedlich behandelt |
| `getSlack(task1, task2)` | Genaue Werte nur für direkt verknüpfte Aufgaben | Genauere Werte über verknüpfte Aufgaben hinweg; Werte für nicht verknüpfte Paare bleiben unverändert | Bevorzugen Sie `getTotalSlack` / `getFreeSlack` |
| Argumente von `onBeforeTaskAutoSchedule` / `onAfterTaskAutoSchedule` bei Verschiebungen, die durch Constraints und Präferenzen ausgelöst werden | Das `link`-Argument und das Argument der Quellaufgabe konnten gesetzt sein | Diese Argumente sind bei solchen Verschiebungen `null` | Fügen Sie in Listenern einen Null-Check hinzu, falls angenommen wurde, dass das `link`-Argument immer gesetzt ist |
| Start-to-Finish-Verknüpfungen mit `gap_behavior: "preserve"` | Der Nachfolger wurde immer so früh wie möglich geplant (wie bei `"compress"`) | Die `gap_behavior`-Option wird berücksichtigt | Keine Aktion erforderlich – dies ist das korrigierte Verhalten |
| Verschieben eines Projekts mit `move_projects: true` | Der eigene Constraint eines Nachfahren konnte das gesamte Projekt stillschweigend an Ort und Stelle halten | Das gesamte Projekt wird gemeinsam verschoben; ein Nachfahre, dessen Constraint im Konflikt steht, wird über `onAutoScheduleConflict` gemeldet | Optional einen Listener für `onAutoScheduleConflict` registrieren, um Konflikte sichtbar zu machen |

#### Neue Events und Konfiguration {#new-events-and-config}

- [onAutoScheduleConflict](api/event/onautoscheduleconflict.md) - feuert für jeden während der Planung gefundenen Konflikt.
- [onAutoScheduleNoConverge](api/event/onautoschedulenoconverge.md) - feuert, wenn die Planung kein stabiles Ergebnis finden kann.
- [strict_calendar](api/config/auto_scheduling.md#strict_calendar) - Opt-in-Option (Standardwert `false`), die meldet, wenn eine Aufgabe in ihre eigene Nicht-Arbeitszeit fällt.

#### Bekannte Einschränkungen {#known-limitations}

- Wenn ein Constraint-Datum (zum Beispiel **must-finish-on** oder **start-no-later-than**) auf die Nicht-Arbeitszeit eines benutzerdefinierten Kalenders fällt, erhält die Aufgabe zwar ein Constraint-konformes Datum, aber ihr gespeichertes `end_date` (berechnet als Start + Dauer) stimmt möglicherweise nicht exakt mit dem Constraint-Datum überein. Das [onAutoScheduleConflict](api/event/onautoscheduleconflict.md)-Event wird ausgelöst, damit Sie auf die Abweichung reagieren können. Damit der Constraint exakt eingehalten wird, verwenden Sie einen Kalender, dessen Arbeitszeit das Constraint-Datum einschließt.
- Ein Constraint-Typ, den Sie direkt nach dem Parsen der Daten per Code auf ein Projekt (Sammelaufgabe) setzen, kann während des Parsens überschrieben werden. Legen Sie solche Constraints in den geladenen Daten oder über die Lightbox bzw. den Inline-Editor fest.

### Änderungen an den Datums-Hilfsfunktionen {#date-helpers}

#### Hilfsfunktionen für Intervallanfänge sind jetzt reine Funktionen {#interval-start-helpers-are-now-pure}

Die [`gantt.date`](api/other/date.md)-Hilfsfunktionen für Intervallanfänge – `day_start`, `week_start`, `month_start`, `quarter_start`, `year_start`, `hour_start`, `minute_start` und `date_part` – geben jetzt ein neues `Date`-Objekt zurück und verändern das ihnen übergebene Datum nicht mehr.

Der Rückgabewert bleibt unverändert, daher muss nur Code aktualisiert werden, der sich auf die In-Place-Veränderung verließ und den Rückgabewert ignorierte:

~~~js
// vor v10.0 - verließ sich darauf, dass day_start `date` verändert
gantt.date.day_start(date);

// seit v10.0 - nutze das zurückgegebene Datum
date = gantt.date.day_start(date);
~~~

#### Einzelner Datumsparser und die veraltete `csp`-Konfiguration {#single-date-parser-and-the-deprecated-csp-config}

Gantt liefert den `new Function`-basierten "schnellen" Datumsparser nicht mehr aus. Der [CSP](api/config/csp.md)-sichere Parser ist jetzt die einzige Implementierung und die [csp](api/config/csp.md)-Konfiguration beeinflusst die Datumsformatierung nicht mehr.

Die Option bleibt erhalten und wird von der Lightbox weiterhin als Hinweis auf eine sichere Umgebung gelesen, sodass bestehende Konfigurationen weiter funktionieren. Eine Migration ist nicht erforderlich – wenn Ihr Code `gantt.config.csp` nur für die Datumsformatierung gesetzt hat, können Sie diese Einstellung entfernen.

### TypeScript: `SerializedTask` ist jetzt streng serialisiert {#serialized-task-types}

Die Typen `SerializedTask` und `SerializedLink` beschreiben jetzt ausschließlich die **JSON-Form**:

- Datumsfelder (`start_date`, `end_date`, `constraint_date`, `deadline`, …) sind vom Typ `string`. In 9.x waren sie `Date | string`.
- `SerializedTask.id` ist jetzt optional.

Wenn Sie Anwendungsdaten – einen Store, ein Seed-Array, eine Demo – als `SerializedTask[]` typisiert, diese aber mit `Date`-Objekten befüllt haben, meldet der Compiler nun Fehler wie *"Type 'Date' is not assignable to type 'string'"*.

Wählen Sie den Typ, der dem entspricht, was die Daten tatsächlich enthalten:

- **`Task` / `Link`** - Laufzeitobjekte mit `Date`-Datumsfeldern und Feldern mit dem Präfix `$` (was `gantt.getTask()` zurückgibt).
- **`SerializedTask` / `SerializedLink`** - JSON mit `string`-Datumsfeldern (Serveraustausch, persistiertes JSON).
- **`TaskInput`** - Daten, die Sie Gantt liefern; Datumsangaben können `Date` oder `string` sein und jedes Feld (einschließlich `id`) ist optional. Dies ist in der Regel der passende Typ für von der Anwendung verwalteten Zustand.

~~~ts
// vor v10 - SerializedTask akzeptierte Date, daher ließ sich dies kompilieren
const tasks: SerializedTask[] = [
    { id: 1, text: "Task #1", start_date: new Date(2026, 3, 1), duration: 5 }
];

// seit v10 - nutze Task (Date-Daten), oder TaskInput, wenn das Datumsformat variieren kann
const tasks: TaskInput[] = [
    { id: 1, text: "Task #1", start_date: new Date(2026, 3, 1), duration: 5 }
];
~~~

`TaskInput` ist der kanonische Eingabetyp und ersetzt den zuvor veralteten Alias `NewTask` (noch für Abwärtskompatibilität exportiert). Siehe [Data Model](guides/data-model.md#taskinput) für das Gesamtbild.

## 9.0 -> 9.1 {#90---91}

Version 9.1 führt keine inkompatiblen Änderungen ein, aber mehrere Konfigurationsoptionen sind veraltet und eine [Migration zum neuen einheitlichen Format](#autoscheduling) wird empfohlen.
Beachten Sie außerdem, dass die zuvor veraltete [`subscales`](#subscales)-Konfigurationsoption gelöscht wurde.

### Einheitliche Auto-Scheduling-Konfiguration {#autoscheduling}

Mehrere Eigenschaften, die zuvor das Verhalten des [Auto-Schedulings](guides/auto-scheduling.md) gesteuert haben, wurden zugunsten des einheitlichen [`auto_scheduling`](api/config/auto_scheduling.md)-Konfigurationsobjekts als veraltet gekennzeichnet.

~~~js
// before v9.1
gantt.config.auto_scheduling = true;
gantt.config.auto_scheduling_compatibility = true;
gantt.config.auto_scheduling_strict = true;
gantt.config.auto_scheduling_initial = false;

// since v9.1
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false,
    gap_behavior: "compress",
    schedule_on_parse: false
};
~~~

Die veralteten Eigenschaften funktionieren weiterhin aus Gründen der Rückwärtskompatibilität, aber der Wechsel zum neuen Objektformat wird empfohlen.

Die folgenden Optionen wurden als veraltet gekennzeichnet:

- [auto_scheduling_initial](api/config/auto_scheduling_initial.md)
- [auto_scheduling_compatibility](api/config/auto_scheduling_compatibility.md)
- [auto_scheduling_descendant_links](api/config/auto_scheduling_descendant_links.md)
- [auto_scheduling_move_projects](api/config/auto_scheduling_move_projects.md)
- [auto_scheduling_project_constraint](api/config/auto_scheduling_project_constraint.md)
- [auto_scheduling_strict](api/config/auto_scheduling_strict.md)
- [auto_scheduling_use_progress](api/config/auto_scheduling_use_progress.md)

**Zuordnung der veralteten Konfigurationen zum einheitlichen Objekt**


- `gantt.config.auto_scheduling_initial` -> `schedule_on_parse`
- `gantt.config.auto_scheduling_descendant_links` -> `descendant_links`
- `gantt.config.auto_scheduling_move_projects` -> `move_projects`
- `gantt.config.auto_scheduling_project_constraint` -> `project_constraint`
- `gantt.config.auto_scheduling_use_progress` -> `use_progress`
- `gantt.config.auto_scheduling_compatibility = true` -> `apply_constraints: false`
- `gantt.config.auto_scheduling_compatibility = false` -> `apply_constraints: true`
- `gantt.config.auto_scheduling_strict = true` -> `gap_behavior: "compress"`
- `gantt.config.auto_scheduling_strict = false` -> `gap_behavior: "preserve"`

### Die veraltete Konfigurationsoption `subscales` wurde gelöscht {#subscales}

Beachten Sie, dass die `subscales`-Konfigurationsoption, die [in v6.2 als veraltet gekennzeichnet](#timescalesettings) war, in v9.1 gelöscht wurde.

## 8.0 -> 9.0 {#80---90}

Das Update auf v9.0 bringt mehrere Breaking Changes mit sich.
### Skins auf CSS-Variablen umgestellt {#skins-switched-to-css-variables}

CSS-Skins (Themes) wurden komplett überarbeitet und nutzen jetzt CSS-Variablen. Während die HTML-Struktur der Komponente und die CSS-Klassennamen größtenteils unverändert geblieben sind, funktionieren CSS-Styles, die für ältere Versionen des Gantt geschrieben wurden, mit v9.0 unter Umständen nicht mehr wie erwartet.

Beispielsweise wurde folgender Stil verwendet, um Aufgaben je nach Priorität einzufärben:

~~~html
<style>
    /* allgemeine Styles zum Überschreiben von Rahmen-/Fortschrittsfarbe */
    .gantt_task_line {
        border-color: rgba(0, 0, 0, 0.25);
    }
    .gantt_task_line .gantt_task_progress {
        background-color: rgba(0, 0, 0, 0.25);
    }

    /* hoch */
    .gantt_task_line.high {
        background-color: #03A9F4;
    }
    .gantt_task_line.high .gantt_task_content {
        color: #fff;
    }

    /* mittel */
    .gantt_task_line.medium {
        background-color: #f57730;
    }
    .gantt_task_line.medium .gantt_task_content {
        color: #fff;
    }

    /* niedrig */
    .gantt_task_line.low {
        background-color: #e157de;
    }
    .gantt_task_line.low .gantt_task_content {
        color: #fff;
    }
</style>
~~~

Ab v9.0 wird derselbe Effekt mit folgendem Stil erreicht:

~~~html
<style>
    /* hoch */
    .gantt_task_line.high {
        --dhx-gantt-task-background: #d96c49;
        --dhx-gantt-task-color: #fff;
    }

    /* mittel */
    .gantt_task_line.medium {
        --dhx-gantt-task-background: #f57730;
        --dhx-gantt-task-color: #fff;
    }

    /* niedrig */
    .gantt_task_line.low {
        --dhx-gantt-task-background: #fff;
        --dhx-gantt-task-color: #fff;
    }
</style>
~~~

Die verfügbaren Variablen finden Sie auf der Seite [Skins-Anpassung](guides/custom-skins.md).

:::note
Bei der Migration ist es wahrscheinlich notwendig, bestehendes CSS zu aktualisieren, um das gewünschte Design zu erzielen.
:::

### Einzelne CSS-Datei {#single-css-file}

Alle Themes sind jetzt in einer einzigen `dhtmlxgantt.css`-Datei enthalten.

Um ein bestimmtes Skin zu aktivieren, verwenden Sie die Eigenschaft `gantt.skin`:

~~~js
gantt.skin = "material";
~~~

Oder verwenden Sie [`setSkin()`](api/method/setskin.md):

~~~js
gantt.setSkin("material");
~~~

:::note
Beachten Sie, dass `gantt.setSkin()` das Gantt neu zeichnet.
:::

Wenn Sie ein Skin außer `terrace` verwenden, sind folgende Migrationsschritte erforderlich:

1) Ersetzen Sie die CSS-Datei des Skins durch die Datei `dhtmlxgantt.css`:

~~~html
<!-- ALT -->
<link rel="stylesheet" href="./codebase/dhtmlxgantt_material.css" type="text/css">
<!-- NEU -->
<link rel="stylesheet" href="./codebase/dhtmlxgantt.css" type="text/css">
~~~

2) Aktivieren Sie das gewünschte Skin per JavaScript:

~~~js
gantt.setSkin("material");
gantt.init("gantt_here");
~~~

### Eingebaute Unterstützung für Baselines, Deadlines und Constraints {#built-in-support-for-baselines-deadlines-and-constraints}

Früher mussten Baselines manuell über die API [`addTaskLayer()`](api/method/addtasklayer.md) hinzugefügt werden. Mit Gantt 9.0 wurde eine eingebaute Unterstützung für Baseline-Entitäten, Deadlines und Aufgaben-Constraints eingeführt.

Falls Sie die Standardeinstellungen deaktivieren und Baselines und Deadlines manuell rendern möchten, verwenden Sie die entsprechenden Konfigurationsoptionen: [`baselines`](api/config/baselines.md) und [`deadlines`](api/config/deadlines.md):

~~~js
// eingebaute Baseline-Funktionalität deaktivieren
gantt.config.baselines = false;

// eingebaute Deadlines-Funktionalität deaktivieren
gantt.config.deadlines = false;
~~~

Die eingebaute Anzeige von Aufgaben-Constraints kann ebenfalls über die erweiterte [`auto_scheduling`](api/config/auto_scheduling.md)-Konfiguration deaktiviert werden:

~~~js {3}
gantt.config.auto_scheduling = {
    enabled: true,
    show_constraints: false
};
~~~

Dadurch wird die Standardanzeige von Aufgaben-Constraints deaktiviert, während die Auto-Scheduling-Funktionalität weiterhin aktiv bleibt.

### Feste Labels in der Timeline {#sticky-labels-in-the-timeline}

Ab v9.0 sind Zeitskalen-Labels standardmäßig "sticky". Das bedeutet, dass die Labels beim Scrollen sichtbar bleiben und dem Viewport folgen, bis sie natürlich aus dem Bildbereich verschwinden. In früheren Versionen waren die Labels zentriert in ihren Zellen und blieben beim Scrollen nicht sichtbar.

Wenn Sie das alte Verhalten wiederherstellen und die festen Labels deaktivieren möchten, können Sie die Eigenschaft `sticky` des [scale](guides/configuring-time-scale.md)-Objekts auf false setzen:

~~~js
gantt.config.scales = [
    { unit: "year", step: 1, format: "%Y", sticky: false },
    { unit: "month", step: 1, format: "%F", sticky: false },
    { unit: "day", step: 1, format: "%j", sticky: false }
];
~~~

### Promise-Implementierung {#promise-implementation}

Die **Bluebird**-Bibliothek wurde aus dem Gantt-Bundle entfernt. [`promise()`](api/method/promise.md) verwendet jetzt die native `Promise`-Implementierung.

### Lightbox-Größenanpassung {#lightbox-resizing}

Seit v9.0 ist [`resizeLightbox()`](api/method/resizelightbox.md) veraltet und wurde aus dem Gantt-Code entfernt. Die Methode wird nicht mehr benötigt, da die Größenanpassung der Lightbox jetzt automatisch funktioniert.
Falls `resizeLightbox()` noch in Ihrer Konfiguration vorhanden ist, entfernen Sie den Aufruf, um Fehler zu vermeiden.

## 7.1 -> 8.0 {#71---80}

### Ressourcen-Zuweisungen {#resource-assignments}

In früheren Versionen von DHTMLX Gantt wurden Änderungen an Ressourcen-Zuweisungen als Eigenschaften von Aufgabenobjekten an das Backend gesendet, was die Integration mit Backend-APIs in manchen Fällen unnötig erschwerte.

Ab DHTMLX Gantt v8.0 können Änderungen an Ressourcen und Ressourcen-Zuweisungen über den dataProcessor geleitet werden. Weitere Informationen finden Sie im Abschnitt [Routing von CRUD-Aktionen von Ressourcen und Ressourcen-Zuweisungen](guides/server-side.md#resources_crud).

### Export-Service {#export-service}

Ab v8.0 ist die Import/Export-Funktionalität in die Gantt-Bibliothek integriert.

Falls Sie bereits `https://export.dhtmlx.com/gantt/api.js` auf Ihrer Seite eingebunden haben, um den Online-Export-Service zu nutzen, z.B.:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~

Dann müssen Sie die Datei entfernen und die `export_api`-Erweiterung mit `plugins()` aktivieren:

~~~js
gantt.plugins({
    export_api: true
});
~~~

### Veraltete Klassennamen {#deprecated-class-names}

Seit v8.0 wurden die folgenden veralteten Klassennamen entfernt und durch neue ersetzt:

- `".dhtmlx-info"` -> `".gantt-info"`
- `".dhtmlx-error"` -> `".gantt-info"`
- `".dhtmlx_popup_title"` -> `".gantt_popup_title"`
- `".dhtmlx_popup_text"` -> `".gantt_popup_text"`
- `".dhtmlx_popup_controls"` -> `".gantt_popup_controls"`
- `".dhtmlx_ok_button"` -> `".gantt_ok_button"`
- `".dhtmlx_click_me_button"` -> `".gantt_click_me_button"`
- `".dhtmlx_popup_button"` -> `".gantt_popup_button"`
- `".dhtmlx_modal_box"` -> `".gantt_modal_box"`
- `".dhtmlx-" + config.type` -> `".gantt-" + config.type`
- `".dhtmlx_" + btn.label.toLowerCase() + "_button"` -> `".gantt_" + btn.label.toLowerCase() + "_button"`

## 7.0 -> 7.1 {#70---71}

Version 7.1 bringt keine Breaking Changes mit sich, die eine Anpassung des bestehenden Codes erfordern würden.

Es gibt eine kleine visuelle Änderung in der Darstellung von Meilensteinen, die bei Bedarf per Code wieder rückgängig gemacht werden kann.
Große Projekte, die das Ressourcen-Panel verwenden, können eine mögliche Performance-Verschlechterung durch die neue Logik der Ressourcen-Zuweisungen erfahren. Diese kann durch das Deaktivieren der nicht benötigten Logik gemindert werden.

### Meilensteine {#milestones}

Die Größe der Meilenstein-Elemente wurde im Vergleich zu früheren Versionen geändert, damit die Meilensteine die gleiche Höhe wie reguläre Balken haben.

Wenn Sie möchten, dass die Meilensteine wie in früheren Versionen aussehen, können Sie die Höhe der Meilenstein-Elemente mit der Eigenschaft `bar_height` anpassen:

~~~js
const milestoneTask = {
    id: 23, text: "Mediate milestone", start_date: "2027-04-13",
    type: "milestone", parent: "15", bar_height: 35
};
~~~

### Ressourcen-Zuweisungen {#resource-assignments-1}

Version 7.1 fügt eine Logik für Ressourcen-Zuweisungen hinzu, die es ermöglicht, Termine für Zuweisungen anzugeben und mit den Ressourcen-Zuweisungen über DataStore zu arbeiten.
Dies sollte den bestehenden Code nicht beeinflussen, kann jedoch zu spürbarem Performance-Overhead bei Ressourcenberechnungen führen.

Wenn Sie keine Ressourcen bestimmten Terminen von Aufgaben zuweisen müssen, können Sie die neue Funktionalität mit der Konfiguration `process_resource_assignments` deaktivieren, um die Performance zu verbessern:

~~~js
gantt.config.process_resource_assignments = false;
~~~

### Neue optionale Eigenschaften von Aufgabenobjekten {#new-optional-properties-of-task-objects}

Folgende Eigenschaften des Aufgabenobjekts werden jetzt vom Gantt verarbeitet und beeinflussen die Anzeige der Aufgaben:

- `task.row_height`
- `task.bar_height`
- `task.hide_bar`
- `task.rollup`
  
Wenn Sie benutzerdefinierte Eigenschaften mit denselben Namen verwenden, sollten Sie diese umbenennen, um Konflikte zu vermeiden.

### Deep Copy beim Daten-Parsing {#deep-copy-on-data-parsing}

Gantt hat von [v6.3.2](whats-new.md#632) bis v7.1 eine Deep Copy von Datenobjekten beim Parsing durchgeführt.

Ab v7.1 ist diese Funktionalität standardmäßig deaktiviert.

Sie können das alte Verhalten wieder aktivieren, indem Sie [`deepcopy_on_parse`](api/config/deepcopy_on_parse.md) auf `true` setzen:

~~~js
gantt.config.deepcopy_on_parse = true;
~~~

### Veraltete Konfiguration {#deprecated-config}

Die Eigenschaft `gantt.config.task_height` ist seit v7.1 veraltet. Obwohl sie weiterhin funktioniert und die `task_height`-Konfiguration verwendet wird, wenn sie angegeben ist, sollten Sie besser [`bar_height`](api/config/bar_height.md) verwenden:

~~~js
gantt.config.bar_height = 50;
~~~


## 6.3 -> 7.0 {#63---70}

### Erweiterungen und Sprachdateien {#extensions-and-locale-files}

Das neueste Update v7.0 bringt zwei große Änderungen in der Struktur des Gantt-Pakets:

1. Alle Dateien der Erweiterungen sind jetzt in der Datei *dhtmlxgantt.js* gebündelt.
Um eine der zusätzlichen Erweiterungen von dhtmlxGantt zu aktivieren, müssen Sie einen API-Aufruf verwenden.

- Falls Sie bereits eine Erweiterungsdatei aus dem integrierten Paket auf Ihrer Seite eingebunden haben, z.B.:

~~~html
<script src="../codebase/dhtmlxgantt.js"></script>
<script src="../codebase/ext/dhtmlxgantt_auto_scheduling.js"></script>
~~~

oder

~~~js
import "dhtmlx-gantt";
import "dhtmlx-gantt/ext/dhtmlxgantt_auto_scheduling";
~~~

Dann müssen Sie die Erweiterungsdatei entfernen und die Erweiterung mit `plugins()` aktivieren:

~~~js
gantt.plugins({
    auto_scheduling: true
});
~~~

Die vollständige Liste der Erweiterungen finden Sie [hier](guides/extensions-list.md).

- Wenn Sie eine modifizierte Version von Erweiterungsdateien verwenden oder eigene Erweiterungen entwickelt haben, binden Sie diese als Dateien auf der Seite ein, und sie funktionieren. 

- Beachten Sie, dass die Erweiterungen `dhtmlxgantt_smart_rendering.js` und `dhtmlxgantt_csp.js` komplett entfernt wurden und nicht manuell aktiviert werden müssen.


2. Alle Sprachdateien sind jetzt in der Datei *dhtmlxgantt.js* enthalten. Um sie zu aktivieren, verwenden Sie einen API-Aufruf.

- Wenn Sie eine Sprachdatei auf einer Seite eingebunden haben, müssen Sie diese von der Seite entfernen und die gewünschte Sprache mit `gantt.i18n.setLocale()` aktivieren:

~~~js
gantt.i18n.setLocale("de");
~~~

- Wenn Sie eine eigene Sprachdatei verwenden, kann diese wie bisher geladen werden.

### Standard-Arbeitszeit-Einstellungen geändert {#default-settings-of-the-working-time-are-changed}

In allen Versionen vor 7.0 waren die Standard-Arbeitszeiten von 8:00 bis 17:00 Uhr, also 9 Stunden pro Tag.

Ab v7.0 sind die Arbeitszeiten 8:00-12:00, 13:00-17:00 Uhr, also 8 Stunden pro Tag.

Wenn Sie zu den vorherigen Einstellungen zurückkehren möchten, müssen Sie diese manuell setzen:

~~~js
gantt.setWorkTime({ hours: [8, 17] });
~~~

### Content Security Policy {#content-security-policy}

Die **ext/dhtmlxgantt_csp.js**-Erweiterung wird nicht mehr benötigt, da sie entfernt und durch die [`csp`](api/config/csp.md)-Konfiguration ersetzt wurde, die standardmäßig aktiviert ist; die Erweiterung sollte aus dem Gantt entfernt werden.

Da die `csp`-Eigenschaft zur dhtmlxGantt-Bibliothek hinzugefügt wurde, werden gültige HTML5-Attribute, die von Browsern mit HTML5-Doctype unterstützt werden, allen Elementen des Gantt zugewiesen.


Daher empfehlen wir, bereits bestehende Attribute durch die neuen zu ersetzen:

- `task_id` -> [`data-task-id`](api/config/task_attribute.md)
- `link_id` -> [`data-link-id`](api/config/link_attribute.md)
- `resource_id` -> [`data-resource-id`](api/config/resource_attribute.md)
- `column_index` -> [`data-column-index`](api/config/grid_resizer_column_attribute.md)

Die alten Attribute sind jedoch weiterhin im Markup enthalten. Wenn Sie die Namen der Attribute nicht ändern, funktioniert Ihr Code weiterhin.

### Styling von Grid-Zellen {#styling-grid-cells}

Früher wurde die Ausrichtung der Grid-Zellen über `display:inline-block` realisiert. Ab Version 7.0 wird stattdessen `display:flex` verwendet und die Zellen werden in einem Flex-Container positioniert.

Diese Änderung hat keine Auswirkungen auf die für den Benutzer sichtbare Benutzeroberfläche (sie bleibt zu 100% identisch) und sollte keine Migrationsprobleme verursachen.
Allerdings können einige Regressionen beim Styling der Grid-Zellen mit diesem Update zusammenhängen.

### "xml_date"-Konfiguration und -Template sowie "xml_format"-Templates entfernt {#xml_date-config-and-template-and-xml_format-templates-are-removed}

In Version 6.2 veraltete Konfigurationen und Templates wurden in Version 7.0 entfernt und durch neue ersetzt:

- `gantt.config.xml_date` → [`gantt.config.date_format`](api/config/date_format.md)
- `gantt.templates.xml_date` → [`gantt.templates.parse_date`](api/template/parse_date.md)
- `gantt.templates.xml_format` → [`gantt.templates.format_date`](api/template/format_date.md)

Falls Sie die alten Namen bereits in Ihrem Code definiert haben, funktionieren diese weiterhin. Andernfalls verwenden Sie bitte die neuere Version der API.

## 6.2 -> 6.3 {#62---63}

### Multi-Task-Auswahl {#multi-task-selection}

Seit v6.3 ermöglicht die `ext/dhtmlxgantt_multiselect.js`-Erweiterung automatisch das horizontale Verschieben mehrerer gleichzeitig ausgewählter Aufgaben.
Wenn Sie diese Funktion deaktivieren möchten, verwenden Sie [`drag_multiple`](api/config/drag_multiple.md) und setzen Sie die Option auf `false` (standardmäßig ist sie aktiviert).

~~~js
gantt.config.drag_multiple = false;
~~~

### Google-Roboto-Schriftart ist nicht mehr im Material-Skin enthalten {#google-roboto-font-is-no-longer-included-into-material-skin}

Bis Version 6.3 war die Schriftart [Roboto](https://fonts.google.com/specimen/Roboto) von Google über die `import`-Anweisung in den ['Material'-Skin](guides/skins.md#materialskin) von dhtmlxGantt eingebunden.
Ab Version 6.3 wurde der Import entfernt, daher müssen Sie die `Roboto`-Schriftart manuell hinzufügen:

~~~html
<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans|Roboto:regular,medium,thin,bold">
~~~

### Verwendung mit Require.JS {#usage-with-requirejs}

Früher konnten Sie beliebige Namen für verschiedene Dateien der dhtmlxGantt-Bibliothek verwenden, die in eine auf RequireJS basierende App eingebunden wurden:

~~~js
requirejs.config({
    paths: {
        "gantt": "../../codebase/dhtmlxgantt",
        "tooltip": "../../codebase/ext/dhtmlxgantt_tooltip",
        "marker": "../../codebase/ext/dhtmlxgantt_marker",
        "locale_de": "../../codebase/locale/locale_de"
    },
    shim: {
        "tooltip": ["gantt"],
        "marker": ["gantt"],
        "locale_de": ["gantt"]
    }
});
requirejs(["gantt", "tooltip", "marker", "locale_de"], (dhx) => {
    const gantt = dhx.gantt;
    ...
});
~~~

Ab Version 6.3 müssen die Namen der Module entsprechend der Ordnerstruktur der dhtmlxGantt-Bibliothek festgelegt werden:

~~~js
requirejs.config({
    paths: {
        "dhtmlxgantt": "../../codebase/dhtmlxgantt",
        "ext/dhtmlxgantt_tooltip": "../../codebase/ext/dhtmlxgantt_tooltip",
        "ext/dhtmlxgantt_critical_path": "../../codebase/ext/dhtmlxgantt_critical_path",
        "locale/locale_de": "../../codebase/locale/locale_de"
    },
    shim: {
        "ext/dhtmlxgantt_tooltip": ["dhtmlxgantt"],
        "ext/dhtmlxgantt_critical_path": ["dhtmlxgantt"],
        "locale/locale_de": ["dhtmlxgantt"]
    }
});

requirejs([
    "dhtmlxgantt",
    "ext/dhtmlxgantt_tooltip",
    "ext/dhtmlxgantt_critical_path",
    "locale/locale_de"
], (dhx) => {
    const gantt = dhx.gantt;
    ...
});
~~~

Stellen Sie sicher, dass der Modulname für jede Datei im Paket als *relativer Pfad innerhalb des `codebase`-Ordners des Pakets* plus *Dateiname* angegeben wird, zum Beispiel:

**Kernbibliothek:**

- `"dhtmlxgantt": "./vendor/dhtmlxgantt/dhtmlxgantt"`

**Erweiterungen:**

- `"ext/dhtmlxgantt_critical_path": "./vendor/dhtmlxgantt/ext/dhtmlxgantt_critical_path"`
- `"ext/dhtmlxgantt_tooltip": "./vendor/dhtmlxgantt/ext/dhtmlxgantt_tooltip"`

**Sprachdateien:**

- `"locale/locale_de": "./vendor/dhtmlxgantt/locale/locale_de"`
- `"locale/locale_be": "./vendor/dhtmlxgantt/locale/locale_be"`

### Inline-Editoren {#inline_editors}

Vor Version 6.3 waren die minimalen und maximalen Werte des `date`-[Inline-Editors](guides/inline-editing.md#types-of-editors) auf die auf der Zeitskala sichtbaren Daten beschränkt, sofern keine benutzerdefinierten `min`- oder `max`-Werte angegeben wurden.

Ab Version 6.3 gibt es keine Standardgrenzen für die minimalen und maximalen Werte von Datumseditoren mehr.

Um das vorherige Verhalten wiederherzustellen, können Sie dynamische `min`- und `max`-Werte angeben:

~~~js
const dateEditor = {
    type: "date",
    map_to: "start_date",
    min: (taskId) => gantt.getState().min_date,
    max: (taskId) => gantt.getState().max_date
};
~~~

## 6.1 -> 6.2 {#61---62}

Das Update auf Version 6.2 ist im Allgemeinen kompatibel mit Version 6.1 und sollte keine Codeänderungen erfordern.
Allerdings wurde ein Teil des Verhaltens der Komponente geändert (das alte Verhalten kann über die Konfiguration wiederhergestellt werden) und einige APIs wurden als veraltet markiert.

### Smart Rendering und statischer Hintergrund {#smart-rendering-and-static-background}

Die Smart-Rendering-Funktionalität wurde aktualisiert und ist jetzt in die Komponente eingebettet. Sie funktioniert nun sowohl im Haupt-Timeline-Bereich als auch in Ressourcen-Panels. Ab sofort sollten alle Timelines nur noch die aktuell sichtbaren Zeilen und Zellen rendern.

Smart Rendering kann über die `smart_rendering`-Konfiguration deaktiviert werden, wodurch Gantt wieder das Standardverhalten von Version 6.1 annimmt:

~~~js
gantt.config.smart_rendering = false;
~~~

Die `dhtmlxgantt_smart_rendering`-Erweiterung wird nicht mehr benötigt und sollte aus Gantt entfernt werden. Die Erweiterung selbst ist weiterhin im Paket enthalten, falls es zu Kompatibilitätsproblemen kommt.
Wenn die Erweiterung der Seite hinzugefügt wird, wechselt Gantt in den Smart-Rendering-Modus von Version 6.1.

Das Verhalten von [`static_background`](api/config/static_background.md) wurde ebenfalls aktualisiert. Ab Version 6.2 werden ein PNG-Hintergrund und alle Zellen gerendert, denen über eine Template-Funktion eine CSS-Klasse zugewiesen wurde.

Wenn Sie zum Verhalten von Version 6.1 zurückkehren möchten, verwenden Sie die `static_background_cells`-Konfiguration:

~~~js
gantt.config.static_background_cells = false;
~~~


### Zeitskalen-Einstellungen {#timescalesettings}

Die Konfiguration der Zeitskala wurde vereinfacht. Anstatt für jede Skala mehrere Einstellungen separat anzugeben, sollten Sie nun eine einzige Konfigurationsoption [`scales`](api/config/scales.md) verwenden, die Skalenobjekte mit deren Einstellungen enthält.

Insgesamt sind folgende Zeitskalen-APIs veraltet:

- `gantt.config.scale_unit`
- `gantt.config.step`
- `gantt.config.date_scale`
- `gantt.templates.date_scale`
- `gantt.config.subscales`

Beispielsweise der folgende Code:

~~~js
gantt.config.scale_unit = "day";
gantt.config.step = 1;
gantt.config.date_scale = "%d %M";
gantt.templates.date_scale = null;
gantt.config.subscales = [];
~~~

sieht jetzt so aus:

~~~js
gantt.config.scales = [{ unit: "day", step: 1, format: "%d %M" }];
~~~

#### task_cell_class-Template umbenannt {#task_cell_class-template-renamed}

Das Template, das die CSS-Klasse für die Zellen im Timeline-Bereich definiert, wurde wie folgt umbenannt:

- `gantt.templates.task_cell_class` → [`gantt.templates.timeline_cell_class`](api/template/timeline_cell_class.md)

Ein Beispiel für die Verwendung des umbenannten Templates:

~~~html
<style>
    .weekend { background: #f4f7f4 !important; }
</style>

<script>
    gantt.templates.timeline_cell_class = (task, date) => {
        if (date.getDay() === 0 || date.getDay() === 6) {
            return "weekend";
        }

        return "";
    };
</script>
~~~

### `xml_date`-Konfiguration und -Template sowie `xml_format`-Templates umbenannt {#xml_date-config-and-template-and-xml_format-templates-are-renamed}

Nachfolgend das Schema zum Ersetzen der bisher verwendeten API:

- `gantt.config.xml_date` → [`gantt.config.date_format`](api/config/date_format.md)
- `gantt.templates.xml_date` → [`gantt.templates.parse_date`](api/template/parse_date.md)
- `gantt.templates.xml_format` → [`gantt.templates.format_date`](api/template/format_date.md)


Seit Version 6.2 sind die Standardwerte der `xml_date`-Konfiguration und der `xml_date`- und `xml_format`-Templates *undefined*. Wenn Sie ihnen also keinen Wert zuweisen, funktionieren sie nicht.

Gantt verwendet jedoch weiterhin die alten Namen der Konfiguration und Templates. Wenn Sie diese APIs in Ihrem Code überschrieben haben, funktionieren sie wie zuvor. Zum Beispiel:

~~~js
// funktioniert weiterhin korrekt
gantt.templates.xml_date = (dateString) => new Date(dateString);
~~~


### Nicht verwendete API entfernt {#unused-api-removed}

Die `gantt.config.api_date`-Konfiguration und das `gantt.templates.api_date`-Template wurden aus der API entfernt, da sie im Gantt-Code nicht verwendet wurden. Falls Sie diese in Ihrem Code verwendet haben, müssen Sie sie erneut deklarieren.

~~~js
gantt.config.api_date = "%d-%m-%Y %H:%i";
gantt.templates.api_date = gantt.date.date_to_str(gantt.config.api_date);
~~~

## 6.0 -> 6.1 {#60---61} 

### Zeitliche Einschränkungen und Auto-Scheduling {#time-constraints-and-auto-scheduling}

Die `dhtmlxgantt_auto_scheduling.js`-Erweiterung wurde um die [Aufgabenbeschränkungen](guides/auto-scheduling.md#timeconstraintsfortasks)-Funktionalität erweitert. Da diese Funktion das Standardverhalten des Auto-Schedulings ändert,
unterstützt Gantt einen Kompatibilitätsmodus, mit dem Sie das vorherige Verhalten wiederherstellen und Aufgabenbeschränkungen beim Auto-Scheduling ignorieren können.

Um den Kompatibilitätsmodus zu aktivieren, verwenden Sie folgende Konfigurationsoption:

~~~js
gantt.config.auto_scheduling_compatibility = true;
~~~

### Anzeigebereich für Tooltips {#tooltips-displaying-area}

Vor Version 6.1 wurden [Tooltips](guides/tooltips.md) nur innerhalb des Timeline-Bereichs angezeigt. Ab Version 6.1 ist die Anzeige von Tooltips nicht mehr eingeschränkt, und ein Tooltip folgt der Bewegung des Mauszeigers.

Falls erforderlich, können Sie das vorherige Verhalten wiederherstellen, indem Sie den folgenden Code vor der Initialisierung von Gantt verwenden:

~~~js
gantt.attachEvent("onGanttReady", () => {
    const tooltips = gantt.ext.tooltips;
    tooltips.tooltip.setViewport(gantt.$task_data);
});

gantt.init("gantt_here");
gantt.parse(demo_tasks);
~~~

## 5.2 -> 6.0 {#52---60}

In Version 6.0 ist `getSlack()` veraltet. Stattdessen wurden zwei Methoden hinzugefügt:

- [`getFreeSlack()`](api/method/getfreeslack.md) - gibt den freien Puffer (free slack) einer Aufgabe zurück
- [`getTotalSlack()`](api/method/gettotalslack.md) - gibt den gesamten Puffer (total slack) einer Aufgabe zurück

Methoden, die in v[4.0](#3x---40) als veraltet markiert wurden, funktionieren in v6.0 nicht mehr. Die Definition des `dhtmlx`-Objekts wurde aus *dhtmlxgantt.js* entfernt.

Falls Sie eine der veralteten Methoden verwenden, müssen Sie diese gemäß der untenstehenden Tabelle durch unterstützte Implementierungen ersetzen. Es wurden keine Änderungen an den Argumenten oder am Verhalten der Methoden vorgenommen.

<table class="my_table">

<tr><td class="version_info">Veraltete Methoden</td><td class="version_info">Funktionierende Methoden</td></tr>

<tr><td>dhtmlx.alert</td><td>gantt.alert</td></tr>
<tr><td>dhtmlx.confirm</td><td>gantt.confirm</td></tr>
<tr><td>dhtmlx.modalbox</td><td>gantt.modalbox</td></tr>
<tr><td>dhtmlx.uid</td><td>gantt.uid</td></tr>
<tr><td>dhtmlx.copy</td><td>gantt.copy</td></tr>
<tr><td>dhtmlx.mixin</td><td>gantt.mixin</td></tr>
<tr><td>dhtmlx.defined</td><td>gantt.defined</td></tr>
<tr><td>dhtmlx.bind</td><td>gantt.bind</td></tr>
<tr><td>dhtmlx.assert</td><td>gantt.assert</td></tr>
<tr><td>window.dataProcessor</td><td>gantt.dataProcessor</td></tr>
</table>


## 3.x -> 4.0 {#3x---40}

Version 4.0 bringt einige Änderungen in der öffentlichen API mit sich, insbesondere:

- Legacy-Module sowie Module, die sich mit dhtmlxSuite-Modulen überschneiden, werden von der dhtmlxGantt-Bibliothek nicht mehr definiert
- häufig verwendete Module wie `dhtmlxMessage`, `dataProcessor` und `Ajax` wurden in den `window.gantt`-Namespace verschoben und sind nun Teil der öffentlichen API von dhtmlxGantt

Ein Fallback zur alten API ist in v4.x enthalten, sodass Code, der für v3.3 und früher geschrieben wurde, weiterhin funktioniert. In einigen Fällen sind jedoch Anpassungen erforderlich.
Im Allgemeinen sind alle globalen Deklarationen außer `window.gantt` und `window.Gantt` (nur Enterprise-Version) veraltet und werden in Version 5.0 entfernt.

### Veraltete API {#deprecated-api}

Es gibt Methoden, die als veraltet markiert wurden. Sie funktionieren weiterhin in v4.x, lösen jedoch bei jedem Aufruf eine Konsolenwarnung aus (für Endnutzer nicht sichtbar).

Überblick:

- `dhtmlxMessage` wurde vom `window.dhtmlx`-Objekt zum `window.gantt`-Objekt verschoben. Mehr zu Message Boxes [hier](guides/message-boxes.md)
- `dhtmlxDataProcessor` wurde von `window.dataProcessor` zu `window.gantt.dataProcessor` verschoben
- Hilfsmethoden wie `dhtmlx.copy`, `dhtmlx.uid` und `dhtmlx.mixin` wurden zum `window.gantt`-Objekt verschoben

Wenn Sie diese Methoden verwenden, funktioniert Ihre Anwendung nach dem Update auf v4.0 weiterhin ohne sofortige Änderungen. Zukünftig wird empfohlen, auf die neuere API-Version umzusteigen.

Die vollständige Liste der veralteten Methoden umfasst:

<table class="my_table">

<tr><td class="version_info">Bis Version 3.3</td><td class="version_info">Ab Version 4.0</td></tr>

<tr><td>dhtmlx.alert</td><td>gantt.alert</td></tr>
<tr><td>dhtmlx.confirm</td><td>gantt.confirm</td></tr>
<tr><td>dhtmlx.modalbox</td><td>gantt.modalbox</td></tr>
<tr><td>dhtmlx.uid</td><td>gantt.uid</td></tr>
<tr><td>dhtmlx.copy</td><td>gantt.copy</td></tr>
<tr><td>dhtmlx.mixin</td><td>gantt.mixin</td></tr>
<tr><td>dhtmlx.defined</td><td>gantt.defined</td></tr>
<tr><td>dhtmlx.bind</td><td>gantt.bind</td></tr>
<tr><td>dhtmlx.assert</td><td>gantt.assert</td></tr>
<tr><td>window.dataProcessor</td><td>gantt.dataProcessor</td></tr>
</table>

### Überholte API {#obsolete-api}

Einige Methoden sind überholt und werden in v4.x nicht mehr verwendet.
Wenn Sie diese Methoden oder Objekte noch nutzen, müssen Sie entweder den Code der Anwendung anpassen oder die Datei `dhtmlxgantt_deprecated.js` in die Seite einbinden.

Überblick:

- `window.dhx4` wird von `dhtmlxgantt.js` nicht mehr definiert
- Umgebungsvariablen, die zuvor in `window.dhx4` definiert waren, sind jetzt im Objekt `gantt.env` verfügbar
- Das Ajax-Modul wurde von `dhx4.ajax` zu `gantt.ajax` verschoben
- `gantt.event` und `gantt.eventRemove` sollten anstelle von `dhtmlxEvent`/`dhtmlxDetachEvent` verwendet werden

Die vollständige Liste der überholten API ist unten aufgeführt:

<table class="my_table">

<tr><td class="version_info">Bis Version 3.3</td><td class="version_info">Ab Version 4.0</td></tr>
<tr><td>window.dhtmlxEvent</td><td>gantt.event</td></tr>
<tr><td>window.dhtmlxDetachEvent</td><td>gantt.eventRemove</td></tr>
<tr><td>window.dhx4.isIE</td><td>gantt.env.isIE</td></tr>
<tr><td>window.dhx4.isIE6</td><td>gantt.env.isIE6</td></tr>
<tr><td>window.dhx4.isIE7</td><td>gantt.env.isIE7</td></tr>
<tr><td>window.dhx4.isIE8</td><td>gantt.env.isIE8</td></tr>
<tr><td>window.dhx4.isOpera</td><td>gantt.env.isOpera</td></tr>
<tr><td>window.dhx4.isChrome</td><td>gantt.env.isChrome</td></tr>
<tr><td>window.dhx4.isKHTML</td><td>gantt.env.isKHTML</td></tr>
<tr><td>window.dhx4.isFF</td><td>gantt.env.isFF</td></tr>
<tr><td>window.dhx4.isIPad</td><td>gantt.env.isIPad</td></tr>
</table>


## 2.0 -> 3.0 {#20---30}

1. Um CSS-Konflikte mit dhtmlxScheduler zu vermeiden, wurden die Klassennamen, die von beiden Komponenten verwendet wurden, in dhtmlxGantt umbenannt (alle Klassen bezogen sich auf die Lightbox).
Wenn Sie das Styling der Lightbox angepasst haben, besteht die Migration darin, die Klassen entsprechend umzubenennen.

Es gibt zwei umbenannte Muster:

- Ersetzen Sie `'.dhx_gantt_'` durch `'.gantt_'` (`.dhx_gantt_duration` -> `.gantt_duration`)
- Ersetzen Sie das Präfix `'.dhx_'` durch `'.gantt_'` (`.dhx_custom_button` -> `.gantt_custom_button`)

*Falls Sie Schwierigkeiten bei der Migration der CSS-Klassen haben, finden Sie die vollständige Liste der umbenannten Klassen [hier](guides/migrating-renamedcss.md).*


2. Die Standardwerte von [`buttons_right`](api/config/buttons_right.md) und [`buttons_left`](api/config/buttons_left.md) wurden wie folgt geändert:

~~~js
// Before
gantt.config.buttons_left = [
    "dhx_save_btn",
    "dhx_cancel_btn"
];
gantt.config.buttons_right = [
    "dhx_delete_btn"
];

// After
gantt.config.buttons_left = [
    "gantt_save_btn",
    "gantt_cancel_btn"
];
gantt.config.buttons_right = [
    "gantt_delete_btn"
];
~~~

Alte Konfigurationen (`"dhx_save_btn"`, `"dhx_cancel_btn"`, `"gantt_delete_btn"`) funktionieren weiterhin. Diese Änderungen beeinträchtigen kein bestehendes Verhalten.

3. Die folgenden Funktionen sind jetzt nur noch in der Commercial- oder Enterprise-Version der Komponente verfügbar (nicht in der GPL-Version von dhtmlxGantt):

- Möglichkeit, Tage in Wochen-, Monats- und Timeline-Ansicht auszublenden
- Projekte, Meilensteine und andere benutzerdefinierte Typen

## 1.0 -> 2.0 {#10---20}

1. Verschiedene Objekte (`GanttProjectInfo`, `GanttTaskInfo`, `GanttChart`, `GanttProject`, `GanttTask`) wurden durch ein statisches Objekt ersetzt: `gantt`.

Das `gantt`-Objekt enthält eine Reihe von Methoden und zwei Haupteigenschaften: [`config`](api/overview/properties-overview.md) und [`templates`](api/overview/templates-overview.md).

- [`gantt.config`](api/overview/properties-overview.md) - Konfigurationsoptionen für Datumswerte, Skala, Steuerelemente usw.
- [`gantt.templates`](api/overview/templates-overview.md) - Formatvorlagen für Datums- und Beschriftungsanzeigen im Gantt-Diagramm


2. dhtmlxGantt wird über [`init()`](api/method/init.md) initialisiert.

`const gantt = new GanttChart()` -> `gantt.init("gantt_div")`.


3. Anstelle von GanttProject und GanttTask werden die Daten als [ein Array von einfachen Objekten mit einer Reihe von Pflichteigenschaften und beliebigen benutzerdefinierten Eigenschaften](guides/loading.md#dataproperties) gespeichert:

~~~js
const taskData = {
    data: [
        { id: "1", text: "Project #2", start_date: "2027-04-01", duration: 18, open: true },
        { id: "2", text: "Task #1", start_date: "2027-04-02", duration: 8, parent: "1" },
        { id: "3", text: "Task #2", start_date: "2027-04-11", duration: 8, parent: "1" }
    ],
    links: [
        { id: "1", source: "1", target: "2", type: "1" },
        { id: "2", source: "2", target: "3", type: "0" },
        { id: "3", source: "3", target: "4", type: "0" },
        { id: "4", source: "2", target: "5", type: "2" }
    ]
};
~~~

4. Das [XML-Format](guides/supported-data-formats.md#xmldhtmlxgantt20) wurde geändert, aber das [alte XML-Format](guides/supported-data-formats.md#xmldhtmlxganttlt20) kann weiterhin mit [`load()`](api/method/load.md) geladen werden.

~~~js
gantt.load("tasks.xml", "oldxml");
~~~

5. **Designzeit-Objekte**:

- Methoden des *GanttProjectInfo*-Objekts wurden ersetzt durch:
- `addTask` -> [`gantt.addTask()`](api/method/addtask.md)
- `deleteTask` -> [`gantt.deleteTask()`](api/method/deletetask.md)
- `getTaskById` -> [`gantt.getTask()`](api/method/gettask.md)
- Methoden des *GanttTaskInfo*-Objekts wurden ersetzt durch:
- `addChildTask` -> [`gantt.addTask()`](api/method/addtask.md) (`parent` des Aufgabenobjekts legt das übergeordnete Element der Aufgabe fest)


6. **Laufzeit-Objekte**:

dhtmlxGantt 2.0 verwendet keine unterschiedlichen Typen mehr für Projekt- und Aufgabenobjekte. Stattdessen kann jedes Aufgabenobjekt ein übergeordnetes Objekt und beliebig viele untergeordnete Aufgaben haben.

- *GanttProject*
- Anstelle von `getDuration()`, `getId()`, `getName()`, `getPercentCompleted()` und `getStartDate()` werden Projekteigenschaften über `gantt.getTask(projectTaskId).propertyName` abgerufen.
- *GanttTask*
- Anstelle von `getDuration()`, `getId()`, `getName()`, `getParentTaskId()`, `getPercentCompleted()`, `getPredecessorTaskId()` und `setDuration()` werden Aufgaben-Eigenschaften über `gantt.getTask(taskId).propertyName` abgerufen.
  
Eine Liste der Methoden zum Abrufen von Eltern-/Kindobjekten:

- [`getTask()`](api/method/gettask.md)
- [`hasChild()`](api/method/haschild.md)
- [`getChildren()`](api/method/getchildren.md)

:::note
Die ID der übergeordneten Aufgabe kann über `gantt.getTask(task_id).parent` abgerufen werden. Das Wurzelelement hat keine `parent`-Eigenschaft.
:::
