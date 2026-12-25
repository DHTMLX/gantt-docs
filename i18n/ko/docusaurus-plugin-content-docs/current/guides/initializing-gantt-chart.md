---
title: "Plain JS/HTML에서의 dhtmlxGantt"
sidebar_label: "빠른 시작"
---

import { FrameworkIcon } from '@site/src/components/FrameworkIcon';

# Plain JS/HTML에서의 dhtmlxGantt

dhtmlxGantt로 애플리케이션을 개발할 때 가장 먼저 해야 할 일은 초기화, 간단히 말해 페이지에 간트 차트를 표시하는 것입니다.

이 가이드는 plain JS와 HTML에서의 dhtmlxGantt 초기화에 대해 설명합니다. 또한 프런트엔드 프레임워크와의 통합에 대한 가이드를 확인할 수 있습니다:


<table>
  <tbody style="text-align:center">
  <tr>
  <td><FrameworkIcon name="angular" className="framework-icon" /></td>
  <td><FrameworkIcon name="react" className="framework-icon" /></td>
  <td><FrameworkIcon name="svelte" className="framework-icon" /></td>
  <td><FrameworkIcon name="vue" className="framework-icon" /></td>
  </tr>
  <tr>
  <td>[Angular](integrations/angular/quick-start.md)</td>
  <td>[React](integrations/react/js-gantt-react.md)</td>
  <td>[Svelte](integrations/svelte/howtostart-svelte.md)</td>
  <td>[Vue.js](integrations/vue/quick-start.md)</td>
  </tr>
  </tbody>
</table>

