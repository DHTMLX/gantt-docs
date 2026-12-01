---
sidebar_label: onLinkDragStart
title: onLinkDragStart event
description: "Срабатывает, когда пользователь начинает перетаскивать новую связь между задачами."
---

# onLinkDragStart

### Description

@short: Срабатывает, когда пользователь начинает перетаскивать новую связь между задачами

@signature: onLinkDragStart: (sourceId: string | number, fromStart: boolean) =\> void;

### Parameters

- `sourceId` - ID задачи, из которой исходит связь
- `fromStart` - `true`, если пользователь начал перетаскивание от начала задачи, и `false`, если от окончания

### Details

Событие сообщает о начале перетаскивания. Возврат `false` не оказывает эффекта. Чтобы отменить создание связи, используйте [onLinkCreated](api/event/onlinkcreated.md).

### Related API

- [onLinkDragMove](api/event/onlinkdragmove.md)
- [onLinkDragEnd](api/event/onlinkdragend.md)
- [Previewing a new link](guides/auto-scheduling.md#previewing-a-new-link)

### Change log

- добавлено в версии v10.1
