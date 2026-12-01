---
sidebar_label: onLinkDragMove
title: onLinkDragMove event
description: "Срабатывает при перетаскивании новой связи между задачами."
---

# onLinkDragMove

### Description

@short: Срабатывает после того, как Gantt обновляет линию направления при перетаскивании новой связи между задачами

@signature: onLinkDragMove: (state: LinkDragState) =\> void;

### Parameters

- `state.link_source_id` - ID исходной задачи
- `state.link_target_id` - ID задачи под указателем или `null`
- `state.link_from_start` - определяет конечную точку источника: `true` для начала, `false` для окончания, `null`, если неизвестно
- `state.link_to_start` - определяет текущую конечную точку цели: `true` для начала, `false` для окончания
- `state.link_landing_area` - показывает, находится ли указатель над конечной точкой цели. Допустимой целью для отпускания может быть и полоса задачи

### Details

Событие нельзя отменить. Для ресурсоёмкой обработки, например [предварительного просмотра планирования](guides/auto-scheduling.md#previewing-a-new-link), ограничьте частоту обновлений или выполняйте их не чаще одного раза за кадр анимации. Состояние имеет ту же структуру, что и результат [getState("linksDnD")](api/method/getstate.md).

### Related API

- [onLinkDragStart](api/event/onlinkdragstart.md)
- [onLinkDragEnd](api/event/onlinkdragend.md)

### Change log

- добавлено в версии v10.1
