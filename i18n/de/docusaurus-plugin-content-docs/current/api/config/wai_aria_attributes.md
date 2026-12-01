---
sidebar_label: wai_aria_attributes
title: wai_aria_attributes Konfiguration
description: "Aktiviert WAI-ARIA-Unterstützung, damit die Komponente für Bildschirmleser erkennbar ist"
---

# wai_aria_attributes

### Description

@short: Aktiviert WAI-ARIA-Unterstützung, damit die Komponente für Bildschirmleser erkennbar ist

@signature: wai_aria_attributes: boolean

### Example

~~~jsx
gantt.config.wai_aria_attributes = true;
...
gantt.init("gantt_here");
~~~

**Standardwert:** undefined. Die ARIA-Ausgabe ist standardmäßig über
[`gantt.config.accessibility.aria`](api/config/accessibility.md) aktiviert.

### Details

Ein expliziter Wert `true` oder `false` hat Vorrang vor `gantt.config.accessibility.aria`. Verwenden Sie
`gantt.config.accessibility` für neue Konfigurationen.

Hinzugefügt in Version 4.1.

### Related Guides
- [Accessibility](guides/accessibility.md#wai-aria-attributes)