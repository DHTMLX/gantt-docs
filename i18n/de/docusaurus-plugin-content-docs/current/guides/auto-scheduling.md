---
title: "Automatische Terminplanung"
sidebar_label: "Automatische Terminplanung"
---

# Automatische Terminplanung

:::info
Diese Funktionalität ist nur in der PRO-Edition verfügbar.
:::

Die Bibliothek bietet die Erweiterung **auto_scheduling**, die Gantt die Fähigkeit gibt, Aufgaben automatisch basierend auf den Relationen zwischen ihnen zu planen.

![auto_scheduling](/img/auto_scheduling.png)

Stellen Sie sich zum Beispiel vor, Sie haben zwei Aufgaben, die durch eine Abhängigkeit verbunden sind, und die zweite Aufgabe beginnt, sobald die erste endet, und
Sie müssen den Zeitplan der ersten Aufgabe durch Verschieben auf ein neues Datum ändern.

Die automatische Terminplanung aktualisiert das Startdatum der zweiten Aufgabe jedes Mal in Abhängigkeit vom Enddatum der ersten Aufgabe, wenn dieses sich ändert.
Diese Funktion ermöglicht es Ihnen, den Projektzeitplan zu erzeugen und zu pflegen, indem Sie Beziehungen zwischen Aufgaben festlegen, ohne die Termine jeder Aufgabe manuell festlegen zu müssen.

## Verwendung {#how-to-use}

