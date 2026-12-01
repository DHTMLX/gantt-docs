---
title: "Accessibility Conformance Report (VPAT 2.5)"
sidebar_label: "Konformitätsbericht (VPAT)"
description: "DHTMLX Gantt Accessibility Conformance Report auf Basis von VPAT 2.5 - Konformität mit WCAG 2.2 AA, Section 508 und EN 301 549."
---

# Accessibility Conformance Report

Dieser Bericht dokumentiert, wie DHTMLX Gantt die wichtigsten Barrierefreiheitsstandards erfüllt. Er folgt der Struktur von **VPAT® 2.5 (International Edition)**, sodass Sie ihn direkt mit Ihrer eigenen Beschaffungs- oder Compliance-Checkliste abgleichen können. Eine aufgabenorientierte Übersicht über die Barrierefreiheitsfunktionen und deren Konfiguration finden Sie im Leitfaden [Barrierefreiheit](guides/accessibility.md).

**Name of Product/Version:** DHTMLX Gantt v10.1.0

**Report Date:** Juli 2026

**Product Description:** DHTMLX Gantt ist eine interaktive JavaScript-Gantt-Chart-Komponente zum Erstellen von Oberflächen für die Projektplanung im Webbrowser. Sie rendert ein Task-Grid (Baumstruktur) neben einer Timeline und unterstützt Task-Abhängigkeiten, ein Ressourcen-Panel, Inline-Editoren und einen modalen Task-Editor (die „Lightbox“). Sie wird in eine Host-Webanwendung eingebettet.

**Contact Information:** [info@dhtmlx.com](mailto:info@dhtmlx.com)

## Hinweise

- Dieser Bericht bewertet DHTMLX Gantt in seiner **empfohlenen Barrierefreiheitskonfiguration**: Das Plugin `keyboard_navigation` ist **aktiviert**, die ARIA-Ausgabe ist aktiviert (`gantt.config.accessibility.aria` / `wai_aria_attributes`, standardmäßig an), und es ist ein AA-konformes Farbschema gewählt - entweder die speziellen Themes `contrast-black` / `contrast-white`, das integrierte **dark**-Theme oder der Standard-Light-Skin mit aktiviertem `gantt.config.accessibility.increase_contrast`. Wo ein Konformitätsgrad von dieser Konfiguration abhängt, weisen die Anmerkungen darauf hin. Anweisungen zur Einrichtung finden Sie im Leitfaden [Barrierefreiheit](guides/accessibility.md).
- DHTMLX Gantt ist **Webinhalt**, der von einer Host-Anwendung gerendert wird. Verantwortlichkeiten auf Seitenebene - der Seitentitel, `<html lang>`, Skip-/Bypass-Mechanismen und die seitenweite Navigation - liegen bei der Host-Anwendung und werden mit einer Erläuterung als *Nicht zutreffend* angegeben.
- In den WCAG-Tabellen wird nur die Antwort für **Web** ausgefüllt. Die Zeilen *Electronic Docs*, *Software*, *Closed* und *Authoring Tool* sind *Nicht zutreffend*: Das Produkt ist weder eigenständige (Nicht-Web-)Software noch geschlossene Funktionalität, ein Authoring-Tool oder elektronische Dokumentation.

**Evaluation Methods Used:** Die Tests wurden mit einer Kombination aus automatisierten Tests (axe-core in einem Headless-Browser), manueller Code-Prüfung des Komponentenquellcodes (Rollen, ARIA-Attribute, Tastaturverarbeitung und Plugin-Verhalten), Tests mit Hilfstechnologien (manuelle Durchläufe mit **NVDA + Firefox** und **JAWS + Chrome** unter Windows sowie **VoiceOver + Safari** unter macOS) und Browser-Overrides (Emulation von Farbsehschwächen, `prefers-reduced-motion: reduce`, `forced-colors: active`, 200%/400% Zoom und WCAG-Overrides für den Textabstand) durchgeführt.

## Anwendbare Standards / Richtlinien

