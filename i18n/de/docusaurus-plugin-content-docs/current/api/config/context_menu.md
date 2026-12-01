---
sidebar_label: context_menu
title: context_menu Konfiguration
description: "Konfiguriert das integrierte Kontextmenü nach Zonen"
---

# context_menu

### Description

@short: Konfiguriert das integrierte Kontextmenü nach Zonen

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

Aktivieren Sie das Plugin `context_menu`, um diese Einstellung zu verwenden.

Lassen Sie die Einstellung weg oder setzen Sie sie auf `true`, um die Standardmenüs zu verwenden. Setzen Sie sie auf `false`, um alle integrierten Menüs zu deaktivieren. Die Objektform akzeptiert `task`, `link`, `empty` und `header`. Das Array einer Zone ersetzt deren Standardeinträge. Setzen Sie eine Zone auf `false`, um sie zu deaktivieren, oder lassen Sie sie weg, um den Standard beizubehalten.

Informationen zu Eintragsdefinitionen, Ereignissen und der Laufzeit-API finden Sie im Guide [Context Menu](guides/context-menu.md).
