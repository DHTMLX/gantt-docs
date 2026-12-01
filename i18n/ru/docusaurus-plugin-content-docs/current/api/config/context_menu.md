---
sidebar_label: context_menu
title: конфигурация context_menu
description: "Настраивает встроенное контекстное меню по зонам"
---

# context_menu

### Description

@short: Настраивает встроенное контекстное меню по зонам

@signature: context_menu: boolean | IContextMenuConfig

### Example

~~~js
gantt.plugins({ context_menu: true });
gantt.config.context_menu = {
    task: ["edit", "|", "delete"],
    empty: false
};
gantt.init("gantt_here");
~~~

### Details

Чтобы использовать эту настройку, включите плагин `context_menu`.

Не задавайте настройку или установите `true`, чтобы использовать меню по умолчанию. Установите `false`, чтобы отключить все встроенные меню. Объектная форма принимает `task`, `link`, `empty` и `header`. Массив для зоны заменяет элементы по умолчанию. Установите для зоны `false`, чтобы отключить её, или не задавайте, чтобы сохранить значение по умолчанию.

Определения элементов, события и API времени выполнения описаны в руководстве [Context Menu](guides/context-menu.md).
