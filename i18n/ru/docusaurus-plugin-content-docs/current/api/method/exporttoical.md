---
sidebar_label: exportToICal
title: метод exportToICal
description: "экспортирует данные из диаграммы Ганта в строку iCal"
---

# exportToICal

### Description

@short: Экспортирует данные диаграммы Ганта в строку iCal

@signature: exportToICal: (_export_?: any) =\> void

### Parameters

- `export`	- (необязательный) *object* - объект с настройками экспорта (см. подробности)

### Example

~~~jsx
gantt.exportToICal({
    server:"https://myapp.com/myexport/gantt"
});
~~~

### Details

:::note
Этот метод определяется в расширении **export**, поэтому необходимо активировать плагин [export_api](guides/extensions-list.md#export-service). Подробности смотрите в статье [Экспорт в iCal](guides/ical.md).

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~
:::

Метод **exportToICal()** принимает в качестве параметра объект со следующими (необязательными) свойствами:

- **server** - (*string*) задаёт конечную точку API для запроса. Может использоваться с локальной установкой сервиса экспорта. Значение по умолчанию: `https://export.dhtmlx.com/gantt`;
- **name** - (*string*) позволяет указать произвольное имя и расширение файла, но файл всё равно будет экспортирован в формате iCal. [Посмотреть пример](https://snippet.dhtmlx.com/atbhz9vq).

### Related API

- [exportToMSProject](api/method/exporttomsproject.md)
- [exportToPrimaveraP6](api/method/exporttoprimaverap6.md)
- [exportToExcel](api/method/exporttoexcel.md)
- [exportToPDF](api/method/exporttopdf.md)
- [exportToPNG](api/method/exporttopng.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Related Guides

- [Экспорт в iCal](guides/ical.md)