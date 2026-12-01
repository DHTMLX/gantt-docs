---
sidebar_label: addTaskLayer
title: addTaskLayer method
description: "отображает дополнительный слой с настраиваемыми элементами для задачи в области временной шкалы"
---

# addTaskLayer

:::info
Эта функциональность доступна только в редакции PRO.
:::

### Description

@short: Отображает дополнительный слой с настраиваемыми элементами для задачи в области временной шкалы

@signature: addTaskLayer: (func: AdditionalTaskLayer['TaskLayerRender'] | AdditionalTaskLayer['TaskLayerConfig']) =\> string

### Parameters

- `func` - (required) *TaskLayerRender | TaskLayerConfig* -        функция отрисовки или объект конфигурации

### Returns
- ` layerId` - (string) - DOM-элемент, который будет отображён в слое

### Example

~~~jsx
gantt.init("gantt_here");

gantt.addTaskLayer((task) => {
  if (task.deadline) {
    const el = document.createElement("div");
    el.className = "deadline";

    const sizes = gantt.getTaskPosition(task, task.deadline);
    el.style.left = `${sizes.left}px`;
    el.style.top = `${sizes.top}px`;

    el.setAttribute("title", gantt.templates.task_date(task.deadline));
    return el;
  }
  return false;
});
~~~

### Details

Аргумент может иметь следующие типы:


- **taskLayerRender (task, timeline, config, viewport): HTMLElement|boolean|void** - функция принимает объект задачи в качестве параметра и должна возвращать DOM-элемент, который будет отображён в слое.
    - **_task_** - (*Task*) - объект задачи
    - **_timeline?_** - (*any*) - представление временной шкалы
    - **_config?_** - (*GanttConfigOptions*) - объект конфигурации Gantt
    - **_viewport?_** - (*LayerViewport*) - объект области просмотра

- **taskLayerConfig** - (*object*) - объект конфигурации дополнительного слоя задач. Имеет следующие свойства:
    - **_id?_** - (*string | number*) - необязательный, идентификатор слоя
    - **_renderer_** - (*object*) - обязательный, объект, отвечающий за отрисовку элементов слоя
        - **_render_** - (*TaskLayerRender*) - функция, возвращающая HTML-элемент, который должен быть отрисован
        - **_update?_** - (*Function*): void - необязательный, функция, в которой можно обновлять отрисованные HTML-элементы
            - **_task_** - (*Task*) - объект задачи
            - **_node_** - (*HTMLElement*) - контейнер отрисованного узла
            - **_timeline?_** - (*any*) - представление временной шкалы
            - **_config?_** - (*GanttConfigOptions*) - объект конфигурации Gantt
            - **_viewport?_** - (*LayerViewport*) - объект области просмотра
        - **_onrender?_** - (*Function*): void - необязательный, эта функция вызывается после завершения отрисовки. С её помощью можно отрисовывать нативные компоненты (например, с помощью метода `ReactDOM.render`)
            - **_task_** - (*Task*) - объект задачи
            - **_node_** - (*HTMLElement*) - контейнер отрисованного узла
            - **_view?_** - (*any*) - ячейка layout, в которую добавлен слой (по умолчанию timeline)
        - **_getRectangle?_** - (*Function*): \{ left: number, top: number, height: number, width: number \} | void - необязательный, функция, возвращающая координаты прямоугольника области просмотра
            - **_task_** - (*Task*) - объект задачи
            - **_view?_** - (*any*) - ячейка layout, в которую добавлен слой (по умолчанию timeline)
            - **_config?_** - (*GanttConfigOptions*) - объект конфигурации Gantt
            - **_gantt?_** - (*GanttStatic*) - объект Gantt
        - **_getVisibleRange_** - (*Function*): \{start: number, end: number\} | undefined | void - функция, возвращающая объект с видимым диапазоном
            - **_gantt?_** - (*GanttStatic*) - объект Gantt
            - **_view?_** - (*any*) - ячейка layout, в которую добавлен слой (по умолчанию timeline)
            - **_config?_** - (*GanttConfigOptions*) - объект конфигурации Gantt
            - **_datastore?_** - (*any*) - объект хранилища данных задач
            - **_viewport?_** - (*LayerViewport*) - объект области просмотра
    - **_container?_** - (*HTMLElement*) - необязательный, контейнер слоя
    - **_topmost?_** - (*boolean*) - необязательный, если true, элемент будет отображаться поверх задачи
    - **_filter?_** - (*Function*): boolean - необязательный, функция, принимающая объект задачи в качестве параметра. Если она возвращает 'false', функция 'renderer' не будет вызвана для этой задачи
        - **_task_** - (*Task*) - объект задачи

  
