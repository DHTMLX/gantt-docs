---
title: "Export und Import aus MS Project"
sidebar_label: "MS Project"
---

# Export und Import aus MS Project

Die dhtmlxGantt-Bibliothek ermöglicht es, Daten aus dem Gantt-Diagramm nach MS Project zu exportieren. Sie können außerdem Daten aus MS Project in den Gantt importieren.

:::note
Der Online-Exportdienst ist kostenlos. Die Lizenzbedingungen finden Sie unter [Lizenz und Wasserzeichen](guides/export-common.md#license-and-watermark).
:::

Es gibt mehrere Exportdienste. Sie können sie auf Ihrem Computer installieren und das Gantt-Diagramm lokal nach MS Project exportieren.
Beachten Sie, dass Exportdienste nicht im Gantt-Paket enthalten sind; lesen Sie den [entsprechenden Artikel](https://dhtmlx.com/docs/products/dhtmlxGantt/export.shtml), um die Nutzungsbedingungen jedes Dienstes zu erfahren.

:::info
Falls Sie ein sofort einsatzbereites Tool benötigen, probieren Sie GanttPRO aus – eine [Projektmanagement-Software mit Gantt-Diagramm](https://ganttpro.com/), die unsere Gantt-Scheduler-Komponente verwendet.
:::

## Einschränkungen des Online-Exportdienstes {#online-export-service-restrictions}

Der Import und Export von MS Project lässt [Aufgabenpausen](guides/resource-leveling.md) aus.

:::note
Der Online-Exportdienst hat Zeit- und Größenlimits. Siehe [Limits des Online-Exportdienstes](guides/export-common.md#service-limits).
:::

## Verwendung von Exportmodulen {#using-export-modules}

Um große Diagramme zu exportieren, den Export ohne die Limits des Online-Exportdienstes durchzuführen oder Ihre Daten in Ihrem Netzwerk zu behalten, installieren Sie ein [Exportmodul](guides/export-modules.md) auf Ihrem eigenen Server. Lesen Sie mehr über die Verwendung des [Exportmoduls für MS Project und Primavera P6](guides/msp-export-module.md).

## Export nach MS Project {#export-to-ms-project}

Die Gantt-Komponente ermöglicht das Exportieren von Verknüpfungen, Aufgaben und Ressourcen nach MS Project.

Um Daten vom Gantt-Diagramm nach MS Project zu exportieren, führen Sie Folgendes aus:

- Um die Export-/Import-Funktionalität zu verwenden, aktivieren Sie das `export_api`-Plugin über die Methode [`plugins()`](api/method/plugins.md):

~~~js
gantt.plugins({
    export_api: true
});
~~~

Dadurch können Sie entweder den Online-Exportdienst oder ein lokales Exportmodul verwenden.

:::note
Wenn Sie eine Gantt-Version verwenden, die älter als 8.0 ist, müssen Sie `https://export.dhtmlx.com/gantt/api.js` in Ihre Seite einbinden, um die Export-Funktionalität zu aktivieren, z. B.:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~
:::

- Rufen Sie die Methode [`exportToMSProject()`](api/method/exporttomsproject.md) auf, um Daten aus dem Gantt-Diagramm zu exportieren.

~~~js
gantt.exportToMSProject();
~~~

Die Methode sendet eine Anfrage an den Remote-Dienst, der entweder eine XML-Project-Datei erzeugt oder eine URL zum Download einer generierten Datei zurückgibt.


**Zugehöriges Beispiel**: [Export data : MS Project, PrimaveraP6, Excel & iCal](https://docs.dhtmlx.com/gantt/samples/08_api/08_export_other.html)


### Export-Einstellungen {#export-settings}

Die `exportToMSProject()`-Methode nimmt als Parameter ein Objekt mit mehreren Eigenschaften. Alle Eigenschaften sind optional:

- `name` - (string) der Name der erhaltenen Datei (`gantt.xml` standardmäßig).

~~~js
gantt.exportToMSProject({
    name:'custom.xml'
});
~~~

- `auto_scheduling` - (boolean) gibt den Planungsmodus der Aufgaben im exportierten Projekt an. `true` kennzeichnet Aufgaben als automatisch geplant, `false` als manuell geplant (der Standardzustand).

~~~js
gantt.exportToMSProject({
    auto_scheduling: false
});
~~~

- `skip_circular_links` - (boolean) gibt an, ob zirkuläre Verknüpfungen entfernt werden sollen oder nicht (`true` - werden entfernt (Standardmodus), `false` - werden nicht entfernt).

~~~js
gantt.exportToMSProject({
    skip_circular_links: false
});
~~~

- `project` - (object) ermöglicht das Festlegen benutzerdefinierter Eigenschaften für die exportierte Project-Entität

~~~js
gantt.exportToMSProject({
    project: {
        'Author': 'I am!',
        'MinutesPerDay': () => gantt.config.hours_per_day * 60
    }
});
~~~

Die Eigenschaften dieses Objekts entsprechen den jeweiligen Eigenschaften der [Project-Entität](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/bb968652(v=office.12)).
Die Liste der unterstützten Eigenschaften finden Sie [hier](guides/msp-import-properties.md#project-properties). Die Eigenschaften können entweder feste Werte oder Funktionen enthalten, die beim Aufruf des Exports ausgeführt werden.

- `tasks` - (object) ermöglicht das Festlegen benutzerdefinierter Eigenschaften für die exportierten Aufgaben

~~~js
gantt.exportToMSProject({
    tasks: {
        'StartVariance': (task) => {
            if (task.startVariance) {
                return task.startVariance;
            }

            return 0;
        },
        'PercentWorkComplete': (task) => task.progress + 0.1,
        'Custom': (task) => 'Custom value',
        'Custom 2': 'My Custom value'
    }
});
~~~

Die Eigenschaften dieses Objekts entsprechen den jeweiligen Eigenschaften der [Task-Entität](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/bb968652(v=office.12)),
hier ist eine Liste der unterstützten [Eigenschaften](guides/msp-import-properties.md#task-properties).
Die Eigenschaften können entweder feste Werte oder Funktionen enthalten, die für jede Aufgabe im Datensatz beim Export aufgerufen werden.

- `data` - (object) ermöglicht das Festlegen einer benutzerdefinierten Datenquelle, die im Ausgabe-Gantt-Diagramm dargestellt wird

:::note
Es wird erwartet, dass die Eigenschaften `start_date` und `end_date` im Format angegeben werden, das Datum und Uhrzeit enthält.
:::

~~~js
const customData = {
    tasks: [
        { id: "10", text: "Project #5", start_date: "2027-04-01 00:00", duration: 3, parent: 0 },
        { id: "1", text: "Task #67", start_date: "2027-04-02 00:00", duration: 2, parent: "10" },
        { id: "2", text: "Task #89", start_date: "2027-04-01 00:00", duration: 2, parent: "10" }
    ],
    links: [
        { id: 1, source: 1, target: 2, type: "1" }
    ]
};

gantt.exportToMSProject({
    data: customData
});
~~~

**Zugehöriges Beispiel**: [Gantt. Export benutzerdefinierter Daten](https://snippet.dhtmlx.com/10ytgdxs)

- `callback` - (function) Wenn Sie eine URL zum Herunterladen einer generierten XML-Datei erhalten möchten, kann die `callback`-Eigenschaft verwendet werden. Sie erhält ein JSON-Objekt mit der `url`-Eigenschaft:

~~~js
gantt.exportToMSProject({
    callback: (response) => {
        alert(response.url);
    }
});
~~~
 
- `resources` - (array) ermöglicht das Exportieren der Liste von Ressourcen in eine MS Project-Datei

~~~js
gantt.exportToMSProject({
    resources: [
        { id: "1", name: "John", type: "work" },
        { id: "2", name: "Mike", type: "work" },
        { id: "3", name: "Anna", type: "work" }
    ]
});
~~~

Mögliche Ressourcentypen sind `work`, `cost`, `material`. Ressourcen-Zuweisungen werden mit der `ResourceAssignments`-Eigenschaft der Aufgaben-Konfiguration festgelegt:

~~~js {13}
const users = [// resources
    { key: '0', label: "N/A" },
    { key: '1', label: "John" },
    { key: '2', label: "Mike" },
    { key: '3', label: "Anna" }
];

gantt.exportToMSProject({
    resources: users
        .filter((user) => user.key !== '0') //skip the default option
        .map((user) => ({ id: user.key, name: user.label, type: "work" })),
    tasks: {
        ResourceAssignments: (task) => task.user
    }
});
~~~

Die `ResourceAssignments`-Eigenschaft wird als Funktion festgelegt, die das Aufgaben-Objekt als Parameter entgegennimmt und entweder einen String/Number-Wert oder ein Array aus String/Number-Werten zurückgibt:

~~~js
tasks: {
    ResourceAssignments: (task) => [task.user, task.office]
}
~~~

Es ist möglich, den `units`-Parameter für Ressourcen-Zuweisungen festzulegen, indem das folgende Objekt in der `ResourceAssignments`-Eigenschaft zurückgegeben wird:

~~~js
{
    resource_id: "id",
    units: "units value"
}
~~~

- **Ressourcenkalender**

Standardmäßig hat jede Aufgabe einen Kalender zugeordnet. Wenn Ressourcen-Kalender verwendet werden, muss -1 für eine Aufgabe in der
`CalendarUID`-Eigenschaft während des Exports angegeben werden (im [`tasks`](#export-settings)-Objekt). Dann verwendet die Aufgabe den Ressourcen-Kalender.

Beim Exportieren von [Ressourcen-Kalendern](api/config/resource_calendars.md) ist es möglich, den Ressourcen-Kalender in einem Objekt des [`resources`](#export-settings)-Arrays anzugeben:

~~~js
gantt.exportToMSProject({
    resources: [
        {
            id: "10",
            name: "John",
            type: "work",
            calendar: gantt.config.resource_calendars[10]
        }
    ]
});
~~~

- `server` - (string) der API-Endpunkt für die Anfrage. Kann mit der lokalen Installation des Exportdienstes verwendet werden. Der Standardwert ist `https://export.dhtmlx.com/gantt`.

~~~js
gantt.exportToMSProject({
    server: "https://myapp.com/myexport/gantt"
});
~~~

## Import aus MS Project {#import-from-ms-project}

Um eine XML- oder MPP-MS-Project-Datei zu konvertieren, müssen Sie die folgende Anfrage an den Exportdienst senden:

 - Request URL - `https://export.dhtmlx.com/gantt`
 - Request Method - `POST`
 - Content-Type - `multipart/form-data`

Die Request-Parameter lauten:

 - `file` - eine MPP- oder XML-MS-Project-Datei
 - `type` - `msproject-parse`
 - `data` - (*optional*) ein JSON-String mit Einstellungen

Zum Beispiel:

~~~html
<form action="https://export.dhtmlx.com/gantt" method="POST" 
    enctype="multipart/form-data">
    <input type="file" name="file" />
    <input type="hidden" name="type" value="msproject-parse">
    <button type="submit">Get</button>
</form>
~~~

Alternativ können Sie die clientseitige API [`importFromMSProject()`](api/method/importfrommsproject.md) verwenden, wie hier:

~~~js
gantt.importFromMSProject({
    data: file,
    taskProperties: ["Notes", "Name"],
    callback: (project) => {
        if (project) {
            gantt.clearAll();
            if (project.config.duration_unit) {
                gantt.config.duration_unit = project.config.duration_unit;
            }
            gantt.parse(project.data);
        }
    }
});
~~~


**Zugehöriges Beispiel**: [Import MS Project file](https://docs.dhtmlx.com/gantt/samples/08_api/18_load_from_mpp.html)


Wobei *file* eine Instanz von [File](https://developer.mozilla.org/en-US/docs/Web/API/File) ist, die entweder eine XML- oder eine MPP-Project-Datei enthalten sollte.

:::note
`gantt.importFromMSProject()` erfordert Unterstützung für die HTML5 File API.
:::


### Antwort {#response}

Die Antwort enthält eine JSON-Struktur wie folgt:

~~~js
{
   data: {},
   config: {},
   resources: [],
   worktime: {},
   calendars: []
}
~~~


- `data` - (*object*) ein Gantt-[Datenobjekt](guides/supported-data-formats.md). Jede Aufgabe besitzt folgende Eigenschaften: `id`, `open`, `parent`, `progress`, `start_date`, `text`, `resource`.
Datumsangaben werden als Strings im Format `%Y-%m-%d %H:%i` dargestellt. 
- `config` - (*object*) ein Gantt-[Konfigurations](api/overview/properties-overview.md)objekt mit Einstellungen, die aus der Projektdatei abgerufen wurden.
- `resources` - (*array*) ein Array von Objekten (jedes mit folgenden Eigenschaften: (*id: string, name: string, type: string, calendar: string*)), die die Ressourcenliste aus der Projektdatei repräsentieren.
- `worktime` - (*object*) ein Objekt mit den Arbeitszeiteinstellungen aus dem Projektkalender. Es kann folgende Attribute enthalten:
    - `id` - (*string | number*) optional, die Kalender-ID
    - `hours` - (*array*) ein Array mit globalen Arbeitszeiten, legt die Start- und Endstunden der Aufgabe fest
    - `dates` - (*array*) ein Array von Datumsangaben, das Folgendes enthalten kann:
        - 7 Wochentage (von `0` - Sonntag bis `6` - Samstag), wobei `1`/`true` für einen Arbeitstag und `0`/`false` für einen Nicht-Arbeitstag steht
        - andere Einträge sind Datumsangaben 
- `calendars` - (*array*) ein Array, das Kalender-Konfigurationsobjekte zum Erstellen eines neuen Kalenders enthält.
    - `calendarConfig` - (*object*) ein Kalender-Konfigurationsobjekt, das folgende Attribute enthalten kann:
        - `id` - (*string | number*) optional, die Kalender-ID
        - `name` - (*string*) der Kalendername
        - `hours` - (*array*) ein Array mit globalen Arbeitszeiten, legt die Start- und Endstunden der Aufgabe fest
        - `dates` - (*array*) ein Array von Datumsangaben, das Folgendes enthalten kann:
            - 7 Tage der Woche (von `0` - Sonntag bis `6` - Samstag), wobei `1`/`true` für einen Arbeitstag steht und `0`/`false` für einen Nicht-Arbeitstag
            - andere Einträge sind Datumsangaben
  
### Import-Einstellungen {#import-settings}

#### Festlegen der Dauer-Einheit {#setting-the-duration-unit}

Um eine erwartete Dauer-Einheit festzulegen, kann der String `durationUnit` (`minute`, `hour`, `day`, `week`, `month`, `year`) auch an den Server gesendet werden.

~~~html
<form action="https://export.dhtmlx.com/gantt" method="POST" 
    enctype="multipart/form-data">
    <input type="file" name="file" />
    <input type="hidden" name="type" value="msproject-parse">
    <input type="hidden" name="data"
        value='{ "durationUnit": "hour" }' />
    <button type="submit">Get</button>
</form>
~~~

oder

~~~js
gantt.importFromMSProject({
    data: file,
    durationUnit: "hour",
    callback: (project) => {}
});
~~~

#### Abfragen von Projekteigenschaften {#getting-properties-of-the-project}

Um Felder des Projekts zu erhalten, kann der Input `projectProperties` mit einem Array der benötigten Felder an den Server gesendet werden.
Es extrahiert beliebige Eigenschaften der [Project-Entität](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/bb968652(v=office.12))
in die `config`-Eigenschaft der Ausgabe. Hier ist die Liste der unterstützten [Eigenschaften](guides/msp-import-properties.md#project-properties).

 - `projectProperties` - gibt ein Array von Projekt-Eigenschaften an, die in die Antwort aufgenommen werden sollen.

~~~html
<form action="https://export.dhtmlx.com/gantt" method="POST" 
    enctype="multipart/form-data">
    <input type="file" name="file" />
    <input type="hidden" name="type" value="msproject-parse">
    <input type="hidden" name="data"
        value='{ "projectProperties": ["Author", "Title"] }' />
    <button type="submit">Get</button>
</form>
~~~

oder

~~~js
gantt.importFromMSProject({
    data: file,
    durationUnit: "hour",
    projectProperties: ["Author", "Title"],
    callback: (project) => {
        const projectConfig = project.config;
        alert(projectConfig.$custom_properties.Author);
    }
});
~~~

#### Abfragen von Aufgaben-Eigenschaften {#getting-tasks-properties}

Um Feldwerte der Aufgaben abzurufen, kann der Input `taskProperties` mit einem Array der benötigten Felder an den Server gesendet werden.
Es extrahiert beliebige Eigenschaften der [Task-Entitäten](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/bb968652(v=office.12)). Hier ist die Liste der unterstützten [Eigenschaften](guides/msp-import-properties.md#task-properties):

 - `taskProperties` - geben Sie ein Array zusätzlicher Eigenschaften der Aufgaben an, die importiert werden sollen.


~~~html
<form action="https://export.dhtmlx.com/gantt" method="POST" 
    enctype="multipart/form-data">
    <input type="file" name="file" />
    <input type="hidden" name="type" value="msproject-parse">
    <input type="hidden" name="data"
        value='{ "taskProperties": ["Contact", "Priority"] }' />
    <button type="submit">Get</button>
</form>
~~~
oder
~~~js
gantt.importFromMSProject({
    data: file,
    durationUnit: "hour",
    taskProperties: ["Contact", "Priority"],
    callback: (project) => {
        gantt.parse(project.data);
    }
});
gantt.attachEvent("onTaskLoading", (task) => {
    if (task.$custom_data) {
        task.contact = task.$custom_data["Contact"];
        task.priority = task.$custom_data["Priority"];
        delete task.$custom_data;
    }
    return true;
});
~~~

**Zugehöriges Beispiel**: [Gantt. Import and export MSP files with additional and extended task and resource properties](https://snippet.dhtmlx.com/rveo6ukz)

#### Abfragen von Aufgabentypen {#getting-task-types}

Die folgende Logik erlaubt es, den Aufgabentyp zu erhalten: Aufgaben des Typs `Project` besitzen die Eigenschaft `Summary: "1"` und Aufgaben des Typs `Milestone` besitzen die Eigenschaft `Milestone: "1"`. Wir müssen die Daten mit diesen Eigenschaften importieren und anschließend den Aufgabentyp anhand dieser Eigenschaften festlegen.

Der Aufruf der Import-Funktion sieht wie folgt aus:

~~~js
gantt.importFromMSProject({
    data: file,
    taskProperties: [
        "Summary",
        "Milestone"
    ],
    callback: (project) => {
        if (project) {
            gantt.clearAll();
            if (project.config.duration_unit) {
                gantt.config.duration_unit = project.config.duration_unit;
            }
            gantt.parse(project.data);
        }
    }
});
~~~

Anschließend können Sie die Typen der Aufgaben basierend auf den empfangenen Eigenschaften wie folgt konvertieren:

~~~js
gantt.attachEvent("onTaskLoading", (task) => {
    if (task.$custom_data) {
        if (task.$custom_data.Summary === "1") {
            task.type = "project";
        }
        if (task.$custom_data.Milestone === "1") {
            task.type = "milestone";
        }
        // delete task.$custom_data;
    }
    return true;
});
~~~

**Zugehöriges Beispiel**: [Gantt. Import MSP files. Get task type from properties](https://snippet.dhtmlx.com/sjka4br8)

#### Hinzufügen und Anpassen von Kalendern {#adding-and-adjusting-calendars}

Beachten Sie, dass Kalender während des Imports nicht automatisch hinzugefügt werden. Sie müssen sie über die Methode [`addCalendar()`](api/method/addcalendar.md) hinzufügen.
Danach sollten Sie Kalendereinstellungen über die Methode [`setWorkTime()`](api/method/setworktime.md) festlegen. Zum Beispiel:

~~~js
gantt.importFromMSProject({
    data: file,
    taskProperties: ["Notes", "Name"],
    callback: (project) => {
        if (project) {
            // Einstellungen zum Hinzufügen von Kalendern
            project.calendars.forEach((calendar) => {
                let addedCalendar;
                // Arbeitszeiteinstellungen für den globalen Kalender hinzufügen
                if (calendar.id === project.config.global_calendar_id) {
                    addedCalendar = gantt.getCalendar("global");
                } else {
                    // Gantt fügt keinen Kalender hinzu
                    // wenn der `hours`-Parameter ein leeres Array ist
                    let calendarHours = calendar.hours;
                    if (!calendarHours.length) {
                        calendarHours = undefined;
                    }
                    gantt.addCalendar({
                        id: calendar.id,
                        hours: calendarHours,
                        name: calendar.name
                    });

                    addedCalendar = gantt.getCalendar(calendar.id);
                }
                const worktimeDates = calendar.dates;
                for (const dateKey in worktimeDates) {
                    const calendarDate = new Date(+dateKey);
                    if (dateKey < 10) {
                        addedCalendar.setWorkTime({
                            day: dateKey,
                            hours: worktimeDates[dateKey]
                        });
                    } else {
                        addedCalendar.setWorkTime({
                            date: calendarDate,
                            hours: worktimeDates[dateKey]
                        });
                    }
                }
            });
        }
    }
});
~~~

**Zugehöriges Beispiel**: [Gantt. Calendars settings for export/import in MSProject and Primavera6](https://snippet.dhtmlx.com/668xqts7)

#### Ressourcenkalender {#resource-calendars}

Falls es Ressourcen-Kalender gibt, müssen Sie diese über die Konfigurationsoption [`resource_calendars`](api/config/resource_calendars.md) festlegen:

~~~js
gantt.importFromMSProject({
    data: file,
    taskProperties: ["Notes", "Name"],
    callback: (project) => {
        if (project) {
            // Kalendereinstellungen
            project.calendars.forEach((calendar) => {
                // Das Hinzufügen der Kalender und Arbeitszeiteinstellungen
            });

            // Einstellungen für Ressourcen-Kalender
            gantt.config.resource_calendars = {};

            project.resources.forEach((resource) => {
                if (resource.calendar) {
                    gantt.config.resource_calendars[resource.id] = resource.calendar;
                }
            });
        }
    }
});
~~~

**Zugehöriges Beispiel**: [Gantt. Resource calendars settings for export/import in MSProject and Primavera6](https://snippet.dhtmlx.com/10czv54b)

#### Ressourcen und Ressourcen-Zuweisungen {#resources-and-resource-assignments}

Wenn es Ressourcen in der Datei gibt, kommen sie im Array `resources` während des Imports vor. Der Parameter `calendar` der
Eigenschaft `resources` gibt den Ressourcen-Kalender an:

~~~js
{
    resources: [
        { id: "6", name: "John", type: "work", calendar: "8" },
        // weitere Ressourcen
    ]
}
~~~

Wenn es Ressourcen-Zuweisungen gibt, werden diese im Array `assignments` importiert, wobei das Zuweisungsobjekt die Parameter
`resource_id: string` und `value: number` enthält. Beispielsweise:

~~~js
{
    tasks: [
        { id: "5", text: "Interior office", type: "task", start_date: "2027-04-03 00:00", duration: 7 },
        // weitere Aufgaben
    ],
    links: [],
    assignments: [
        { id: "1", task_id: 5, resource_id: 6, value: 3 },
        // weitere Zuordnungen
    ],
    resources: [
        { id: "6", text: "John", unit: "hours/day" },
        { id: "7", text: "Mike", unit: "hours/day" },
        // weitere Ressourcen
    ]
}
~~~

Um zusätzliche und benutzerdefinierte Eigenschaften von Ressourcen-Zuweisungen zu erhalten, senden Sie die Eingabe `assignmentProperties` mit einem Array der erforderlichen Felder oder mit dem String "populated", um alle Zuweisungsfelder mit Werten zu erhalten. Die Werte kommen im Objekt `$custom_data` jeder Zuweisung an. Die Eingabe ist für MS-Project-Dateien ab v10.0.4 verfügbar und erfordert Version 2.5.0.0 oder höher des Exportmoduls:

~~~js
gantt.importFromMSProject({
    data: file,
    assignmentProperties: ["Cost", "Text1"],
    callback: (project) => {
        project.data.assignments.forEach((assignment) => {
            if (assignment.$custom_data) {
                assignment.cost = assignment.$custom_data["Cost"];
                assignment.comment = assignment.$custom_data["Text1"];
                delete assignment.$custom_data;
            }
        });
        gantt.parse(project.data);
    }
});
~~~

## Grenzen der Anfragegröße und Import von großen Dateien {#limits-on-request-size-and-import-of-large-files}

Der Online-Exportdienst hat einen separaten Endpunkt für große MS-Project-Dateien: `https://export.dhtmlx.com/gantt/project`. Er akzeptiert Anfragen bis zu 40 MB, während der Standard-Endpunkt `https://export.dhtmlx.com/gantt` Anfragen bis zu 10 MB akzeptiert. Siehe [Limits des Online-Exportdienstes](guides/export-common.md#service-limits).

Um ein Projekt zu exportieren oder zu importieren, das die 10-MB-Grenze überschreitet, geben Sie den Endpunkt in der Eigenschaft `server` des Konfigurationsobjekts an:

~~~js
gantt.importFromMSProject({
    server: "https://export.dhtmlx.com/gantt/project",
    data: file,
    callback: (project) => {
        // etwas Logik
    }
});
~~~

Der Endpunkt unterstützt nur MS Project- und Primavera P6-Exporte und -Importe. Andere Methoden, z. B. `gantt.exportToPDF({server:"https://export.dhtmlx.com/gantt/project"})`, sollten einen Serverfehler zurückgeben.

Informationen zum Import großer Dateien mit Ihrem eigenen Exportmodul finden Sie unter [Import großer Dateien](guides/msp-export-module.md#import-of-large-files).

## Zeitberechnung in dhtmlxGantt und MS Project im Vergleich {#dhtmlxgantt-vs-ms-project-time-calculation}

Es gibt grundlegende Unterschiede darin, wie Datumsberechnungen in dhtmlxGantt und MS Project funktionieren; in einigen Fällen führen diese Unterschiede zu unterschiedlichen Ergebnissen.

Die Unterschiede variieren auch je nach Kombination der im Gantt verwendeten Konfigurationen. Sie können jedoch die Gantt-Einstellungen ändern, die die Berechnungsergebnisse beeinflussen können:

1. Zunächst gibt es Unterschiede bei der Dauerumrechnung zwischen dhtmlxGantt und [MS Project](https://blog.epmainc.com/start-and-end-date-do-not-align-task-duration/).

Sie können dies umgehen, indem Sie `HoursPerDay` und `MinutesPerDay` festlegen, wenn Sie den Gantt nach MS Project exportieren:

~~~js
gantt.exportToMSProject({
    project: {
        HoursPerDay: () => 24,
        MinutesPerDay: () => 24 * 60
    }
});
~~~

**Zugehöriges Beispiel**: [Export to MSProject without the "work_time" settings](https://snippet.dhtmlx.com/92fje5jq)

2. Zweitens kann Ihr Projekt die [work_time](guides/working-time.md)-Einstellung deaktiviert haben:

~~~js
gantt.config.work_time = false;
~~~

Beachten Sie, dass selbst wenn die Arbeitszeitberechnungen deaktiviert sind, der Gantt dennoch die Standardkalendereinstellungen in der Konfiguration enthält (8 Stunden pro Tag, Arbeitswoche Mo-Fr). Und unser Export-Client sendet immer den Standardkalender nach MS Project, selbst wenn die Arbeitszeit im Gantt deaktiviert ist. Daher berechnet MS Project Aufgaben-Dauern unterschiedlich.

Als Workaround können Sie den Standardkalender leeren, so dass selbst wenn er an MS Project gesendet wird, die Dauern der Aufgaben auf dieselbe Weise wie im Gantt berechnet werden:

~~~js
gantt.setWorkTime({ day: 0, hours: [0, 24] });
gantt.setWorkTime({ day: 1, hours: [0, 24] });
gantt.setWorkTime({ day: 2, hours: [0, 24] });
gantt.setWorkTime({ day: 3, hours: [0, 24] });
gantt.setWorkTime({ day: 4, hours: [0, 24] });
gantt.setWorkTime({ day: 5, hours: [0, 24] });
gantt.setWorkTime({ day: 6, hours: [0, 24] });
~~~

3. Außerdem können Unterschiede zwischen Datumsangaben von Zusammenfassungs-Einträgen auftreten, wenn Sie [`gantt.config.duration_unit`](api/config/duration_unit.md) auf `day` gesetzt haben:

~~~js
gantt.config.duration_unit = "day";
~~~

In diesem Fall rundet der Gantt die Dauern auf volle Tage, MS Project tut dies jedoch nicht und zeigt Dauern mit Nachkommastellen an. Zum Beispiel hat das oberste Projekt im Gantt eine Dauer von 439, während MS Project 438,58 anzeigt.

Der einzige Workaround besteht darin, die [`duration_unit`](api/config/duration_unit.md) auf Stunden umzuschalten:

~~~js
gantt.config.duration_unit = "hour";
~~~

**Zugehöriges Beispiel**: [Export to MSProject without the "work_time" settings](https://snippet.dhtmlx.com/92fje5jq)
