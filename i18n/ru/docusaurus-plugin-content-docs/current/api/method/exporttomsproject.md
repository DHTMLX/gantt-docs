---
sidebar_label: exportToMSProject
title: exportToMSProject method
description: "экспортирует данные диаграммы Ганта в MS Project"
---

# exportToMSProject

### Description

@short: Экспортирует данные диаграммы Ганта в MS Project

@signature: exportToMSProject: (_export_?: any) =\> void

### Parameters

- `export` - объект - необязательный, объект с настройками экспорта (см. подробности)

### Example

~~~jsx
gantt.exportToMSProject({
    name:'custom.xml'
});
~~~

### Details

:::note
Этот метод определяется в расширении **export**, поэтому необходимо активировать плагин [export_api](guides/extensions-list.md#export-service). Подробнее см. в статье [Export and Import from MS Project](guides/export-msproject.md#export-to-ms-project).
:::

:::note
Примечание: Если вы используете Gantt версию старше 8.0, необходимо подключить на страницу `https://export.dhtmlx.com/gantt/api.js` для включения онлайн-сервиса экспорта, например:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~
 
:::


Метод **exportToMSProject()** принимает в качестве параметра объект, содержащий набор свойств (все свойства необязательны):

| Свойство | Описание |
| --- | --- |
| **name** | (*string*) имя полученного файла ('gantt.xml' по умолчанию). |
| **auto_scheduling** | (*boolean*) определяет режим планирования задач в экспортируемом проекте. **true** помечает задачи как автоматически запланированные, **false** — как запланированные вручную (состояние по умолчанию). |
| **skip_circular_links** | (*boolean*) определяет, нужно ли удалять циклические связи (true — будут удалены (режим по умолчанию), false — не будут удалены). |
| **project** | (*object*) позволяет задавать пользовательские свойства для экспортируемой сущности проекта. |
| **tasks** | (*object*) позволяет задавать пользовательские свойства для экспортируемых элементов задач. |
| **data** | (*object*) позволяет задать пользовательский источник данных, который будет представлен в выходной диаграмме Ганта. Ожидается, что свойства **start_date** и **end_date** будут указаны в формате, включающем дату и время (*%d-%m-%Y %H:%i*). |
| **callback** | (*function*) если вы хотите получить URL для скачивания сгенерированного XML, можно использовать свойство *callback*. Оно получает JSON-объект со свойством *url*. |
| **resources** | (*array*) позволяет экспортировать список ресурсов в файл MS Project. Если используются календари ресурсов, при экспорте нужно указать -1 для задачи в свойстве *CalendarUID* (в объекте **tasks**). Тогда задача будет использовать календарь ресурса. |
| **server** | (*string*) конечная точка API для запроса. Может использоваться с локальной установкой сервиса экспорта. Значение по умолчанию — `https://export.dhtmlx.com/gantt`. |

Проверьте подробные описания настроек экспорта в соответствующем разделе [Export settings](guides/export-msproject.md#export-settings).

### Связанные API
- [exportToPrimaveraP6](api/method/exporttoprimaverap6.md)
- [exportToExcel](api/method/exporttoexcel.md)
- [exportToICal](api/method/exporttoical.md)
- [exportToPDF](api/method/exporttopdf.md)
- [exportToPNG](api/method/exporttopng.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Связанные руководства
- [Export and Import from MS Project](guides/export-msproject.md#export-to-ms-project)

