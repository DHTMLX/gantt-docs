---
sidebar_label: "Aufwandsgesteuerte Aufgaben"
title: "Aufwandsgesteuerte Aufgaben"
description: "Steuern Sie, wie sich Aufwand, Dauer und Ressourcenzuweisungen einer Aufgabe ändern, wenn Sie einen Terminplan bearbeiten."
---

# Aufwandsgesteuerte Aufgaben

Mit der aufwandsgesteuerten Terminplanung steuern Sie, wie Gantt den Aufwand (Work), die Arbeitsdauer und die Ressourcenauslastung einer Aufgabe anpasst, wenn Sie einen dieser Werte bearbeiten. Der folgende Ablauf verwendet die [Ressourcenzuweisungen](guides/resource-management.md#assigningresources) von Gantt PRO.

## Aufwandsberechnungen aktivieren

Setzen Sie [effort.enabled](api/config/effort.md), bevor Sie Gantt initialisieren, und geben Sie Zuweisungswerte für die Aufgaben an. Der `value` jeder Zuweisung ist die Auslastung pro vollem Arbeitstag in der konfigurierten Arbeitseinheit. Bei den Standardwerten entspricht 8 einer vollen und 4 einer halben Auslastung.

Gantt berechnet den Aufwand als Arbeitsspanne der Aufgabe multipliziert mit dem Gesamtwert der Zuweisungen, geteilt durch `hours_per_day`. Die Arbeitsspanne und der Aufwand werden in `effort.work_unit` gemessen. Die `duration` der Aufgabe behält ihre eigene [Dauereinheit](api/config/duration_unit.md).

~~~js
gantt.config.work_time = true;
gantt.config.effort = {
    enabled: true,
    mode: "fixed_work",
    effort_driven: false,
    work_unit: "hour",
    hours_per_day: 8
};

gantt.init("gantt_here");
gantt.parse({
    resources: [{ id: 2, text: "Maya" }, { id: 3, text: "Noah" }],
    tasks: [{
        id: 1,
        text: "Prepare design",
        start_date: new Date(2027, 3, 5),
        duration: 5,
        owner_id: [{ resource_id: 2, value: 8 }]
    }]
});

const task = gantt.getTask(1);
task.owner_id = [
    { resource_id: 2, value: 8 },
    { resource_id: 3, value: 8 }
];
gantt.updateTask(1);
const work = gantt.getTaskWork(1);
~~~

Beim Standard-Arbeitskalender verkürzt eine zweite volle Zuweisung die Arbeitsspanne von 40 auf 20 Arbeitsstunden, und der Aufwand bleibt bei 40 Stunden. Wenn Sie eine andere [resource_property](api/config/resource_property.md) festlegen, verwenden Sie diese Eigenschaft anstelle von `owner_id`.

## Planungsmodus auswählen

Verwenden Sie `task.scheduling_mode` oder den konfigurierten Standardmodus. Bei Fixed duration (feste Dauer) berechnet eine Änderung der Zuweisungsauslastung den Aufwand neu. Bei Fixed units (feste Einheiten) oder Fixed work (fester Aufwand) berechnet sie die Dauer neu. Ändert sich die Anzahl der Zuweisungen, spielt zusätzlich das Flag `effort_driven` der Aufgabe eine Rolle.

| Änderung | Fixed duration | Fixed units | Fixed work |
| --- | --- | --- | --- |
| Dauer ändert sich | Aufwand neu berechnen | Aufwand neu berechnen | Auslastung neu verteilen |
| Aufwand ändert sich | Auslastung neu verteilen | Dauer neu berechnen | Dauer neu berechnen |
| Vorhandene Auslastung ändert sich | Aufwand neu berechnen | Dauer neu berechnen | Dauer neu berechnen |
| Zuweisung hinzufügen oder entfernen, `effort_driven: false` | Aufwand neu berechnen | Aufwand neu berechnen | Dauer neu berechnen |
| Zuweisung hinzufügen oder entfernen, `effort_driven: true` | Auslastung neu verteilen | Dauer neu berechnen | Dauer neu berechnen |

Die Auslastung wird proportional neu verteilt, oder gleichmäßig, wenn alle aktuellen Auslastungswerte null sind. Gantt behält das Startdatum bei, wenn es eine neue Dauer ableitet. Rundung und die Mindestdauer können den resultierenden Aufwand beeinflussen. Bei einer Gesamtauslastung von null kann Gantt aus dem Aufwand keine Dauer ableiten.

Für Aufgaben ohne `scheduling_mode` oder `effort_driven` verwendet Gantt die konfigurierten Standardwerte. Ein angegebener `work`-Wert einer Blattaufgabe bleibt beim Laden erhalten. Wird kein Aufwand angegeben, leitet Gantt ihn aus der Arbeitsspanne und den Zuweisungen der Aufgabe ab. Der Aufwand von Sammelvorgängen wird aus dem Aufwand der untergeordneten Aufgaben berechnet. Mit [getTaskWork](api/method/gettaskwork.md) lesen Sie ihn aus.

Aufwandsberechnungen gelten auch für Änderungen an Zuweisungen, die über das erweiterte Aufgabenformular oder über Aufgabenaktualisierungen innerhalb von [batchUpdate](api/method/batchupdate.md) übermittelt werden. [Pausierte Aufgaben](guides/resource-leveling.md) werden nicht unterstützt.

## Aufwandsfelder bearbeiten {#editing-effort-fields}

Fügen Sie mit [task_work](api/template/task_work.md) eine Work-Spalte hinzu. Verwenden Sie für gewöhnliche Aufgaben einen Zahleneditor und zeigen Sie in Sammelzeilen den aggregierten Aufwand an. Um den Modus der Aufgabe zu bearbeiten, ordnen Sie einen Select-Editor `scheduling_mode` zu und geben die Moduswerte als Optionen an. Verwenden Sie in der klassischen Lightbox ein Feld mit Zuordnung zu `work`, ein Select mit Zuordnung zu `scheduling_mode` und eine Checkbox mit Zuordnung zu `effort_driven`.

~~~js
const labels = gantt.locale.labels;
const modes = [
    { key: "fixed_duration", label: labels.fixed_duration },
    { key: "fixed_units", label: labels.fixed_units },
    { key: "fixed_work", label: labels.fixed_work }
];

gantt.config.columns = [
    { name: "text", tree: true, width: "*" },
    {
        name: "work",
        label: labels.column_work,
        template: task => gantt.templates.task_work(task),
        editor: { type: "number", map_to: "work" }
    },
    {
        name: "scheduling_mode",
        label: labels.section_scheduling_mode,
        template: task => task.scheduling_mode ? labels[task.scheduling_mode] : "",
        editor: { type: "select", map_to: "scheduling_mode", options: modes }
    }
];

gantt.ext.inlineEditors.attachEvent("onBeforeEditStart", ({ id, columnName }) => {
    return columnName !== "work" || !gantt.isSummaryTask(gantt.getTask(id));
});
~~~

Für benutzerdefinierte Lokalisierungen setzen Sie `column_work`, `section_work`, `section_scheduling_mode`, `fixed_duration`, `fixed_units` und `fixed_work`. Die Beschriftung einer benutzerdefinierten Effort-driven-Checkbox geben Sie in der Feldkonfiguration oder in der Lokalisierung Ihrer Anwendung an.

## Framework-Integrationen

- Der [useEffortDriven-Hook von React](integrations/react/hooks.md#useeffortdriven) liest und aktualisiert Aufwandsfelder über die Wrapper-Ref.
- Das [useEffortDriven-Composable von Vue](integrations/vue/overview.md#effort-driven-tasks) stellt dieselben Hilfsmethoden als berechneten Wert bereit.
- [Angular](integrations/angular/overview.md#effort-driven-tasks) verwendet die Gantt-Instanz, die über das `ready`-Ereignis bereitgestellt wird.