| Standard / Richtlinie | Im Bericht enthalten |
|---|---|
| Web Content Accessibility Guidelines 2.0 | Level A (Nein) · Level AA (Nein) · Level AAA (Nein) |
| Web Content Accessibility Guidelines 2.1 | Level A (Nein) · Level AA (Nein) · Level AAA (Nein) |
| Web Content Accessibility Guidelines 2.2 | Level A (**Ja**) · Level AA (**Ja**) · Level AAA (Nein) |
| Revised Section 508 standards (published Jan 18, 2017; corrected Jan 22, 2018) | (**Ja**) |
| EN 301 549 - V3.1.1 (2019-11) and V3.2.1 (2021-03) | (**Ja**) |

*WCAG 2.0 und 2.1 werden nicht separat aufgeführt. Kriterien, die WCAG mit „2.1 and 2.2“ kennzeichnet, werden beantwortet, da sie Teil von WCAG 2.2 sind und in EN 301 549 referenziert werden.*

## Begriffe

- **Supports (Unterstützt):** Die Funktionalität des Produkts bietet mindestens eine Methode, die das Kriterium ohne bekannte Mängel erfüllt, oder erfüllt es mit gleichwertiger Erleichterung.
- **Partially Supports (Teilweise unterstützt):** Ein Teil der Funktionalität des Produkts erfüllt das Kriterium nicht.
- **Does Not Support (Nicht unterstützt):** Der Großteil der Funktionalität des Produkts erfüllt das Kriterium nicht.
- **Not Applicable (Nicht zutreffend):** Das Kriterium ist für das Produkt nicht relevant.

## WCAG 2.x Report

DHTMLX Gantt ist Webinhalt, daher wird unten nur die Antwort für **Web** ausgefüllt. „Erfordert das Plugin `keyboard_navigation`“ und „erfordert ARIA-Ausgabe (standardmäßig an)“ sind Konfigurationsabhängigkeiten, keine Mängel.

### Tabelle 1: Erfolgskriterien, Level A

