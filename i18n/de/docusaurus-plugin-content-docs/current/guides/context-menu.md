---
sidebar_label: Kontextmenü
title: Kontextmenü
description: "Aktivieren und passen Sie Kontextmenüs für Aufgaben, Abhängigkeiten und Grid-Spalten an."
---

# Kontextmenü

Aktivieren Sie das `context_menu`-Plugin, um Gantt-Aktionen anzuzeigen, wenn Benutzer mit der rechten Maustaste auf einen unterstützten Bereich des Diagramms klicken.

~~~js
gantt.plugins({ context_menu: true });
gantt.init("gantt_here");
~~~

Das Plugin ist sowohl in der Community- als auch in der PRO-Edition verfügbar. Aktionen, die von einer Funktion abhängen, erscheinen, sobald diese Funktion verfügbar ist.

## Zonen und Standardmenüs

| Zone | Wo es sich öffnet | Standardeinträge |
| --- | --- | --- |
| `task` | Eine Grid-Zeile oder ein Balken in der Timeline | Edit, Add, Convert to milestone or task, Indent, Outdent, Delete |
| `link` | Eine Abhängigkeitsverknüpfung | Deactivate or Activate link, Delete link |
| `empty` | Leerer Bereich im Grid oder in der Timeline | Add task, Expand all, Collapse all |
| `header` | Eine Grid-Spaltenüberschrift | Sort ascending, Sort descending, Hide column, Columns |

Die Sortierung erfordert [`gantt.config.sort`](api/config/sort.md) und eine sortierbare Spalte. Das Header-Menü zeigt Aktionen zur Spaltensichtbarkeit an, wenn das Ausblenden von Spalten verfügbar ist. Die Timeline-Skala, die Ressourcenpanels, die Resizer und die Scrollbars behalten das Kontextmenü des Browsers.

## Zone anpassen

Setzen Sie [`gantt.config.context_menu`](api/config/context_menu.md) vor oder nach der Initialisierung. Gantt liest die Konfiguration bei jeder Anforderung eines Kontextmenüs neu ein. Setzen Sie eine Zone auf ein Array, um ihre Einträge zu ersetzen, oder auf `false`, um sie zu deaktivieren. Eine nicht angegebene Zone verwendet die Standardeinträge. Setzen Sie die gesamte Konfiguration auf `false`, um alle Zonen zu deaktivieren.

~~~js
gantt.config.context_menu = {
    task: [
        "edit",
        "add",
        "|",
        { id: "mark_review", label: "Needs review", checked: false },
        "delete"
    ],
    empty: false,
    header: ["sort_asc", "sort_desc", "|", "columns"]
};

gantt.attachEvent("onBeforeContextMenu", function (context) {
    if (context.zone === "task" && context.task) {
        const item = context.items.find(item => item.id === "mark_review");
        if (item) item.checked = Boolean(context.task.needs_review);
    }
    return true;
});

gantt.attachEvent("onContextMenuItemClick", function (id, item, context) {
    if (id === "mark_review" && context.task) {
        context.task.needs_review = Boolean(item.checked);
        gantt.updateTask(context.task.id);
    }
    return true;
});
~~~

Die Konfiguration akzeptiert einen integrierten String oder ein Menüeintragsobjekt. Zu den Eintragsfeldern gehören `id`, `label`, `icon`, `disabled`, `separator`, `checked`, `radio` und verschachtelte `items`. Setzen Sie `checked` auf `true` oder `false`, um einen Checkbox-Eintrag zu erstellen. Beim Auswählen wird das Häkchen umgeschaltet, ohne dass das Menü standardmäßig geschlossen wird. Eine Aktion wie die obige benutzerdefinierte Aufgabenaktualisierung kann es dennoch schließen, wenn sie ein erneutes Rendern des Diagramms auslöst. Verwenden Sie `radio: true` und `checked` für sich gegenseitig ausschließende Einträge. Verschachtelte Einträge können über die ID auf integrierte Aktionen verweisen.

### IDs der integrierten Aktionen

| Zone | IDs |
| --- | --- |
| Aufgabenbearbeitung | `edit`, `add`, `add_child`, `add_before`, `add_after`, `add_predecessor`, `add_successor`, `convert_to_milestone`, `indent`, `outdent`, `delete` |
| Zwischenablage für Aufgaben | `cut`, `copy`, `paste_child`, `paste_after`, `clear_clipboard` |
| Darstellung von Aufgaben | `split`, `unsplit`, `complete`, `rollup`, `hide_bar` |
| Verknüpfung | `deactivate_link`, `delete_link` |
| Leerer Bereich | `add_task`, `expand_all`, `collapse_all`, `clear_clipboard` |
| Überschrift | `sort_asc`, `sort_desc`, `hide_column`, `columns` |
| Jede unterstützte Zone | `theme` |
| Trennlinie | `"\|"` oder `separator` |

