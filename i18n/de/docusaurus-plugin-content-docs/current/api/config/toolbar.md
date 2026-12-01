---
sidebar_label: toolbar
title: toolbar Konfiguration
description: "Konfiguriert die integrierte Toolbar"
---

# toolbar

### Description

@short: Konfiguriert die integrierte Toolbar

@signature: toolbar: boolean | UIToolbarItemDef[] | UIToolbarConfig

### Example

~~~js
gantt.plugins({ toolbar: true, undo: true });
gantt.config.toolbar = {
    items: ["add_task", "|", "undo", "redo", "spacer", "theme"],
    css: "project-toolbar",
    collapseWidth: 480
};
gantt.init("gantt_here");
~~~

### Details

Aktivieren Sie das Plugin `toolbar`, um diese Einstellung zu verwenden.

- Lassen Sie die Einstellung weg oder setzen Sie sie auf `true`, um die Standardeinträge zu verwenden.
- Übergeben Sie ein Array von Eintragsdefinitionen oder ein Objekt mit einem `items`-Array, um die angezeigten Einträge auszuwählen.
- Verwenden Sie `css` in der Objektform, um dem Toolbar-Element eine Klasse hinzuzufügen.
- Verwenden Sie `overflow`, um festzulegen, wie die Toolbar mit geringer Breite umgeht: `"menu"` (Standard) behält eine Zeile bei und verschiebt Einträge, die nicht passen, in ein Menü "More", `"collapse"` legt alle nicht fixierten Einträge in ein einziges Burger-Menü, und `"wrap"` lässt Einträge auf weitere Zeilen umbrechen. Auch Einträge akzeptieren `overflow` (`"auto"`, `"never"` oder `"always"`). Siehe [Narrow screens](guides/toolbar.md#narrow-screens).
- Verwenden Sie `collapseWidth`, um eine Breite in CSS-px festzulegen. Mit `overflow: "menu"` wird die Toolbar zu einem einzelnen Menü zusammengeklappt, wenn sie schmaler als dieser Wert ist. Gemeint ist die Breite der Toolbar selbst, nicht die Breite des Viewports.
- Setzen Sie `toolbar` auf `false`, um die Standard-Toolbar-Zeile zu überspringen. Eine explizite Toolbar-Layout-Zelle bestimmt weiterhin ihre eigene Position im Layout.

Informationen zu den integrierten Einträgen, Eintragsdefinitionen und der Laufzeit-API finden Sie im Guide [Toolbar](guides/toolbar.md).