| Kriterium | Konformitätsgrad | Anmerkungen und Erläuterungen |
|---|---|---|
| **1.1.1** Non-text Content | Unterstützt | Task-Balken stellen `role="img"` mit einem beschreibenden `aria-label` bereit (Typ, Name, Termine, Dauer, Fortschritt). Grid-Aktionssymbole (Hinzufügen `+`, Baum auf-/zuklappen) sind `role="button"` mit zugänglichen Namen; dekorative Symbole sind `aria-hidden`. Die Ressourcenauslastung wird als Text („X of Y hours“) bereitgestellt, nicht nur über Farbe oder Höhe. Die Labels sind über `gantt.ext.accessibility.labels.*` anpassbar. |
| **1.2.1** Audio-only and Video-only (Prerecorded) | Nicht zutreffend | Das Produkt enthält keine Audio- oder Videoinhalte. |
| **1.2.2** Captions (Prerecorded) | Nicht zutreffend | Keine aufgezeichneten Multimediainhalte. |
| **1.2.3** Audio Description or Media Alternative (Prerecorded) | Nicht zutreffend | Keine aufgezeichneten Multimediainhalte. |
| **1.3.1** Info and Relationships | Unterstützt | Das Grid verwendet die Rollen `treegrid` → `row` → `gridcell`/`columnheader`. Im Zeilenfokus-Modus stellt die angesagte Zeile Typ, `aria-level`, `aria-expanded`, `aria-selected`, `aria-posinset`/`aria-setsize` sowie Zeilen-/Spaltenanzahl und -indizes bereit; Abhängigkeiten werden als Text in den Spalten Predecessors/Successors dargestellt; die Zellen der Timeline-Skala sind `columnheader`. Erfordert ARIA-Ausgabe (standardmäßig an). |
| **1.3.2** Meaningful Sequence | Unterstützt | DOM-/Lesereihenfolge folgt der visuellen Reihenfolge; die Fokusreihenfolge ist logisch (Task-Grid → dazwischenliegende Layout-Zellen → Ressourcen-Grid → Ressourcen-Timeline). |
| **1.3.3** Sensory Characteristics | Unterstützt | Anweisungen und Labels stützen sich nicht allein auf Form, Größe oder räumliche Position; interaktive Elemente haben Text- oder ARIA-Namen. |
| **1.4.1** Use of Color | Unterstützt | Nicht farbbasierte Hinweise sind im Produkt integriert und werden mit `gantt.config.accessibility.colorblind_friendly` aktiviert (standardmäßig aus): eine Linie an der Fortschrittsgrenze, eine Schraffur auf Projektbalken, eine Kontur/ein Schatten bei kritischen Tasks und eine Schraffur bei überlasteten Ressourcenzellen. Geprüft unter Protanopie / Deuteranopie / Tritanopie / Achromatopsie. Zur Erfüllung des Kriteriums muss die Option aktiviert werden - eine unterstützte Methode erfüllt es. |
| **1.4.2** Audio Control | Nicht zutreffend | Das Produkt gibt keinen automatisch abgespielten Ton aus. |
| **2.1.1** Keyboard | Unterstützt | Mit aktiviertem Plugin `keyboard_navigation`: Das Grid ist fokussierbar; Pfeiltasten/Pos1/Ende bewegen den Fokus; Leertaste wählt aus; Enter öffnet die Lightbox; Strg+←/→ klappt auf/zu; Strg+Enter erstellt und Entf löscht einen Task. Das Ressourcen-Panel und das Grid der Ressourcenzuweisungen in der Lightbox sind per Tastatur bedienbar. Verschieben/Größe ändern/Fortschritt ohne Ziehen sind über das Lightbox-Formular und benutzerdefinierte Shortcuts (`gantt.ext.keyboardNavigation.addShortcut`) möglich; Abhängigkeits-Links werden über den Inline-Editor für Vorgänger erstellt. Die Tastaturbedienung erfordert das Plugin `keyboard_navigation` (beabsichtigt; dokumentiert). |
| **2.1.2** No Keyboard Trap | Unterstützt | Der Fokus wird nie unbeabsichtigt eingeschlossen; der Fokus-Trap des modalen Lightbox-Dialogs ist beabsichtigt und wird mit Esc gelöst, wobei der Fokus zum Grid zurückkehrt. Erfordert das Plugin `keyboard_navigation` für die Fokusverwaltung im Modal. |
| **2.1.4** Character Key Shortcuts | Unterstützt | Shortcuts verwenden Modifikatortasten (Strg/Cmd + Taste); es gibt keine Ein-Zeichen-Shortcuts, die einen Mechanismus zum Deaktivieren oder Neuzuordnen erfordern würden. |
| **2.2.1** Timing Adjustable | Unterstützt | Das Produkt setzt der Benutzerinteraktion keine Zeitlimits. |
| **2.2.2** Pause, Stop, Hide | Unterstützt | Keine sich automatisch aktualisierenden, bewegten, blinkenden oder scrollenden Inhalte, die länger als 5 Sekunden dauern. |
| **2.3.1** Three Flashes or Below Threshold | Unterstützt | Kein Inhalt blinkt öfter als dreimal pro Sekunde. |
| **2.4.1** Bypass Blocks | Nicht zutreffend | Gilt für vollständige Webseiten mit wiederholten Blöcken. Das Gantt ist eine einzelne eingebettete Komponente; Skip-Links und die Landmark-Struktur liegen in der Verantwortung der Host-Anwendung. |
| **2.4.2** Page Titled | Nicht zutreffend | Der `<title>` der Seite liegt bei der Host-Anwendung. |
| **2.4.3** Focus Order | Unterstützt | Die Fokusreihenfolge entspricht der logischen/visuellen Reihenfolge; beim Schließen der Lightbox kehrt der Fokus zur ursprünglichen Grid-Zeile zurück. Erfordert das Plugin `keyboard_navigation`. |
| **2.4.4** Link Purpose (In Context) | Nicht zutreffend | Die Oberfläche enthält keine Navigations-Hyperlinks. „Links“ in einem Gantt sind Task-**Abhängigkeiten** (Datenbeziehungen), die als lesbarer Text in den Spalten Predecessors/Successors bereitgestellt werden. |
| **2.5.1** Pointer Gestures | Unterstützt | Es sind keine Multipoint- oder pfadbasierten Gesten erforderlich; Ziehvorgänge verwenden einen einzelnen Zeiger und haben alle Alternativen ohne Ziehen (siehe 2.5.7). |
| **2.5.2** Pointer Cancellation | Unterstützt | Funktionen werden beim Loslassen ausgelöst; ein Ziehvorgang kann vor dem Abschluss abgebrochen werden (Rückkehr zum Ursprung / Esc). |
| **2.5.3** Label in Name | Unterstützt | Die zugänglichen Namen der Steuerelemente enthalten ihren sichtbaren Label-Text; Icon-Buttons (Grid `+`, Baum-Umschalter) stellen `role="button"` + `aria-label` bereit. |
| **2.5.4** Motion Actuation | Nicht zutreffend | Keine Funktion wird durch Geräte- oder Benutzerbewegung bedient. |
| **3.1.1** Language of Page | Nicht zutreffend | `<html lang>` liegt bei der Host-Anwendung. (Mitgelieferte Beispielseiten setzen `lang="en"` als gute Praxis.) |
| **3.2.1** On Focus | Unterstützt | Das Setzen des Fokus auf eine Komponente löst keine unerwartete Kontextänderung aus. |
| **3.2.2** On Input | Unterstützt | Das Ändern des Werts eines Formularelements verursacht nicht automatisch eine unerwartete Kontextänderung. |
| **3.2.6** Consistent Help (2.2 only) | Nicht zutreffend | Das Widget bietet keinen Hilfemechanismus; die einheitliche Platzierung von Hilfe ist Sache der Host-Anwendung. |
| **3.3.1** Error Identification | Nicht zutreffend | Das Produkt hat kein integriertes Design zur Fehleranzeige. Die integrierten Datums-/Zeit-Editoren korrigieren Eingaben außerhalb des gültigen Bereichs beim Speichern automatisch (`onLightboxSave`), sodass kein ungültiger Zustand angezeigt wird. Wenn ein Integrator eine eigene Validierung hinzufügt, liegt die Kennzeichnung des fehlerhaften Felds in seiner Verantwortung. |
| **3.3.2** Labels or Instructions | Unterstützt | Lightbox-Abschnitte sind beschriftet („Description“, „Type“, „Time period“), und jedes Formularelement stellt einen zugänglichen Namen bereit. |
| **3.3.7** Redundant Entry (2.2 only) | Nicht zutreffend | Das Widget hat keinen mehrstufigen Prozess, der bereits eingegebene Informationen erneut abfragt. |
| **4.1.1** Parsing | Unterstützt | Gemäß dem Erratum vom September 2023 wird dieses Kriterium für WCAG 2.0/2.1, EN 301 549 und Revised 508 stets als unterstützt gewertet. In WCAG 2.2 ist es veraltet/entfernt. |
| **4.1.2** Name, Role, Value | Unterstützt | Umfassende Rollen/Namen/Zustände: ein benanntes `treegrid` mit Anzahlen/Indizes; Zeilen tragen Typ/Ebene/aufgeklappt/ausgewählt; die Lightbox ist ein benanntes `role="dialog"` + `aria-modal="true"`; Quick-Info ist ein benannter nicht modaler Dialog; Ressourcenzellen verwenden echte Grid-Semantik; alle Lightbox-Steuerelemente sind benannt. Erfordert ARIA-Ausgabe (standardmäßig an). |