`add` öffnet ein Untermenü mit den fünf `add_*`-Aufgabenaktionen. `deactivate_link` schaltet den eigenen [aktiven Zustand](guides/link-properties.md) der Verknüpfung um. Für eine Teilung (Split) wird in der Timeline ein Datum unter dem Mauszeiger benötigt. Die Aktionen Split und Rollup erfordern außerdem die jeweiligen Funktionen. Im schreibgeschützten Modus werden die Aktionen zum Bearbeiten von Aufgaben und Verknüpfungen ausgeblendet.

Copy kopiert einen Zweig sowie Verknüpfungen, deren Endpunkte beide in diesem Zweig liegen. Cut verschiebt den Zweig beim Einfügen. Ein ausgeschnittener Zweig kann nicht in seinen eigenen Teilbaum eingefügt werden. Clear Clipboard erscheint, wenn es etwas zu leeren gibt.

## Ereignisse und Kontext

[onBeforeContextMenu](api/event/onbeforecontextmenu.md) wird ausgelöst, nachdem Gantt die Einträge ermittelt hat. Verwenden Sie das Ereignis, um `context.items` zu bearbeiten oder abzubrechen. Gibt es `false` zurück oder lässt die Eintragsliste leer, bleibt das Kontextmenü des Browsers verfügbar.

[onContextMenuItemClick](api/event/oncontextmenuitemclick.md) wird für benutzerdefinierte und integrierte Einträge ausgelöst. Geben Sie `false` zurück, um die integrierte Aktion abzubrechen. Das vorhandene Ereignis [onContextMenu](api/event/oncontextmenu.md) erhält weiterhin den nativen Rechtsklick.

| Kontextfeld | Wert |
| --- | --- |
| `zone`, `id` | Die Zone und die ID der Aufgabe oder Verknüpfung bzw. `null`, wenn es keine Eintrags-ID gibt. |
| `task`, `link` | Das Aufgaben- bzw. Verknüpfungsobjekt, sofern zutreffend. |
| `area`, `date`, `column` | Diagrammbereich (`"grid"` oder `"timeline"`), ein Datum unter dem Mauszeiger, falls verfügbar, oder der Spaltenname in der Header-Zone. |
| `items` | Das ermittelte Array der Menüeinträge. |
| `event`, `x`, `y` | Das native Ereignis bei einer Zeigeranforderung und die Menükoordinaten. Eine programmatische Anforderung hat kein auslösendes Ereignis. |

Eine Aufgabenaktion wirkt auf die Aufgabe, über die das Menü geöffnet wurde. Ist die Aufgabenauswahl aktiviert, wird beim Öffnen auf einer nicht ausgewählten Aufgabe diese ausgewählt und eine vorhandene Mehrfachauswahl aufgehoben. Scrollen, erneutes Rendern der Daten, ein Klick außerhalb oder Escape schließen das Menü. Im geöffneten Zustand unterstützt das Menü die Pfeiltasten, Enter und Escape. Geöffnet wird es per Rechtsklick oder über eine Plattformgeste, die ein Kontextmenü-Ereignis auslöst.

## Menü per Code öffnen

Verwenden Sie `gantt.ext.contextMenu.open(request)`, um ein Zonenmenü an einer Position zu öffnen. Die Anforderung akzeptiert `zone` sowie optional `id`, `x`, `y`, `area`, `column` und `items`. Explizit angegebene `items` umgehen die Auflösung der integrierten Aktionen.

~~~js
gantt.ext.contextMenu.open({ zone: "task", id: 5, x: 300, y: 120 });
~~~

Mit `close()` schließen Sie das Menü, mit `isOpen()` prüfen Sie seinen Zustand und mit `getMenu()` greifen Sie auf sein Widget zu. Passen Sie die integrierten Beschriftungen über [Locale-Labels](guides/localization.md) an, z. B. `gantt.locale.labels.ui_menu_add_task`.

Das Beispiel **Built-in context menu** ist in den Quellbeispielen unter `samples/04_customization/10_context_menu.html` enthalten.
