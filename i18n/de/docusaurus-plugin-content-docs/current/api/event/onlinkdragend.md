---
sidebar_label: onLinkDragEnd
title: onLinkDragEnd event
description: "Wird ausgelöst, wenn das Ziehen einer neuen Abhängigkeitsverknüpfung endet."
---

# onLinkDragEnd

### Description

@short: Wird ausgelöst, wenn das Ziehen einer neuen Abhängigkeitsverknüpfung endet, einschließlich Ablegen ohne Erstellung einer Verknüpfung

@signature: onLinkDragEnd: (state: LinkDragState) =\> void;

### Parameters

- `state` ist der endgültige [Link-Drag-Zustand](api/event/onlinkdragmove.md#parameters) mit den IDs der Quell- und Zielaufgabe, den Endpunkt-Flags und dem Flag für den Landebereich.

### Details

Das Ereignis wird ausgelöst, bevor Gantt das Ablegen prüft oder eine Verknüpfung erstellt. Verwenden Sie es, um temporäre UI-Elemente wie eine Terminplanungsvorschau zu entfernen. Die Rückgabe von `false` hat keine Wirkung. Um das Erstellen einer Verknüpfung abzubrechen, verwenden Sie [onLinkCreated](api/event/onlinkcreated.md).

### Related API

- [onLinkDragStart](api/event/onlinkdragstart.md)
- [onLinkDragMove](api/event/onlinkdragmove.md)
- [isLinkAllowed](api/method/islinkallowed.md)

### Change log

- Hinzugefügt in v10.1.
