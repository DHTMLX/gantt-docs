---
sidebar_label: isSummaryTask
title: isSummaryTask-Methode
description: "prüft, ob die angegebene Aufgabe eine Summenaufgabe ist"
---

# isSummaryTask

:::info
Die Methode funktioniert nur in der PRO-Version, da die Möglichkeit, den Typ einer Aufgabe festzulegen, in dieser Version nur verfügbar ist. Andernfalls gibt die Methode false zurück.
:::

### Beschreibung {#description}

@short: Prüft, ob die angegebene Aufgabe eine Summenaufgabe ist

@signature: isSummaryTask: (task: Task) =\> boolean

### Parameter {#parameters}

- `task` - (erforderlich) *Task* - das Objekt einer Aufgabe

### Returns {#returns}
- ` mode` - (boolean) - <i>true</i>, wenn die Aufgabe eine Summenaufgabe ist, andernfalls <i>false</i>

### Example {#example}

~~~jsx
const task = gantt.getTask(10);
gantt.isSummaryTask(task); // ->false
~~~

### Related Guides {#related-guides}
- [Aufgabentypen](guides/task-types.md)
