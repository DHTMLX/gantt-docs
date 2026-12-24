---
title: "PDF/PNG/Excel 모듈 마이그레이션"
sidebar_label: "PDF/PNG/Excel 모듈 마이그레이션"
---

# PDF/PNG/Excel 모듈 마이그레이션

이 페이지는 [PDF, PNG, Excel 및 iCal용 내보내기 모듈](guides/pdf-export-module.md)을 업데이트할 때 조치가 필요할 수 있는 변경 사항을 안내합니다. 전체 변경 목록은 [PDF Export 모듈의 새로운 기능](guides/pdf-export-module-whatsnew.md)을 참조하십시오.

모듈은 환경 변수에서 설정을 읽습니다. 모듈의 README 파일에 모든 환경 변수가 설명되어 있습니다.

## 0.8 -> 0.9 {#08---09}

버전 0.9.0에서는 여러 기본값이 변경됩니다. 서버에서 실행 중인 모듈을 업데이트하기 전에 아래의 각 섹션을 확인하십시오.

### MS Project 및 Primavera P6 요청 {#msp-service-endpoint}

PDF/PNG/Excel 모듈은 MS Project 및 Primavera P6 파일을 변환하지 않습니다. 이러한 요청은 `MSP_SERVICE_ENDPOINT` 환경 변수에 지정된 주소로 전달합니다. [두 모듈의 상호 작용 방식](guides/export-modules.md#service-topology)을 참조하십시오.

0.9.0부터는 이 변수에 기본값이 없습니다. 설정되어 있지 않으면 모듈은 아무것도 보내지 않고 다음 오류를 반환합니다:

~~~
MSP service endpoint is not configured
~~~

변수를 다음 주소 중 하나로 설정하십시오:

- 이전 버전의 동작을 유지하려면 온라인 내보내기 서비스:

  ~~~
  MSP_SERVICE_ENDPOINT=https://export.dhtmlx.com/msproject
  ~~~

  그러면 모듈은 Gantt 데이터와 업로드된 MS Project 및 Primavera P6 파일을 온라인 내보내기 서비스로 보냅니다.

- 데이터를 사내 네트워크에 보관하려면 자체 [MS Project/P6 모듈](guides/msp-export-module.md)의 루트 주소:

  ~~~
  MSP_SERVICE_ENDPOINT=http://localhost:5128
  ~~~

모듈의 `docker-compose.yml` 파일에는 이 변수가 주석 처리된 줄로 포함되어 있습니다.

이 변경은 `exportToMSProject()`, `importFromMSProject()`, `exportToPrimaveraP6()` 및 `importFromPrimaveraP6()`의 `server` 매개변수에 MS Project/P6 모듈의 주소를 지정하여 해당 모듈로 직접 보내는 요청에는 영향을 주지 않습니다.

### 렌더링 타임아웃 {#render-timeouts}

0.9.0부터 모듈은 자체 설정에서 렌더링 타임아웃을 가져옵니다. 변수가 설정되어 있지 않으면 기본값이 적용됩니다:

| 변수 | 기본값 | 제한 대상 |
|---|---|---|
| `PAGE_RENDER_TIMEOUT` | `300000` (5분) | PDF 또는 PNG 렌더링 한 번, Gantt Excel 내보내기 또는 가져오기 한 번 |
| `PROTOCOL_TIMEOUT` | `600000` (10분) | 모듈이 Chrome에 보내는 명령 하나 |

- 값의 단위는 밀리초입니다.
- 타임아웃을 끄려면 `0`을 설정하십시오.
- 빈 값(예: `PAGE_RENDER_TIMEOUT=`)은 기본값을 사용합니다.
- `PROTOCOL_TIMEOUT`은 `PAGE_RENDER_TIMEOUT` 이상으로 유지하십시오.
- `docker-compose.yml` 또는 시작 명령에서 변수를 설정한 경우 기본값 대신 해당 값이 적용됩니다.

렌더링이 `PAGE_RENDER_TIMEOUT`보다 오래 걸리면 내보내기가 중단됩니다. Gantt 내보내기는 `Page render timeout` 오류를, Scheduler PDF 및 PNG 내보내기는 `Timeout trigger` 오류를 보고합니다. 대용량 차트의 내보내기가 이러한 오류로 실패하면 타임아웃을 늘리십시오.

`merge_pages`를 사용한 Gantt PDF 내보내기와 `slice_archive`를 사용한 Gantt PNG 내보내기는 항상 오류를 보고하지는 않습니다. 타임아웃 전에 준비된 페이지나 이미지만 반환할 수 있습니다. 이러한 파일의 페이지나 이미지가 예상보다 적으면 타임아웃을 늘리십시오.

모듈은 기본적으로 한 번에 하나의 내보내기를 실행하며(`EXPORT_CONCURRENCY=1`), 다른 내보내기는 대기합니다. 많은 사용자가 공유하는 모듈에서는 더 짧은 타임아웃(예: `PAGE_RENDER_TIMEOUT=20000`)을 설정하면 느린 내보내기 하나가 다른 내보내기를 막는 것을 방지할 수 있습니다.

### 내보내기 크기 제한 {#export-limits}

버전 0.9.0에서는 PDF 및 PNG 내보내기에 대한 제한이 추가됩니다. Excel 및 iCal 내보내기에는 적용되지 않습니다. 제한을 제거하려면 `0`으로 설정하십시오.

| 변수 | 기본값 | 제한 대상 | 오류에 표시되는 이름 |
|---|---|---|---|
| `EXPORT_MAX_TASKS` | `100000` | Gantt PDF 또는 PNG 내보내기의 작업 수 | `Task count` |
| `EXPORT_MAX_LINKS` | `200000` | Gantt PDF 또는 PNG 내보내기의 링크 수 | `Link count` |
| `EXPORT_MAX_COLUMNS` | `500` | Gantt PDF 또는 PNG 내보내기의 그리드 열 수 | `Column count` |
| `EXPORT_MAX_PDF_PAGES` | `2000` | `merge_pages`를 사용한 Gantt PDF 내보내기가 생성하는 페이지 수 | `PDF page count` |
| `EXPORT_MAX_SLICE_COUNT` | `10000` | `slice_archive`를 사용한 Gantt PNG 내보내기의 이미지 수 | `PNG slice count` |
| `EXPORT_MAX_RENDER_DIMENSION` | `10000` | PDF 또는 PNG 내보내기의 요청 너비와 높이, 그리고 단일 PNG 이미지의 크기(픽셀) | - |

모듈은 차트 데이터에서만 작업, 링크 및 열의 수를 확인합니다. `raw: true`를 사용한 내보내기는 데이터 대신 마크업을 보내므로 이 세 가지 제한이 적용되지 않습니다.

내보내기가 개수 제한 중 하나를 초과하면 해당 개수 항목의 이름이 포함된 오류와 함께 실패합니다. 예를 들면 다음과 같습니다:

~~~
Task count (120000) exceeds the server limit of 100000. Reduce the export or raise the corresponding limit.
~~~

이러한 오류 중 일부는 `Internal server error.`로 시작하며, 그 뒤에 개수 항목의 이름이 이어집니다. 표의 같은 행에 있는 변수를 늘리십시오.

`EXPORT_MAX_RENDER_DIMENSION`은 오류를 발생시키지 않습니다:

- 내보내기 요청의 `width` 또는 `height`가 제한보다 크면 제한 값으로 줄어듭니다.
- 제한보다 큰 단일 PNG 이미지는 제한 크기에 맞춰 잘립니다.
- `width`, `height` 및 `format`이 없는 단일 페이지 PDF 내보내기는 차트의 크기를 따릅니다.

Chrome은 너비가 약 10000픽셀을 넘는 PNG 이미지에 빈 영역을 남길 수 있으므로, PNG 내보내기에서 이 제한을 늘릴 때는 주의하십시오.

### 대기열 제한 {#queue-limit}

`EXPORT_MAX_QUEUE` 변수는 다른 내보내기가 실행되는 동안 대기할 수 있는 내보내기 요청 수를 설정합니다. 0.9.0부터 기본값은 `100`입니다. 모듈의 `docker-compose.yml` 파일도 동일한 값을 설정합니다.

대기열이 가득 차면 모듈은 HTTP `503` 상태와 `Retry-After` 헤더로 새 요청을 거부합니다. 대기 중인 요청은 각각 메모리를 사용합니다. 사용자가 동시에 내보내는 경우가 많고 서버의 메모리가 충분하면 값을 늘리십시오. 제한을 제거하려면 `0`을 설정하십시오.

### 내보낸 콘텐츠의 스크립트 {#scripts-in-exported-content}

0.9.0부터 모듈이 렌더링하는 페이지에는 Content Security Policy가 적용됩니다. 이 페이지에서는 모듈의 스크립트만 실행됩니다. 브라우저는 다음을 차단합니다:

- 내보낸 콘텐츠(예: `header` 또는 `footer`)의 `<script>` 요소;
- 인라인 이벤트 핸들러(예: `onclick` 또는 `onerror`);
- `<object>` 및 `<embed>` 요소.

스타일, 글꼴 및 이미지는 계속 로드됩니다. 내보내는 차트를 스크립트로 변경했다면, 내보내기 메서드를 호출하기 전에 애플리케이션에서 차트를 변경하십시오. 그런 다음 `raw: true`로 마크업을 그대로 내보내고, 스타일은 `header`에 담아 보내십시오. [커스텀 마크업 및 스타일 내보내기](guides/export.md#exportingcustommarkupandstyles) 및 [출력 파일의 사용자 정의 스타일](guides/export.md#customstylefortheoutputfile)을 참조하십시오.

### 작업 필드, 열 헤더 및 스케일 레이블의 HTML {#html-sanitizing}

이 섹션은 Gantt PDF 및 PNG 내보내기에 적용됩니다. 내보내기에서 작업 필드, 그리드 열 헤더 또는 스케일 레이블에 마크업을 사용하는 경우, 내보낸 파일에 마크업이 유지되는지 확인하십시오.

모듈은 다음 규칙을 적용합니다:

- 작업 텍스트, `$`로 시작하는 작업 필드, 그리드 열의 레이블, 타임라인 스케일의 레이블과 형식에는 작업 텍스트에서 허용하는 서식 마크업이 유지됩니다;
- 그리드 열에 표시되는 값을 포함한 작업의 다른 문자열 필드는 더 많은 마크업을 허용합니다. 그리드 셀에서는 `u`, `s`, `sub`, `sup`, `small`, `mark`, `del`, `ins`, `abbr`, `label` 및 `input` 요소(예: 체크박스), `title`, `data-*` 및 `aria-*` 속성, `data:` URL을 사용하는 이미지도 사용할 수 있습니다;
- `id` 및 `parent` 필드는 변경되지 않습니다;
- `resource_id`, `calendar_id`, `owner_id` 및 `constraint_type` 필드는 마크업 문자가 없으면 값을 유지하므로, `R&D`와 같은 값은 계속 목록과 일치합니다.

이 규칙은 `raw: true`를 사용한 내보내기에는 적용되지 않습니다.

내보낸 파일에서 그리드 열의 마크업이 사라지면 위에 나열된 요소와 속성을 사용하거나 CSS 클래스로 서식을 적용하십시오.

### 0.8.1 이하 버전에서 업데이트 {#from-081}

버전 0.8.2에서 다음 변경 사항이 추가되었습니다. 0.8.1 이하 버전에서 업데이트하는 경우 확인하십시오:

- **외부 리소스.** 모듈은 사설, 루프백, 링크 로컬 및 클라우드 메타데이터 주소의 스타일시트, 글꼴 및 이미지를 로드하지 않습니다. 공용 인터넷의 리소스는 이전과 같이 로드됩니다. 네트워크 내 서버의 리소스를 로드하려면 해당 호스트를 `EXPORT_ALLOWED_RESOURCE_HOSTS`에 추가하거나(이 경우 나열된 호스트만 로드됩니다) `EXPORT_BLOCK_PRIVATE_NETWORK=false`를 설정하십시오.
- **Chrome 샌드박스.** 모듈은 샌드박스를 사용하여 Chrome을 시작합니다. 서버에서 샌드박스를 허용하지 않으면 모듈은 샌드박스 없이 Chrome을 시작하고 경고를 기록합니다. `CHROME_SANDBOX_MODE` 변수(`auto`, `on` 또는 `off`)로 이를 제어합니다.
- **Docker 볼륨.** `docker-compose.yml`에서 데이터 볼륨은 `FILES_ROOT`(`/home/pptruser/data`)에 마운트되므로, 저장된 내보내기는 컨테이너를 다시 시작한 후에도 유지됩니다. 자체 compose 파일을 사용하는 경우 동일한 경로에 볼륨을 마운트하십시오.