Область просмотра слоя имеет следующие свойства:

- **viewport** -  (*object*) - объект области просмотра слоя
    - **_x_** - (*number*) - позиция левой границы прямоугольника
    - **_x_end_** - (*number*) - позиция правой границы прямоугольника
    - **_y_** - (*number*) - позиция верхней границы прямоугольника
    - **_y_end_** - (*number*) - позиция нижней границы прямоугольника
    - **_width_** - (*number*) - ширина прямоугольника
    - **_height_** - (*number*) - высота прямоугольника


- Обратите внимание: пользовательские слои будут сброшены после следующего вызова gantt.init
- Вызов метода [gantt.resetLayout()](api/method/resetlayout.md) также сбрасывает пользовательские слои. Чтобы пользовательские слои отображались на странице, нужно повторно вызвать метод **gantt.addTaskLayer** после вызова [](api/method/resetlayout.md).

## Умная отрисовка для пользовательских слоёв {#smart-rendering-for-custom-layers}

[Умная отрисовка](guides/performance.md#smart-rendering) старается отображать только те HTML-элементы, которые в данный момент видны пользователю и не скрыты за горизонтальной и вертикальной полосами прокрутки.

Однако в случае [пользовательских слоёв](guides/baselines.md) Gantt не знает, где расположены пользовательские элементы, так как это полностью зависит от реализации пользовательской функции отрисовки.

В качестве решения умная отрисовка предполагает, что пользовательский элемент находится в той же строке, что и связанная с ним задача. Пользовательские элементы добавляются в разметку страницы, когда строки связанных задач отрисовываются на экране. В этом режиме Gantt не учитывает положение горизонтальной полосы прокрутки: пользовательский элемент будет отрисован в разметке, но не будет виден на странице из-за горизонтальной прокрутки.

В большинстве случаев этого достаточно, но если у вас много слоёв, можно дополнительно оптимизировать отрисовку, передав Gantt информацию о положении пользовательских элементов.


Для этого нужно использовать параметр-*объект* метода *addTaskLayer()* и добавить в объект **renderer** следующие методы:

- **render** - функция отрисовки
- **getRectangle** - функция, возвращающая объект с координатами пользовательских элементов

~~~js
gantt.addTaskLayer({
  renderer: {
    render: (task, timeline, viewport) => {
      // ...
      return /* HTMLElement */;
    },
    getRectangle: (task, view) => {
      // ...
      return { left, top, height, width };
    }
  }
});
~~~

Логика отрисовки пользовательских элементов следующая:

1\. При изменении положения горизонтальной прокрутки умная отрисовка получает новые координаты области, видимой на экране в данный момент. 
2\. dhtmlxGantt вызывает функцию **getRectangle** для каждой задачи/связи, чтобы получить точные координаты пользовательского элемента. 
3\. Если функция **getRectangle** возвращает значение null, функция **render** не будет вызвана, а пользовательский элемент не будет отображён.
4\. Если функция **getRectangle** возвращает объект с координатами задачи/связи, и полученные координаты попадают в текущую область просмотра, то будет вызвана функция **render** для отображения задачи/связи.

~~~js
gantt.addTaskLayer({
  renderer: {
    render: (task) => {
      if (task.planned_start && task.planned_end) {
        const sizes = gantt.getTaskPosition(
          task,
          task.planned_start,
          task.planned_end
        );
        const el = document.createElement('div');
        el.className = 'baseline';
        el.style.left = sizes.left + 'px';
        el.style.width = sizes.width + 'px';
        el.style.top = (sizes.top + gantt.config.task_height + 13) + 'px';
        return el;
      }
      return false;
    },
    // define getRectangle in order to hook layer with the smart rendering
    getRectangle: (task, view) =>
      gantt.getTaskPosition(
        task,
        task.planned_start,
        task.planned_end
      )
  }
});
~~~

### Отрисовка видимых частей пользовательских элементов {#rendering-visible-parts-of-custom-elements}

Объект **renderer** метода *addTaskLayer()* позволяет обновлять разметку узла пользовательского элемента и отображать видимое содержимое в текущей области просмотра с помощью метода **update**:

~~~js
gantt.addTaskLayer({
  renderer: {
    render: (task, timeline, viewport) => {
      // ...
      return /* HTMLElement */;
    },
    update: (task, node, timeline, viewport) => {
      // ...
      // put the currently visible part of the element into node inner html
    },
    getRectangle: (task, view) => {
      // ...
      return { left, top, height, width };
    }
  }
});
~~~

- **update** - позволяет обновлять внутренний html пользовательского элемента, то есть скрывать невидимые ячейки и отображать видимые

Метод **update** вызывается после срабатывания события [onGanttScroll](api/event/onganttscroll.md). Он получает узел задачи (изначально созданный методом **render**) и текущую область просмотра.

## Отрисовка видимых строк задач {#rendering-visible-tasks-rows}

Начиная с v7.1.8 объект **renderer** метода *addTaskLayer()* позволяет получать видимый диапазон строк задач с помощью функции **getVisibleRange**: 

~~~js
gantt.addTaskLayer({
  renderer: {
    render: (task, timeline, viewport) => {
      // ...
      return /* HTMLElement */;
    },
    getVisibleRange: () => {
      // ...
      return {
        start: indexStart,
        end: indexEnd
      };
    }
  }
});     
~~~

- **getVisibleRange** - функция, возвращающая объект с начальным и конечным индексами видимых строк задач. 
Если задача находится вне указанного диапазона, дополнительный слой для неё не отрисовывается. 

Если функция **getVisibleRange** возвращает *false* вместо объекта, Gantt считает, что используется весь диапазон задач, и дополнительный слой будет отрисован, даже если задача не видна на экране.

## Колбэк отрисовки элемента {#element-render-callback}

Объект **renderer** метода *addTaskLayer()* предоставляет колбэк **onrender**:

~~~js
gantt.addTaskLayer({
  renderer: {
    render: (task, timeline, viewport) => {
      // ...
      return /* HTMLElement */;
    },
    onrender: (item, node, view) => {
      console.log("render", item, node);
    }
  }
});
~~~

Функция **onrender** вызывается каждый раз, когда элемент данных слоя отрисовывается в DOM. Аргументы дают доступ к отрисованному элементу данных, результирующему DOM-элементу и объекту представления, вызвавшему отрисовку (таблица или временная шкала). 

Колбэк можно использовать как для изменения DOM-элементов после их отрисовки, так и для инициализации сторонних виджетов внутри отрисованных элементов.

### Related API
- [](api/method/gettaskposition.md)
- [](api/method/removetasklayer.md)
- [](api/config/layer_attribute.md)

### Related Guides
- [Пользовательские элементы в области временной шкалы](guides/baselines.md)
- [How-tos (как вертикально переупорядочить задачи на временной шкале)](guides/how-to.md#how-to-vertically-reorder-tasks-in-the-timeline)