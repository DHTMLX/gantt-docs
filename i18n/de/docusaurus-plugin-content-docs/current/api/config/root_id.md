---
sidebar_label: root_id
title: root_id Konfiguration
description: "legt die ID des virtuellen Wurzelelements fest"
---

# root_id

### Description

@short: Legt die ID des virtuellen Wurzelelements fest

@signature: root_id: string | number

### Example

~~~jsx
gantt.config.root_id = "root"; /*!*/

var tasks =  {
    data:[
      {id:1, text:"Project #2", start_date:"01-04-2013", duration:18, parent:"root"}, /*!*/
      {id:2, text:"Task #1",     start_date:"02-04-2013", duration:8,  parent:1},
      {id:3, text:"Task #2",    start_date:"11-04-2013", duration:8,  parent:1}
    ],
    links:[]
};

gantt.init("gantt_here");

gantt.parse(tasks);
~~~


**Standardwert:** "0"

### Details

**root_id** verweist auf den virtuellen Wurzelknoten des Aufgabenbaums.
Wenn der Wert der Eigenschaft *parent* einer Aufgabe auf den Wert der Konfiguration **root_id** gesetzt ist, wird diese Aufgabe auf der obersten Ebene des Gantt-Baums angezeigt.

- Die [parent](guides/loading.md#dataproperties)-Eigenschaft einer Aufgabe sollte die ID der übergeordneten Aufgabe im Aufgabenbaum enthalten.
- Aufgaben, deren parent-Wert die ID einer [bestehenden Aufgabe](api/method/istaskexists.md) enthält, erscheinen als Unteraufgaben der referenzierten Elemente.
- Aufgaben, deren parent-Wert *gantt.config.root_id* entspricht (standardmäßig die Zahl 0) oder undefiniert ist, befinden sich auf der oberen Ebene des Aufgabenbaums.
- Aufgaben, deren parent eine [nicht existierende Aufgaben-ID](api/method/istaskexists.md) enthält und [nicht strikt gleich](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality) **root_id** ist, werden nicht im Aufgabenbaum angezeigt.