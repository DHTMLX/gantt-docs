---
sidebar_label: leveling_delay_text
title: leveling_delay_text Vorlage
description: "legt den Text des Bereichs für die Verzögerung durch Ressourcenausgleich fest"
---

# leveling_delay_text
:::info
Diese Funktionalität ist nur in der PRO-Edition verfügbar. 
:::
### Description

@short: Legt den Text des Bereichs für die Verzögerung durch Ressourcenausgleich fest

@signature: leveling_delay_text: (task: Task, delay: number, unit: string) =\> string | number | void;

### Parameters

- `task` - (erforderlich) *Task* - das Task-Objekt
- `delay` - (erforderlich) *number* - der Wert von `leveling_delay` der Aufgabe
- `unit` - (erforderlich) *string* - die Einheit der Verzögerung, der Wert der Konfiguration [duration_unit](api/config/duration_unit.md)

### Returns
- ` text` - (string | number | void) - der HTML-Inhalt des Verzögerungsbereichs. Sein Text wird auch als Tooltip des Bereichs verwendet. Die Standardvorlage liefert die Verzögerung mit einer kurzen Einheitenbezeichnung, zum Beispiel "+2d".

### Example

~~~jsx
gantt.config.leveling_delays = true;
gantt.templates.leveling_delay_text = function(task, delay, unit) {
    return "delay " + delay + " d";
};
~~~

### Related samples
- [Resource leveling delay](https://docs.dhtmlx.com/gantt/samples/11_resources/16_leveling_delay.html)

### Details

Die Vorlage wird verwendet, wenn die Konfiguration [leveling_delays](api/config/leveling_delays.md) aktiviert ist. Ist der Bereich 40 px breit oder schmaler, zeigt Gantt den Text nicht darin an. Der Tooltip zeigt den Text weiterhin an.

### Related API
- [leveling_delays](api/config/leveling_delays.md)

### Related Guides
- [Resource Leveling and Paused Tasks](guides/resource-leveling.md#show-delay-in-timeline)

### Change log
- Hinzugefügt in v10.1