### Tabelle 2: Erfolgskriterien, Level AA

| Kriterium | Konformitätsgrad | Anmerkungen und Erläuterungen |
|---|---|---|
| **1.2.4** Captions (Live) | Nicht zutreffend | Keine Live-Multimediainhalte. |
| **1.2.5** Audio Description (Prerecorded) | Nicht zutreffend | Kein aufgezeichnetes Video. |
| **1.3.4** Orientation | Unterstützt | Der Inhalt ist nicht auf eine einzelne Anzeigeausrichtung beschränkt. |
| **1.3.5** Identify Input Purpose | Nicht zutreffend | Die Formulare des Produkts erfassen Task-/Planungsdaten, nicht die persönlichen Daten des Benutzers, die von der WCAG-Liste für den Eingabezweck abgedeckt werden. |
| **1.4.3** Contrast (Minimum) | Unterstützt | Die speziellen Themes `contrast-black` / `contrast-white` und das integrierte **dark**-Theme erfüllen es sofort, und für den Standard-Light-Skin (terrace) hebt `gantt.config.accessibility.increase_contrast` (standardmäßig aus) den Kontrast auf AA an. Zur Erfüllung des Kriteriums muss eines dieser Themes gewählt oder `increase_contrast` aktiviert werden. |
| **1.4.4** Resize Text | Unterstützt | Text kann ohne Verlust von Inhalt oder Funktionalität auf 200% vergrößert werden; Grid und Balken bleiben intakt. |
| **1.4.5** Images of Text | Unterstützt | Text wird als echter Text gerendert, nicht als Textbild. |
| **1.4.10** Reflow | Unterstützt | Der Inhalt wird bei 400% Zoom umgebrochen bzw. scrollt. Als Daten-Grid mit Timeline ist ein zweidimensionales Layout für den Inhalt wesentlich, wofür das Kriterium zweidimensionales Scrollen zulässt. |
| **1.4.11** Non-text Contrast | Unterstützt | Der Fokusindikator ist ein 2px breiter Innenring in der Primärfarbe des Themes (sichtbar in Standard- und Kontrast-Themes). Unter `forced-colors: active` behalten Balken ihre Füllung (`forced-color-adjust:none`) mit einem `CanvasText`-Rahmen, und Links/Histogramm werden in `CanvasText` umgefärbt. |
| **1.4.12** Text Spacing | Unterstützt | Das Anwenden der WCAG-Overrides für den Textabstand schneidet keinen Text in Grid-Zellen oder auf Balken ab. |
| **1.4.13** Content on Hover or Focus | Unterstützt | Tooltips sind überfahrbar, bleiben bestehen und lassen sich mit `Esc` schließen, ohne den Zeiger zu bewegen. |
| **2.4.5** Multiple Ways | Nicht zutreffend | Gilt für das Auffinden von Seiten innerhalb einer Menge von Webseiten; für eine einzelne eingebettete Komponente nicht relevant (Sache der Host-Anwendung). |
| **2.4.6** Headings and Labels | Unterstützt | Spaltenköpfe haben beschreibende zugängliche Namen; Lightbox-Abschnitte sind beschriftet, und jedes darin enthaltene Steuerelement stellt einen zugänglichen Namen bereit. |
| **2.4.7** Focus Visible | Unterstützt | Ein deutlicher 2px-Fokusring wird auf fokussierbaren Grid-Elementen und Steuerelementen angezeigt. Der Grid-Fokus erfordert das Plugin `keyboard_navigation`. |
| **2.4.11** Focus Not Obscured (Minimum) (2.2 only) | Unterstützt | Ein fokussiertes Element wird nicht von fixierten Kopfzeilen, Symbolleisten oder Scrollleisten verdeckt. |
| **2.5.7** Dragging Movements (2.2 only) | Unterstützt | Jeder Ziehvorgang hat eine Alternative ohne Ziehen: Termine/Dauer über das Lightbox-Formular; Verschieben/Größe ändern/Fortschritt über Tastatur-Shortcuts (`addShortcut`); Abhängigkeits-Links über den Inline-Editor für Vorgänger. Die Shortcuts für Verschieben/Größe ändern/Fortschritt erfordern das Plugin `keyboard_navigation` sowie eine kleine dokumentierte Anpassung. |
| **2.5.8** Target Size (Minimum) (2.2 only) | Unterstützt | Interaktive Ziele erfüllen ≥24×24 CSS-px: Baum-Umschaltsymbol 24×35, Trefferfläche des Spaltengriffs 24×36, Größenänderungs-Griffe der Tasks 24×24 (optisch unverändert; Trefferfläche vergrößert). |
| **3.1.2** Language of Parts | Nicht zutreffend | Das Widget mischt keine Sprachen in seinen Inhalten; die Sprache liegt beim Host. |
| **3.2.3** Consistent Navigation | Nicht zutreffend | Gilt für eine Menge von Webseiten; Sache der Host-Anwendung. |
| **3.2.4** Consistent Identification | Unterstützt | Komponenten mit derselben Funktion werden im gesamten Widget einheitlich gekennzeichnet. |
| **3.3.3** Error Suggestion | Nicht zutreffend | Das Produkt hat keine integrierte Fehleranzeige (siehe 3.3.1), daher gibt es keinen erkannten Eingabefehler, für den eine Korrektur vorgeschlagen werden könnte. Jede vom Integrator hinzugefügte benutzerdefinierte Validierung verantwortet den Text für den Korrekturvorschlag. |
| **3.3.4** Error Prevention (Legal, Financial, Data) | Unterstützt | Das Löschen von Tasks ist umkehrbar/abgesichert - vor dem Löschen wird ein Bestätigungsdialog angezeigt, und Aktionen lassen sich rückgängig machen. |
| **3.3.8** Accessible Authentication (Minimum) (2.2 only) | Nicht zutreffend | Das Produkt führt keine Authentifizierung durch. |
| **4.1.3** Status Messages | Unterstützt | Eine visuell verborgene `aria-live`-Region kündigt dynamische Änderungen an, ohne den Fokus zu bewegen: Ergebnisse von Ziehen/Größenänderung/Fortschritt und Änderungen der Sortierrichtung („Sorted by <column>, ascending“). Erfordert ARIA-Ausgabe (standardmäßig an). |

