---
sidebar_label: Gantt
title: Gantt
description: "фабрика объектов, которая может использоваться для создания новых экземпляров диаграммы dhtmlxGantt"
---

# Gantt

:::info
Эта функциональность доступна в версии Gantt PRO по лицензиям Commercial (с 6 октября 2021 года), Enterprise и Ultimate.
:::


### Description

@short: Фабрика объектов, которая может использоваться для создания новых экземпляров диаграммы dhtmlxGantt

@signature: Gantt: object

### Example

~~~jsx
// can be used as a global object
const myGantt = Gantt.getGanttInstance();

// or imported from `dhtmlxgantt.js` as a module
import { Gantt } from 'dhtmlx-gantt';
...
const myGantt = Gantt.getGanttInstance();
~~~

## Methods

- **getGanttInstance(ganttConfig)** - создаёт новый экземпляр dhtmlxGantt. Принимает следующий параметр:
    - **ganttConfig** - (*object*) необязательный, [объект конфигурации](guides/multiple-gantts.md#gantt-instance-configuration) for a new gantt

Пример:

~~~js
const myGantt = Gantt.getGanttInstance();
~~~

Когда экземпляр диаграммы больше не нужен, его можно уничтожить с помощью метода `destructor()`, например:

~~~js
const myGantt = Gantt.getGanttInstance();
...
myGantt.destructor();
~~~

### registerSchedulingEngine {#registerschedulingengine}

`Gantt.registerSchedulingEngine(name: string, createEngine: () => SchedulingEngine): void` регистрирует именованный провайдер планирования. Фабрика должна возвращать новый провайдер для каждой диаграммы. Встроенное имя `"v2"` зарезервировано. Повторная регистрация с другим именем обновляет фабрику, используемую для последующих экземпляров движка.

Задайте [auto_scheduling.engine](api/config/auto_scheduling.md#engine), чтобы выбрать зарегистрированный движок для диаграммы, использующей PRO-плагин автоматического планирования.

### createPlanningEngine {#createplanningengine}

`Gantt.createPlanningEngine(plen: PlanningEngineModule): SchedulingEngine` создаёт адаптер Gantt для отдельно загруженного и инициализированного модуля PlanningEngine. Модуль должен предоставлять совместимый конструктор `Project`, который принимает необязательную настройку `{ dates?: "string" | "date" }`.

Используйте этот метод в фабричной функции, которую вы передаёте в `registerSchedulingEngine()`. Он доступен в PRO-сборках для браузера и Node.js, предоставляющих этот адаптер. Пример см. в статье [Использование PlanningEngine с Gantt](guides/planning-engine.md).

Оба метода провайдера планирования добавлены в версии 10.1.
