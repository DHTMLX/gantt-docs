---
sidebar_label: exportToExcel
title: exportToExcel method
description: "Gantt 차트의 데이터를 Excel 문서로 내보냅니다"
---

# exportToExcel

### Description {#description}

@short: Gantt 차트에서 데이터를 Excel 문서로 내보냅니다

@signature: exportToExcel: (_export_?: any) =\> void

### Parameters {#parameters}

- `export` - object - 선택 사항, 내보내기 설정이 담긴 객체(세부 내용 참조)

### Example {#example}

~~~jsx
gantt.exportToExcel({
    name: "document.xlsx", 
    columns:[
        { id: "text",  header: "Title", width: 150 },
        { id: "start_date",  header: "Start date", width: 250, type: "date" }
    ],
    server: "https://myapp.com/myexport/gantt",
    raw: true,
    callback: (res) => {
        alert(res.url);
    },
    visual: true,
    cellColors: true,
    data: { },
    date_format: "dddd d, mmmm yyyy"
});
~~~

### Details {#details}

:::note
이 메서드는 **export** 확장에 정의되어 있으므로 [export_api](guides/extensions-list.md#export-service) 플러그인을 활성화해야 합니다. 자세한 내용은 [](guides/excel.md) 문서를 참조하십시오.
:::

:::note
Gantt 버전이 8.0 미만인 경우 온라인 내보내기 서비스를 활성화하려면 페이지에 `https://export.dhtmlx.com/gantt/api.js`를 포함해야 합니다. 예:

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<script src="https://export.dhtmlx.com/gantt/api.js"></script>
~~~

:::

**exportToExcel()** 메서드는 매개변수로 여러 속성을 가진 객체를 받습니다(모든 속성은 선택적입니다):

| 속성 | Description |
| --- | --- |
| **name** | (*string*) 출력 파일의 이름을 확장자 '.xlsx'와 함께 설정합니다 |
| **columns** | (*array*) 출력 Excel 시트의 열을 구성할 수 있습니다. 열 객체의 속성은 다음과 같습니다:<ul><li><b>'id'</b> - (<i>string,number</i>) 열에 매핑될 이벤트의 속성</li><li><b>'header'</b> - (<i>string</i>) 열 머리글</li><li><b>'width'</b> - (<i>number</i>) 픽셀 단위의 열 너비</li><li><b>'type'</b> - (<i>string</i>) 열 타입</li></ul> |
| **server** | (*string*) 요청의 API 엔드포인트를 설정합니다. 로컬 설치의 export 서비스와 함께 사용할 수 있습니다. 기본값은 `https://export.dhtmlx.com/gantt`입니다 |
| **raw** | (*boolean*) Gantt 데이터를 내보내는 방식을 정의합니다. 두 가지 작업을 수행합니다:<ul><li>작업이 [`onBeforeTaskDisplay`](api/event/onbeforetaskdisplay.md) 이벤트를 통해 필터링되어 그리드나 타임라인에 표시되지 않으면, 해당 작업은 Excel 파일로 내보내지지 않습니다(기본적으로 모든 작업이 내보내집니다). <br/> **관련 샘플**: [Gantt. 필터링된 데이터를 PDF, Excel 및 MSProject 파일로 내보내기](https://snippet.dhtmlx.com/twfy116w)</li><li>열이 `hide:true` 설정으로 [숨겨진](guides/specifying-columns.md#visibility) 경우, 해당 열은 Excel 파일로 내보내지지 않습니다(기본적으로 모든 열이 내보내집니다). <br/> **관련 샘플**: [Gantt. Excel로 내보내기. raw 모드로 그리드 열 숨기기](https://snippet.dhtmlx.com/b7y0ps8m)</li></ul> 기본값은 *false*입니다. [자세한 내용 읽기](guides/excel.md#exporting-filtered-tasks-and-hidden-columns) |
| **callback** | (*function*) 생성된 XLSX 파일의 다운로드 URL을 받으려면 callback 속성을 사용할 수 있습니다. url 속성이 있는 JSON 객체를 수신합니다 |
| **visual** | (*boolean*) 내보낸 Excel 문서에 타임라인 차트를 추가합니다. 기본값은 *false*입니다. 내보낸 파일에 [작업 색상을 추가하는 방법](guides/excel.md#adding-colors-of-tasks-to-export)을 읽어보십시오 |
| **cellColors** | (*boolean*) *true*로 설정하면, 내보낸 문서의 셀에 [](api/template/timeline_cell_class.md) 템플릿에 정의된 색상이 적용되며, *color* 및 *background-color* 속성이 내보내집니다 |
| **data** | (*object*) 출력 Gantt 차트에 표시될 사용자 정의 데이터 소스를 설정합니다 |
| **date_format** | (*string*) 내보낸 Excel 문서에 날짜를 표시할 형식을 설정합니다. 다음 형식 코드를 사용할 수 있습니다: |

<div class="auto-width-table">

| 형식 코드           | 출력              |
| --------------------- | ------------------- |
| d                     | 9                   |
| dd                    | 09                  |
| ddd                   | Mon                 |
| dddd                  | Monday              |
| mm                    | 01                  |
| mmm                   | Jan                 |
| mmmm                  | January             |
| mmmmm                 | J                   |
| yy                    | 12                  |
| yyyy                  | 2021                |
| mm/dd/yyyy            | 01/09/2021          |
| m/d/y                 | 1/9/21              |
| ddd, mmm d            | Mon, Jan 9          |
| mm/dd/yyyy h:mm AM/PM | 01/09/2021 6:20 PM  |
| dd/mm/yyyy hh:mm:ss   | 09/01/2012 16:20:00 |

</div>


#### 기본 날짜 매개변수 {#default-date-parameters}

Export 모듈은 **start_date**와 **end_date** 열이 *Date* 타입을 가지도록, 그리고 **duration** 열이 *number* 타입을 가지도록 기대합니다. 

[커스텀 템플릿](guides/specifying-columns.md#datamappingandtemplates)을 적용하는 경우에는 기대되는 타입의 값을 반환하거나 열 구성의 **name** 속성에 다른 값을 정의해야 합니다. 예를 들면:

~~~jsx {7,10-12}
gantt.config.columns = [
    ...
    { name: "start_date", align: "center", width: 100, resize: true, 
        editor: start_dateEditor },
    { name: "end_date", align: "center", width: 100, resize: true, 
        editor: end_dateEditor },
    { name: "duration_formatted", 
        align: "center", width: 40, resize: true, 
        editor: durationEditor, 
        template: (task) => { 
            return formatter.format(task.duration_formatted); 
        }
    },
    ...
];
~~~

그렇지 않으면 Gantt 데이터가 내보내지지 않습니다. [관련 예제 확인](https://snippet.dhtmlx.com/q1lhyvt3).

### Related API {#related-api}

- [exportToMSProject](api/method/exporttomsproject.md)
- [exportToPrimaveraP6](api/method/exporttoprimaverap6.md)
- [exportToICal](api/method/exporttoical.md)
- [exportToPDF](api/method/exporttopdf.md)
- [exportToPNG](api/method/exporttopng.md)
- [exportToJSON](api/method/exporttojson.md)
- [importFromExcel](api/method/importfromexcel.md)
- [importFromPrimaveraP6](api/method/importfromprimaverap6.md)
- [importFromMSProject](api/method/importfrommsproject.md)

### Related Guides {#related-guides}

- [Excel용 내보내기 및 가져오기](guides/excel.md)