## Revised Section 508 Report

WCAG-zugeordnete Bestimmungen werden im obigen WCAG 2.x Report beantwortet und hier referenziert. Kapitel 4 (Hardware) ist nicht zutreffend - DHTMLX Gantt ist eine Softwarekomponente ohne Hardware oder physische Bedienelemente.

### Chapter 3: Functional Performance Criteria

| Kriterium | Konformitätsgrad | Anmerkungen und Erläuterungen |
|---|---|---|
| 302.1 Without Vision | Unterstützt | Mit einem Screenreader (NVDA/JAWS/VoiceOver) bedienbar über das Treegrid, Text-Labels, Live-Region-Ansagen und das Tastaturmodell (erfordert das Plugin `keyboard_navigation`). Siehe WCAG 1.3.1, 4.1.2, 4.1.3. |
| 302.2 With Limited Vision | Unterstützt | Zoom bis 400%, Textvergrößerung, Textabstand und Forced Colors werden unterstützt. AA-Kontrast wird von den integrierten Dark- und Kontrast-Themes sofort erfüllt sowie vom Standard-Skin mit aktiviertem `accessibility.increase_contrast` (siehe 1.4.3). |
| 302.3 Without Perception of Color | Unterstützt | Nicht farbbasierte Hinweise sind integriert und werden über `accessibility.colorblind_friendly` aktiviert; geprüft unter Farbsehschwäche-Simulation (siehe 1.4.1). |
| 302.4 Without Hearing | Unterstützt | Es werden keine Informationen über Ton vermittelt. |
| 302.5 With Limited Hearing | Unterstützt | Es werden keine Informationen über Ton vermittelt. |
| 302.6 Without Speech | Unterstützt | Für die Bedienung des Produkts ist keine Spracheingabe erforderlich. |
| 302.7 With Limited Manipulation | Unterstützt | Vollständig per Tastatur bedienbar (erfordert das Plugin `keyboard_navigation`); Zeigerziele erfüllen ≥24×24 px; keine pfadbasierten Gesten. |
| 302.8 With Limited Reach and Strength | Unterstützt | Per Tastatur bedienbar; keine Anforderungen an physische Reichweite, Kraft oder Timing. |
| 302.9 With Limited Language, Cognitive, and Learning Abilities | Unterstützt | Klare, einheitliche Labels; umkehrbare Aktionen (Rückgängig, Löschbestätigung); anpassbare ARIA-Beschreibungen. |

