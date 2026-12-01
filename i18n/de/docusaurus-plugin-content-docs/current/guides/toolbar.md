---
sidebar_label: Toolbar
title: Toolbar
description: "Fügen Sie die integrierte Gantt-Toolbar hinzu und passen Sie sie an."
---

# Toolbar

Verwenden Sie die Toolbar, um häufige Gantt-Aktionen und eigene Steuerelemente oberhalb des Diagramms anzuordnen.

## Toolbar hinzufügen {#add-a-toolbar}

Aktivieren Sie das [Toolbar-Plugin](api/method/plugins.md), bevor Sie Gantt initialisieren.

~~~js
gantt.plugins({ toolbar: true });
gantt.init("gantt_here");
~~~

Gantt fügt oberhalb des Diagramms eine Zeile hinzu. Um eine andere Position zu wählen, nehmen Sie eine Zelle mit `view: "toolbar"` in Ihr [Layout](guides/layout-config.md) auf. Setzen Sie [`gantt.config.toolbar`](api/config/toolbar.md) auf ein Array von Elementen oder auf ein Objekt mit `items` und einer optionalen CSS-Klasse `css`. Lassen Sie die Einstellung weg oder setzen Sie sie auf `true`, um die Standardvorgabe zu verwenden. Setzen Sie sie auf `false`, um die Standard-Toolbar-Zeile auszulassen.

Verschieben Sie die Toolbar zum Beispiel vor der Initialisierung von Gantt unter das aktuelle Layout:

~~~js
const chartLayout = gantt.config.layout;
gantt.config.layout = {
    rows: [chartLayout, { view: "toolbar", id: "toolbar", height: 44 }]
};
~~~

## Integrierte Elemente

Die Standardvorgabe listet die Elemente in dieser Reihenfolge auf:

~~~js
[
    "add_task", "|", "undo", "redo", "|",
    "zoom_in", "zoom_out", "zoom_level", "|",
    "critical_path", "expand_all", "collapse_all", "spacer", "theme", "fullscreen"
]
~~~

