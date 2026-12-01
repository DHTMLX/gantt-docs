---
sidebar_label: onLinkDragEnd
title: onLinkDragEnd event
description: "Срабатывает, когда перетаскивание новой связи между задачами завершается."
---

# onLinkDragEnd

### Description

@short: Срабатывает, когда перетаскивание новой связи между задачами завершается, в том числе при отпускании, которое не создаёт связь

@signature: onLinkDragEnd: (state: LinkDragState) =\> void;

### Parameters

- `state` - итоговое [состояние перетаскивания связи](api/event/onlinkdragmove.md#parameters) с ID исходной и целевой задач, флагами конечных точек и флагом области приземления

### Details

Событие срабатывает до того, как Gantt проверит допустимость отпускания или создаст связь. Используйте его, чтобы убрать временные элементы интерфейса, например предварительный просмотр планирования. Возврат `false` не оказывает эффекта. Чтобы отменить создание связи, используйте [onLinkCreated](api/event/onlinkcreated.md).

### Related API

- [onLinkDragStart](api/event/onlinkdragstart.md)
- [onLinkDragMove](api/event/onlinkdragmove.md)
- [isLinkAllowed](api/method/islinkallowed.md)

### Change log

- добавлено в версии v10.1