### Chapter 5: Software

| Kriterium | Konformitätsgrad | Anmerkungen und Erläuterungen |
|---|---|---|
| 501.1 Scope - Incorporation of WCAG 2.0 AA | Siehe Abschnitt WCAG 2.x | Siehe den obigen WCAG 2.x Report. |
| 502 Interoperability with Assistive Technology | Nicht zutreffend | Gilt für Nicht-Web-Software (Plattform). DHTMLX Gantt ist Webinhalt, der standardmäßiges DOM/ARIA für den Accessibility-Tree des Browsers bereitstellt; die Interoperabilität wird durch die WCAG-Ergebnisse abgedeckt (Clause 9 / 501.1). |
| 503 Applications | Nicht zutreffend | Gilt für Nicht-Web-Plattformsoftware; das Produkt ist Webinhalt. Die Berücksichtigung von Benutzereinstellungen (`prefers-reduced-motion`, `forced-colors`) ist dennoch implementiert. |
| 504.2 Content Creation or Editing | Nicht zutreffend | DHTMLX Gantt ist kein Authoring-Tool für Webinhalte (es bearbeitet Projekt-/Planungsdaten, keine barrierefreiheitsrelevanten Webinhalte). |

### Chapter 6: Support Documentation and Services

| Kriterium | Konformitätsgrad | Anmerkungen und Erläuterungen |
|---|---|---|
| 602.2 Accessibility and Compatibility Features | Unterstützt | Die Dokumentation beschreibt die Barrierefreiheitsfunktionen des Produkts: Der Leitfaden [Barrierefreiheit](guides/accessibility.md) behandelt die WAI-ARIA-Ausgabe, die Tastaturnavigation und die Hochkontrast-Themes zusammen mit der zugehörigen API (`gantt.ext.accessibility`, `gantt.config.accessibility`). |
| 602.3 Electronic Support Documentation | Unterstützt (siehe Abschnitt WCAG 2.x) | Die Dokumentationsseite wird als Webinhalt bereitgestellt und erfüllt WCAG 2.2 AA (Links im Inhalt tragen eine nicht farbbasierte Unterstreichung, der aktive Menüeintrag einen Formhinweis, und der Farbkontrast erfüllt AA). Geprüft mit axe sowie einem manuellen Screenreader-Durchlauf. |
| 602.4 Alternate Formats for Non-Electronic Support Documentation | Nicht zutreffend | Die Dokumentation wird ausschließlich elektronisch bereitgestellt; es gibt keine nicht elektronischen (gedruckten) Support-Dokumente. |
| 603.2 Information on Accessibility and Compatibility Features | Unterstützt | Die Barrierefreiheitsfunktionen des Produkts sind öffentlich dokumentiert (Leitfaden Barrierefreiheit) und können auf Anfrage über den Support-Kanal bereitgestellt werden. |
| 603.3 Accommodation of Communication Needs | Unterstützt | Der Support erfolgt über einen textbasierten E-Mail-Kanal; Benutzer interagieren über ihre eigene Hilfstechnologie. |

