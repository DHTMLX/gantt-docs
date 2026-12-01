---
sidebar_label: accessibility
title: конфигурация accessibility
description: "Управляет выводом ARIA, объявлениями, контрастностью и не цветовыми подсказками"
---

# accessibility

### Description

@short: Управляет выводом ARIA, объявлениями, семантикой таблицы, контрастностью и не цветовыми подсказками

@signature: accessibility: object

### Properties

| Свойство | Тип | По умолчанию | Описание |
|---|---|---|---|
| `aria` | boolean | `true` | Выводить атрибуты ARIA. Явное значение [wai_aria_attributes](api/config/wai_aria_attributes.md) имеет приоритет. |
| `announcements` | boolean | `true` | Включает live-регионы, используемые `gantt.ext.accessibility.announce()`. Вывод ARIA также должен быть включён. |
| `grid_semantics` | boolean | `true` | Добавляет информацию о позиции в таблице, например количество и индексы строк и столбцов. |
| `colorblind_friendly` | boolean | `false` | Добавляет узоры и границы к отдельным индикаторам задач и ресурсов. |
| `increase_contrast` | boolean | `false` | Повышает контрастность текста в стандартной теме Terrace. |

### Example

~~~js
gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;
gantt.init("gantt_here");
~~~

### Details

Вызовите `gantt.render()` после изменения визуальных опций в уже инициализированной диаграмме. Чтобы проверить итоговое значение настройки ARIA, используйте
`gantt.ext.accessibility.isEnabled()`.

### Related Guides

- [Доступность](guides/accessibility.md)

### Change log

- Добавлено в v10.1
