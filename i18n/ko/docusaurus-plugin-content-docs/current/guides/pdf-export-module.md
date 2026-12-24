---
title: "PDF, PNG, Excel 및 iCal용 내보내기 모듈"
sidebar_label: "PDF/PNG/Excel 모듈"
---

# PDF, PNG, Excel 및 iCal용 내보내기 모듈

이 내보내기 모듈은 데이터를 PDF, PNG, Excel 및 iCal 파일로 내보낼 수 있습니다. Node.js 애플리케이션 또는 Docker 이미지로 어떤 플랫폼에서도 설치할 수 있습니다.

MS Project 및 Primavera 파일에 대한 가져오기/내보내기 기능은 포함되어 있지 않습니다. 이러한 기능이 필요하면 [해당 내보내기 모듈](guides/msp-export-module.md)이나 온라인 서버를 사용해야 합니다.

:::note
이 모듈은 MS Project 및 Primavera P6 요청을 `MSP_SERVICE_ENDPOINT` 환경 변수에 지정된 주소로 전달합니다. 버전 0.9.0부터는 이 변수에 기본값이 없으므로 `https://export.dhtmlx.com/msproject`의 온라인 내보내기 서비스 또는 자체 MS Project 내보내기 모듈로 설정하십시오. 0.8.4 이하 버전은 변수가 설정되어 있지 않으면 온라인 내보내기 서비스를 사용합니다. [두 모듈의 상호 작용 방식](guides/export-modules.md#service-topology)을 참조하십시오.
:::


## 설치 가이드

먼저 Node.js를 다운로드하고 설치해야 합니다. 설치 방법은 [웹사이트에서](https://nodejs.org/en/) 확인할 수 있습니다.

다운로드 탭의 클라이언트 영역에서 내보내기 모듈을 다운로드할 수 있습니다. 아래 이미지를 참고하세요:

![PDF 내보내기 모듈 다운로드](/img/pdf_export_module_download.png)

해당 파일을 다운로드한 후 어느 곳에 풀고, 명령줄을 열어 내보내기 모듈이 있는 폴더로 이동합니다. 예를 들면:

~~~
cd C:\export_module
~~~

그런 다음 애플리케이션용 모듈을 설치해야 합니다:

~~~
npm install
~~~

0.7.7 이하 버전에서는 [그래픽 인터페이스 없이 컴퓨터에 추가 구성 요소를 설치](#using-server-without-graphical-interface)해야 합니다.

내보내기 모듈을 시작하려면 다음 명령을 사용하십시오:

~~~
npm start
~~~

작동을 테스트하려면 다음 URL을 열 수 있습니다: **http://localhost:3200/test**.

또는 메인 페이지를 열고 Test 링크를 클릭하세요: **http://localhost:3200**.

## 구성 {#configuration}

모듈은 환경 변수에서 설정을 읽습니다. 예를 들면 다음과 같습니다:

~~~
PAGE_RENDER_TIMEOUT=600000 npm start
~~~

Docker에서는 `docker-compose.yml`의 `environment` 섹션에서 변수를 설정하거나 `docker run`의 `-e` 옵션으로 설정하십시오. 모듈의 README 파일에 모든 설정이 설명되어 있습니다.

버전 0.9.0에서는 다음 설정이 추가되거나 기본값이 변경됩니다. 모듈을 업데이트할 때 확인하십시오:

| 변수 | 기본값 | 설명 |
|---|---|---|
| `MSP_SERVICE_ENDPOINT` | 없음 | MS Project 및 Primavera P6 요청을 보낼 주소입니다. [MS Project 및 Primavera P6 요청](guides/pdf-export-module-migration.md#msp-service-endpoint)을 참조하십시오 |
| `PAGE_RENDER_TIMEOUT` | `300000` | 렌더링 한 번의 시간 제한(밀리초)입니다. `0`으로 끕니다. [렌더링 타임아웃](guides/pdf-export-module-migration.md#render-timeouts)을 참조하십시오 |
| `PROTOCOL_TIMEOUT` | `600000` | Chrome에 보내는 명령 하나의 시간 제한(밀리초)입니다. `0`으로 끕니다 |
| `EXPORT_MAX_QUEUE` | `100` | 내보내기를 대기할 수 있는 요청 수입니다. `0`은 제한을 제거합니다. [대기열 제한](guides/pdf-export-module-migration.md#queue-limit)을 참조하십시오 |
| `EXPORT_MAX_RENDER_DIMENSION`, `EXPORT_MAX_SLICE_COUNT`, `EXPORT_MAX_PDF_PAGES`, `EXPORT_MAX_TASKS`, `EXPORT_MAX_LINKS`, `EXPORT_MAX_COLUMNS` | [내보내기 크기 제한](guides/pdf-export-module-migration.md#export-limits)을 참조하십시오 | PDF 및 PNG 내보내기 제한입니다. `0`은 제한을 제거합니다 |

## 그래픽 인터페이스 없이 서버 사용 {#using-server-without-graphical-interface}

이 섹션은 Electron으로 차트를 렌더링하는 0.7.7 이하 버전에 적용됩니다. 0.8.0 이상 버전은 헤드리스 Chrome에서 Puppeteer로 차트를 렌더링하며 Xvfb가 필요하지 않습니다.

헤드리스(headless) 서버에서 내보내기 모듈을 사용하려면 추가 구성 요소를 설치해야 합니다. Deb 기반 배포판의 명령은 다음과 같습니다:

~~~
apt-get install -y xvfb libgtk2.0-0 libgtk-3-0 libgbm-dev 
libnotify-dev libnss3 libxss1 libasound2 libxtst6 xauth
~~~

RPM 기반 배포판의 명령은 다음과 같습니다:

~~~
yum install -y xorg-x11-server-Xvfb gtk2-devel gtk3-devel 
libnotify-devel GConf2 nss libXScrnSaver alsa-lib
~~~

그런 다음 다른 명령으로 실행해야 합니다:

~~~
npm run start:docker
~~~

또는

~~~
xvfb-run node index.js
~~~

## 문제 해결

### 구버전 Node.js

내보내기 모듈은 Node.js v22.12 이상과 호환됩니다. 이전 버전을 사용 중이라면 Node.js를 업데이트하십시오.

### MS Project 내보내기가 "MSP service endpoint is not configured"를 반환함 {#ms-project-export-returns-msp-service-endpoint-is-not-configured}

버전 0.9.0 이상은 `MSP_SERVICE_ENDPOINT` 환경 변수를 설정하기 전까지 MS Project 및 Primavera P6 요청을 어디에도 보내지 않습니다. [MS Project 및 Primavera P6 요청](guides/pdf-export-module-migration.md#msp-service-endpoint)을 참조하십시오.

### "Page render timeout" 또는 "Timeout trigger" 오류로 내보내기가 실패함 {#export-fails-with-page-render-timeout-or-timeout-trigger}

내보내기가 `PAGE_RENDER_TIMEOUT`보다 오래 걸렸습니다. Gantt 내보내기는 `Page render timeout`을, Scheduler PDF 및 PNG 내보내기는 `Timeout trigger`를 보고합니다. 버전 0.9.0 이상에서는 변수가 설정되어 있지 않으면 기본값이 5분입니다. 대용량 차트의 경우 값을 늘리십시오. `merge_pages`를 사용한 Gantt PDF 내보내기와 `slice_archive`를 사용한 Gantt PNG 내보내기는 오류 대신 불완전한 파일을 반환할 수 있습니다. [렌더링 타임아웃](guides/pdf-export-module-migration.md#render-timeouts)을 참조하십시오.

### "exceeds the server limit" 오류로 내보내기가 실패함 {#export-fails-with-exceeds-the-server-limit}

PDF 또는 PNG 내보내기에 모듈이 허용하는 것보다 많은 작업, 링크, 그리드 열, PDF 페이지 또는 PNG 조각이 있습니다. 오류에는 개수 항목의 이름이 포함됩니다(예: `Task count`). [내보내기 크기 제한](guides/pdf-export-module-migration.md#export-limits)의 표에서 이 이름을 찾아 같은 행의 변수를 늘리십시오.

### 내보내기 요청이 HTTP 503을 반환함 {#export-requests-return-http-503}

대기 중인 내보내기 대기열이 가득 찼습니다. 나중에 요청을 다시 보내거나 `EXPORT_MAX_QUEUE`를 늘리십시오. [대기열 제한](guides/pdf-export-module-migration.md#queue-limit)을 참조하십시오.

### PDF로 내보내기가 끝나지 않음

Windows에서 사용자 정의 DPI 설정이나 글꼴을 사용하는 경우, 0.6.7 이하 버전의 Electron 구성 요소에 버그가 있습니다. 작동하도록 하려면 더 이른 버전을 설치해야 합니다:

~~~
npm install electron@6.1
~~~

### Mac M1에서 PDF/PNG 내보내기가 작동하지 않음

이 문제는 0.6.7 이하 버전에서 발생합니다. 이를 해결하려면 내보내기 모듈을 업데이트하십시오.

이 버전들에서 사용하는 Electron 버전은 Darwin-ARM64 아키텍처용 빌드를 제공하지 않습니다. 모듈을 업데이트할 수 없는 경우, 해결 방법으로 Electron 11 설치를 시도해 볼 수 있습니다:

~~~
npm install electron@11
~~~

기본 내보내기 기능은 작동해야 하지만, 해당 버전에서 모든 기능이 올바르게 작동하는지는 확인하지 않았습니다.

### PDF 내보내기가 작동하지 않음

원인에는 여러 가지가 있을 수 있습니다. 오류 메시지를 확인해야 합니다.

다음 오류 중 하나가 발생하면:

* crash dump id를 가져올 수 없음

* Electron이 충돌했습니다!

* Chrome 실행 실패

대부분의 경우, 차트를 렌더링하는 브라우저를 서버에서 시작할 수 없다는 뜻입니다:

- 0.8.0 이상 버전은 Puppeteer로 차트를 렌더링하며 콘솔 출력에 `Chrome launch failed` 메시지를 기록합니다. 서버에 Chrome이 필요로 하는 시스템 라이브러리가 설치되어 있는지 확인하십시오. Puppeteer 문서의 [Chrome doesn't launch on Linux](https://pptr.dev/troubleshooting#chrome-doesnt-launch-on-linux) 항목을 참조하십시오.
- 0.7.7 이하 버전은 Electron으로 차트를 렌더링합니다. 헤드리스 서버에서 내보내기 모듈이 작동하는 경우, PDF 및 PNG 내보내기를 사용하려면 [필요한 구성 요소를 설치](#using-server-without-graphical-interface)해야 합니다.

또는 Docker 이미지를 빌드할 수 있습니다. 이미지에는 내보내기 모듈에 필요한 모든 구성 요소가 포함되어 있습니다.

### Docker 이미지를 사용하는 방법

다음 명령으로 Docker 이미지를 빌드합니다:

~~~
docker build -t dhtmlx/scheduler-gantt-export ./
~~~

다음 명령으로 Docker 이미지를 실행합니다:

~~~
docker run -d -p 3200:3200 dhtmlx/scheduler-gantt-export
~~~

3200은 Docker 서비스가 작동하는 포트입니다.