Um die Auto-Scheduling-Funktionalität zu verwenden, sollten Sie das [auto_scheduling](guides/extensions-list.md#autoscheduling)-Plugin mit der [gantt.plugins](api/method/plugins.md)-Methode aktivieren:

~~~js
gantt.plugins({
    auto_scheduling: true
});
~~~

Und setzen Sie die **enabled**-Eigenschaft der **auto_scheduling**-Konfiguration auf *true*:

~~~js
gantt.config.auto_scheduling = {
    enabled: true
};
~~~


[Auto-Scheduling-Erweiterung](https://docs.dhtmlx.com/gantt/samples/02_extensions/12_auto_scheduling.html)


Wenn Auto Scheduling aktiviert ist, können einzelne Aufgaben weiterhin manuell geplant werden. 

## Vorwärts-/Rückwärtsplanung {#forwardbackwardplanning}

### Strategien der Projektplanung {#strategies-of-projects-planning}

Es gibt zwei Strategien der Planung von Aufgaben innerhalb eines Projekts: Vorwärtsplanung und Rückwärtsplanung. Sie werden durch Kombinationen von Konfigurationseinstellungen definiert:

- [gantt.config.auto_scheduling.schedule_from_end](api/config/auto_scheduling.md#schedule_from_end) - (*boolean*) definiert den Typ der Planungsstrategie
- [project_start](api/config/project_start.md) - (*Date*) das Startdatum eines Projekts; wird standardmäßig als Startdatum der Aufgaben verwendet, falls Vorwärtsplanung angewendet wird, standardmäßig *null*
- [project_end](api/config/project_end.md) - (*Date*) das Enddatum eines Projekts; wird für die Standardzeit der Aufgaben verwendet, falls Rückwärtsplanung verwendet wird, standardmäßig *null*

### Vorwärtsplanung {#forward-planning}

Die Vorwärtsplanung der Aufgaben wird standardmäßig verwendet, d. h. **gantt.config.auto_scheduling.schedule_from_end** ist auf *false* gesetzt.

~~~js
// forward planning of tasks is used
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_from_end: false
};
~~~

In diesem Fall wird die Planung der Aufgaben ab dem Startdatum oder ab dem Datum der frühesten Aufgabe umgesetzt. Aufgaben werden *so früh wie möglich* geplant, sofern keine anderen Einschränkungen auf sie angewendet werden.

Das Startdatum des Projekts kann optional über die **gantt.config.project_start**-Konfiguration festgelegt werden:

~~~js
gantt.config.project_start = new Date(2025, 2, 1);
~~~


[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


### Rückwärtsplanung {#backwardscheduling}

Es ist auch möglich, Aufgaben vom Ende des Projekts aus zu planen, d. h. Rückwärtsplanung anzuwenden. Dazu müssen Sie die Eigenschaft **gantt.config.auto_scheduling.schedule_from_end** auf *true* setzen und das Enddatum des Projekts
über die Konfigurationsoption **gantt.config.project_end** angeben:

~~~js
gantt.config.project_end = new Date(2025, 10, 1);
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_from_end: true
};
~~~

In diesem Fall werden Aufgaben so spät wie möglich geplant. Die letzte Aufgabe sollte am Enddatum des Projekts enden.


[Auto-Schedule From Project End (backward)](https://docs.dhtmlx.com/gantt/samples/02_extensions/20_backwards_scheduling.html)


## Zeitbeschränkungen für Aufgaben {#timeconstraintsfortasks}

dhtmlxGantt bietet die Möglichkeit, zusätzliche Zeitbeschränkungen für Aufgaben festzulegen.

:::note
Zeitbeschränkungen gelten nur für Aufgaben und [Meilensteine](guides/milestones.md). Projekte sind davon nicht betroffen.
:::

### Festlegen von Beschränkungen über die Lightbox {#setting-constraints-via-lightbox}

Sie können Beschränkungen für eine Aufgabe über das [**Constraint**-Steuerelement](guides/constraint.md) in der Lightbox der Aufgabe festlegen.

![Integrierter Datepicker für Beschränkungen](/img/inbuilt_constraint_datepicker.png)

~~~js
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true},
    { name: "constraint", type: "constraint" }, /*!*/
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

### Festlegen von Beschränkungen über Inline-Editoren {#setting-constraints-via-inline-editors}

Es ist auch möglich, [getrennte Spalten für den Typ der Beschränkung und dessen Datum im Grid zu spezifizieren](guides/specifying-columns.md#timeconstraintsfortasks) und Inline-Editoren zu verwenden, um Beschränkungen für Aufgaben festzulegen.

![Spalten für Beschränkungen](/img/constraints_columns.png)

Verwenden Sie entsprechend die Spaltennamen **constraint_type** und **constraint_date**.

~~~js
const constraintTypeEditor = {
    type: "select", map_to: "constraint_type", options: [
        { key: "asap", label: gantt.locale.labels.asap },
        { key: "alap", label: gantt.locale.labels.alap },
        { key: "snet", label: gantt.locale.labels.snet },
        // more options
    ]
};

const constraintDateEditor = {
    type: "date",
    map_to: "constraint_date",
    min: new Date(2025, 0, 1),
    max: new Date(2026, 0, 1)
};

gantt.config.columns = [
    { /* vorherige Spalte */ },
    {
        name: "constraint_type", align: "center", width: 100,
        template: task => gantt.locale.labels[gantt.getConstraintType(task)],
        resize: true, editor: constraintTypeEditor
    },
    {
        name: "constraint_date", align: "center", width: 120, template: (task) => {
            // template logic
        },
        resize: true, editor: constraintDateEditor
    },
    { name: "add", width: 44 }
];
~~~


[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


### Arten von Beschränkungen {#types-of-constraints}

Es gibt mehrere Arten von Zeitbeschränkungen:

1. **So früh wie möglich** - Wenn diese Beschränkung einer unabhängigen Aufgabe zugeordnet ist und der **strikte** Modus aktiviert ist, beginnt die Aufgabe zur gleichen Zeit wie das Projekt. Falls der **strikte** Modus deaktiviert ist, beginnt die Aufgabe am angegebenen Datum. 

Wenn diese Beschränkung einer abhängigen Aufgabe zugeordnet ist, beginnt die Aufgabe, sobald ihre Vorgängeraufgaben enden.

2. **So spät wie möglich** - Wenn diese Beschränkung einer unabhängigen Aufgabe zugeordnet ist, endet die Aufgabe zur gleichen Zeit wie das Projekt. Wenn diese Beschränkung einer abhängigen Aufgabe zugeordnet ist, endet die Aufgabe mit dem Start ihrer unmittelbaren Nachfolgeraufgabe.

Die übrigen Arten von Beschränkungen betreffen Aufgaben unabhängig von ihrem Typ (abhängig oder unabhängig):

3. **Beginn nicht früher als** - Die Aufgabe sollte am angegebenen Datum oder danach beginnen.

4. **Beginn spätestens** - Die Aufgabe sollte am angegebenen Datum oder davor beginnen.

5. **Ende nicht früher als** - Die Aufgabe sollte am angegebenen Datum oder danach enden.

6. **Ende spätestens** - Die Aufgabe sollte am angegebenen Datum oder davor enden.

7. **Muss beginnen am** - Die Aufgabe sollte genau am angegebenen Datum beginnen.

8. **Muss enden am** - Die Aufgabe sollte genau am angegebenen Datum enden.

:::note
Mit unabhängigen Aufgaben meinen wir hier Aufgaben, die keine Nachfolger oder Vorgänger haben. Mit anderen Worten: Dies sind Aufgaben, bei denen weder sie selbst noch eine ihrer übergeordneten Aufgaben durch Links/Relationen mit anderen Aufgaben verbunden sind.
:::

## Auflösen von Constraint-Konflikten {#resolving-constraint-conflicts}

Eine Abhängigkeit kann ein Datum erfordern, das außerhalb der Beschränkung einer Aufgabe liegt. Gantt kann die Beschränkung beibehalten, anpassen oder den Benutzer fragen, wie ein neuer Konflikt aufgelöst werden soll. Um den Dialog zu aktivieren, aktivieren Sie Auto Scheduling und `apply_constraints` in der [auto_scheduling-Konfiguration](api/config/auto_scheduling.md#resolve_constraint_conflicts).

~~~js
gantt.plugins({ auto_scheduling: true, undo: true });
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: true,
    resolve_constraint_conflicts: "prompt"
};
gantt.init("gantt_here");
~~~

| Modus | Verhalten |
| --- | --- |
| `"keep"` (Standard) | Die Beschränkung bleibt erhalten, auch wenn die Abhängigkeit nicht erfüllt bleibt. |
| `"adjust"` | Das Datum der Beschränkung wird automatisch verschoben, der Beschränkungstyp bleibt erhalten. |
| `"prompt"` | Die Konflikte werden angezeigt und der Benutzer wird gebeten, eine Lösung zu wählen. |

Gantt prüft nach dem Verschieben von Aufgaben, Größenänderungen, dem Speichern in der Lightbox und Inline-Bearbeitungen auf neue Konflikte. Es prüft auch programmatische Änderungen, die ausdrücklich als Benutzeränderungen ausgeführt werden. Das Parsen, das Hinzufügen oder Löschen eines Links und der Aufruf von `gantt.autoSchedule()` öffnen diesen Dialog nicht. Das Zeichnen eines Links, der einen Zyklus erzeugen würde, kann einen separaten [Hinweis auf zirkuläre Links](api/event/oncircularlinkerror.md) anzeigen.

Der Dialog beschreibt die betroffenen Aufgaben und Termine. Apply wird verfügbar, sobald der Benutzer eine Lösung auswählt. Die Auswahl gilt für alle Konflikte im Dialog.

- **Move constraint date** behält den Beschränkungstyp bei.
- **Deactivate dependency** behält die Links im Projekt und [markiert sie als inaktiv](guides/inactive-tasks-links.md#how-gantt-determines-activity). Gantt bietet diese Option an, wenn die bekannten Abhängigkeiten deaktiviert werden können, um jeden neuen Konflikt aufzulösen.
- **Remove constraint** löscht das Beschränkungsdatum und stellt ASAP bei der Vorwärtsplanung bzw. ALAP bei der Rückwärtsplanung wieder her.
- **Keep constraint** lässt die Abhängigkeit unerfüllt.

Cancel, Escape oder ein Klick außerhalb des Dialogs macht die Änderung rückgängig. Aktivieren Sie das Undo-Plugin, um eine akzeptierte Änderung und ihre Auflösung in einem Undo-Schritt zusammenzufassen. In den Modi `"adjust"` und `"prompt"` verwenden bekannte nicht erfüllte Links die Klasse `gantt_link_conflict` und werden standardmäßig rot gestrichelt dargestellt. Ein Provider, der die IDs der beteiligten Links weglässt, kann diese Markierung nicht liefern und die Deaktivierung der Abhängigkeit für den Konflikt nicht anbieten.

### Speichern eines benutzerdefinierten Formulars {#saving-a-custom-form}

Verwenden Sie [asUserEdit](api/other/autoscheduling-ext.md), wenn ein benutzerdefiniertes Formular eine vorhandene Aufgabe bearbeitet und `updateTask()` aufruft. Übergeben Sie den Callback synchron und aktualisieren Sie die angegebene Aufgabe darin.

~~~js
function saveTask(id, text, startDate) {
    return gantt.ext.autoScheduling.asUserEdit(id, () => {
        const task = gantt.getTask(id);
        task.text = text;
        task.start_date = startDate;
        task.end_date = gantt.calculateEndDate({
            start_date: startDate,
            duration: task.duration,
            task
        });
        gantt.updateTask(id);
    });
}
~~~

Für Aufgabenaktualisierungen, die als Änderungssatz beschrieben werden, verwenden Sie `apply(changes, { interactive: true })`. Gibt eine der beiden Methoden `resolution: "pending"` zurück, warten Sie auf [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md), um das endgültige Ergebnis zu verarbeiten.

Um einen eigenen Dialog anzuzeigen, geben Sie `false` aus [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md) zurück und verwenden Sie dessen `resolutions`-Array als Optionen für den Benutzer. Rufen Sie den bereitgestellten `resolve`-Callback mit der gewählten Option oder `"cancel"` auf. Um den integrierten Text zu ändern, überschreiben Sie die `as_conflict_*`-Schlüssel in [gantt.locale.labels](guides/localization.md#creating-a-custom-locale).

## Festlegen von Verzögerungen (Lag) und Vorläufen (Lead) zwischen Aufgaben {#settinglagandleadtimesbetweentasks}

Lag und Lead sind spezielle Werte, die verwendet werden, um komplexe Beziehungen zwischen Aufgaben zu erstellen.

Lag ist eine Verzögerung zwischen Aufgaben, die durch eine Abhängigkeit verbunden sind. Lead ist eine Überlappung zwischen Aufgaben, die durch eine Abhängigkeit verbunden sind.

Es kann zwei Typen von Nachfolgeraufgaben geben:

- eine Aufgabe, die vor dem Ende ihrer Vorgängeraufgabe starten kann (Aufgabe B beginnt vor dem Ende von Aufgabe A)

Beispiel: Wenn wir dem Abhängigkeitslink einen Lead von 1 Tag zuweisen, beginnt Aufgabe B einen Tag bevor Aufgabe A endet;

-  eine Aufgabe, die erst nach einer Verzögerung starten kann, die dem Ende ihrer Vorgängeraufgabe folgt (Aufgabe B startet zu einem späteren Zeitpunkt nach dem Ende von Aufgabe A)

Beispiel: Wenn wir dem Abhängigkeitslink einen Lag von 1 Tag zuweisen, beginnt Aufgabe B einen Tag nach dem Ende von Aufgabe A.

Lag- und Lead-Werte werden in der zusätzlichen Eigenschaft des Link-Objekts festgelegt - **link.lag**:

- lag - beliebiger positiver ganzzahliger Wert,
- lead - negativer Wert des Lag.

Standardmäßig gilt, dass der Lag-Wert jedes Abhängigkeitslinks auf 0 gesetzt ist.

### Bearbeiten von Link-Werten über die UI {#editing-link-values-from-ui}

Gantt bietet keine integrierte UI zum Bearbeiten von Lag oder anderen Eigenschaften des Links. Sie können dies jedoch manuell implementieren, indem Sie den Empfehlungen im
[verwandten Kapitel](guides/crud-dependency.md#editing-link-values-from-ui) folgen.

**Zugehöriges Beispiel** [Edit-lag Popup](https://snippet.dhtmlx.com/2208ic0t)

## Deaktivieren von Auto Scheduling für bestimmte Aufgaben {#disabling-auto-scheduling-for-specific-tasks}

Um eine Aufgabe, einen Projektzweig oder eine Abhängigkeit von der Planung auszuschließen und dennoch im Diagramm anzuzeigen, verwenden Sie [inaktive Aufgaben und Verknüpfungen](guides/inactive-tasks-links.md#how-gantt-determines-activity).

Um Auto Scheduling für eine bestimmte Aufgabe zu deaktivieren und sie manuell zu planen, setzen Sie die **auto_scheduling**-Eigenschaft des Aufgabenobjekts auf *false*:

~~~js
const task = gantt.getTask(id);
task.auto_scheduling = false;
~~~

Sie können Auto Scheduling einer bestimmten Aufgabe auch verhindern, indem Sie den [onBeforeTaskAutoSchedule](api/event/onbeforetaskautoschedule.md)-Handler verwenden:

~~~js
gantt.attachEvent("onBeforeTaskAutoSchedule", (task, start, link, predecessor) => {
    return !task.completed;
});
~~~

## Planung abgeschlossener Aufgaben {#scheduling-completed-tasks}

Standardmäßig gibt es keinen Unterschied darin, wie der Auto-Scheduling-Algorithmus erledigte Aufgaben (Aufgaben mit einem Fortschritt von 1) und unvollständige Aufgaben verarbeitet.

Optional können Sie die [auto_scheduling.use_progress](api/config/auto_scheduling.md#use_progress)-Konfiguration aktivieren, um dieses Verhalten zu ändern:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    use_progress: true
};
 
gantt.init("gantt_here");
~~~

Wenn die Konfiguration aktiviert ist, werden erledigte Aufgaben vom kritischen Pfad und vom Auto Scheduling ausgeschlossen.

Weitere Details finden Sie auf der [API-Seite](api/config/auto_scheduling_use_progress.md).


## API-Übersicht {#api-overview}

Die Liste verfügbarer Methoden und Eigenschaften:

- [auto_scheduling](api/config/auto_scheduling.md)
- [project_start](api/config/project_start.md)
- [project_end](api/config/project_end.md)
- [autoSchedule](api/method/autoschedule.md)
- [isUnscheduledTask](api/method/isunscheduledtask.md)
- [findCycles](api/method/findcycles.md)
- [isCircularLink](api/method/iscircularlink.md)
- [getConnectedGroup](api/method/getconnectedgroup.md)
- [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md)

### Aktivierung {#activation}

Um Auto Scheduling im Gantt-Diagramm zu aktivieren, setzen Sie die **enabled**-Eigenschaft der **auto_scheduling**-Konfiguration auf *true*:

~~~js
gantt.config.auto_scheduling = {
    enabled: true
};
~~~

### Strikter Modus {#strict-mode}

Standardmäßig werden Aufgaben nur neu geplant, wenn ein neues Datum die Beschränkung verletzt.
Um Aufgaben stets zum frühestmöglichen Datum neu zu planen, verwenden Sie die Eigenschaft [auto_scheduling.gap_behavior](api/config/auto_scheduling.md#gap_behavior):

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false,
    gap_behavior: "compress"
};
~~~

:::note
Beachten Sie, dass in Versionen 6.1.0 - 7.1.3 die Konfiguration nur funktioniert, wenn die Option [auto_scheduling_compatibility](api/config/auto_scheduling_compatibility.md) aktiviert ist.
:::

### Initiales Auto-Scheduling {#initial-auto-scheduling}

Die Eigenschaft [auto_scheduling.schedule_on_parse](api/config/auto_scheduling.md#schedule_on_parse) gibt an, ob gantt Auto Scheduling beim Laden der Daten durchführen soll. Sie ist standardmäßig auf *true* gesetzt:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    schedule_on_parse: true
};
~~~

### Vererbung von Projektbeschränkungen {#inheritance-of-project-constraint}

Die Eigenschaft [auto_scheduling.project_constraint](api/config/auto_scheduling.md#project_constraint) definiert, ob Aufgaben ohne den angegebenen Beschränkungstyp den Beschränkungstyp von ihrem Elternprojekt erben sollen:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    project_constraint: true
};
~~~

### Neuberechnung des Projekts {#recalculating-the-project}

Um den Zeitplan des gesamten Projekts neu zu berechnen, verwenden Sie die Methode [autoSchedule](api/method/autoschedule.md):

~~~js
gantt.autoSchedule();
~~~

Wenn Sie den Zeitplan ab einer bestimmten Aufgabe neu berechnen müssen, übergeben Sie die ID der Aufgabe als Argument an die [autoSchedule](api/method/autoschedule.md)-Methode:

~~~js
gantt.autoSchedule(taskId);
~~~

### Überprüfung, ob eine Aufgabe ungeplant ist {#checking-whether-a-task-is-unscheduled}

Falls Sie prüfen müssen, ob eine Aufgabe ungeplant ist, verwenden Sie die Methode [isUnscheduledTask](api/method/isunscheduledtask.md) mit dem Aufgabenobjekt als Argument:

~~~js
const isUnscheduled = gantt.isUnscheduledTask(task);
~~~

### Suche nach zirkulären Referenzen {#search-for-circular-references}

Um alle zirkulären Referenzen im Diagramm zu finden, verwenden Sie die Methode [findCycles](api/method/findcycles.md):

~~~js
gantt.findCycles();
~~~

### Überprüfung, ob ein Link zirkulär ist {#checking-whether-a-link-is-circular}

Wenn Sie prüfen müssen, ob der Link zirkulär ist, können Sie die Methode [isCircularLink](api/method/iscircularlink.md) anwenden:

~~~js
const isCircular = gantt.isCircularLink(link);
~~~

### Abrufen verbundener Aufgaben und Links {#getting-connected-tasks-and-links}

Um die Liste der Aufgaben und Links zu erhalten, mit denen eine Aufgabe verbunden ist, verwenden Sie die Methode [getConnectedGroup](api/method/getconnectedgroup.md):

~~~js
gantt.getConnectedGroup(18);
// => {links:["16", "17", "18"], tasks:[18, 17, 19, 20]}
~~~


## Scheduling-API {#scheduling-api}

Verwenden Sie [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md) mit dem Plugin `auto_scheduling`, um Zeitpläne als Daten zu untersuchen, Änderungen in der Vorschau zu betrachten oder sie anzuwenden. Die Einstellung `enabled` steuert die automatische Planung. Rufen Sie die Scheduling-Methoden explizit auf, wenn Ihre Anwendung steuert, wann sie ausgeführt werden.

| Methode | Ändert das Diagramm? | Verwendung |
| --- | --- | --- |
| `preview()` | Nein | Vorschau der Planungsauswirkungen vorgeschlagener Änderungen. |
| `analyze()` | Nein | Slack, kritischen Pfad und Zyklen für das akzeptierte Diagramm lesen. |
| `solve()` | Ja | Neuberechnung wie mit `gantt.autoSchedule()` und Rückgabe des Ergebnisses. |
| `apply()` | Ja | Einen Änderungssatz schreiben und anschließend optional das Diagramm planen. |

Für Leveling, Auslastungsberichte, Kandidatenvergleich und Personalplanung verwenden Sie einen [Scheduling-Provider, der diese Funktionen unterstützt](guides/planning-engine.md).

### Neuberechnen und Ergebnis lesen {#recalculate-and-read-the-result}

Die Methode `solve()` gibt Termine, Konflikte und Zyklen zurück. Sie gibt `null` zurück, wenn der Lauf abgebrochen wird oder die Planung bereits läuft.

~~~js
const result = gantt.ext.autoScheduling.solve({ subtree: { task: 5 } });
if (result) {
    for (const update of result.updates) {
        console.log(update.id, update.start_date, update.end_date);
    }
}
~~~

### Vorschau einer Änderung {#previewing-a-change}

Beschreiben Sie Ihre Änderungen als [Änderungssatz](api/other/autoscheduling-ext.md#scheduling-changes). Eine Vorschau meldet Planungsänderungen, die sich aus diesen Änderungen ergeben. Die eingegebenen Änderungen selbst erscheinen nicht als Änderungen in `updates`.

~~~js
const changes = {
    tasks: { update: [{ id: 5, start_date: new Date(2027, 3, 5) }] },
    links: { add: [{ source: 2, target: 7, type: gantt.config.links.finish_to_start }] }
};
const preview = gantt.ext.autoScheduling.preview(changes, {
    analytics: { criticalPath: true }
});
const newConflicts = preview.conflicts.filter(conflict => conflict.isNew);
~~~

Prüfen Sie `preview.cycles` und `newConflicts`, bevor Sie die Änderung anwenden. Verwenden Sie `summary.finishBefore` und `summary.finishAfter`, um die Auswirkung auf das Projektende anzuzeigen. Rufen Sie `preview(null)` auf, um zu sehen, wie das aktuelle Diagramm ohne zusätzliche Änderung geplant würde.

Eine Vorschau beschreibt die Daten zum Zeitpunkt des Aufrufs. Führen Sie sie erneut aus, nachdem Sie eine Änderung akzeptiert oder rückgängig gemacht, Daten neu geladen oder Kalender oder Planungsoptionen geändert haben.

### Slack und kritischen Pfad lesen {#read-slack-and-the-critical-path}

Verwenden Sie `analyze()`, um den aktuellen akzeptierten Zeitplan zu untersuchen. Standardmäßig berechnet die Methode sowohl Slack als auch den kritischen Pfad. Zyklen können dazu führen, dass Analysen nicht verfügbar sind.

~~~js
const { analytics } = gantt.ext.autoScheduling.analyze();
if (analytics.status === "available") {
    console.log(analytics.criticalPath?.tasks, analytics.slack);
}
~~~

### Anwenden eines Änderungssatzes {#apply-a-change-set}

Schreiben Sie einen akzeptierten Änderungssatz mit `apply(changes)`. Übergeben Sie `{ solve: true }`, um anschließend neu zu berechnen. Gantt validiert die Eingabe vor dem Schreiben, verwendet die üblichen Update-Ereignisse und fasst die Änderungen zu einem Undo-Schritt zusammen, wenn das Undo-Plugin aktiviert ist. Ein Event-Handler kann einen Schreibvorgang stoppen. Prüfen Sie auf `status: "stopped"` und untersuchen Sie `applied` und `stoppedAt`, bevor Sie über das weitere Vorgehen entscheiden.

~~~js
const result = gantt.ext.autoScheduling.apply(changes, { solve: true });
if (result.status === "stopped") {
    console.log(result.stoppedAt, result.applied);
}
~~~

### Vorschau beim Ziehen einer Aufgabe {#previewing-a-task-drag}

Während eines Drag-Vorgangs lesen `preview()` und `analyze()` den Zeitplan von vor Beginn des Drag-Vorgangs. Übergeben Sie die Termine und die Dauer, die das Ablegen schreiben würde, mit `{ interactive: true }` an `preview()`. Dies bildet das Verhalten einer Benutzeränderung ab, einschließlich der beim Verschieben angewendeten Beschränkungen. Wenn mehrere Aufgaben gemeinsam verschoben werden, nehmen Sie alle betroffenen Aufgaben auf. Drosseln Sie die Aktualisierungen oder führen Sie die Vorschau höchstens einmal pro Animationsframe aus.

### Vorschau eines neuen Links {#previewing-a-new-link}

Verwenden Sie [onLinkDragStart](api/event/onlinkdragstart.md), um die Vorschau einzurichten, und [onLinkDragMove](api/event/onlinkdragmove.md), um sie bei Zeigerbewegungen zu aktualisieren. Prüfen Sie, ob der Drag-Vorgang eine Zielaufgabe hat, leiten Sie den Linktyp aus den beiden Endpunkt-Flags ab und prüfen Sie [isLinkAllowed](api/method/islinkallowed.md), bevor Sie den Kandidaten in der Vorschau anzeigen. Ein Aufgabenbalken kann ein gültiges Ziel sein, auch wenn `link_landing_area` false ist.

~~~js
function previewLink(state) {
    const { link_source_id: source, link_target_id: target } = state;
    if (target == null || source === target) return null;

    const types = gantt.config.links;
    const type = state.link_from_start
        ? (state.link_to_start ? types.start_to_start : types.start_to_finish)
        : (state.link_to_start ? types.finish_to_start : types.finish_to_finish);
    const link = { source, target, type };
    if (!gantt.isLinkAllowed(link)) return null;

    return gantt.ext.autoScheduling.preview({ links: { add: [link] } });
}
~~~

Rufen Sie dies aus einem gedrosselten Move-Handler auf. Entfernen Sie die temporäre Vorschau in [onLinkDragEnd](api/event/onlinkdragend.md), auch wenn beim Ablegen kein Link erstellt wird.

### Validieren eines Speichervorgangs auf dem Server {#validate-a-save-on-the-server}

Erstellen Sie im Node-Build eine Gantt-Instanz mit aktiviertem Scheduling-Plugin und laden Sie das aktuelle Projekt. Übergeben Sie die vorgeschlagenen Änderungen an `preview()`, um vor dem Speichern auf neu eingeführte Konflikte und Zyklen zu prüfen. Gantt liest das Projekt und gibt das vorgeschlagene Ergebnis zurück, ohne es zu schreiben.

~~~js
const { Gantt } = require("@dhx/gantt-node");

function validateSave(projectData, changes) {
    const chart = Gantt.getGanttInstance({
        plugins: { auto_scheduling: true },
        config: {
            auto_scheduling: { enabled: true, schedule_on_parse: false },
            work_time: true
        },
        data: projectData
    });
    try {
        const result = chart.ext.autoScheduling.preview(changes);
        return {
            conflicts: result.conflicts.filter(conflict => conflict.isNew),
            cycles: result.cycles.filter(cycle => cycle.isNew)
        };
    } finally {
        chart.destructor();
    }
}
~~~

## Die Liste der Ereignisse {#the-list-of-events}

Die Liste der verfügbaren Ereignisse finden Sie unten:

- [onBeforeAutoSchedule](api/event/onbeforeautoschedule.md)
- [onAfterAutoSchedule](api/event/onafterautoschedule.md)
- [onBeforeTaskAutoSchedule](api/event/onbeforetaskautoschedule.md)
- [onAfterTaskAutoSchedule](api/event/onaftertaskautoschedule.md)
- [onCircularLinkError](api/event/oncircularlinkerror.md)
- [onAutoScheduleCircularLink](api/event/onautoschedulecircularlink.md)
- [onBeforeAutoScheduleConflictResolve](api/event/onbeforeautoscheduleconflictresolve.md)
- [onAfterAutoScheduleConflictResolve](api/event/onafterautoscheduleconflictresolve.md)

~~~js
// bevor das automatische Scheduling startet
gantt.attachEvent("onBeforeAutoSchedule", (taskId) => {
    // beliebige benutzerdefinierte Logik hier
    return true;
});

// nachdem das automatische Scheduling abgeschlossen ist
gantt.attachEvent("onAfterAutoSchedule", (taskId, updatedTasks) => {
    // beliebige benutzerdefinierte Logik hier
});

// bevor eine bestimmte Aufgabe neu geplant wird
gantt.attachEvent("onBeforeTaskAutoSchedule", (task, start, link, predecessor) => {
    // beliebige benutzerdefinierte Logik hier
    return true;
});

// nachdem eine bestimmte Aufgabe neu geplant wurde
gantt.attachEvent("onAfterTaskAutoSchedule", (task, start, link, predecessor) => {
    // beliebige benutzerdefinierte Logik hier
});

// wenn der zirkuläre Verweis erkannt wurde und automatisches Scheduling nicht möglich ist
gantt.attachEvent("onCircularLinkError", (link, group) => {
    // beliebige benutzerdefinierte Logik hier
});

// wenn während des automatischen Planens zirkuläre Verknüpfungen gefunden wurden
gantt.attachEvent("onAutoScheduleCircularLink", (groups) => {
    // beliebige benutzerdefinierte Logik hier
});
~~~

## Versionskompatibilität {#version-compatibility}

Wenn ein Benutzer das Datum einer Aufgabe durch Verschieben mit der Maus oder über die Lightbox ändert, erhält die Aufgabe automatisch einen der beiden Beschränkungstypen: entweder **Beginn nicht früher als+%start date%** oder **Ende spätestens+%end date%**, abhängig von der gewählten Planungsstrategie.

So wird eine Aufgabe nicht zum frühesten Datum geplant, falls das spätere Datum über die UI gesetzt wird. Das kann für nicht vorbereitete Benutzer verwirrend sein, insbesondere da Beschränkungen standardmäßig nicht im Diagramm angezeigt werden.

Ab **v9.1** können Sie das Anzeigen von Beschränkungen über die Eigenschaft [auto_scheduling.show_constraints](api/config/auto_scheduling.md#show_constraints) aktivieren. Ältere Versionen erfordern die Verwendung der [addTasklayer](api/method/addtasklayer.md)-Methode, um Beschränkungen dem Diagramm hinzuzufügen.

[Auto-Schedule From Project Start & Constraints](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


Dieses Verhalten unterscheidet sich von der Auto-Scheduling-Logik von Gantt vor **v6.1** und gilt als korrekt, da die automatische Planung in MS Project genauso funktioniert.

Wenn das nicht das ist, was Sie möchten, können Sie zum Auto-Scheduling-Verhalten vor Version 6.1 zurückkehren, indem Sie Beschränkungen wie folgt deaktivieren:

~~~js
gantt.config.auto_scheduling = {
    enabled: true,
    apply_constraints: false
};
~~~

### Verwandte API {#related-api}
- [auto_scheduling](api/config/auto_scheduling.md)


### Change log {#change-log}
- In v10.1 wurden [gantt.ext.autoScheduling](api/other/autoscheduling-ext.md) und die [Auflösung von Constraint-Konflikten](#resolving-constraint-conflicts) hinzugefügt.

- In v10.0 wurde die Auto-Scheduling-Engine überarbeitet. Die öffentliche API und das sichtbare Verhalten bleiben unverändert, mit Ausnahme von Fällen, die zuvor falsch funktioniert haben. Siehe den [Migration Guide](migration.md#auto-scheduling-v2) für die vollständige Liste der Verhaltensänderungen.

