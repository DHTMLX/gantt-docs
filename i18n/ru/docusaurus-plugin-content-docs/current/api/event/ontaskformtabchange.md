---
sidebar_label: onTaskFormTabChange
title: onTaskFormTabChange event
description: "Срабатывает при смене активной вкладки в расширенной форме задачи"
---

# onTaskFormTabChange

### Description

@short: Срабатывает при смене активной вкладки в расширенной форме задачи

@signature: onTaskFormTabChange: (tabId: string, prevTabId: string) =\> void

### Parameters

- `tabId` - ID новой активной вкладки
- `prevTabId` - ID предыдущей активной вкладки

### Example

~~~js
gantt.attachEvent("onTaskFormTabChange", function (tabId, prevTabId) {
    console.log(prevTabId, tabId);
});
~~~

### Details

Требуется [расширенная форма задачи](guides/advanced-task-form.md). Чтобы получить или изменить активную вкладку, см. [API формы](guides/advanced-task-form.md#api).
