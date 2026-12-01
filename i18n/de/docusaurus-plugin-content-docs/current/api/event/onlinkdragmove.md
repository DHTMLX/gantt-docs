---
sidebar_label: onLinkDragMove
title: onLinkDragMove event
description: "Wird ausgelöst, während der Benutzer eine neue Abhängigkeitsverknüpfung zieht."
---

# onLinkDragMove

### Description

@short: Wird ausgelöst, nachdem Gantt die Richtungslinie beim Ziehen einer neuen Abhängigkeitsverknüpfung aktualisiert hat

@signature: onLinkDragMove: (state: LinkDragState) =\> void;

### Parameters

- `state.link_source_id` ist die ID der Quellaufgabe.
- `state.link_target_id` ist die Aufgabe unter dem Mauszeiger oder `null`.
- `state.link_from_start` kennzeichnet den Quell-Endpunkt. Der Wert ist `true` für den Start, `false` für das Ende oder `null`, wenn er unbekannt ist.
- `state.link_to_start` kennzeichnet den aktuellen Ziel-Endpunkt. Der Wert ist `true` für den Start oder `false` für das Ende.
- `state.link_landing_area` gibt an, ob sich der Mauszeiger über einem Ziel-Endpunkt befindet. Auch ein Aufgabenbalken kann ein gültiges Ablageziel sein.

### Details

Das Ereignis kann nicht abgebrochen werden. Bei aufwendigen Verarbeitungen wie einer [Terminplanungsvorschau](guides/auto-scheduling.md#previewing-a-new-link) sollten Sie die Aktualisierungen drosseln oder auf eine pro Animationsframe begrenzen. Der Zustand hat dieselbe Struktur wie das Ergebnis von [getState("linksDnD")](api/method/getstate.md).

### Related API

- [onLinkDragStart](api/event/onlinkdragstart.md)
- [onLinkDragEnd](api/event/onlinkdragend.md)

### Change log

- Hinzugefügt in v10.1.
