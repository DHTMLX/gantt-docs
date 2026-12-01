---
sidebar_label: process_resource_assignments
title: process_resource_assignments Konfiguration
description: "aktiviert/deaktiviert das Parsen der Ressourcenzuweisungen"
---

# process_resource_assignments

:::info
Diese Funktion ist nur in der PRO-Edition verfügbar. 
:::

### Description

@short: Aktiviert/deaktiviert das Parsen der Ressourcenzuweisungen

@signature: process_resource_assignments: boolean

### Example

~~~jsx
gantt.config.process_resource_assignments = false;
~~~

**Standardwert:** true

### Related samples
- [Ressourcenwerte bestimmten Tagen zuweisen](https://docs.dhtmlx.com/gantt/samples/11_resources/13_resource_assignments_for_days.html)

### Details

Wenn Sie [Ressourcen einer bestimmten Zeit einer Aufgabe zuweisen](guides/resource-management.md#resourceassignmenttime), setzt diese Funktion voraus, dass die Eigenschaft **process_resource_assignments** aktiviert ist.
Dies hängt damit zusammen, dass die Eigenschaft das Parsen der Werte aus [gantt.config.resource_property](api/config/resource_property.md) von Aufgaben in die internen Ressourcenzuweisungsobjekte ermöglicht. 

Auf diese Weise können Sie die Ressourcenzuweisungen über das DataStore-Objekt manipulieren, z. B. um das notwendige Zuweisungsobjekt abzurufen oder es zu aktualisieren.

Wenn Sie Ressourcen den Aufgaben jedoch nur zuweisen müssen, ohne Zeit oder Dauer der Zuweisung anzugeben, können Sie das Parsen der Zuweisungen über die Konfiguration deaktivieren:

~~~js
gantt.config.process_resource_assignments = false;
~~~

### Related Guides
- [Ressourcenverwaltung](guides/resource-management.md)

### Change log
- hinzugefügt in v7.1