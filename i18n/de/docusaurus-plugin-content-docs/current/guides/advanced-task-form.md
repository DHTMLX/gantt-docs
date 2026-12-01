---
sidebar_label: Erweitertes Aufgabenformular
title: Erweitertes Aufgabenformular
description: "Konfigurieren Sie Registerkarten, Felder, die Bearbeitung von Abhängigkeiten und die Validierung im erweiterten Aufgabenformular."
---

# Erweitertes Aufgabenformular

:::info
Diese Funktionalität ist nur in der PRO-Edition verfügbar.
:::

Das erweiterte Aufgabenformular unterstützt Registerkarten, Zeilen und Spalten, die integrierte Bearbeitung von Abhängigkeiten, Ressourcenzuweisungen sowie die Validierung auf Feldebene.

## Formular aktivieren

Aktivieren Sie das [`task_form`-Plugin](api/method/plugins.md), bevor Sie Gantt initialisieren.

~~~js
gantt.plugins({ task_form: true });
gantt.init("gantt_here");
~~~

Doppelklicken Sie auf eine Aufgabe oder rufen Sie [`gantt.showLightbox(id)`](api/method/showlightbox.md) auf, um das Formular zu öffnen. Setzen Sie [`gantt.config.lightbox.advanced`](api/config/lightbox.md) auf `false`, um bei aktiviertem Plugin die klassische Lightbox zu verwenden. Ändern Sie diese Einstellung, während das Formular geschlossen ist.

Das integrierte Layout hängt vom Aufgabentyp ab.

| Aufgabentyp | Integriertes Layout |
| --- | --- |
| Task | General, Predecessors, Successors, Resources und Advanced |
| Project | General und Advanced, mit einem schreibgeschützten Dauerfeld |
| Milestone | General, Predecessors, Successors und Advanced, mit einem Dauerfeld für ein einzelnes Datum |

Gantt überspringt Felder, deren Funktionen nicht verfügbar sind, und blendet Registerkarten ohne darstellbare Felder aus.

## Vollständige Standardkonfiguration {#default-configuration}

Dies sind die integrierten Layouts für Aufgaben, Projekte und Meilensteine. Das Plugin verwendet sie automatisch.
Kopieren Sie diese Konfiguration, wenn Sie die Standardwerte ersetzen und einzelne Felder oder Registerkarten bearbeiten möchten.
Verwenden Sie `getDefaultSections(type)`, um eine aktuelle Kopie der Standardwerte Ihrer installierten Version zu erhalten.

~~~js
gantt.plugins({ task_form: true });

gantt.config.lightbox.sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                {
                    cols: [
                        { name: "type", type: "typeselect", map_to: "type" },
                        { name: "progress", type: "progress", map_to: "progress" }
                    ]
                },
                { name: "time", type: "duration", map_to: "auto" }
            ]
        },
        {
            name: "predecessors",
            children: [
                { name: "predecessors", type: "predecessors" }
            ]
        },
        {
            name: "successors",
            children: [
                { name: "successors", type: "successors" }
            ]
        },
        {
            name: "resources",
            children: [
                { name: "resources", type: "resource_selector", map_to: "auto" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                {
                    cols: [
                        { name: "work", type: "work" },
                        { name: "scheduling_mode", type: "scheduling_mode" }
                    ]
                },
                { name: "effort_driven", type: "effort_driven" },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                },
                {
                    cols: [
                        { name: "hide_bar", type: "switch", map_to: "hide_bar" },
                        { name: "rollup", type: "switch", map_to: "rollup" }
                    ]
                }
            ]
        }
    ]
};

gantt.config.lightbox.project_sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                { name: "type", type: "typeselect", map_to: "type" },
                { name: "time", type: "duration", readonly: true, map_to: "auto" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                { name: "work", type: "work", readonly: true },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                }
            ]
        }
    ]
};

gantt.config.lightbox.milestone_sections = {
    tabs: [
        {
            name: "general",
            children: [
                { name: "description", height: 44, map_to: "text", type: "textarea", focus: true },
                { name: "type", type: "typeselect", map_to: "type" },
                { name: "time", type: "duration", single_date: true, map_to: "auto" }
            ]
        },
        {
            name: "predecessors",
            children: [
                { name: "predecessors", type: "predecessors" }
            ]
        },
        {
            name: "successors",
            children: [
                { name: "successors", type: "successors" }
            ]
        },
        {
            name: "advanced",
            children: [
                { name: "constraint", type: "constraint", map_to: "auto" },
                {
                    cols: [
                        { name: "deadline", type: "datepicker", map_to: "deadline" },
                        { name: "calendar", type: "calendar", map_to: "auto" }
                    ]
                },
                { name: "wbs", type: "template", map_to: "$wbs" },
                {
                    cols: [
                        { name: "auto_scheduling", type: "auto_scheduling" },
                        { name: "unscheduled", type: "unscheduled" }
                    ]
                },
                {
                    cols: [
                        { name: "hide_bar", type: "switch", map_to: "hide_bar" },
                        { name: "rollup", type: "switch", map_to: "rollup" }
                    ]
                }
            ]
        }
    ]
};

