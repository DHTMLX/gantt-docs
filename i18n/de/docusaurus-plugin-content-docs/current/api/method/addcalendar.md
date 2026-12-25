---
sidebar_label: addCalendar
title: addCalendar method
description: "fügt einen Kalender in das Gantt-Diagramm ein"
---

# addCalendar

### Description {#description}

@short: Fügt einen Kalender in das Gantt-Diagramm ein

@signature: addCalendar: (calendar: CalendarConfig) =\> string

### Parameters {#parameters}

- `calendar` - (erforderlich) *CalendarConfig* - ein Objekt, das die Konfiguration des Kalenders enthält

### Returns {#returns}
- ` calendarId` - (string) - die Kennung des Kalenders

### Example {#example}

~~~jsx
// Hinzufügen eines zuvor erstellten Kalenders
const calendarId = gantt.addCalendar(calendar);

// Hinzufügen eines Kalenders mit einer neuen Konfiguration (die Eigenschaft "days" ist als Array angegeben)
const calendarId = gantt.addCalendar({
    id: "custom", // optional
    worktime: {
        hours: ["8:00-17:00"],
        days: [1, 1, 1, 1, 1, 1, 1]
    }
});

// Hinzufügen eines Kalenders mit einer neuen Konfiguration (die Eigenschaft "days" ist als Objekt angegeben)
const calendarId = gantt.addCalendar({
    id: "global", // the calendar id is optional
    worktime: {
      hours: ["8:00-12:00", "13:00-17:00"], // global work hours for weekdays
      days: {
        weekdays: [0, 1, 1, 1, 1, 1, 0],
        dates: {
          "2025-04-06": true,  // override work hours for a specific date
          "2025-04-08": false,
          "2025-04-09":  ["9:00-15:00"]
        }
      },
      customWeeks: {
        lastMonthOfTheYear: {
          from: new Date(2025, 11, 1),
          to: new Date(2026, 0, 1),
          hours: ["9:00-13:00"],
          days: {
            weekdays: [0, 1, 1, 1, 1, 0, 0],
            dates: {
              "2025-12-08": true,
              "2025-12-09":  false,
              "2025-12-10":  ["9:00-15:00"]
            }
          }
        }
      }
    }
});

const calendar = gantt.getCalendar(calendarId);
~~~

