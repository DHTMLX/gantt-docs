---
sidebar_label: static_background_cells
title: static_background_cells config
description: "включает отрисовку выделенных ячеек в режиме static_background"
---

# static_background_cells
:::info
Эта функциональность доступна только в редакции PRO.
:::
### Description

@short: Включает отрисовку выделенных ячеек в режиме static_background

@signature: static_background_cells: boolean

### Example

~~~jsx
gantt.config.static_background_cells = false;
~~~

**Default value:** true

### Details

Эта настройка используется совместно с настройкой [static_background](api/config/static_background.md).
Когда оба **static background** и **static_background_cells** включены, 
gantt.config.static_background_cells = true (по умолчанию), Gantt отрисует и PNG-сетку, и выделенные ячейки (те, которым назначен CSS-класс из шаблона timeline_cell_class).

~~~js
gantt.config.static_background = true;
gantt.config.static_background_cells = true;// enabled by default
~~~

Если **static_background** включён, а **static_background_cells** отключён, Gantt отрисует только PNG-сетку, как это работало в версиях до 6.2.

~~~js
gantt.config.static_background = true;
gantt.config.static_background_cells = false;
~~~

Если **static_background** отключён, **static_background_cells** не оказывает никакого влияния.

~~~js
gantt.config.static_background = false;
~~~

Эту настройку можно использовать, чтобы вернуть поведение **static_background** к версии 6.1.

### Related API
- [static_background](api/config/static_background.md)

### Change log
- добавлено в v6.2 для совместимости с v6.1