| Element | Aktion oder Voraussetzung |
| --- | --- |
| `add_task` | Öffnet den Editor für eine neue Aufgabe. Im schreibgeschützten Modus ausgeblendet. |
| `undo`, `redo` | Machen eine Änderung rückgängig oder stellen sie wieder her. Erfordern das [Undo-Plugin](guides/undo-redo.md). |
| `zoom_in`, `zoom_out`, `zoom_level` | Ändern die Skala. Erfordern [konfigurierte Zoomstufen](guides/zoom.md). |
| `critical_path` | Schaltet die Hervorhebung des kritischen Pfads um. Erfordert das [Plugin für den kritischen Pfad](guides/critical-path.md). |
| `expand_all`, `collapse_all` | Öffnen oder schließen alle Zweige. |
| `theme` | Wechselt zwischen [Skins](guides/skins.md). Siehe [Theme-Auswahl](#theme-selector). |
| `fullscreen` | Schaltet den [Vollbildmodus](guides/fullscreen-mode.md) um. Erfordert das Plugin `fullscreen`. |
| `today` | Scrollt zum aktuellen Datum. Fügen Sie es bei Bedarf explizit hinzu. |
| `"\|"`, `separator`, `spacer` | Fügen eine Trennlinie oder einen flexiblen Abstand hinzu. |

Das Toolbar-Plugin ist sowohl in der Community- als auch in der PRO-Edition verfügbar. Jede integrierte Aktion folgt der Verfügbarkeit ihrer jeweiligen Funktion. Zum Beispiel erfordern Undo, Redo und Kritischer Pfad die PRO-Edition. Gantt blendet Elemente aus, deren Voraussetzungen nicht erfüllt sind.

Das Beispiel **Built-in toolbar** ist in den kostenpflichtigen Paketen unter `samples/02_extensions/31_toolbar.html` enthalten.

## Elemente konfigurieren

Verwenden Sie für ein integriertes Element eine Zeichenfolge. Um sein Erscheinungsbild anzupassen und dabei seine Aktion beizubehalten, verwenden Sie ein Objekt mit derselben `id`.

~~~js
gantt.plugins({ toolbar: true, undo: true });
gantt.config.toolbar = {
    css: "project-toolbar",
    items: [
        "add_task",
        { id: "undo", label: "Undo change", icon: null },
        "spacer",
        { id: "theme", comp: "menu" }
    ]
};
~~~

| Elementeigenschaft | Verwendung |
| --- | --- |
| `id` | Zeichenfolge oder Zahl, die das Element in Ereignissen und Aufrufen zur Laufzeit identifiziert. |
| `comp` | `button`, `toggle`, `menu`, `combo`, `segmented`, `text`, `stepper`, `datepicker`, `label`, `separator` oder `spacer`. Wenn bei einem benutzerdefinierten Element weggelassen, leitet Gantt `menu` aus `items` oder `combo` aus `options` ab oder verwendet `button`. |
| `label`, `tooltip`, `icon`, `variant` | Beschriftung, Tooltip, CSS-Klasse des Icons und Schaltflächenstil. Die Varianten sind `primary`, `outline`, `danger` und `link`. Ein eigenständiges `comp: "label"` zeigt statischen Text an. |
| `items`, `options` | Menüelemente oder ein Array von Optionen der Form `{ key, label, icon? }` für ein Combo- oder Segmented-Steuerelement. |
| `value`, `pressed`, `placeholder` | Anfangswert des Feldes, Anfangszustand des Toggles oder Platzhalter der Eingabe. |
| `width`, `ariaLabel` | Breite der Eingabe in Pixeln und zugänglicher Name für Combo-, Text-, Stepper- und Datepicker-Elemente. Lassen Sie `width` weg, um die kompakte Standardbreite zu verwenden. Ein sichtbares Eingabe-`label` wird der Eingabe zugeordnet. Verwenden Sie `ariaLabel`, um jedem Feld einen spezifischen Namen zu geben, wenn die Toolbar eine gemeinsame sichtbare Beschriftung verwendet. |
| `config` | An das Eingabesteuerelement übergebene Optionen, etwa `min`, `max` und `step` für einen Stepper. |
| `disabled`, `hidden` | Deaktivieren oder Ausblenden des Elements. |
| `overflow` | Wohin das Element in einer schmalen Toolbar gelangt: `"auto"` (Standard), `"never"` oder `"always"`. Siehe [Schmale Bildschirme](guides/toolbar.md#narrow-screens). |

~~~js
gantt.config.toolbar = [
    { comp: "label", label: "Displayed date range" },
    { id: "start", comp: "datepicker", ariaLabel: "Start date", width: 132 },
    { id: "end", comp: "datepicker", ariaLabel: "End date", width: 132 },
    { id: "refresh", label: "Refresh chart" }
];

gantt.attachEvent("onToolbarItemClick", function (id) {
    if (id === "refresh") gantt.render();
    return true;
});

gantt.attachEvent("onToolbarItemChange", function (id, value) {
    if (id === "start" && value instanceof Date) gantt.showDate(value);
    return true;
});
~~~

Hängen Sie Handler an [onToolbarItemClick](api/event/ontoolbaritemclick.md) und [onToolbarItemChange](api/event/ontoolbaritemchange.md), wenn Sie die Toolbar über Gantt konfigurieren. Diese Ereignisse werden vor den integrierten Aktionen ausgelöst. Geben Sie `false` zurück, um die Aktion abzubrechen. Ein Menüklick meldet die ID des ausgewählten Blattelements.

### Theme-Auswahl {#theme-selector}

Das Element `theme` verwendet standardmäßig einen Toggle. Er wechselt zwischen der ersten regulären hellen und der ersten dunklen Option. Setzen Sie `comp: "menu"` oder `comp: "segmented"`, um die vollständige Liste anzuzeigen. Die Standardliste enthält Terrace, Dark, Contrast White, Contrast Black und Auto. Auto folgt der aktuellen Farbeinstellung des Betriebssystems.

~~~js
gantt.config.toolbar = [
    "add_task",
    "spacer",
    { id: "theme", comp: "menu", remember: true }
];
~~~

Verwenden Sie `themes`, um ein Array von Optionen der Form `{ id, label?, mode?, contrast?, icon? }` anzugeben. Verwenden Sie eine Skin-ID mit Bindestrich wie `contrast-black` und einen Modus von `"light"`, `"dark"` oder `"auto"`. Mit `remember: true` speichert Gantt die Auswahl in `localStorage["gantt_theme"]`. Um sie beim Start wiederherzustellen, wenden Sie den gespeicherten Skin vor der Initialisierung von Gantt an. Die Auswahl der Toolbar folgt den über das Element getroffenen Entscheidungen. Ein externer Aufruf von `setSkin()` kann das Diagramm ändern, ohne das Element zu aktualisieren.

## Schmale Bildschirme {#narrow-screens}

Die Toolbar bleibt auf schmalen Bildschirmen bedienbar. Standardmäßig bleibt sie einzeilig, und Elemente, die nicht passen, wandern in eine Schaltfläche mit dem Menü **More**. Setzen Sie `overflow` in [`gantt.config.toolbar`](api/config/toolbar.md), um ein anderes Verhalten zu wählen.

| Modus | Verhalten |
| --- | --- |
| `"menu"` (Standard) | Die Toolbar bleibt einzeilig. Elemente, die nicht passen, wandern, beginnend am Ende, in eine Schaltfläche mit dem Menü "More". |
| `"collapse"` | Alle nicht angehefteten Elemente befinden sich immer in einer einzelnen Burger-Menü-Schaltfläche. |
| `"wrap"` | Die Elemente werden auf weitere Zeilen umgebrochen und die Toolbar-Zeile wächst. |

Setzen Sie bei `"menu"` `collapseWidth` auf eine Breite in CSS-px. Ist die Toolbar schmaler als dieser Wert, wandern alle Elemente außer den angehefteten in eine einzelne Burger-Menü-Schaltfläche. Die Breite ist die eigene Breite der Toolbar, nicht die Breite des Viewports. `collapseWidth` ist standardmäßig nicht gesetzt.

Jedes Element hat eine eigene Eigenschaft `overflow`. Sie steuert, wohin das Element gelangt:

| `overflow` des Elements | Verhalten |
| --- | --- |
| `"auto"` (Standard) | Das Element kann ins Menü wandern. |
| `"never"` | Das Element ist angeheftet und bleibt in der Zeile. |
| `"always"` | Das Element wird nur im Menü angezeigt. |

Angeheftete Elemente (`overflow: "never"`) bleiben in der Zeile. Verschobene Elemente behalten im Menü ihre Reihenfolge. Um ein Element zur Laufzeit zu ändern, rufen Sie `updateItem` auf:

~~~js
gantt.ext.toolbar.updateItem("critical_path", { overflow: "always" });
~~~

Das folgende Beispiel hält die Schaltfläche "New task" in der Zeile. Unterhalb von 480 px wandern die übrigen Elemente in ein einzelnes Menü.

~~~js
gantt.plugins({ toolbar: true, undo: true, critical_path: true });
gantt.config.toolbar = {
    collapseWidth: 480,
    items: [
        { id: "add_task", overflow: "never" }, "|",
        "undo", "redo", "|",
        "zoom_in", "zoom_out", "zoom_level", "|",
        "critical_path", "expand_all", "collapse_all",
        "spacer", "theme", "fullscreen"
    ]
};
gantt.init("gantt_here");
~~~

Die Elemente erscheinen im Menü wie folgt:

- Schaltflächen werden zu Menüelementen.
- Toggles werden zu auswählbaren Elementen (mit Häkchen).
- Menüs, die Zoom-Steuerelemente und die Theme-Steuerelemente werden zu Untermenüs.
- Segmented-Steuerelemente und Combos werden zu Untermenüs, in denen die aktuelle Auswahl markiert ist.
- Text-, Stepper- und Datepicker-Felder öffnen sich aus dem Menü in einem Popup.

Eine Beschriftung mit `comp: "label"` beschriftet das unmittelbar folgende Element. Die Beschriftung wird ausgeblendet, solange sich dieses Element im Menü befindet, und eine Beschriftung wird nie im Menü aufgelistet. Eine Beschriftung neben einem Element mit `hidden: true` bleibt sichtbar.

Die Menüschaltfläche und ihr Menü teilen sich einen zugänglichen Namen: "Menu" für das Burger-Menü und andernfalls "More". Die Menüschaltfläche ist ein einzelner Tastaturstopp. Drücken Sie Enter oder die Leertaste, um das Menü zu öffnen, und die Pfeiltaste nach unten, um zum ersten Element zu gelangen. Escape schließt das Menü und gibt den Fokus an die Menüschaltfläche zurück. Elemente im Menü lösen dieselben Ereignisse `onToolbarItemClick` und `onToolbarItemChange` aus wie Inline-Elemente. Die Rückgabe von `false` bricht die Aktion auf dieselbe Weise ab.

## Eine eingebundene Toolbar ändern

Verwenden Sie `gantt.ext.toolbar`, nachdem die Toolbar eingebunden wurde.

| Methode | Funktion |
| --- | --- |
| `setItems(items)` | Ersetzt die angezeigten Elemente. |
| `updateItem(id, patch)` | Aktualisiert Elementeigenschaften wie `width`, `ariaLabel` oder `disabled`. |
| `getItem(id)` | Gibt das Element oder `null` zurück. |
| `getValue(id)`, `setValue(id, value)` | Lesen oder setzen einen Steuerelementwert. |
| `show()`, `hide()` | Zeigen oder verbergen die Layout-Zelle der Toolbar. |
| `refresh()` | Liest die Elementliste erneut aus `gantt.config.toolbar`. |
| `getToolbar()` | Gibt das eingebundene Toolbar-Widget oder `null` zurück. |

~~~js
gantt.ext.toolbar.updateItem("end", { width: 160, ariaLabel: "Finish date" });
gantt.ext.toolbar.updateItem("refresh", { disabled: true });
~~~

### Eine Toolbar außerhalb des Diagramms einbinden

Verwenden Sie den eigenständigen Export `Toolbar`, wenn die Toolbar in den Header Ihrer Anwendung oder einen anderen Container gehört. Übergeben Sie die Gantt-Instanz an den Konstruktor. Eigenständige Elemente können `onClick` oder `onChange` direkt definieren.

~~~js
import { gantt, Toolbar } from "@dhx/gantt";

const toolbar = new Toolbar({
    gantt,
    items: [
        "add_task",
        { id: "refresh", label: "Refresh chart", onClick: () => gantt.render() }
    ]
});
toolbar.mount(document.getElementById("app-header"));
~~~

Das eigenständige Widget stellt außerdem `getControl(id)` für den Zugriff auf eine eingebundene Eingabe bereit sowie die oben gezeigten Element- und Wertmethoden.

## Tastatur und Gestaltung

Ist die [Tastaturnavigation](guides/keyboard-navigation.md) aktiviert, wenn die Toolbar eingebunden wird, gelangt man mit Tab in die Toolbar, und die Pfeiltasten wechseln zwischen den aktivierten Elementen. Pos1 und Ende springen zum ersten und letzten Element. Bei deaktivierter Gantt-Tastaturnavigation erreichen Tab und Umschalt+Tab jedes aktivierte Element in der normalen Tabulatorreihenfolge des Browsers. Innerhalb eines Menüs navigieren Sie mit den Pfeiltasten und schließen es mit Escape.

Die Option `css` fügt dem Element `.dhx_ui_toolbar` eine Klasse hinzu. Informationen zum Ändern der Höhe, der Farben oder der Spur des Segmented-Steuerelements der Toolbar finden Sie unter [Theme-Variablen der Toolbar](guides/custom-skins.md#toolbar-theme-variables). Die ausgewählte Segmented-Option wird als erhabener Chip dargestellt. Beschriftete Toggles zeigen einen Schalter mit einem Daumen, der in einem Rechts-nach-links-Container gespiegelt wird. Standardmäßig bleibt die Toolbar einzeilig und verschiebt nicht passende Elemente in ein Menü. Setzen Sie `overflow: "wrap"`, damit die Elemente stattdessen umbrochen werden. Siehe [Schmale Bildschirme](guides/toolbar.md#narrow-screens).

Verwenden Sie Locale-Beschriftungen wie `ui_toolbar_label`, `ui_toolbar_add_task`, `ui_toolbar_more`, `ui_toolbar_menu` und die Schlüssel `ui_theme_*`, um integrierte Texte anzupassen. Siehe [Lokalisierung](guides/localization.md).
