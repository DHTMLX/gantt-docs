---
sidebar_label: wbs
title: wbs 配置
description: "配置存储式 WBS 编码扩展"
---

# wbs

### Description

@short: 配置存储式 WBS 编码扩展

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

请在激活 `wbs` 扩展之前设置该配置。该扩展在付费版本中可用。

| 属性 | 类型 | 默认值 | 作用 |
| --- | --- | --- | --- |
| `fields` | `{ code: string; locked: string }` | `{ code: "wbs_code", locked: "wbs_locked" }` | 指定用于存储编码和锁定标志的任务字段名。请使用不同的非空名称。以 `$` 或 `_` 开头的名称以及 `id`、`parent`、`start_date` 等保留字段均无效。 |
| `update_policy` | `"preserve" \| "reparent" \| "structure"` | `"preserve"` | 控制结构性编辑如何影响已存储的编码。 |
| `generate_on_create` | `boolean` | `false` | 在添加不带编码的任务时分配编码。 |
| `generate_on_parse` | `boolean` | `false` | 在 Gantt 加载任务后填充缺失的编码。 |
| `mask` | `WBSMask \| null` | `null` | 定义每一级的前缀和编号序列。默认生成以句点分隔的数字段。 |

激活后，使用 `gantt.ext.wbs.setMask(mask)` 验证并更改掩码。

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
