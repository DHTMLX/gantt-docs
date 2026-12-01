---
sidebar_label: "Ressourcenausgleich und pausierte Aufgaben"
title: "Ressourcenausgleich und pausierte Aufgaben"
description: "Speichern Sie Ausgleichsverzögerungen, stellen Sie unterbrochene Aufgaben dar und berechnen Sie Arbeit und Ressourcenauslastung über Pausen hinweg."
---

# Ressourcenausgleich und pausierte Aufgaben

Der Ressourcenausgleich kann Arbeit verzögern oder pausieren, um eine Überbuchung einer Ressource zu vermeiden. Um in Gantt einen ausgeglichenen Zeitplan zu berechnen, aktivieren Sie das PRO Plugin `auto_scheduling` und [wählen Sie einen Provider, der den Ressourcenausgleich unterstützt](guides/planning-engine.md#resource-scheduling). Sie können auch einen anderswo berechneten ausgeglichenen Zeitplan laden und anzeigen.

## Einen ausgeglichenen Plan speichern

Eine Aufgabe speichert die tatsächlichen Start- und Enddaten des ausgeglichenen Plans. Sie kann außerdem diese Felder enthalten.

| Feld | Bedeutung |
| --- | --- |
| `leveling_delay` | Eine endliche, nicht negative Zahl. Sie gibt an, wie weit eine Aufgabe gegenüber dem durch ihre Abhängigkeiten vorgegebenen Termin verschoben ist. Verwenden Sie `0`, um die Verzögerung zu löschen. |
| `pauses` | Ein Array von Einträgen der Form `{ at, length, by? }`. Jeder Eintrag beginnt bei einem verstrichenen Offset `at` ab dem Start der Aufgabe und dauert `length`. Geben Sie ein nicht negatives `at` und ein positives `length` an. Halten Sie die Einträge sortiert und überlappungsfrei. Aneinandergrenzende Pausen sind erlaubt. Ein Provider kann seine Einträge mit `by: "leveling"` kennzeichnen. Verwenden Sie `[]`, um Pausen zu löschen. |

Beide Felder verwenden verstrichene Zeit in der [duration_unit](api/config/duration_unit.md) des Diagramms. Ein Tag entspricht 24 verstrichenen Stunden, einschließlich arbeitsfreier Zeit. Beispielsweise bedeutet `{ at: 2, length: 1 }` bei einem in Tagen konfigurierten Diagramm eine eintägige Pause, die zwei verstrichene Tage nach dem Start der Aufgabe beginnt.

Beim Laden von Daten akzeptiert Gantt für die Verzögerung eine numerische Zeichenfolge und für Pausen ein JSON-kodiertes Array. Verwenden Sie Zahlen und Arrays, wenn Sie Aufgaben über die API aktualisieren. Um vorhandene Aufgaben anhand eines externen Ausgleichsergebnisses zu aktualisieren, übergeben Sie die tatsächlichen Termine als `Date`-Objekte und rufen Sie für jede Aufgabe [updateTask](api/method/updatetask.md) auf.

~~~js
gantt.batchUpdate(() => {
    for (const result of leveledTasks) {
        const task = gantt.getTask(result.id);
        task.start_date = result.start_date;
        task.end_date = result.end_date;
        task.leveling_delay = result.leveling_delay;
        task.pauses = result.pauses;
        gantt.updateTask(task.id);
    }
});
~~~

Der integrierte Scheduler verwendet die Verzögerung, um den Start einer Aufgabe bei der Vorwärtsplanung nach hinten oder ihr Ende bei der Rückwärtsplanung nach vorne zu verschieben. Constraints können die Verschiebung begrenzen. Löschen Sie vorhandene Anpassungen oder gleichen Sie erneut aus, wenn Sie die Planungsrichtung ändern. Das manuelle Ändern des führenden Termins löscht die Verzögerung über den Bearbeitungsablauf der automatischen Terminplanung. Das Ändern nur der nachfolgenden Kante behält die Verzögerung bei. Beim Verschieben der Aufgabe werden ihre Pausen mitverschoben.

### Die Verzögerung in der Timeline anzeigen {#show-delay-in-timeline}

:::info
Diese Funktionalität ist nur in der PRO-Edition verfügbar.
:::

Aktivieren Sie die Konfiguration [leveling_delays](api/config/leveling_delays.md), um die Verzögerung in der Timeline anzuzeigen. Gantt zeichnet neben jeder Aufgabe mit einem `leveling_delay` einen schraffierten Bereich. Bei der Vorwärtsplanung liegt der Bereich vor dem Balken. Bei der Rückwärtsplanung liegt er hinter dem Balken. Setzen Sie die Konfiguration vor `gantt.init()`.

~~~js
gantt.config.leveling_delays = true;
gantt.templates.leveling_delay_text = function(task, delay, unit) {
    return "delay " + delay + " d";
};
gantt.init("gantt_here");
~~~

Das Template [leveling_delay_text](api/template/leveling_delay_text.md) legt die Beschriftung und den Tooltip des Bereichs fest. Der Standardtext ist die Verzögerung mit einem kurzen Einheitennamen, zum Beispiel "+2d".

Der Bereich hat die CSS-Klasse `gantt_leveling_delay` sowie `gantt_leveling_delay_forward` oder `gantt_leveling_delay_backward`. Um seine Farbe zu ändern, setzen Sie die Variable `--dhx-gantt-leveling-delay-color`. Standardmäßig ist dies die Farbe des Aufgabenbalkens.

~~~css
:root {
    --dhx-gantt-leveling-delay-color: #7a7a7a;
}
~~~

### Die Verzögerung im Aufgabenformular bearbeiten {#edit-delay-in-task-form}

Fügen Sie der Lightbox einen Abschnitt `stepper` hinzu, um `leveling_delay` im Aufgabenformular zu bearbeiten. Das Beispiel `samples/11_resources/16_leveling_delay.html` verwendet diese Konfiguration:

~~~js
gantt.config.lightbox.sections = [
    { name: "description", height: 70, map_to: "text", type: "textarea", focus: true },
    { name: "leveling_delay", label: "Leveling delay, days", type: "stepper",
        map_to: "leveling_delay", min: 0, step: 1 },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

Wird das Formular mit einem leeren Feld gespeichert, wird die Verzögerung gelöscht. `step: 1` rastet einen bearbeiteten Wert auf ganze Einheiten ein. Eine gespeicherte gebrochene Verzögerung bleibt unverändert, wenn der Benutzer das Feld nicht bearbeitet.

Bei aktivierter automatischer Terminplanung plant das Speichern des Aufgabenformulars, das nur `leveling_delay` ändert, die Aufgabe neu. Dasselbe gilt für eine Änderung innerhalb von `gantt.ext.autoScheduling.asUserEdit()`. Beide folgen den Regeln einer interaktiven Bearbeitung unter den vorhandenen Constraints. Eine längere Verzögerung verschiebt die Aufgabe weiter von dem Termin weg, den ihre Abhängigkeiten vorgeben. Eine kürzere oder gelöschte Verzögerung verschiebt die Aufgabe nur so weit zurück, wie es eine interaktive Bearbeitung erlaubt. Eine Aufgabe ohne Vorgänger behält ihren Start.

Das gespeicherte Constraint der Aufgabe bleibt erhalten, sowohl im Constraint-Modus als auch im Modus mit bevorzugtem Termin. Eine Abhilfe, die zur Lösung eines [Constraint-Konflikts](guides/auto-scheduling.md#resolving-constraint-conflicts) gewählt wird, kann Constraints dennoch ändern. Das Abbrechen des Konflikts stellt die ursprüngliche Verzögerung wieder her oder entfernt `leveling_delay`, wenn die Aufgabe es nicht hatte. Mit dem [Undo](guides/undo-ext.md)-Plugin stellt ein Rückgängig-Schritt die Verzögerung und die Termine vor dem Speichern wieder her.

:::note
Ein einfaches `gantt.updateTask()`, das `leveling_delay` ändert, plant die Aufgabe nicht neu. Ein Inline-Editor, der `leveling_delay` zugeordnet ist, plant sie ebenfalls nicht neu. Rufen Sie anschließend [gantt.autoSchedule()](api/method/autoschedule.md) auf oder führen Sie die Änderung innerhalb von [asUserEdit()](api/other/autoscheduling-ext.md) aus.
:::

## Eine Aufgabe mit Pausen planen

Pausen wirken sich auf regulär geplante Aufgaben aus, wenn `duration_unit` `"minute"`, `"hour"` oder `"day"` ist und `duration_step` 1 beträgt. Gantt ordnet die Arbeit in die Arbeitszeit außerhalb der Pausen ein. Eine Pause, die vollständig in arbeitsfreier Zeit liegt oder nach Abschluss der Arbeit der Aufgabe, verlängert die Aufgabe nicht.

Mit einem Startdatum und einer Dauer leitet Gantt das Enddatum einschließlich der Unterbrechung ab. Bei Angabe beider Termine verwendet Gantt diese, um die Arbeitsdauer zu ermitteln. Geben Sie für pausierte Aufgaben das Startdatum an, da die Rückwärtsberechnung ausgehend von einem Enddatum und einer Dauer Pausen nicht berücksichtigt.

~~~js
gantt.config.work_time = true;
gantt.config.duration_unit = "day";
gantt.config.duration_step = 1;
gantt.init("gantt_here");

gantt.parse({
    tasks: [{
        id: 1,
        text: "Review",
        start_date: new Date(2027, 3, 5),
        duration: 5,
        pauses: [{ at: 2, length: 1 }]
    }]
});

const task = gantt.getTask(1);
const work = gantt.calculateDuration(task);
const span = gantt.getTaskCalendar(task).calculateDuration({
    start_date: task.start_date,
    end_date: task.end_date
});
~~~

Mit dem Standard-Arbeitskalender pausiert die Aufgabe am Mittwoch und hat fünf Tage Arbeit über sechs Arbeitstage. Übergeben Sie die Aufgabe an [calculateDuration](api/method/calculateduration.md) oder [calculateEndDate](api/method/calculateenddate.md) für Berechnungen, die ihre Pausen berücksichtigen. Rufen Sie den Kalender direkt auf, um die Arbeitsspanne einschließlich der geplanten Arbeitszeit während einer Pause zu messen.

Eine pausierte Aufgabe bleibt ein einzelner Aufgabendatensatz. Gantt zeichnet Lücken zwischen ihren Arbeitssegmenten und platziert die Beschriftung auf dem breitesten Segment. Um einzeln datierte untergeordnete Aufgaben in derselben Zeile abzubilden, verwenden Sie [geteilte Aufgaben](guides/split-tasks.md). Der Standardbalken einer pausierten Aufgabe hat keinen Fortschrittsindikator. Um einen Pauseneintrag zu ändern, aktualisieren Sie die Aufgabendaten.

## Zuweisungen und Ressourcenauslastung {#assignments-and-resource-load}

Die `delay` und die feste `duration` einer Zuweisung zählen die Arbeit der Aufgabe ab ihrem Start. Gantt überspringt beim Zählen die Pausen, sodass Zuweisungen später beginnen oder enden können. Eine Zelle des Ressourcenhistogramms, die vollständig in eine Pause fällt, zählt die Aufgabe nicht. Eine Zelle mit geplanter Arbeit außerhalb der Pause kann die Zuweisung dennoch zählen.

Aufwandsgesteuerte Berechnungen unterstützen keine pausierten Aufgaben. Der PDF- und PNG-Exportdienst kann statt der pausierten Segmente einen einzelnen Balken darstellen. Der Import und Export von MS Project erhält keine Pauseneinträge.

## Weitere Anleitungen

- [PlanningEngine mit Gantt verwenden](guides/planning-engine.md)
- [Ressourcenmanagement](guides/resource-management.md)
- [Aufwandsgesteuerte Aufgaben](guides/effort-driven-tasks.md)
