---
sidebar_label: step
title: step config
description: "definiert die Inkrementgröße der Zeitskala (X-Achse)"
---

# step

:::warning
Die Eigenschaft ist veraltet.
:::

### Description {#description}

@short: Bestimmt den Schritt der Zeitskala (X-Achse)

### Example {#example}

~~~jsx
gantt.config.scale_unit = "year";
gantt.config.step = 1;
gantt.config.date_scale = "%Y";

gantt.init("gantt_here");
~~~

### Related samples {#related-samples}
- [Schritt-Konfiguration für die Quartals-Skala](https://docs.dhtmlx.com/gantt/samples/03_scales/03_full_year.html)

### Details {#details}

:::note
Die **step**-Eigenschaft ist veraltet. Verwenden Sie stattdessen die **step**-Eigenschaft der [scales](api/config/scales.md): 
:::

~~~js
gantt.config.scales = [
    {unit: "month", step: 1, format: "%F, %Y"},
    {unit: "week", step: 1, format: weekScaleTemplate},
    {unit: "day", step: 1, format: "%D", css:daysStyle }
];
~~~

**Standardwert:** 1

### Related API {#related-api}
- [scale_unit](api/config/scale_unit.md)
- [date_scale](api/config/date_scale.md)

### Related Guides {#related-guides}
- [Einrichten der Skala](guides/configuring-time-scale.md#timestep)

### Change log {#change-log}
- seit v6.2 veraltet

