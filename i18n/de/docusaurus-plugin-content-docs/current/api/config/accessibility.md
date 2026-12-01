---
sidebar_label: accessibility
title: accessibility Konfiguration
description: "Steuert ARIA-Ausgabe, Ansagen, Kontrast und nicht farbbasierte Hinweise"
---

# accessibility

### Description

@short: Steuert ARIA-Ausgabe, Ansagen, Grid-Semantik, Kontrast und nicht farbbasierte Hinweise

@signature: accessibility: object

### Properties

| Property | Typ | Standardwert | Beschreibung |
|---|---|---|---|
| `aria` | boolean | `true` | Gibt ARIA-Attribute aus. Ein expliziter Wert von [wai_aria_attributes](api/config/wai_aria_attributes.md) hat Vorrang. |
| `announcements` | boolean | `true` | Aktiviert die Live-Regionen, die von `gantt.ext.accessibility.announce()` verwendet werden. Die ARIA-Ausgabe muss ebenfalls aktiviert sein. |
| `grid_semantics` | boolean | `true` | Enthält Informationen zur Grid-Position, wie Zeilen- und Spaltenanzahl sowie Indizes. |
| `colorblind_friendly` | boolean | `false` | Fügt bestimmten Aufgaben- und Ressourcenindikatoren Muster und Begrenzungen hinzu. |
| `increase_contrast` | boolean | `false` | Erhöht den Textkontrast im Standard-Skin Terrace. |

### Example

~~~js
gantt.config.accessibility.increase_contrast = true;
gantt.config.accessibility.colorblind_friendly = true;
gantt.init("gantt_here");
~~~

### Details

Rufen Sie `gantt.render()` auf, nachdem Sie die visuellen Optionen eines bereits initialisierten Diagramms geändert haben. Verwenden Sie
`gantt.ext.accessibility.isEnabled()`, um die aufgelöste ARIA-Einstellung zu prüfen.

### Related Guides

- [Accessibility](guides/accessibility.md)

### Change log

- Hinzugefügt in v10.1
