---
title: "WBS-Codes und Aufgabennummerierung"
sidebar_label: "WBS-Codes und Aufgabennummerierung"
---

# WBS-Codes und Aufgabennummerierung

Verwenden Sie Gliederungsnummern, um zu zeigen, wo Aufgaben in der Hierarchie stehen, Zeilennummern, um ihre Reihenfolge zu zeigen, und gespeicherte WBS-Codes (Work Breakdown Structure, Projektstrukturplan), um Aufgaben anhand von Codes zu identifizieren, die Sie mit dem Projekt speichern können.

Die hier beschriebenen APIs für Gliederung, Zeilen und gespeicherte Codes sind in den kostenpflichtigen Editionen verfügbar.

| Wert | Beispiel | Quelle |
| --- | --- | --- |
| Gliederungsnummer | `2.3.1` | [getOutlineNumber](api/method/getoutlinenumber.md) folgt der Hierarchie und der Reihenfolge der Geschwister. |
| Zeilennummer | `12` | [getRowNumber](api/method/getrownumber.md) zählt jede Aufgabe vor ihren untergeordneten Aufgaben. |
| Gespeicherter WBS-Code | `PRJ-B.003` | Die Erweiterung `wbs` speichert den Code in einem Aufgabenfeld und kann ihn aus einer Maske erzeugen. |
| Älteres WBS-Format | `2.3.1` | [getWBSCode](api/method/getwbscode.md) gibt eine Nummer in Anzeigereihenfolge zurück, die sich beim Sortieren des Grids ändern kann. |

## Gliederungs- und Zeilennummern

Rufen Sie die Nummerierungsmethoden mit einem Aufgabenobjekt auf. Die entsprechenden Suchmethoden finden eine geladene Aufgabe anhand der Nummer.

~~~js
const task = gantt.getTask(taskId);
const outline = gantt.getOutlineNumber(task);
const row = gantt.getRowNumber(task);

const taskByOutline = gantt.getTaskByOutlineNumber(outline);
const taskByRow = gantt.getTaskByRowNumber(row);
~~~

Gliederungs- und Zeilennummern bleiben stabil, wenn Sie das Grid sortieren, filtern oder einklappen. Das Einfügen, Löschen oder Verschieben von Aufgaben kann sie ändern. Solange die Gruppierung aktiv ist, folgen die Methoden der gruppierten Hierarchie. Erzeugte Gruppenzeilen können eine Position in einem Gliederungspfad einnehmen, haben aber keine eigene angezeigte Nummer und tragen nicht zur Zeilenzählung bei.

