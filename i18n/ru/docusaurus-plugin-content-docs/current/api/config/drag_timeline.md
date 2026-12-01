---
sidebar_label: drag_timeline
title: drag_timeline конфигурация
description: "настраивает поведение расширения drag_timeline"
---

# drag_timeline

### Description

@short: Настраивает поведение расширения drag_timeline

@signature: drag_timeline: null | \{ ignore?: string; useKey?: string | boolean; render?: boolean; \}

### Example

~~~jsx
gantt.config.drag_timeline = {
    ignore:".gantt_task_line, .gantt_task_link",
    useKey: false,
    render: false
};
~~~

**Default value:** \{ useKey: false, ignore: ".gantt_task_line, .gantt_task_link" \}

### Related samples
- [Drag timeline](https://docs.dhtmlx.com/gantt/samples/02_extensions/27_drag_timeline.html)

### Details

:::note
Эта опция определена в расширении **drag_timeline**, поэтому необходимо активировать плагин [drag_timeline](guides/extensions-list.md#drag-timeline). 
:::

Значением конфигурации может быть либо объект, либо значение **null**; значение **null** отключает расширение.

~~~js
gantt.config.drag_timeline = null; // отключает расширение
~~~

Объект **drag_timeline** включает следующие свойства:


- **ignore** - (*string*) - CSS-селектор. Прокрутка таймлайна не будет активирована для элементов, которые соответствуют селектору

- **useKey** - (*string | boolean*) - если свойство указано, прокрутка таймлайна будет активирована только при нажатии указанного модификаторного ключа. Поддерживаемые значения: "ctrlKey", "shiftKey", "metaKey", "altKey"

- **render** - (*boolean*) - если свойство включено, прокрутка таймлайна будет повторно отрисована, когда прокрутка начата и когда она завершится