gantt.init("gantt_here");
~~~

## Layout konfigurieren {#layout}

Setzen Sie [`lightbox.sections`](api/config/lightbox.md) auf ein Array von Einträgen für ein einzelnes Panel oder auf `{ tabs: [...] }` für ein Formular mit Registerkarten. Das Formular verwendet zuerst Ihr Layout für den aktuellen Aufgabentyp, dann Ihr gemeinsames `sections`-Layout und zuletzt das integrierte Layout für diesen Typ. Benutzerdefinierte Aufgabentypen verwenden das integrierte Aufgabenlayout, wenn kein Anwendungslayout greift. Verwenden Sie `project_sections`, `milestone_sections` oder `<type>_sections`, um für einen Typ ein separates Layout zu führen.

Jede Registerkarte kann `name` oder `id`, `label`, `hidden` und `children` definieren. Mit `children` listen Sie die Abschnittseinträge auf. Ein Abschnittseintrag kann Folgendes sein:

- Ein Feld wie `{ name: "ticket", type: "text", map_to: "ticket" }`.
- Eine Gruppe nebeneinander angeordneter Einträge wie `{ cols: [fieldA, fieldB] }`.
- Eine Gruppe untereinander angeordneter Einträge wie `{ rows: [fieldA, fieldB] }`.

Verschachteln Sie `cols` und `rows`, um beide Richtungen zu kombinieren. Die `width` eines Felds oder einer Gruppe akzeptiert eine Zahl in Pixeln, einen CSS-Pixelstring wie `"120px"`, einen Prozentwert der verfügbaren Zeilenbreite oder einen Bruchteil wie `"2fr"` des verbleibenden Platzes. Der Standardwert ist `"1fr"`. Um den Abstand zwischen den Feldern zu ändern, setzen Sie `--dhx-gantt-task-form-gutter`.

Kopieren Sie das integrierte Layout, um dessen Felder beizubehalten und eigene hinzuzufügen. Dieses Beispiel fügt der Registerkarte General zwei Felder hinzu und behält die separaten Layouts für Projekte und Meilensteine bei.

~~~js
gantt.plugins({ task_form: true });

const form = gantt.ext.taskForm;
const layout = form.getDefaultSections("task");
const general = layout.tabs.find(tab => tab.name === "general");

if (general?.children) {
    general.children.push({
        cols: [
            { name: "ticket", label: "Ticket", type: "text", map_to: "ticket" },
            { name: "billable", label: "Billable", type: "switch", map_to: "billable", width: "30%" }
        ]
    });
}

gantt.config.lightbox.sections = layout;
gantt.config.lightbox.project_sections = form.getDefaultSections("project");
gantt.config.lightbox.milestone_sections = form.getDefaultSections("milestone");
gantt.init("gantt_here");
~~~

Richten Sie das Layout und die Feature-Flags ein, bevor Sie das Formular öffnen. Um spätere Änderungen am Layout oder an den aktivierten Funktionen zu übernehmen, öffnen Sie das Formular erneut.

## Felder auswählen {#fields}