Zeigen Sie die Nummern in [Grid-Spalten](guides/specifying-columns.md#task-number-columns) an oder verwenden Sie sie in [Vorgänger- und Nachfolger-Editoren](guides/inline-editing.md#linkformatter). Behalten Sie Aufgaben-IDs für Datenbeziehungen bei, da sich eine Nummer nach einer Strukturänderung ändern kann.

## Gespeicherte WBS-Codes aktivieren

Aktivieren Sie das Plugin `wbs`, bevor Sie Gantt initialisieren. Standardmäßig liest und schreibt es die Aufgabeneigenschaften `wbs_code` und `wbs_locked`. Mit der [wbs-Konfiguration](api/config/wbs.md) können Sie andere Feldnamen und Regeln für automatische Aktualisierungen wählen.

~~~js
gantt.plugins({ wbs: true });
gantt.init("gantt_here");
~~~

Ein leerer, fehlender oder `null`-Code bedeutet, dass der Aufgabe kein Code zugewiesen ist. Ein nicht leerer Code mit `wbs_locked: true` ist vor automatischen Änderungen geschützt. Eine gesperrte Aufgabe ohne Code ist ungültig. Geladene Codes werden exakt und unter Beachtung der Groß- und Kleinschreibung verglichen. Gantt behält in den geladenen Daten gefundene doppelte Codes bei, damit Sie sie diagnostizieren und beheben können.

Beim Verschieben einer Aufgabe bleiben ihre gespeicherten Felder erhalten, sofern die Aktualisierungsrichtlinie den Code nicht ändert. Beim Kopieren einer Aufgabe werden Code und Sperre der Kopie gelöscht.

Verwenden Sie `getCode(taskOrId)`, um einen gespeicherten Code zu lesen, und `setCode(id, code, { locked })`, um einen Code zuzuweisen oder seine Sperre zu ändern. Übergeben Sie `null` als Code, um ihn zu löschen, und `locked: false`, wenn die Aufgabe zusätzlich entsperrt werden soll.

Wenn Sie eine Sperre oder einen Code in einem [onLightboxSave](api/event/onlightboxsave.md)-Handler schreiben, aktualisieren Sie das Argument `task` des Handlers, damit die Lightbox den Wert speichern kann.

~~~js
const result = gantt.ext.wbs.setCode(taskId, "PRJ-A", { locked: true });
if (result.status === "rejected") {
    console.log(result.conflicts);
}
~~~

## Maske festlegen und Codes erzeugen

Eine Maske hat ein `prefix` und ein Array `levels`. Jede Ebene legt eine `sequence`, eine `length` und einen `separator` fest. Die integrierten Sequenzen sind `numeric`, `uppercase` und `lowercase`. Verwenden Sie `null` für variable Länge oder eine positive Ganzzahl für eine feste Länge. Gehen einer Ebene die Werte aus, meldet die Erzeugung einen Kapazitätskonflikt. Ebenen unterhalb der letzten konfigurierten Ebene verwenden diese erneut.

~~~js
gantt.ext.wbs.setMask({
    prefix: "PRJ-",
    levels: [
        { sequence: "uppercase", length: null, separator: "." },
        { sequence: "numeric", length: 3, separator: "." }
    ]
});

const request = { mode: "renumber", includeMissing: true };
const preview = gantt.ext.wbs.generate({ ...request, dryRun: true });
if (preview.status === "preview" && preview.conflicts.length === 0) {
    gantt.ext.wbs.generate(request);
}
~~~

Das Beispiel erzeugt Codes wie `PRJ-A` und `PRJ-A.001`. Eine Maske besteht aus einfachen Daten, die Ihre Anwendung mit dem Projekt speichern kann. Rufen Sie `setMask(null)` auf, um die numerische Standardmaske wiederherzustellen. Das Ändern der Maske lässt vorhandene Codes unverändert, bis Sie Ersatzcodes erzeugen.

| Modus | Wirkung |
| --- | --- |
| `assignMissing` | Füllt leere Codes und behält vorhandene bei. |
| `renumber` | Erzeugt Codes anhand der Aufgabenpositionen. Verwenden Sie `includeMissing: true`, um auch leere Codes zu füllen. |
| `rebaseChildren` | Behält den Code der angegebenen übergeordneten Aufgabe bei und erzeugt Codes für ihre Nachkommen. Übergeben Sie die ID der übergeordneten Aufgabe in `scope`. Verwenden Sie `includeMissing: true`, um leere Codes zu füllen. |

Übergeben Sie `scope`, um eine Operation auf einen Zweig zu beschränken. Bei `renumber` und `rebaseChildren` behält `skipLocked: true` gesperrte Codes bei, während die berücksichtigten Nachkommen verarbeitet werden. Ein Testlauf (dry run) gibt die vorgeschlagenen Änderungen und Konflikte zurück. Ein erneuter Aufruf von `generate()` berechnet die Operation anhand der aktuellen Daten neu.

Der Generator kann einen durch Löschen freigewordenen Code wiederverwenden. Vergeben Sie Codes auf dem Server, wenn Ihr Projekt dauerhafte Bezeichner erfordert.

Das Ergebnis enthält einen `status` (`"applied"`, `"preview"` oder `"rejected"`), ein Array `changes` mit Aufgaben-IDs sowie Codes vorher und nachher und ein Array `conflicts`. Prüfen Sie `conflicts` auf Probleme wie einen geschützten Code, ein Duplikat oder eine Maske mit unzureichender Kapazität. Eine abgelehnte Erzeugung wendet keine Codeänderungen an.

## Codes beim Verschieben von Aufgaben aktualisieren

| Aktualisierungsrichtlinie | Wirkung |
| --- | --- |
| `preserve` (Standard) | Behält Codes beim Verschieben, Umordnen und Löschen bei. |
| `reparent` | Weist einen neuen Code zu, wenn eine Aufgabe zu einer anderen übergeordneten Aufgabe verschoben wird, und aktualisiert ihre Nachkommen. Das Umordnen unter derselben übergeordneten Aufgabe behält die Codes bei. |
| `structure` | Aktualisiert betroffene Codes, damit sie nach einer Strukturänderung der Reihenfolge der Geschwister folgen. |

Bei den Richtlinien, die einen untergeordneten Code aus dem übergeordneten ableiten, verwendet Gantt den gespeicherten Code der übergeordneten Aufgabe als Präfix. Dieser kann ein manuell zugewiesener Code sein. Das direkte Bearbeiten eines übergeordneten Codes lässt die Codes der untergeordneten Aufgaben unverändert. Verwenden Sie `rebaseChildren`, um sie anzugleichen.

Ein Konflikt wie ein gesperrter Code verhindert normalerweise die Strukturänderung. Wenn die automatische Erzeugung für eine neue Aufgabe keinen Code vergeben kann, kann Gantt die Aufgabe dennoch ohne Code hinzufügen. Sortieren, Filtern, Gruppieren und Einklappen lassen gespeicherte Codes unverändert.

## Codes nachschlagen und validieren

Rufen Sie `getTaskByCode(code)` mit einem nicht leeren Code auf. Es gibt die passende geladene Aufgabe oder `null` zurück, wenn keine Aufgabe passt. Es löst einen Fehler aus, wenn der Code ungültig ist oder mehr als eine geladene Aufgabe denselben Code hat.

Das [Beispiel zu gespeicherten Codes](https://docs.dhtmlx.com/gantt/samples/07_grid/15_wbs_stored_codes.html) zeigt einen benutzerdefinierten Masken-Editor, einen Inline-Code-Editor mit Eindeutigkeitsprüfung und ein Sperrfeld. Das [Zeilennummern-Beispiel](https://docs.dhtmlx.com/gantt/samples/07_grid/16_row_numbers.html) zeigt, wie Zeilennummern im Abhängigkeits-Editor verwendet werden.

### Methoden der Erweiterung

| Methode | Zweck |
| --- | --- |
| `getCode(taskOrId)` | Gibt den gespeicherten Code zurück oder `null`, wenn die Aufgabe keinen Code hat. |
| `getTaskByCode(code)` | Sucht eine geladene Aufgabe anhand ihres exakten gespeicherten Codes. |
| `setCode(id, code, options?)` | Setzt oder löscht einen Code und setzt optional sein Sperr-Flag. Gibt ein `WBSResult` zurück. |
| `generate(request)` | Erzeugt Codeänderungen oder zeigt sie in der Vorschau an und gibt ein `WBSResult` zurück. |
| `validate()` | Meldet Duplikate, fehlerhafte Codes, gesperrte Aufgaben ohne Code und untergeordnete Codes, die sich nicht aus dem Code ihrer übergeordneten Aufgabe ableiten. Diese Methode lässt die Aufgabendaten unverändert. |
| `setMask(mask)` | Validiert und setzt die Maske. Übergeben Sie `null`, um den Standard wiederherzustellen. |
| `addSequence(name, { format, parse })` | Registriert eine benutzerdefinierte Sequenz. Jeder Handler erhält die konfigurierte Segmentlänge als zweites Argument. Das erste Argument ist bei `format` eine Ordnungszahl und bei `parse` eine Segment-Zeichenfolge. Geben Sie `null` zurück, wenn der Wert nicht konvertiert werden kann. |

## WBS-Ereignisse {#wbs-events}

Verwenden Sie [onBeforeWBSOperation](api/event/onbeforewbsoperation.md), um eine vorgeschlagene Änderung zu genehmigen oder abzubrechen, und [onAfterWBSOperation](api/event/onafterwbsoperation.md), um die angewendeten Änderungen zu lesen. Beide erhalten einen Plan mit `operationId`, `reason`, `origin` und `codeChanges`. Jede Änderung enthält die Aufgaben-ID und den Code vor und nach der Operation.

Operationen, die Codes unverändert lassen, sowie Vorschauen lösen diese Ereignisse nicht aus.

## Gespeicherte Codes sichern {#save-stored-codes}

Speichern Sie die Code- und Sperrfelder mit jeder Aufgabe. Eine Operation kann mehrere Aufgaben aktualisieren, auch solche außerhalb des sichtbaren Grids. Der Data Processor sendet die geänderten Aufgabendatensätze über seinen normalen Aktualisierungspfad. Verwenden Sie [gebündelte JSON-Anfragen](guides/server-side.md#batched-json-requests), wenn der Server das Batch-Format akzeptiert. Erzwingen Sie die Eindeutigkeit auf dem Server über das gesamte Projekt, insbesondere wenn der Browser nur einen Teil des Projekts geladen hat.

Wenn die Erweiterung `wbs` aktiv ist, verwendet [serialize()](api/method/serialize.md) für JSON standardmäßig die kanonische Reihenfolge. Übergeben Sie `{ order: "display" }` als zweites Argument, um die aktuelle Grid-Reihenfolge beizubehalten. Wenn die Undo-Erweiterung aktiviert ist, stellt ein Undo-Schritt die Struktur, Codes und Sperren wieder her, die durch eine WBS-Operation geändert wurden.

## Framework-Wrapper

Der React-Wrapper stellt den [useWBS-Hook](integrations/react/hooks.md#usewbs) bereit, und der Vue-Wrapper bietet das [useWBS-Composable](integrations/vue/customization-patterns.md#usewbs). Aktivieren Sie in Angular das Plugin über die [Wrapper-Konfiguration](integrations/angular/configuration-props.md) und verwenden Sie `gantt.ext.wbs` an der Gantt-Instanz.
