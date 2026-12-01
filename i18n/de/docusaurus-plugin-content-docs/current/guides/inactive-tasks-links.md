---
title: "Inaktive Tasks und Links"
sidebar_label: "Inaktive Tasks und Links"
description: "Tasks, Projektzweige und Abhängigkeiten von der Planung ausschließen, ohne sie aus dem Projekt zu entfernen"
---

# Inaktive Tasks und Links

Setzen Sie `active: false` für einen Task oder Link, um ihn im Projekt zu behalten und gleichzeitig vom [Auto-Scheduling](guides/auto-scheduling.md) auszuschließen. Gantt wendet auf die Task-Zeile, den Balken oder die Abhängigkeitslinie einen Inaktiv-Stil an. Setzen Sie `active: true` oder lassen Sie das Feld weg, damit das Element an der Planung teilnimmt.

## Task oder Link deaktivieren

Geben Sie `active: false` beim Laden oder Hinzufügen des Elements an. Bei einem bereits geladenen Element ändern Sie die Eigenschaft und rufen die entsprechende Update-Methode auf:

~~~js
const task = gantt.getTask(taskId);
task.active = false;
gantt.updateTask(taskId);

const link = gantt.getLink(linkId);
link.active = false;
gantt.updateLink(linkId);
~~~

Verwenden Sie die Update-Methoden, um die Änderung mit der Planung und dem Rendering zu synchronisieren. Wenn Sie das Projekt auf einem Server speichern, legen Sie `active` zusammen mit den Task- bzw. Link-Daten ab.

Um die Aktivität einer Abhängigkeit in der Timeline zu ändern, verwenden Sie **Activate link** oder **Deactivate link** im integrierten [Kontextmenü](guides/context-menu.md).

## Wie Gantt die Aktivität bestimmt {#how-gantt-determines-activity}

- Ein Task ist inaktiv, wenn sein eigenes Feld `active` oder das eines übergeordneten Tasks `false` ist. Wenn Sie einen Summary-Task deaktivieren, bleiben die gespeicherten Flags seiner untergeordneten Tasks unverändert.
- Ein Link ist inaktiv, wenn sein eigenes Feld `active` den Wert `false` hat oder einer seiner Endpunkte inaktiv ist. In einer Kette A → B → C entfernt die Deaktivierung von B beide Abhängigkeiten aus der Planung. Gantt erstellt keine Abhängigkeit von A nach C.

Mit [isTaskActive](api/method/istaskactive.md) und [isLinkActive](api/method/islinkactive.md) prüfen Sie den effektiven Zustand:

~~~js
const taskParticipates = gantt.isTaskActive(taskId);
const linkParticipates = gantt.isLinkActive(linkId);
~~~

## Auswirkungen auf das Projekt

- Inaktive Tasks behalten ihre Termine. Der Scheduler überspringt sie, und sie bestimmen weder ihre Nachfolger noch erscheinen sie im [kritischen Pfad](guides/critical-path.md).
- Ein aktiver Summary-Task überspringt inaktive untergeordnete Tasks, wenn er seine Termine ableitet und die Dauer der Subtasks berechnet. Auch in Rollup-Balken und bei der Darstellung geteilter Tasks werden sie übersprungen. Ein inaktiver Summary-Task leitet seine Zeitspanne weiterhin aus seinen untergeordneten Tasks ab.
- Im integrierten [Ressourcen-Panel](guides/resource-management.md) tragen inaktive Tasks nicht zur Ressourcenauslastung bei.

## Inaktiv-Stil anpassen

| CSS-Variable | Betrifft |
|---|---|
| `--dhx-gantt-inactive-background` | Hintergrund des Task-Balkens |
| `--dhx-gantt-inactive-color` | Text des Task-Balkens |
| `--dhx-gantt-inactive-border` | Rahmen des Task-Balkens, standardmäßig gestrichelt |
| `--dhx-gantt-inactive-opacity` | Deckkraft von Grid-Zeile und Link |

Die zugehörigen CSS-Klassen sind `gantt_task_inactive` für den Task-Balken, `gantt_row_inactive` für die Grid-Zeile, `gantt_task_row_inactive` für die Timeline-Zeile und `gantt_link_inactive` für den Link.

Das Beispiel `samples/02_extensions/30_inactive_tasks.html` zeigt eine Checkbox „Active“ im Grid, einen Link, den Sie deaktivieren können, und einen vollständigen inaktiven Projektzweig.