## EN 301 549 Report

Clause 9 (Web) entspricht direkt dem obigen WCAG 2.x Report und ist die inhaltliche Bewertung für dieses Webprodukt. Die Clauses zu Telefonie, Video und Hardware (Clauses 6, 7, 8, 13) sind nicht zutreffend.

### Clause 4: Functional Performance Statements

Diese spiegeln die Ergebnisse von Section 508 Chapter 3 wider (gleiche Schlussfolgerungen).

| Kriterium | Konformitätsgrad | Anmerkungen und Erläuterungen |
|---|---|---|
| 4.2.1 Usage without vision | Unterstützt | Siehe 508 302.1 (mit Screenreader bedienbar über Treegrid, Labels und Live-Region; erfordert das Plugin `keyboard_navigation`). |
| 4.2.2 Usage with limited vision | Unterstützt | Siehe 508 302.2 (AA-Kontrast über die integrierten Dark-/Kontrast-Themes oder `accessibility.increase_contrast`; Zoom/Reflow werden unterstützt). |
| 4.2.3 Usage without perception of colour | Unterstützt | Siehe 508 302.3 (integrierte nicht farbbasierte Hinweise über `accessibility.colorblind_friendly`). |
| 4.2.4 Usage without hearing | Unterstützt | Es werden keine Informationen über Ton vermittelt. |
| 4.2.5 Usage with limited hearing | Unterstützt | Es werden keine Informationen über Ton vermittelt. |
| 4.2.6 Usage with no or limited vocal capability | Unterstützt | Keine Spracheingabe erforderlich. |
| 4.2.7 Usage with limited manipulation or strength | Unterstützt | Per Tastatur bedienbar; Ziele ≥24px; keine Gesten. |
| 4.2.8 Usage with limited reach | Unterstützt | Keine Anforderungen an physische Reichweite (Softwarekomponente). |
| 4.2.9 Minimize photosensitive seizure triggers | Unterstützt | Keine blinkenden Inhalte (siehe 2.3.1). |
| 4.2.10 Usage with limited cognition, language or learning | Unterstützt | Klare einheitliche Labels; umkehrbare Aktionen. |
| 4.2.11 Privacy | Unterstützt | Barrierefreiheitsfunktionen verwenden dieselbe Oberfläche wie für alle anderen; es gibt keinen separaten, weniger privaten Modus. |

