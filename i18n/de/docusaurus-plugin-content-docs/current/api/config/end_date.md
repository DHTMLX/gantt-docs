---
sidebar_label: end_date
title: end_date Konfiguration
description: "Legt den Endwert der Zeitskala fest"
---

# end_date

### Description {#description}

@short: Legt den Endwert der Zeitskala fest

@signature: end_date: Date | undefined

### Example {#example}

~~~jsx
gantt.config.start_date = new Date(2018, 08, 10);
gantt.config.end_date = new Date(2018, 08, 20);
 
gantt.init("gantt_here");
~~~

### Details {#details}

:::note
Um die **end_date**-Option anzuwenden, müssen Sie sie zusammen mit der [start_date](api/config/start_date.md)-Option verwenden. 
:::

- Wenn sowohl die Option **start_date** als auch die Option **end_date** angegeben sind und Sie eine Aufgabe erstellen, die außerhalb des Bereichs liegt, wird die Aufgabe im Diagramm nicht angezeigt.
- Optionale Parameter der Methode [init](api/method/init.md) können als Anfangswerte der Konfigurationen [start_date](api/config/start_date.md) und [end_date](api/config/end_date.md) verwendet werden.
- [start_date](api/config/start_date.md) und [end_date](api/config/end_date.md) überschreiben [fit_tasks](api/config/fit_tasks.md). Wenn Sie diese Einstellungen gemeinsam verwenden möchten, müssen Sie [die Zeitachse aus dem Code verwalten](guides/configuring-time-scale.md#range).

In diesem Fall können wir den Bereich erweitern:

~~~js
gantt.attachEvent("onLightboxSave", function(id, task, is_new){
  const taskStart = task.start_date;
  const taskEnd = task.end_date;
  const scaleStart = gantt.config.start_date;
  const scaleEnd = gantt.config.end_date;

  // prüfen, ob die Aufgabe außerhalb des erlaubten Bereichs liegt
  if(scaleStart > taskEnd || scaleEnd < taskStart ){
    gantt.message({
      type:"warning", 
      text:"Warnung! Die Aufgabe liegt außerhalb des Datumsbereichs!",
      expire:5000
    });
    return false;
  } 
  return true;
});
~~~

### Related API {#related-api}
- [start_date](api/config/start_date.md)
- [fit_tasks](api/config/fit_tasks.md)
- [init](api/method/init.md)
- [show_tasks_outside_timescale](api/config/show_tasks_outside_timescale.md)

### Related Guides {#related-guides}
- [Skala konfigurieren](guides/configuring-time-scale.md)

