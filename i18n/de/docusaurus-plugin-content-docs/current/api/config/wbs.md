---
sidebar_label: wbs
title: wbs Konfiguration
description: "konfiguriert die Erweiterung für gespeicherte WBS-Codes"
---

# wbs

### Description

@short: Konfiguriert die Erweiterung für gespeicherte WBS-Codes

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

Legen Sie die Konfiguration fest, bevor Sie die Erweiterung `wbs` aktivieren. Die Erweiterung ist in kostenpflichtigen Editionen verfügbar.

| Property | Typ | Standardwert | Wirkung |
| --- | --- | --- | --- |
| `fields` | `{ code: string; locked: string }` | `{ code: "wbs_code", locked: "wbs_locked" }` | Benennt die Aufgabenfelder, die den Code und das Sperr-Flag speichern. Verwenden Sie unterschiedliche, nicht leere Namen. Namen, die mit `$` oder `_` beginnen, sowie reservierte Felder wie `id`, `parent` und `start_date` sind ungültig. |
| `update_policy` | `"preserve" \| "reparent" \| "structure"` | `"preserve"` | Steuert, wie sich strukturelle Änderungen auf gespeicherte Codes auswirken. |
| `generate_on_create` | `boolean` | `false` | Weist einen Code zu, wenn eine Aufgabe ohne Code hinzugefügt wird. |
| `generate_on_parse` | `boolean` | `false` | Füllt fehlende Codes, nachdem Gantt Aufgaben geladen hat. |
| `mask` | `WBSMask \| null` | `null` | Definiert das Präfix und die Nummerierungsfolge für jede Ebene. Standardmäßig werden numerische Segmente erzeugt, die durch Punkte getrennt sind. |

Verwenden Sie `gantt.ext.wbs.setMask(mask)`, um die Maske nach der Aktivierung zu validieren und zu ändern.

### Related Guides

- [WBS Codes and Task Numbering](guides/wbs-and-task-numbering.md)
