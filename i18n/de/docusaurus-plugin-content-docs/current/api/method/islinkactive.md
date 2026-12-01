---
sidebar_label: isLinkActive
title: isLinkActive Methode
description: "Prüft, ob eine Abhängigkeitsverknüpfung tatsächlich aktiv ist"
---

# isLinkActive

### Description

@short: Prüft, ob eine Abhängigkeitsverknüpfung tatsächlich aktiv ist

@signature: isLinkActive: (link: Link | string | number) =\> boolean

### Parameters

- `link` - (erforderlich) *Link | string | number* - das Link-Objekt oder die ID

### Returns

`true`, wenn das Flag `active` der Verknüpfung fehlt oder `true` ist und beide Endpunkt-Aufgaben
tatsächlich aktiv sind. Liefert `false` für eine unbekannte Link-ID oder eine fehlende Endpunkt-Aufgabe.

### Example

~~~js
const active = gantt.isLinkActive(linkId);
~~~

### Related Guides

- [Inactive Tasks and Links](guides/inactive-tasks-links.md)

### Change log

- Hinzugefügt in v10.1