### Clause 5: Generic Requirements

**Überwiegend nicht zutreffend.** Clause 5 behandelt geschlossene Funktionalität und hardwareartige Anforderungen. DHTMLX Gantt ist offene Websoftware, die mit der Hilfstechnologie der Plattform/des Browsers zusammenarbeitet, daher sind die Unterklauseln zu geschlossener Funktionalität, Biometrie (5.3), Bedienteilen (5.5) und dem Status von Feststell-/Umschaltelementen (5.6) nicht zutreffend. Wo eine generische Anforderung durch normale AT-Unterstützung erfüllt wird, ist sie durch Clause 9 (Web) / die WCAG-Ergebnisse abgedeckt.

### Clause 9: Web

**Siehe Abschnitt WCAG 2.x.** Die Clauses 9.1.1.1-9.4.1.3 entsprechen den WCAG 2.2 Level A/AA-Ergebnissen in den Tabellen 1 und 2 oben.

### Clause 11: Software

**Nicht zutreffend (bewertet unter Clause 9).** DHTMLX Gantt ist Webinhalt, der unter Clause 9 (Web) bewertet wird; es ist keine Nicht-Web-Software. Die WCAG-zugeordneten Software-Bestimmungen (11.1.1.1-11.4.1.3) werden durch die WCAG 2.x-Ergebnisse abgedeckt. 11.8.2 (Accessible content creation) ist nicht zutreffend - das Produkt ist kein Authoring-Tool.

### Clause 12: Documentation and Support Services

| Kriterium | Konformitätsgrad | Anmerkungen und Erläuterungen |
|---|---|---|
| 12.1.1 Accessibility and compatibility features | Unterstützt | Der Leitfaden [Barrierefreiheit](guides/accessibility.md) dokumentiert die A11y-Funktionen des Produkts (WAI-ARIA-Ausgabe, Tastaturnavigation, Hochkontrast-Themes) und die API `gantt.ext.accessibility`. |
| 12.1.2 Accessible documentation | Unterstützt (siehe Abschnitt WCAG 2.x) | Die Dokumentationsseite erfüllt WCAG 2.2 AA; geprüft mit axe sowie einem manuellen Screenreader-Durchlauf (siehe 508 602.3). |
| 12.2.2 Information on accessibility and compatibility features | Unterstützt | Barrierefreiheitsfunktionen sind öffentlich dokumentiert und können vom Support auf Anfrage bereitgestellt werden. |
| 12.2.3 Effective communication | Unterstützt | Der Support erfolgt über einen textbasierten E-Mail-Kanal; Benutzer interagieren über ihre eigene Hilfstechnologie. |
| 12.2.4 Accessible documentation | Unterstützt (siehe Abschnitt WCAG 2.x) | Gleiche Grundlage wie 12.1.2 - die Dokumentationsseite erfüllt WCAG 2.2 AA. |

## Rechtlicher Hinweis

Dieser Bericht dient ausschließlich Informationszwecken und beschreibt die Barrierefreiheit der genannten Produktversion zum Berichtsdatum. Er wird „wie besehen“ ohne jegliche Gewährleistung bereitgestellt und stellt keine vertragliche Verpflichtung oder Garantie dar. Die Unterstützung der Barrierefreiheit kann sich in späteren Releases ändern, und die Ergebnisse gelten für die bewertete Konfiguration. „VPAT“ und „Voluntary Product Accessibility Template“ sind eingetragene Dienstleistungsmarken des Information Technology Industry Council (ITI).
