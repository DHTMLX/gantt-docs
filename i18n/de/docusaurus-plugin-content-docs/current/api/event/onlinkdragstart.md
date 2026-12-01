---
sidebar_label: onLinkDragStart
title: onLinkDragStart event
description: "Wird ausgelöst, wenn der Benutzer beginnt, eine neue Abhängigkeitsverknüpfung zu ziehen."
---

# onLinkDragStart

### Description

@short: Wird ausgelöst, wenn der Benutzer beginnt, eine neue Abhängigkeitsverknüpfung zu ziehen

@signature: onLinkDragStart: (sourceId: string | number, fromStart: boolean) =\> void;

### Parameters

- `sourceId` ist die ID der Aufgabe, von der die Abhängigkeit ausgeht.
- `fromStart` ist `true`, wenn der Benutzer das Ziehen am Start der Aufgabe begonnen hat. Beim Ende ist der Wert `false`.

### Details

Das Ereignis meldet, dass ein Ziehvorgang begonnen hat. Die Rückgabe von `false` hat keine Wirkung. Um das Erstellen einer Verknüpfung abzubrechen, verwenden Sie [onLinkCreated](api/event/onlinkcreated.md).

### Related API

- [onLinkDragMove](api/event/onlinkdragmove.md)
- [onLinkDragEnd](api/event/onlinkdragend.md)
- [Previewing a new link](guides/auto-scheduling.md#previewing-a-new-link)

### Change log

- Hinzugefügt in v10.1.
