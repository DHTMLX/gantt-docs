---
sidebar_label: baseline_text
title: baseline_text template
description: "定义显示在基线元素内部的文本内容"
---

# baseline_text
:::info
此功能仅在 PRO 版本中可用。 
:::
### Description {#description}

@short: 定义显示在基线元素内部的文本内容

@signature: baseline_text: (task: Task, baseline: Baseline, index: number) =\> string | number | void;

### Parameters {#parameters}

- `task` - (required) *Task* - 与基线关联的任务对象
- `baseline` - (required) *Baseline* - 基线对象本身
- `index` - (required) *number* - 基线在任务的 baselines 数组中的位置索引

### Returns {#returns}
- ` text` - (string | number | void) - 将作为基线元素 innerHTML 设置的 HTML 内容。默认返回空字符串。

### Example {#example}

~~~jsx
gantt.templates.baseline_text = function(task, baseline, index) {
    return "Baseline #" + (index + 1);
};
~~~

### Related samples {#related-samples}
- [显示基线](https://docs.dhtmlx.com/gantt/samples/04_customization/15_baselines.html)

### Related API {#related-api}
- [baselines](api/config/baselines.md)

### Related Guides {#related-guides}
- [时间线中的额外元素](guides/inbuilt-baselines.md)

### Change log {#change-log}
- 在 v9.0 中添加

