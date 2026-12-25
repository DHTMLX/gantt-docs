---
title: "Zeitbeschränkungs-Steuerelement"
sidebar_label: "Zeitbeschränkungs-Steuerelement"
---

# Zeitbeschränkungs-Steuerelement

:::info
Diese Funktionalität ist nur in der PRO-Edition verfügbar.
:::

Ein komplexes Steuerelement, das verwendet wird, um [Zeitbeschränkungen für Gantt-Aufgaben](guides/auto-scheduling.md#timeconstraintsfortasks) festzulegen.

![Zeitbeschränkungs-Steuerelement](/img/constraint_control.png)

~~~js {3}
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "constraint", type: "constraint" },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~


**Zugehöriges Beispiel**: [Automatische Planung ab Projektstart und Beschränkungen](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


## Initialisierung {#initialization}

Verwenden Sie die [Auflösung von Constraint-Konflikten](guides/auto-scheduling.md#resolving-constraint-conflicts), um Auswahlmöglichkeiten anzuzeigen, wenn das Speichern in der Lightbox einen neuen Abhängigkeitskonflikt verursacht.

Um das **constraint**-Steuerelement der Lightbox hinzuzufügen, befolgen Sie die untenstehenden Schritte:

1. Fügen Sie einen Abschnitt zur Lightbox-Konfiguration hinzu:

~~~js {3}
gantt.config.lightbox.sections = [
    { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
    { name: "constraint", type: "constraint" },
    { name: "time", type: "duration", map_to: "auto" }
];
~~~

2. Legen Sie eine Beschriftung für den Abschnitt fest:

~~~js
gantt.locale.labels.section_constraint = "Constraint";
~~~


**Zugehöriges Beispiel**: [Automatische Planung ab Projektstart und Beschränkungen](https://docs.dhtmlx.com/gantt/samples/02_extensions/19_constraints_scheduling.html)


## Eigenschaften {#properties}

Die folgenden Eigenschaften sind die wichtigsten und werden üblicherweise für das **constraint**-Steuerelement festgelegt (siehe die vollständige Liste [hier](api/config/lightbox.md)):

- **name** - (*string*) der Abschnittsname 
- **type** - (*string*) der Typ des [Abschnitts-Steuerelements](guides/default-edit-form.md#lightboxcontrols)

