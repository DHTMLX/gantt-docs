---
sidebar_label: getGanttInstance
title: getGanttInstance
description: "a factory object that can be used to create new instances of dhtmlxGantt chart"
---

# getGanttInstance

:::info
Diese Funktionalität ist in der Gantt PRO-Version unter kommerziellen Lizenzen (seit dem 6. Oktober 2021), Enterprise- und Ultimate-Lizenzen verfügbar.
:::

### Description

@short: A factory object that can be used to create new instances of dhtmlxGantt chart

@signature: Gantt: object

### Example

~~~jsx
// kann als globales Objekt verwendet werden
const myGantt = Gantt.getGanttInstance();

// oder importiert aus `dhtmlxgantt.js` als Modul
import { Gantt } from 'dhtmlx-gantt';
...
const myGantt = Gantt.getGanttInstance();
~~~

## Methoden

- **getGanttInstance(ganttConfig)** - erstellt eine neue Instanz von dhtmlxGantt. Folgender Parameter wird verwendet:
    - **ganttConfig** - (*object*) optional, ein [Konfigurationsobjekt](guides/multiple-gantts.md#gantt-instance-configuration) für eine neue Gantt-Instanz

Beispiel:

~~~js
const myGantt = Gantt.getGanttInstance();
~~~

Wenn eine Instanz nicht mehr benötigt wird, kann sie mit der `destructor()`-Methode der Instanz zerstört werden, zum Beispiel:

~~~js
const myGantt = Gantt.getGanttInstance();
...
myGantt.destructor();
~~~

### registerSchedulingEngine {#registerschedulingengine}

`Gantt.registerSchedulingEngine(name: string, createEngine: () => SchedulingEngine): void` registriert einen benannten Scheduling-Provider. Die Factory muss für jedes Diagramm einen neuen Provider zurückgeben. Der integrierte Name `"v2"` ist reserviert. Wird ein anderer Name erneut registriert, aktualisiert dies die Factory, die für spätere Engine-Instanzen verwendet wird.

Legen Sie [auto_scheduling.engine](api/config/auto_scheduling.md#engine) fest, um die registrierte Engine für ein Diagramm auszuwählen, das das PRO-Plugin für die automatische Planung verwendet.

### createPlanningEngine {#createplanningengine}

`Gantt.createPlanningEngine(plen: PlanningEngineModule): SchedulingEngine` erstellt einen Gantt-Adapter für ein separat geladenes, initialisiertes PlanningEngine-Modul. Das Modul muss einen kompatiblen `Project`-Konstruktor bereitstellen, der eine optionale Einstellung `{ dates?: "string" | "date" }` akzeptiert.

Verwenden Sie diese Methode in der Factory-Funktion, die Sie an `registerSchedulingEngine()` übergeben. Sie ist in PRO-Browser- und Node.js-Bundles verfügbar, die den Adapter bereitstellen. Ein Beispiel finden Sie unter [Using PlanningEngine with Gantt](guides/planning-engine.md).

Beide Methoden zur Einbindung von Scheduling-Providern wurden in v10.1 hinzugefügt.
