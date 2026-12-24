---
title: "Angular Gantt"
sidebar_label: Angular Gantt
description: "DHTMLX Gantt in Angular mit dem offiziellen Wrapper installieren, konfigurieren und verwenden."
---

Angular Gantt ist der offizielle Angular-Wrapper für DHTMLX Gantt. Es bietet Ihnen eine Angular-Komponenten-API für das Diagramm, während der Zugriff auf die vollständige Gantt-Engine erhalten bleibt.

:::tip KI-gestützte Entwicklung
Wenn Sie einen KI-Codierassistenten verwenden, kann die [DHTMLX Angular Gantt Agent Skill](integrations/ai-tools/agent-skills.md#available-skills) ihm dabei helfen, korrekte Wrapper-Integrationsmuster zu befolgen – übereinstimmende CSS-Imports sicherzustellen, eine explizite Höhenkette bereitzustellen, ein Datenbesitzmodell auszuwählen, Datumswerte rund um `data.save` / `data.batchSave` zu normalisieren und das App-Theme durch Gantt-CSS-Variablen abzubilden. Für eine Echtzeit-API-Referenz verbinden Sie den [DHTMLX MCP Server](integrations/ai-tools/mcp-server.md).
:::

## Was Sie mit dem Wrapper erhalten {#what-you-get-with-the-wrapper}

- Deklarative Eingaben für `tasks`, `links`, `config`, `templates`, `plugins`, `theme` und `locale`.
- Inkrementelle Synchronisierung für Aktualisierungen von Aufgaben/Verknüpfungen mit erneutem Parsen als Fallback bei größeren Änderungen.
- Daten-Transport-Callbacks über `data.load`, `data.save` und `data.batchSave`.
- Ereignisregistrierung über die `events`-Map und Lebenszykluszugriff über `(ready)`.
- Rendering von Angular-Komponenten innerhalb von Gantt-Vorlagen über `templateComponent(...)`.
- Unterstützung fortgeschrittener Datensätze und Funktionen (`resources`, `resourceAssignments`, `baselines`, `calendars`, `markers`, `groupTasks`, `resourceFilter`).

~~~ts
import { Component } from '@angular/core';
import { DhxGanttComponent } from '@dhtmlx/trial-angular-gantt';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DhxGanttComponent],
  template: `
    <div style="height: 520px;">
      <dhx-gantt [tasks]="tasks" [links]="links"></dhx-gantt>
    </div>
  `,
})
export class AppComponent {
  tasks = [{ id: 1, text: 'Task', start_date: '2026-02-02 00:00', duration: 3, parent: 0 }];
  links = [];
}
~~~

Wenn Sie zuerst die vollständige Fähigkeitsübersicht wünschen, beginnen Sie mit [Angular Gantt Überblick](integrations/angular/overview.md).

## Empfohlener Lernpfad {#recommended-learning-path}

Folgen Sie dieser Reihenfolge, wenn Sie neu beim Wrapper sind:

1. [Installation](integrations/angular/installation.md): wählen Sie den richtigen Paketkanal und die Importe.
2. [Schneller Einstieg](integrations/angular/quick-start.md): rendern Sie Ihr erstes Diagramm in einer eigenständigen Angular-App.
3. [Konfigurationsreferenz](integrations/angular/configuration-props.md): lernen Sie jede Eingabe, jeden Output und jeden Callback-Vertrag kennen.
4. [Grundlagen der Datenbindung und Zustandsverwaltung](integrations/angular/state/state-management-basics.md): wählen Sie Ihr Datenbesitzmodell.
5. [RxJS Zustandsverwaltungs-Tutorial](integrations/angular/state/rxjs.md): implementieren Sie ein store-gesteuertes Muster mit `BehaviorSubject` und `AsyncPipe`.

## Beispiele {#examples}

Durchsuchen Sie die öffentlichen Angular Gantt-Beispiele für ausführbare Demos des Wrappers:

- [Live-Demo](https://dhtmlx.github.io/angular-gantt-examples/)
- [GitHub-Repository](https://github.com/DHTMLX/angular-gantt-examples)

## Wrapper im Vergleich zur Low-Level-JS-Integration {#wrapper-vs-low-level-js-integration}

Wählen Sie den Integrationsweg danach aus, wie viel Angular-Integration Sie benötigen:

- Wählen Sie den **offiziellen Wrapper** (`@dhtmlx/angular-gantt-community` für Community, `@dhtmlx/trial-angular-gantt` oder `@dhx/angular-gantt`), wenn Sie Angular-Inputs/-Outputs, die Integration in den Lebenszyklus und eine vom Wrapper verwaltete Synchronisation wünschen.
- Wählen Sie die **Low-Level-JS-Integration** nur dann, wenn Sie die vollständige manuelle Kontrolle über den Gantt-Lebenszyklus und eine direkte DOM-Integration benötigen.

Verwenden Sie [dhtmlxGantt mit Angular (Low-Level-Integration)](integrations/angular/js-gantt-angular.md) für den Low-Level-Weg.

## Einstiegspunkt für die Daten- und Zustandsverwaltung {#data-and-state-management-entry-point}

Beginnen Sie beim Entwurf der Zustandsarchitektur mit dem Angular-Abschnitt zum Zustand:

- [Daten- und Zustandsverwaltung](integrations/angular/state.md)
- [Grundlagen der Datenbindung und Zustandsverwaltung](integrations/angular/state/state-management-basics.md)
- [Verwendung von Angular Gantt mit RxJS](integrations/angular/state/rxjs.md)

## Beispiele und Ressourcen zur Evaluierung {#examples-and-evaluation-resources}

Sehen Sie sich die öffentlichen Angular-Gantt-Beispiele an, um lauffähige Demos des Wrappers zu finden:

- [Live-Demo](https://dhtmlx.github.io/angular-gantt-examples/)
- [GitHub-Repository](https://github.com/DHTMLX/angular-gantt-examples)

Wenn Sie Angular Gantt bewerten, bietet die Evaluierungsseite Zugriff auf technischen Support während der Evaluierungsphase. Siehe [Installation](integrations/angular/installation.md).