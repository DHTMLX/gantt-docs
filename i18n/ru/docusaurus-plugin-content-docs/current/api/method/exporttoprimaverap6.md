---
sidebar_label: exportToPrimaveraP6
title: exportToPrimaveraP6 метод
description: "экспортирует данные из диаграммы Ганта в Primavera P6"
---

# exportToPrimaveraP6

### Description

@short: Экспортирует данные из диаграммы Ганта в Primavera P6

@signature: exportToPrimaveraP6: (_export_?: any) =\> void

### Parameters

- `export` - object - optional, объект с настройками экспорта (см. подробности)

### Example

~~~jsx
gantt.exportToPrimaveraP6({
    name:'custom.xml'
});
~~~

### Related Samples
- [Экспорт данных: MS Project, PrimaveraP6, Excel и iCal](https://docs.dhtmlx.com/gantt/samples/08_api/08_export_other.html)

### Details

:::note
Этот метод определяется в расширении **export**, поэтому необходимо активировать плагин [export_api](guides/extensions-list.md#export-service). Подробности см. в статье [Экспорт и импорт из Primavera P6](guides/export-primavera.md#exporttoprimaverap6).
 
:::

:::note
Если версия Gantt ниже 8.0, вам нужно подключить `https://export.dhtmlx.com/gantt/api.js` на вашей странице, чтобы включить онлайн-сервис экспорта, например:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~
 
 
:::


Метод **exportToPrimaveraP6()** принимает в качестве параметра объект с набором свойств (все свойства являются необязательными):

| Свойство | Описание |
| --- | --- |
| **name** | (*string*) имя получаемого файла ('gantt.xml' по умолчанию). |
| **auto_scheduling** | (*boolean*) определяет режим планирования задач в экспортируемом проекте. **true** помечает задачи как автоматически запланированные, **false** — как запланированные вручную (состояние по умолчанию). |
| **skip_circular_links** | (*boolean*) определяет, нужно ли удалять циклические связи (true — будут удалены (режим по умолчанию), false — не будут удалены). |
| **project** | (*object*) позволяет задавать пользовательские свойства для экспортируемой сущности проекта. |
| **tasks** | (*object*) позволяет задавать пользовательские свойства для экспортируемых элементов задач. |
| **data** | (*object*) позволяет задать пользовательский источник данных, который будет представлен в выходной диаграмме Ганта. Ожидается, что свойства **start_date** и **end_date** будут указаны в формате, включающем дату и время (*%d-%m-%Y %H:%i*). |
| **callback** | (*function*) если вы хотите получить URL для скачивания сгенерированного XML, можно использовать свойство *callback*. Оно получает JSON-объект со свойством *url*. |
| **resources** | (*array*) позволяет экспортировать список ресурсов в файл Primavera P6. Если используются календари ресурсов, при экспорте нужно указать -1 для задачи в свойстве *CalendarUID* (в объекте **tasks**). Тогда задача будет использовать календарь ресурса. |
| **server** | (*string*) конечная точка API для запроса. Может использоваться с локальной установкой сервиса экспорта. Значение по умолчанию — `https://export.dhtmlx.com/gantt`. |

Проверьте подробное описание настроек экспорта в [соответствующем разделе](guides/export-primavera.md#export-settings).

### Related API
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [exportToMSProject](api/method/exporttomsproject.md)
- [exportToExcel](api/method/exporttoexcel.md)
- [exportToICal](api/method/exporttoical.md)
- [exportToPDF](api/method/exporttopdf.md)
- [exportToPNG](api/method/exporttopng.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Related Guides
- [Экспорт и импорт из Primavera P6](guides/export-primavera.md#exporttoprimaverap6)