Verwenden Sie für gewöhnliche Felder die [Lightbox-Abschnittssteuerelemente](guides/default-edit-form.md#lightboxcontrols). Gängige Optionen sind `name`, `type`, `map_to`, `label`, `focus` und `readonly`, sofern das Steuerelement sie unterstützt. Das Formular liest und speichert Felder mit der Markierung `hidden`, einschließlich Feldern in einer ausgeblendeten Registerkarte. Nicht verfügbare Felder überspringt es beim Rendern und Speichern.

| Feldtyp | Wert und Konfiguration |
| --- | --- |
| `text` | Eine einzeilige Texteingabe mit optionalem `placeholder`. |
| `switch` | Ein boolesches Feld. Verwenden Sie `default_value`, wenn die Aufgabeneigenschaft nicht gesetzt sein kann, und `switch_label` für den Text neben dem Schalter. |
| `progress` | Bearbeitet einen Prozentwert und speichert einen Bruch, z. B. `0.5` für 50 %. Der Stepper reicht standardmäßig von 0 bis 100 in Schritten von 5. |
| `combo` | Wählt einen Eintrag aus `options` als `{ key, label }`-Objekte aus. |
| `stepper` | Bearbeitet eine Zahl. Unterstützt `min`, `max` und `step`. |
| `datepicker` | Bearbeitet ein einzelnes Datum und speichert es als `Date`. Er liest ein `Date` oder einen String im Datumsformat der Diagrammdaten. Mit `format` legen Sie das Anzeigeformat des Felds fest. |
| `calendar` | Wählt einen Aufgabenkalender aus. Wenn Sie das Feld leeren, wird die automatische Kalenderauswahl wiederhergestellt. Mit `options` geben Sie eigene Auswahlmöglichkeiten vor. Standardmäßig wird die konfigurierte [Kalendereigenschaft](api/config/calendar_property.md) verwendet. |
| `resource_selector` | Bearbeitet [Ressourcenzuweisungen](guides/resource-assignments.md). |
| `predecessors`, `successors` | Bearbeiten eingehende und ausgehende Abhängigkeiten. Siehe [Abhängigkeiten bearbeiten](#edit-dependencies). |

Einige Feldtypen erfordern eine aktivierte Funktion.

| Typ | Voraussetzung |
| --- | --- |
| `constraint` | Das `auto_scheduling`-Plugin |
| `calendar` | Mindestens ein Anwendungskalender |
| `work`, `scheduling_mode`, `effort_driven` | [Aufwandsgesteuerte Terminplanung](guides/effort-driven-tasks.md#editing-effort-fields) |
| `auto_scheduling` | In der Gantt-Konfiguration aktivierte automatische Terminplanung |
| `unscheduled` | [`show_unscheduled`](api/config/show_unscheduled.md) ist aktiviert |

Die Feldtypen für Aufwand und Terminplanung verwenden standardmäßig die entsprechenden Aufgabeneigenschaften. Verwenden Sie ein generisches Steuerelement und dessen Option `map_to`, um eine separate Anwendungseigenschaft zu bearbeiten.

### Abhängigkeiten bearbeiten {#edit-dependencies}

In einem Abschnitt `predecessors` oder `successors` können Benutzer die verknüpfte Aufgabe, den Abhängigkeitstyp und die Verzögerung (Lag) ändern. Neue Zeilen beginnen mit Ende-Anfang (finish-to-start) und ohne Verzögerung. Mit `link_types` schränken Sie die verfügbaren Abhängigkeitstyp-IDs ein, mit `hide_lag: true` blenden Sie die Eingabe aus und behalten die vorhandene Verzögerung bei, und mit `readonly: true` zeigen Sie Abhängigkeiten ohne Bearbeitungsmöglichkeit an.

~~~js
gantt.config.lightbox.sections = {
    tabs: [
        {
            name: "general",
            children: [{ name: "description", type: "textarea", map_to: "text" }]
        },
        {
            name: "predecessors",
            children: [{ name: "predecessors", type: "predecessors", hide_lag: true }]
        }
    ]
};
~~~

Vor dem Speichern von Änderungen an Verknüpfungen prüft das Formular, ob über die bearbeitete Aufgabe zirkuläre Abhängigkeiten entstehen. Schlägt die Prüfung fehl, bleibt das Formular geöffnet und zeigt einen Fehler in einem sichtbaren, bearbeitbaren Verknüpfungsabschnitt oder in der Zusammenfassung des Formulars an.

## Aufgabe validieren {#validation}

Hängen Sie einen `onSave`-Handler an `gantt.ext.taskForm` an. Geben Sie `true` zurück, um das Speichern zu erlauben. Um das Formular geöffnet zu halten, zeigen Sie einen Fehler an und geben `false` zurück.

~~~js
gantt.ext.taskForm.attachEvent("onSave", function (taskId, task) {
    if (task.text?.trim()) {
        gantt.ext.taskForm.setSectionError("description", null);
        return true;
    }

    gantt.ext.taskForm.setActiveTab("general");
    gantt.ext.taskForm.setSectionError("description", "Enter a task name");
    return false;
});
~~~

Die Meldung erscheint unterhalb eines sichtbaren Felds oder in der Fehlerzusammenfassung, wenn das Feld keine sichtbare Zelle hat.

## Formular-API {#api}

Verwenden Sie nach der Aktivierung des Plugins `gantt.ext.taskForm` für die folgenden Operationen.

| Methode | Ergebnis |
| --- | --- |
| `isOpen()` | Gibt an, ob das erweiterte Formular für eine Aufgabe geöffnet ist. |
| `getTabs()` | Gibt `{ id, label, hidden }` für Registerkarten mit darstellbaren Feldern zurück. Dazu gehören auch als ausgeblendet markierte Registerkarten und solche, deren darstellbare Felder alle ausgeblendet sind. |
| `getActiveTab()`, `setActiveTab(id)` | Lesen oder setzen die aktive Registerkarte. Der Getter kann `null` zurückgeben. Der Setter ignoriert unbekannte oder ausgeblendete Registerkarten. |
| `getSectionTab(name)` | Gibt die Registerkarten-ID für einen Abschnitt oder `null` zurück. |
| `getControl(name)` | Gibt das eingebundene Steuerelement, das native Element oder den Abschnittsknoten bzw. `null` zurück. |
| `setSectionError(name, message)` | Zeigt einen Fehler an und kündigt ihn an. Übergeben Sie `null`, um ihn zu entfernen. |
| `getDefaultSections(type?)` | Gibt eine neue Kopie des Layouts für `"task"`, `"project"` oder `"milestone"` zurück. Standardwert ist `"task"`. |
| `findSection(sections, name)` | Gibt das passende Konfigurationsobjekt oder `null` zurück. Durchsucht flache Layouts und Layouts mit Registerkarten, einschließlich verschachtelter Gruppen und ausgeblendeter Felder. |
| `attachEvent(name, handler, settings?)`, `detachEvent(id)`, `checkEvent(name)` | Abonnieren Formularereignisse, entfernen ein Abonnement oder prüfen, ob für ein Ereignis ein Handler vorhanden ist. |

Die Layout-Hilfsmethoden funktionieren auch bei geschlossenem Formular. Verwenden Sie [`getLightboxSection(name)`](api/method/getlightboxsection.md), um auf den Zustand des eingebundenen Abschnitts zuzugreifen. Ein fehlender oder übersprungener Abschnitt liefert zur Laufzeit `null`.

| Formularereignis | Wann es ausgelöst wird |
| --- | --- |
| `onRender(taskId, api)` | Nachdem das Formular geöffnet und befüllt wurde oder wenn ein geöffnetes Formular neu aufgebaut wird. Gantt löst zusätzlich [onTaskFormRender](api/event/ontaskformrender.md) aus. |
| `onTabChange(tabId, previousTabId)` | Wenn sich die aktive Registerkarte ändert. Gantt löst zusätzlich [onTaskFormTabChange](api/event/ontaskformtabchange.md) aus. |
| `onSave(taskId, task, isNew)` | Vor dem Speichern. Geben Sie einen wahren Wert zurück, um fortzufahren. |
| `onDelete(taskId)` | Vor dem Löschen. Geben Sie einen wahren Wert zurück, um fortzufahren. |
| `onCancel(taskId, isNew)` | Wenn der Benutzer abbricht oder Escape drückt. |
| `onHide()` | Nachdem das Formular geschlossen wurde. |

Die vorhandenen Lightbox-Methoden und -Ereignisse gelten auch für das erweiterte Formular.

## Formular lokalisieren

Setzen Sie das `label` einer Registerkarte oder definieren Sie `gantt.locale.labels.tab_<id>`. Setzen Sie das `label` eines Felds oder definieren Sie `gantt.locale.labels.section_<name>`. Die Bearbeitung von Abhängigkeiten verwendet `task_form_*`-Labels. Das Kalenderfeld verwendet `calendar_none` für die Option des geerbten Kalenders.

Bei der Tastaturnavigation folgen die Felder der konfigurierten Reihenfolge. Drücken Sie Escape, um das Formular zu schließen und den Fokus an das auslösende Steuerelement zurückzugeben.

## Verwendung mit einem Framework-Wrapper

Erstellen Sie vor dem Einbinden ein Standardlayout mit dem benannten Export `getDefaultTaskFormSections(type?)` aus `@dhx/gantt` oder Ihrem Wrapper-Paket. Die Wrapper stellen außerdem den Formularzustand, einen Validierungs-Callback und API-Hilfsmethoden bereit. Siehe den [React-Hook](integrations/react/configuration-props.md#advanced-task-form), das [Vue-Composable](integrations/vue/configuration-props.md#advanced-task-form) oder den [Angular-Service](integrations/angular/configuration-props.md#advanced-task-form).

Das Beispiel für das erweiterte Formular finden Sie in den Beispielen des kostenpflichtigen Pakets unter `samples/05_lightbox/16_advanced_task_form.html`.
