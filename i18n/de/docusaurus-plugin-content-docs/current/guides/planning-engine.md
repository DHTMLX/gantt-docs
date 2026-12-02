---
sidebar_label: PlanningEngine
title: "PlanningEngine mit Gantt verwenden"
description: "Wählen Sie eine Terminplanungs-Engine und verwenden Sie PlanningEngine für Ressourcenausgleich, Bewertung und Personalplanung."
---

# PlanningEngine mit Gantt verwenden

:::info
Die Engine-Auswahl erfordert das Gantt PRO Plugin `auto_scheduling`. Der PlanningEngine-Adapter erfordert ein Bundle, das [Gantt.createPlanningEngine](api/other/gantt.md#createplanningengine) bereitstellt.
:::

In Version 10.1 verwendet Gantt standardmäßig die integrierte Engine v2. Um die Terminplanung um Ressourcenausgleich, Kandidatenbewertung und Personalplanung zu erweitern, konfigurieren Sie Ihr Diagramm für die Verwendung von DHTMLX PlanningEngine.

PlanningEngine ist ein separates Produkt. Informationen zur Installation und API finden Sie in der [PlanningEngine-Dokumentation](https://docs.dhtmlx.com/planning-engine/).

## Provider auswählen {#select-a-provider}

Laden und initialisieren Sie ein kompatibles separates PlanningEngine-Modul, bevor Sie das Diagramm erstellen. Es muss den Konstruktor `Project` bereitstellen, den [Gantt.createPlanningEngine](api/other/gantt.md#createplanningengine) akzeptiert. Registrieren Sie den Provider, aktivieren Sie die automatische Terminplanung und wählen Sie seinen Namen in der Konfiguration des Diagramms vor der Initialisierung aus.

~~~js
Gantt.registerSchedulingEngine(
    "plen",
    () => Gantt.createPlanningEngine(planningEngineModule)
);

gantt.plugins({ auto_scheduling: true });
gantt.config.auto_scheduling = { enabled: true, engine: "plen" };
gantt.init("gantt_here");
~~~


Die Registrierung ist global. Jedes Diagramm verwendet seine eigene Provider-Instanz. Gantt erstellt die Instanz bei der ersten Verwendung und gibt sie frei, wenn sie ersetzt wird oder das Diagramm zerstört wird. Eine erneute Registrierung eines Namens wirkt sich auf spätere Provider-Instanzen aus. Der integrierte Name `"v2"` ist reserviert. Ein nicht registrierter Name oder ein inkompatibler Provider löst bei der ersten Verwendung einen Fehler aus.

## Woher die Planungsdaten stammen {#scheduling-data}

PlanningEngine plant die in das Diagramm geladenen Daten. Sie übergeben weder dem Provider noch den Methoden von [ext.autoScheduling](api/other/autoscheduling-ext.md) Projektdaten.

- Laden Sie Aufgaben, Abhängigkeiten, Ressourcen und Zuweisungen im üblichen [Datenformat](guides/loading.md) mit [gantt.parse()](api/method/parse.md) oder [gantt.load()](api/method/load.md) in Gantt.
- Jeder Aufruf liest das Diagramm in seinem aktuellen Zustand: Aufgaben, Abhängigkeiten, Kalender und Terminplanungseinstellungen. Aufrufe, die Ressourcen verwenden, lesen zusätzlich die Ressourcen und Zuweisungen des Diagramms. Spätere Änderungen und erneutes Laden werden vom nächsten Aufruf ohne zusätzlichen Schritt berücksichtigt.
- Die Methoden akzeptieren Optionen und, wo unterstützt, ein [Änderungsset](api/other/autoscheduling-ext.md#scheduling-changes). Ein Änderungsset fügt Aufgaben, Abhängigkeiten und Zuweisungen relativ zum Diagramm hinzu, aktualisiert oder entfernt sie. Verwenden Sie es, um eine vorgeschlagene Änderung zu planen, ohne sie zu laden.
- `preview()`, `analyze()`, `evaluate()`, `slots()` und `suggestAssignments()` schreiben nichts. `solve()`, `level()` und `apply()` schreiben in das Diagramm.

~~~js
gantt.parse({
    tasks: [
        { id: 1, text: "Design", start_date: new Date(2027, 3, 5), duration: 2,
            owner_id: [{ resource_id: 10, value: 8 }] },
        { id: 2, text: "Review", start_date: new Date(2027, 3, 7), duration: 1 }
    ],
    links: [{ id: 1, source: 1, target: 2, type: "0" }],
    resources: [{ id: 10, text: "Maya", capacity: 8 }]
});

const scheduling = gantt.ext.autoScheduling;
const changes = {
    tasks: { add: [{ id: 3, text: "QA", start_date: new Date(2027, 3, 8), duration: 1 }] },
    links: { add: [{ source: 2, target: 3 }] }
};

// The chart plus the new task, scheduled. Nothing is written.
const proposal = scheduling.preview(changes);

// Write the task and link, then schedule the chart.
scheduling.apply(changes, { solve: true });
~~~

Wenn die automatische Terminplanung aktiviert ist, plant Gantt die Daten beim Parsen. Siehe [schedule_on_parse](api/config/auto_scheduling.md#schedule_on_parse). Ein Ergebnis von `preview()` zeigt die Termine, die das Änderungsset erzeugen würde. Nur `apply()` fügt die Aufgabe und die Abhängigkeit dem Diagramm hinzu. Ein Aufruf von `solve()` ohne Änderungen plant das Diagramm wie geladen und würde daher Aufgabe 3 nicht enthalten.

### Daten planen, die nicht im Diagramm enthalten sind {#separate-dataset}

Um einen Datensatz zu planen, ohne ihn Ihrem Diagramm hinzuzufügen, laden Sie ihn in eine separate Gantt-Instanz. Verwenden Sie dies zum Beispiel für ein Szenario von Ihrem Server oder für ein Projekt, das Sie importieren möchten. Ohne `container` initialisiert [Gantt.getGanttInstance()](guides/multiple-gantts.md) die Instanz, ohne sie zu rendern. Geben Sie ihr dasselbe Plugin, denselben Provider, dieselbe Arbeitszeit, dieselben Kalender und dieselbe Dauereinheit wie Ihrem Diagramm. Rufen Sie anschließend die Planungsmethoden für diese Instanz auf, lesen Sie das Ergebnis mit [serialize()](api/method/serialize.md) und geben Sie die Instanz mit [destructor()](api/method/destructor.md) frei.

~~~js
function levelDataset(dataset, datasetCalendars) {
    const scratch = Gantt.getGanttInstance({
        plugins: { auto_scheduling: true },
        config: {
            work_time: gantt.config.work_time,
            duration_unit: gantt.config.duration_unit,
            auto_scheduling: { enabled: true, engine: "plen" }
        },
        calendars: datasetCalendars // the calendars that the dataset uses
    });

    try {
        scratch.parse(dataset);
        const result = scratch.ext.autoScheduling.level({ allowSplits: false });
        return { result, data: scratch.serialize() };
    } finally {
        scratch.destructor();
    }
}
~~~

Aufrufe an der separaten Instanz lesen und schreiben nur diese Instanz. Ihr Diagramm und dessen Data Processor bleiben unberührt. Die Instanz erhält ihre eigene Provider-Instanz, die Gantt zusammen mit ihr freigibt.

## Funktionen

| Funktion | Integriert | PlanningEngine-Adapter |
| --- | --- | --- |
| Terminplanung | Ja | Ja |
| Vorschauen | Ja | Ja |
| Puffer (Slack) | Ja | Ja |
| Kritischer Pfad | Ja | Ja |
| Ressourcenausgleich, Auslastungsprofile und Überlastungsberichte | Nein | Ja |
| Kandidatenbewertung | Nein | Ja |
| Skill-Abgleich und Zuweisungsvorschläge | Nein | Ja |

Ein Aufruf, der eine nicht unterstützte Funktion erfordert, löst einen Fehler aus. PlanningEngine lehnt zudem nicht unterstützte Diagrammeinstellungen ab, darunter Dauereinheiten Woche, Monat oder Jahr, einen Dauerschritt ungleich 1, variierende Arbeitszeiten pro Wochentag in Kalendern sowie Termine mit Sekunden. Für Ressourcenoperationen gelten zusätzliche Einschränkungen bei Zuweisungen und Kapazität. Der Ressourcenausgleich unterstützt nur die Vorwärtsplanung.

Die ausgewählte Engine liefert Puffer, kritischen Pfad und Zyklusanalyse. Der ältere [getSlack](api/method/getslack.md)-Aufruf mit zwei Aufgaben verwendet weiterhin die eigene Berechnung von Gantt. Die Ergebnisse können sich zwischen Providern unterscheiden. Wenn der PlanningEngine-Adapter einen Abhängigkeitszyklus erkennt, sind die Analysen von Puffer und kritischem Pfad für das Diagramm nicht verfügbar. Der Adapter lässt bei Constraint-Konflikten die Abhängigkeits-IDs weg, sodass der Konfliktdialog in diesem Fall nicht anbieten kann, eine Abhängigkeit zu deaktivieren.

## Ressourcenplanung {#resource-scheduling}

Verwenden Sie [ext.autoScheduling](api/other/autoscheduling-ext.md), um die Ressourcenauslastung zu prüfen oder auszugleichen. Laden Sie zuerst Aufgaben, Ressourcen und deren Zuweisungen. Lassen Sie
[process_resource_assignments](api/config/process_resource_assignments.md) aktiviert, damit
Ressourcenoperationen den Zuweisungsspeicher lesen können, auch wenn Sie nur eine Änderung in der Vorschau anzeigen.

PlanningEngine prüft die vorhandenen Daten, wenn es das Ressourcenmodell liest. Zuweisungen müssen den Modus
`"default"` oder `"fixedDuration"` verwenden. Aufrufe können fehlschlagen, wenn eine vorhandene Zuweisung
`"fixedDates"` verwendet, selbst wenn der Aufruf diese Zuweisung unverändert lässt. Ressourcenkapazität,
Zuweisungswert, Verzögerung und feste Dauer müssen, sofern angegeben, endliche, nicht negative Zahlen sein.

~~~js
const scheduling = gantt.ext.autoScheduling;
const proposal = scheduling.preview(null, {
    level: { allowSplits: false },
    overallocations: true
});

const result = scheduling.level({ allowSplits: false });
~~~

`preview()` gibt das vorgeschlagene Ergebnis zurück, ohne das Diagramm zu ändern. `level()` schreibt die neuen Termine, Verzögerungen und Pausen unter Verwendung der Planungsereignisse von Gantt und gruppiert die Änderungen, wenn das Undo-Plugin aktiviert ist. Es gibt die verbleibenden `overallocations` und die Anzahl der Ausgleichsdurchläufe in `rounds` zurück. Weitere Informationen zum Speichern des Ergebnisses finden Sie unter [Ressourcenausgleich und pausierte Aufgaben](guides/resource-leveling.md).

| Ausgleichsoption | Bedeutung |
| --- | --- |
| `scope` | Beschränkt den Ausgleich auf ausgewählte `resources`, `tasks` oder überbuchte Zeiträume zwischen `from` und `to`. Die Daten wählen die zu behebenden Überlastungen aus. Eine Aufgabe kann sich außerhalb dieses Zeitraums verschieben. |
| `basis` | Verwendet Intervalle (Buckets) von `"hour"` oder `"day"`. Der Standardwert wird aus der Dauereinheit des Diagramms abgeleitet. |
| `order` | Legt mit `"id"`, `"priority"` oder der Standardreihenfolge `"standard"` fest, welche Aufgaben weichen. Die Standardreihenfolge berücksichtigt Nachfolger, Puffer, Startdatum und danach die Priorität. |
| `withinSlackOnly` | Auf `true` setzen, um das Projektende beizubehalten. Der Standardwert ist `false`. |
| `clearFirst` | Auf `false` setzen, um von den vorhandenen Verzögerungen und Pausen auszugehen. Standardmäßig löscht Gantt sie für verschiebbare Aufgaben im Geltungsbereich vor dem Ausgleich. |
| `allowSplits` | Auf `false` setzen, um ganze Aufgaben zu verzögern. Der Standardwert ist `true` und erlaubt Pausen innerhalb von Aufgaben. |
| `step` | Mit `"skip"` wird ein überbuchtes Intervall auf einmal übersprungen. Der Standardwert `"minimal"` verwendet den kleinsten Schritt. |

Verwenden Sie `overallocations: true` mit `solve()`, `analyze()` oder `preview()`, um überbuchte Zeiträume zu melden. Jedes Ergebnis nennt eine Ressource und ihre `windows` mit Terminen, Kapazität, Spitzenwert, gesamter Überlastung und betroffenen Aufgaben. Der Ausgleich kann außerdem melden, warum eine Überlastung bestehen bleibt.

Fügen Sie `profile: { from, to, resources?, basis?, tasks? }` zu `preview()` hinzu, um Auslastung und Kapazität für jedes Intervall zurückzugeben, dessen Beginn in `[from, to)` liegt. Das optionale Feld `tasks` ist standardmäßig `"none"`. Verwenden Sie `"overallocated"` oder `"all"`, um die beteiligten Aufgaben einzuschließen. Auslastung und Kapazität verwenden dieselbe Einheit wie die Zuweisungswerte.

Zuweisungsänderungen unterstützen `value` (Standard 8), `mode` (`"default"` oder `"fixedDuration"`), `delay` (Arbeitszeit ab Aufgabenbeginn, Standard 0) und `duration` (erforderlich für `"fixedDuration"`). Die erforderlichen IDs finden Sie in der [Referenz zum Änderungsset](api/other/autoscheduling-ext.md#scheduling-changes).

## Alternative Pläne vergleichen

Übergeben Sie ein Array von Kandidaten der Form `{ id, changes }` an `evaluate()`. Jeder Kandidat wird unabhängig vom aktuellen Diagramm verglichen. Setzen Sie `level: true` oder übergeben Sie Ausgleichsoptionen, um auch die ausgeglichenen Alternativen zu vergleichen. Verwenden Sie `focus`, um Kennzahlen für bestimmte Aufgaben-IDs einzuschließen. Beim Ausgleich vergleicht `clearFirst: true` die Kandidaten ausgehend von einer Basis ohne die vorhandenen Verzögerungen und Pausen verschiebbarer Aufgaben.

~~~js
const comparison = gantt.ext.autoScheduling.evaluate([
    { id: "extend-review", changes: { tasks: { update: [{ id: 5, duration: 4 }] } } },
    { id: "delay-handoff", changes: { links: { update: [{ id: 7, lag: 1 }] } } }
], { level: true, focus: [5] });
~~~

Das Ergebnis enthält `baseline`-Kennzahlen und ein Array `candidates` in der Eingabereihenfolge. Ein Kandidat kann statt Kennzahlen einen `error` zurückgeben. Vergleichen Sie Endtermine, Überlastungen, Konflikte und Zyklen im Ergebnis `scheduled` oder `leveled` jedes Kandidaten. Ein niedrigerer `cost` steht für eine bessere Bewertung durch diesen Provider.

## Ressourcenzuweisungen vorschlagen

Verwenden Sie `slots(pool, requirements)`, um geeignete Mitarbeiter und vorhandene Zuweisungen zu ermitteln, und anschließend `suggestAssignments(slots, options?)`, um ein Änderungsset für die Personalplanung vorzuschlagen. Der Pool hat ein Array `workers`. Jeder Mitarbeiter hat eine Diagramm-ID `resource` und optionale `skills` mit `id` und `value`. Jede Anforderung hat eine stabile `id`, eine Aufgaben-ID `task` und Bedingungen `matches`. Eine Bedingung hat eine Skill-ID `skill`, einen optionalen `value` (Standard 1) und eine optionale `op` (standardmäßig `"at_least"`, außerdem `"no_more"` oder `"equal"`). Eine Anforderung kann zudem `count` (Standard 1), `units` (Standard 8) und IDs vorhandener Zuweisungen in `assignments` festlegen.

~~~js
const scheduling = gantt.ext.autoScheduling;
const slots = scheduling.slots({
    workers: [
        { resource: 2, skills: [{ id: "review", value: 2 }] },
        { resource: 3, skills: [{ id: "review", value: 1 }] }
    ]
}, [
    { id: "design-review", task: 5, matches: [{ skill: "review" }] }
]);

const proposal = scheduling.suggestAssignments(slots);
const preview = scheduling.preview(proposal.changes);
~~~

Standardmäßig füllt der Vorschlag leere Slots. Setzen Sie `targets` so, dass es `"broken"` enthält, um ungeeignete Zuweisungen zu ersetzen, oder `"valid"`, um Änderungen an geeigneten Zuweisungen zu berücksichtigen. Verwenden Sie `fixed`, um ausgewählte Zuweisungs-IDs zu schützen, `passes`, um die Optimierungsdurchläufe zu steuern, und `newResourcePenalty`, um das Hinzuziehen neuer Personen zu berücksichtigen. Mit `level` bewertet der Provider jeden vorgeschlagenen Schritt nach dem Ausgleich. `clearFirst` zusammen mit `level` nimmt außerdem das Entfernen früherer Verzögerungen und Pausen verschiebbarer Aufgaben in das zurückgegebene Änderungsset auf.

Prüfen Sie `steps`, `unfilled`, `invalid` sowie die Kennzahlen `baseline` und `proposed`, bevor Sie das Änderungsset schreiben. Wenden Sie einen akzeptierten Vorschlag mit `scheduling.apply(proposal.changes)` an. Fügen Sie `{ level: true }` hinzu, wenn die Anwendung auch einen ausgeglichenen Zeitplan schreiben soll.

## Beispiele {#samples}

Die Commercial-, Enterprise- und Ultimate-Pakete enthalten acht PlanningEngine-Beispiele im Ordner `samples/19_planning_engine`. [PlanningEngine-Beispiele online öffnen](https://docs.dhtmlx.com/gantt/samples/?sample=%2719_planning_engine/01_auto_scheduling_preview.html%27&amp;filter=%27%27).