### Related samples {#related-samples}
- [Task level calendars](https://docs.dhtmlx.com/gantt/samples/09_worktime/06_task_calendars.html)
- [Resource level calendars](https://docs.dhtmlx.com/gantt/samples/09_worktime/07_resource_calendars.html)
- [Different worktimes for different time periods](https://docs.dhtmlx.com/gantt/samples/09_worktime/12_calendar_ranges.html)

### Details {#details}

Das Kalender-Konfigurationsobjekt kann die folgenden Eigenschaften enthalten:

- **id?** - (*string | number*) - optional, die Kennung des Kalenders
- **worktime?** - (*object*) - ein Objekt, das die Arbeitszeit in Tagen und Stunden festlegt. Es kann Folgendes enthalten:
- **_hours?_** - (*string[] | number[] | boolean*) - optional, ein Array zur Angabe globaler Arbeitszeiten, die Start- und Endzeiten der Aufgaben definieren
- **_days?_** - (*WorkDaysTuple* | *object*) - optional, es kann sein:
    -  entweder ein Array mit den 7 Wochentagen (von 0 - Sonntag bis 6 - Samstag), wobei 1/true einen Arbeitstag und 0/false einen freien Tag bedeutet
    - oder ein Objekt, das Wochentage und Datumsangaben enthält. Es kann enthalten:
        - **_weekdays?_** - (*WorkDaysTuple*) - optional, ein Array mit 7 Elementen, die die Wochentage repräsentieren (0 - Sonntag bis 6 - Samstag), wobei 1/true einen Arbeitstag und 0/false einen freien Tag bedeutet
        - **_dates?_** - (*object*) optional, ein Objekt mit Arbeitszeiteinstellungen für bestimmte Daten. Das Objekt kann mehrere Schlüssel-Wert-Paare enthalten, wobei:
            - der Schlüssel ein als Zeichenkette angegebenes Datum ist 
            - der Wert entweder ein Array von Arbeitsstunden als 'von'-'bis' Paare oder ein Boolean ist (ein Wert 'false' markiert einen freien Tag, 'true' wendet die Standardzeiten (["8:00-17:00"]) an)
- **_customWeeks?_** - (*object*) - optional, ein Objekt, das unterschiedliche Arbeitszeitregelungen für verschiedene Zeiträume definiert. Das Objekt kann mehrere Schlüssel-Wert-Paare enthalten, wobei der Schlüssel der Name eines Zeitraums und der Wert ein Objekt mit einer Liste von Attributen ist.
    - **_[timespan: string]_** - (*object*) - der Zeitraum mit seinen Arbeitszeiteinstellungen. Der Schlüssel dient als Name des Zeitraums.
        - **_from_** - (*Date*) - das Datum, an dem der Zeitabschnitt beginnen soll
        - **_to_** - (*Date*) - das Datum, an dem der Zeitabschnitt abgeschlossen werden soll
        - **_hours?_** - (*Array&lt;string | number&gt; | boolean*) - optional, ein Array von Arbeitsstunden als 'von'-'bis' Paare. Ein Wert 'false' markiert einen freien Tag, während 'true' (Standard) die Standardzeiten (["8:00-17:00"]) anwendet
        - **_days?_** - (*WorkDaysTuple* | *object*) - optional, es kann sein:
            -  entweder ein Array mit den 7 Wochentagen (von 0 - Sonntag bis 6 - Samstag), wobei 1/true einen Arbeitstag und 0/false einen freien Tag bedeutet
            - oder ein Objekt, das Wochentage und Datumsangaben enthält. Es kann enthalten:
                - **_weekdays?_** - (*WorkDaysTuple*) - optional, ein Array mit 7 Elementen, die die Wochentage repräsentieren (0 - Sonntag bis 6 - Samstag), wobei 1/true einen Arbeitstag und 0/false einen freien Tag bedeutet
                - **_dates?_** - (*object*) optional, ein Objekt mit Arbeitszeiteinstellungen für bestimmte Daten. Das Objekt kann mehrere Schlüssel-Wert-Paare enthalten, wobei:
                    - der Schlüssel ein als Zeichenkette angegebenes Datum ist 
                    - der Wert entweder ein Array von Arbeitsstunden als 'von'-'bis' Paare oder ein Boolean ist (ein Wert 'false' markiert einen freien Tag, 'true' wendet die Standardzeiten (["8:00-17:00"]) an)


### Benutzerdefinierte Arbeitszeiten für einen bestimmten Tag festlegen {#setting-individual-working-hours-for-a-day}

Anstelle der Zahl für einen Wochentag können Sie auch benutzerdefinierte Arbeitszeiten für diesen Tag festlegen.
Zum Beispiel: 

~~~js
const calendar = {
    id: "calendar1", // optional
    worktime: {
        hours: ["8:00-17:00"],
        days: [0, 1, 1, 1, ["12:00-17:00"], 1, 0]
    }
}
~~~

wobei ["12:00-17:00"] die Arbeitszeiten von 12:00 bis 17:00 Uhr für Donnerstag darstellen.

### Festlegen der Arbeitszeit für verschiedene Zeitintervalle {#setting-worktime-for-different-time-intervals}

Es gibt die Möglichkeit, verschiedene Arbeitszeitregeln für unterschiedliche Zeiträume zu konfigurieren, indem man das Attribut **customWeeks** verwendet:

~~~js
gantt.addCalendar({
    id: "global", // optional
    worktime: {
        hours: ["8:00-17:00"],
        days: [1, 1, 1, 1, 1, 1, 1],
        customWeeks: {
            winter: {
                from: new Date(2025, 11, 1), // December 1st, 2025
                to: new Date(2026, 2, 1), // March 1st, 00:00, 2026
                hours: ["9:00-13:00", "14:00-16:00"],
                days: [1, 1, 1, 1, 0, 0, 0]
            }
        }
    }
});
~~~

### Festlegen der Arbeitszeit für bestimmte Daten {#setting-worktime-for-certain-dates}

Sie können auch Arbeitszeiten für bestimmte Daten festlegen, indem Sie sie in der Eigenschaft **_dates_** des Objekts **_days_** setzen (sowohl für das **worktime**-Attribut als auch für die **customWeeks**-Eigenschaft). Zum Beispiel:  

~~~js
const calendar = {
    id: "calendar1", // optional
    worktime: {
        hours: ["8:00-17:00"],
        days: { 
        	dates: { 
          		"2025-04-09":  ["9:00-15:00"] 
        	} 
    	},
        customWeeks: {
            winter: {
                from: new Date(2025, 11, 1), // December 1st, 2025
                to: new Date(2026, 2, 1), // March 1st, 00:00, 2026
                hours: ["9:00-13:00", "14:00-16:00"],
                days: { 
                    dates: { 
                        "2026-01-02":  ["9:00-15:00"] 
                    } 
                }
            }
        }
    }
}
~~~

### Related API {#related-api}
- [getCalendar](api/method/getcalendar.md)
- [createCalendar](api/method/createcalendar.md)
- [deleteCalendar](api/method/deletecalendar.md)
- [calendar](api/other/calendar.md)

### Related Guides {#related-guides}
- [Arbeitszeitberechnung](guides/working-time.md#multipleworktimecalendars)

### Change log {#change-log}
- Die Funktion, das **_days_**-Attribut in Form eines Objekts zu setzen, das Wochentage und Daten enthält, wurde in v9.1 hinzugefügt
- Die Eigenschaft **customWeeks** wurde in v7.1 hinzugefügt;
- hinzugefügt in Version 4.2