:::tip AI 지원 개발
AI 코딩 어시스턴트를 사용하는 경우, [DHTMLX JS Gantt 에이전트 스킬](integrations/ai-tools/agent-skills.md#available-skills)을 통해 어시스턴트가 올바른 통합 패턴을 따르고 흔한 실수를 피하도록 도울 수 있습니다. 실시간 API 레퍼런스를 사용하려면 [DHTMLX MCP 서버](integrations/ai-tools/mcp-server.md)에 연결하십시오.
:::


## 기본 간트 차트 만들기 {#creating-basic-gantt-chart}

페이지에 기본 Gantt를 표시하려면 아래의 3단계를 따르십시오: 

1. 페이지에 [dhtmlxGantt 코드 파일](guides/initializing-gantt-chart.md#how-to-add-gantt-source-files-into-a-project)을 포함합니다.
2. 페이지에 DIV 컨테이너를 생성합니다.
3. 새로 생성한 컨테이너에서 [init](api/method/init.md) 메서드를 사용해 dhtmlxGantt를 초기화합니다. 메서드의 매개변수로 Gantt 차트를 표시할 HTML 컨테이너(또는 그 ID)를 넘깁니다.

~~~html {10}
<!DOCTYPE html>
<html>
<head>
    <script src="codebase/dhtmlxgantt.js"></script>
    <link href="codebase/dhtmlxgantt.css" rel="stylesheet">
</head>
<body>
    <div id="gantt_here" style='width:1000px; height:400px;'></div>
    <script type="text/javascript"> 
        gantt.init("gantt_here");                         
    </script>
</body>
</html>
~~~

![guides/init_gantt_front.png](/img/init_gantt_front.png)


**관련 샘플**: [Basic initialization](https://docs.dhtmlx.com/gantt/samples/01_initialization/01_basic_init.html)
 
## 프로젝트에 Gantt 소스 파일 추가하기 {#how-to-add-gantt-source-files-into-a-project}

생성하는 애플리케이션의 유형에 따라 Gantt 코드 파일을 프로젝트에 추가하는 여러 가지 방법이 있습니다:

- [&#60;script&#62; 태그를 통해 파일 포함하기](#include-files-via-the-script-tag)
- [ES6/7 및 TypeScript 앱에 파일 가져오기](#moduleimport)
- [Vite에서 Gantt 사용하기](#using-gantt-with-vite)
- [Svelte 프로덕션 빌드](#svelte-production-build)
- [RequireJS 기반 앱에 파일 포함하기](#include-files-into-a-requirejs-based-app)


## &#60;script&#62; 태그를 통한 파일 포함하기 {#include-files-via-the-script-tag}

dhtmlxGantt를 사용하려면 페이지에 2개의 코드 파일을 포함해야 합니다:

- **dhtmlxgantt.js**
- **dhtmlxgantt.css**

~~~html
<script src="codebase/dhtmlxgantt.js"></script>
<link href="codebase/dhtmlxgantt.css" rel="stylesheet">
~~~

파일이 어디에 있는지 확인하기 위해 dhtmlxGantt 패키지의 구조를 빠르게 살펴보겠습니다. 

dhtmlxGantt 패키지를 구성하는 주요 폴더와 파일은 다음과 같습니다:

- <b>sources</b> - 라이브러리의 원본 코드 파일들입니다. 이 파일들은 미니파이되지 않았고 읽기 쉽습니다. 패키지는 주로 컴포넌트 디버깅을 위해 사용됩니다.
- <b>samples</b> - 코드 샘플
- <b>codebase</b> - 라이브러리의 압축된 코드 파일들. 이 파일들은 훨씬 더 작고 프로덕션에서 사용하기에 적합합니다. <b>앱에서는 이 폴더의 파일을 사용해야 합니다</b>

## ES6/7 및 TypeScript 앱에 파일 가져오기 {#moduleimport}

다음 명령어를 사용하여 파일을 가져옵니다:

~~~jsx
import { gantt } from 'dhtmlx-gantt';
~~~

Commercial, Enterprise 또는 Ultimate 버전의 경우 명령어는 다음과 같습니다:

~~~jsx
import { gantt, Gantt } from 'dhtmlx-gantt';
~~~

## Vite로 Gantt 사용하기 {#using-gantt-with-vite}

프로젝트에서 Vite를 사용하는 경우, 애플리케이션에 Gantt가 올바르게 포함되도록 **vite.config.js** 파일에 다음 설정이 필요합니다:

~~~jsx title="vite.config.js" 
optimizeDeps: {
    include: [
        'dhtmlx-gantt',
    ]
}
~~~

## Svelte 프로덕션 빌드 {#svelte-production-build}

[Svelte 앱에서 Gantt를 사용하는 경우](integrations/svelte/howtostart-svelte.md), 프로덕션 빌드를 위해 **vite.config.js** 파일에 다음 설정을 추가해야 합니다. *gantt_9.0.14_evaluation* 폴더를 Gantt 폴더의 경로로 바꿔서 사용합니다:

~~~jsx title="vite.config.js" 
build: {
    commonjsOptions: {
        include: [
            "node_modules",
            "gantt_9.0.14_evaluation/codebase/dhtmlxgantt.js"
        ]
    },
}
~~~

## RequireJS 기반 앱에 파일 포함하기 {#include-files-into-a-requirejs-based-app}

RequireJS 기반 앱에 dhtmlxGantt 파일을 포함하려면 아래 예제에서 보여주는 로직을 따라야 합니다:

~~~jsx
requirejs(["codebase/dhtmlxgantt"], (dhx) => {
    const gantt = dhx.gantt;
    const Gantt = dhx.Gantt; // Enterprise 빌드용

    gantt.init("gantt_here");
    gantt.parse({
        tasks: [
            { id: 1, text: "Project #2", start_date: "01-04-2025", duration: 18, progress: 0.4, open: true },
            { id: 2, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6, parent: 1 },
            { id: 3, text: "Task #2", start_date: "11-04-2025", duration: 8, progress: 0.6, parent: 1 }
            ],
        links: [
            { id: 1, source: 1, target: 2, type: "1" },
            { id: 2, source: 2, target: 3, type: "0" }
        ]
    });
});
~~~

dhtmlxGantt 라이브러리는 `gantt` 및 `Gantt` 필드를 가진 객체를 반환합니다(Commercial, Enterprise 또는 Ultimate 버전의 경우) - 이는 [여기](guides/multiple-gantts.md)에서 설명한 *gantt* 및 *Gantt* 객체입니다.

:::note
RequireJS에서 Gantt를 커스텀 확장과 함께 사용할 때는 RequireJS의 `shim` 구성을 명시하고, Gantt에서 확장의 의존성을 직접 설정해야 합니다.
:::

다음 예제는 커스텀 확장 파일 *custom_tooltip_plugin.js*를 올바르게 설정하는 방법을 보여줍니다:

~~~jsx
requirejs.config({
    paths: {
        "dhtmlxgantt": "../../codebase/dhtmlxgantt",
        "ext/dhtmlxgantt_custom_tooltip": "../custom_tooltip_plugin"
    },
    shim: {
        "ext/dhtmlxgantt_custom_tooltip": ["dhtmlxgantt"]
    }
});
 
requirejs(["dhtmlxgantt"], (dhx) => {
    const gantt = dhx.gantt;

    const date_to_str = gantt.date.date_to_str(gantt.config.task_date);
    const today = new Date();

    gantt.addMarker({
        start_date: today,
        css: "today",
        text: "Today",
        title: `Today: ${date_to_str(today)}`
    });

    gantt.init("gantt_here");
    gantt.parse({
        tasks: [
            { id: 1, text: "Project #2", start_date: "01-04-2025", duration: 18, progress: 0.4, open: true },
            { id: 2, text: "Task #1", start_date: "02-04-2025", duration: 8, progress: 0.6, parent: 1 },
            { id: 3, text: "Task #2", start_date: "11-04-2025", duration: 8, progress: 0.6, parent: 1 }
        ],
        links: [
            { id: 1, source: 1, target: 2, type: "1" },
            { id: 2, source: 2, target: 3, type: "0" }
        ]
    });
});
~~~

패키지 내 모든 파일의 모듈 이름이 패키지의 'codebase' 폴더 내부 상대 경로에 파일 이름을 더한 형태로 지정되었는지 확인하십시오. 예를 들면 다음과 같습니다:

**코어 라이브러리:**

- "dhtmlxgantt": "./vendor/dhtmlxgantt/dhtmlxgantt"


## 전체 화면 모드 {#full-screen-mode}

다양한 브라우저에서 간트 차트를 올바르게 전체 화면 모드로 표시하려면 페이지에 다음 스타일을 정의합니다:

~~~html
<style type="text/css" media="screen">
    html, body {
        margin: 0;
        padding: 0;
        height: 100%;
        overflow: hidden;
    }
</style>
~~~

