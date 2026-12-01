---
sidebar_label: wbs
title: конфигурация wbs
description: "настраивает расширение хранимых кодов WBS"
---

# wbs

### Description

@short: Настраивает расширение хранимых кодов WBS

@signature: wbs: WBSConfig

### Example

~~~js
gantt.config.wbs = {
    fields: { code: "wbs_code", locked: "wbs_locked" },
    update_policy: "preserve",
    generate_on_create: true,
    generate_on_parse: false,
    mask: null
};
gantt.plugins({ wbs: true });
~~~

### Details

Задайте конфигурацию до активации расширения `wbs`. Расширение доступно в платных редакциях.

| Свойство | Тип | По умолчанию | Назначение |
| --- | --- | --- | --- |
| `fields` | `{ code: string; locked: string }` | `{ code: "wbs_code", locked: "wbs_locked" }` | Задаёт имена полей задачи, в которых хранятся код и флаг блокировки. Используйте разные непустые имена. Имена, начинающиеся с `$` или `_`, и зарезервированные поля, такие как `id`, `parent` и `start_date`, недопустимы. |
| `update_policy` | `"preserve" \| "reparent" \| "structure"` | `"preserve"` | Определяет, как структурные изменения влияют на хранимые коды. |
| `generate_on_create` | `boolean` | `false` | Присваивает код при добавлении задачи без него. |
| `generate_on_parse` | `boolean` | `false` | Заполняет отсутствующие коды после загрузки задач в Gantt. |
| `mask` | `WBSMask \| null` | `null` | Определяет префикс и последовательность нумерации для каждого уровня. По умолчанию генерируются числовые сегменты, разделённые точками. |

Используйте `gantt.ext.wbs.setMask(mask)`, чтобы проверить и изменить маску после активации.

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
