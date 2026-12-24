---
title: "Link-Eigenschaften"
sidebar_label: "Link-Eigenschaften"
---

# Link-Eigenschaften 

Auf dieser Seite finden Sie die vollständige Liste der Eigenschaften, die das Link-Objekt enthalten kann.

Dieser Artikel beschreibt das clientseitige Laufzeit-Link-Objekt, das innerhalb von Gantt verwendet wird, nachdem die Daten geladen wurden. Die serialisierte JSON-Struktur, die in [gantt.parse()](api/method/parse.md), [gantt.load()](api/method/load.md) und beim Datenaustausch mit dem Backend verwendet wird, ist unter [Datenmodell](guides/data-model.md) beschrieben.

Die vollständige Liste der Eigenschaften des Aufgabenobjekts finden Sie im Artikel [Aufgaben-Eigenschaften](guides/task-properties.md).

## Laufzeitstruktur auf einen Blick {#runtime-shape-at-a-glance}

~~~ts
// Exported from @dhx/gantt as "Link"
interface Link {
    id: string | number;
    source: string | number;
    target: string | number;
    type: string;
    lag?: number;
    readonly?: boolean;
    editable?: boolean;
    [customProperty: string]: any;
}
~~~

Laufzeit-Link-Objekte haben dieselbe Struktur wie serialisierte Links – es handelt sich um clientseitige Objekte, die von Methoden wie `gantt.getLink()` zurückgegeben werden. Die serialisierte Struktur finden Sie unter [Datenmodell - SerializedLink](guides/data-model.md#serializedlink).


## Erforderliche Eigenschaften {#required-properties}

<table>
  <tbody>
  <tr>
  <th>Name</th><th>Typ</th><th>Beschreibung</th>
  </tr>
  <tr>
  <td><b class="subproperty">id</b></td>
  <td><i>string | number</i></td>
  <td>die Link-ID</td>
  </tr>
  <tr>
  <td><b class="subproperty">source</b></td>
  <td><i>string | number</i></td>
  <td>die ID einer Aufgabe, bei der die Abhängigkeit beginnt</td>
  </tr>
  <tr>
  <td><b class="subproperty">target</b></td>
  <td><i>string | number</i></td>
  <td>die ID einer Aufgabe, bei der die Abhängigkeit endet.</td>
  </tr>
  <tr>
  <td><b class="subproperty">type</b></td>
  <td><i>string</i></td>
  <td>der Abhängigkeitstyp. Die verfügbaren Werte sind im [links](api/config/links.md) Objekt gespeichert. Standardmäßig lauten sie: <ul> <li><b>"0"</b> - 'finish_to_start'.</li> <li><b>"1"</b> - 'start_to_start'.</li> <li><b>"2"</b> - 'finish_to_finish'.</li> <li><b>"3"</b> - 'start_to_finish'.</li> </ul></td>
  </tr>
  </tbody>
</table>

Wenn Sie die Abhängigkeitstypen auf andere Weise als die Standardwerte ('0','1','2') speichern möchten, können Sie die Werte der entsprechenden Eigenschaften des Objekts [links](api/config/links.md) ändern. Zum Beispiel:

~~~js
gantt.config.links.start_to_start = "start2start";
~~~

Hinweis: Diese Werte beeinflussen nur die Art und Weise, wie der Abhängigkeitstyp gespeichert wird, nicht das Verhalten der Visualisierung. 

## Optionale Eigenschaften {#optional-properties}

<table>
  <tbody>
  <tr>
  <th>Name</th><th>Typ</th><th>Beschreibung</th>
  </tr>
  <tr>
  <td><b class="subproperty">active</b></td>
  <td><i>boolean</i></td>
  <td>Setzen Sie den Wert auf <i>false</i>, um den Link [inaktiv](guides/inactive-tasks-links.md) zu machen. Ein Link ist auch dann inaktiv, wenn eine der beiden Endpunkt-Aufgaben inaktiv ist.</td>
  </tr>
  <tr>
  <td><b class="subproperty">lag</b></td>
  <td><i>number</i></td>
  <td>[die Verzögerung der Aufgabe](guides/auto-scheduling.md#settinglagandleadtimesbetweentasks)</td>
  </tr>
  <tr>
  <td><b class="subproperty">readonly</b></td>
  <td><i>boolean</i></td>
  <td>kann den Link als [readonly](guides/readonly-mode.md) kennzeichnen</td>
  </tr>
  <tr>
  <td><b class="subproperty">editable</b></td>
  <td><i>boolean</i></td>
  <td>kann den Link als [editable](guides/readonly-mode.md#details-of-the-editable_property-config-option) kennzeichnen</td>
  </tr>
  </tbody>
</table>

## Beispiel {#example}

~~~js
gantt.parse({
    tasks: [
        { id: 1, text: "Project #1", start_date: "2026-04-01", duration: 18 },
        { id: 2, text: "Task #1", start_date: "2026-04-02", duration: 8, parent: 1 }
    ],
    links: [
        { id: 1, source: 1, target: 2, type: "0" }
    ]
});

const link = gantt.getLink(1);

console.log(link.type); // "0"
console.log(link.source); // 1
~~~

