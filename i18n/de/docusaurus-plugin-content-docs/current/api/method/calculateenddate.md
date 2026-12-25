---
sidebar_label: calculateEndDate
title: calculateEndDate Methode
description: "Berechnet das Enddatum einer Aufgabe"
---

# calculateEndDate

### Description {#description}

@short: Berechnet das Enddatum einer Aufgabe

@signature: calculateEndDate: (config: object, duration: number) =\> Date

### Parameters {#parameters}

- `config` - (erforderlich) *object | Date* - entweder das <a href="#configuration-object-properties">Konfigurationsobjekt</a> eines Zeitraums oder das Startdatum der Aufgabe
- `duration` - (optional) *number* - die Dauer der Aufgabe. Der Parameter ist erforderlich, wenn der erste Parameter als start_date angegeben wird

### Returns {#returns}
- ` end_date` - (Date) - das Datum, an dem eine Aufgabe voraussichtlich abgeschlossen wird

### Example {#example}

~~~jsx
gantt.config.work_time = true;
gantt.init("gantt_here");
 
// ermittelt das Enddatum basierend auf den globalen Arbeitszeiteinstellungen
gantt.calculateEndDate({start_date: new Date(2013,02,15), duration: 48});
// oder
gantt.calculateEndDate(new Date(2013,02,15), 48);

// ermittelt das Enddatum für einen spezifischen Aufgaben-Kalender
gantt.calculateEndDate({start_date: new Date(2013,02,15), duration: 48, task:task});
// oder in Kurzform:
// verwendet den Kalender, der der Aufgabe zugewiesen ist, sowie das eigene start_date und die Dauer der Aufgabe
gantt.calculateEndDate(task);
~~~

### Details {#details}

:::note
Wenn die Option [work_time](api/config/work_time.md) aktiviert ist, betrachtet die Methode die Dauer als Arbeitszeit. 
:::

- Bei aktivierter Arbeitszeit verwendet die Methode den Kalender der Aufgabe, wenn Sie `task` übergeben. Andernfalls verwendet sie einen expliziten `calendar` oder den [globalen Arbeitszeitkalender](guides/working-time.md#multipleworktimecalendars).
- Verwenden Sie in JavaScript `gantt.calculateEndDate({ start_date, duration, calendar })`. Die TypeScript-Deklaration der Gantt-Methode enthält `calendar` nicht. Rufen Sie in typisiertem Code `calendar.calculateEndDate({ start_date, duration })` für das [Kalenderobjekt](api/other/calendar.md) auf.
- Bei einer Aufgabe mit [Pausen](guides/resource-leveling.md) übergeben Sie die Aufgabe selbst oder geben Sie sie als `task` an. Wenn die angeforderte Dauer positiv ist und Einheit und Schritt mit den Dauer-Einstellungen des Diagramms übereinstimmen, plant Gantt die Arbeit um die Pausen herum und verwendet das angegebene Startdatum als deren Ursprung.


Sie können auch das Startdatum berechnen, indem Sie die Methode **calculateEndDate** verwenden:

~~~js
//ermittelt das Startdatum:
task.start_date = gantt.calculateEndDate({
    start_date: task.end_date,
    duration: -task.duration
});
~~~

## Eigenschaften des Konfigurationsobjekts {#configuration-object-properties}

Das Konfigurationsobjekt kann folgende Eigenschaften enthalten:

- **start_date** - (*Date*) das Datum, an dem eine Aufgabe voraussichtlich beginnt
- **duration** - (*number*) die Dauer einer Aufgabe
* **unit** - (*string*) optional, die Zeiteinheit der Dauer: "minute", "hour", "day", "week", "month", "year"
* **task** - (*object*) optional, das Objekt der Aufgabe, deren Dauer berechnet werden soll
* **calendar** - (*object*) optional, der Arbeitszeitkalender, der in der JavaScript-Objektform verwendet wird, wenn keine Aufgabe angegeben ist

### Related API {#related-api}
- [calculateDuration](api/method/calculateduration.md)
- [calculateTaskLevel](api/method/calculatetasklevel.md)

