---
sidebar_label: leveling_delays
title: leveling_delays Konfiguration
description: "zeigt die Verzögerung durch Ressourcenausgleich von Aufgaben in der Timeline an"
---

# leveling_delays
:::info
Diese Funktionalität ist nur in der PRO-Edition verfügbar. 
:::
### Description

@short: Zeigt die Verzögerung durch Ressourcenausgleich von Aufgaben in der Timeline an

@signature: leveling_delays: boolean

### Example

~~~jsx
gantt.config.leveling_delays = true;
gantt.init("gantt_here");
~~~

**Standardwert:** false

### Related samples
- [Resource leveling delay](https://docs.dhtmlx.com/gantt/samples/11_resources/16_leveling_delay.html)

### Details

Wenn die Konfiguration aktiviert ist, zeichnet Gantt das `leveling_delay` einer Aufgabe als schraffierten Bereich neben dem Aufgabenbalken. Beim Vorwärts-Scheduling liegt der Bereich vor dem Balken. Beim Rückwärts-Scheduling ([schedule_from_end](api/config/auto_scheduling.md#schedule_from_end)) liegt er nach dem Balken.

Die Länge des Bereichs entspricht dem Wert von `leveling_delay` als Kalenderzeit in [duration_unit](api/config/duration_unit.md). Nicht-Arbeitszeit ist eingeschlossen. Für [Summary-Aufgaben](api/method/issummarytask.md), für Aufgaben mit `hide_bar` und für nicht eingeplante Aufgaben zeichnet Gantt keinen Bereich.

Die Beschriftung und der Tooltip des Bereichs stammen aus dem Template [leveling_delay_text](api/template/leveling_delay_text.md).

Wenn der Datumsbereich des Diagramms anhand der Aufgaben berechnet wird, schließt er die Verzögerungsbereiche ein.

Legen Sie die Konfiguration vor [init](api/method/init.md) fest. Um sie später zu ändern, rufen Sie `gantt.init()` erneut auf.

Um die Farbe des Bereichs zu ändern, setzen Sie die Variable `--dhx-gantt-leveling-delay-color`. Standardmäßig entspricht sie der Farbe des Aufgabenbalkens:

~~~css
:root {
    --dhx-gantt-leveling-delay-color: #7a7a7a;
}
~~~

### Related API
- [leveling_delay_text](api/template/leveling_delay_text.md)
- [duration_unit](api/config/duration_unit.md)

### Related Guides
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md#show-delay-in-timeline)

### Change log
- hinzugefügt in v10.1
