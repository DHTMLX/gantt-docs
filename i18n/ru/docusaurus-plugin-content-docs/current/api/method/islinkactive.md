---
sidebar_label: isLinkActive
title: isLinkActive method
description: "Проверяет, является ли связь фактически активной"
---

# isLinkActive

### Description

@short: Проверяет, является ли связь фактически активной

@signature: isLinkActive: (link: Link | string | number) =\> boolean

### Parameters

- `link` - (required) *Link | string | number* - объект связи или её идентификатор

### Returns

`true`, если флаг `active` связи отсутствует или равен `true`, а обе задачи на концах связи фактически активны. Возвращает `false` для неизвестного идентификатора связи или отсутствующей задачи на одном из концов.

### Example

~~~js
const active = gantt.isLinkActive(linkId);
~~~

### Related Guides

- [Неактивные задачи и связи](guides/inactive-tasks-links.md)

### Change log

- Добавлено в v10.1
