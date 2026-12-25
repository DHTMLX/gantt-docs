---
title: "dhtmlxGantt 설치 방법" 
sidebar_label: "설치" 
---

# dhtmlxGantt 설치 방법

다음의 [npm](https://www.npmjs.com/) 패키지 관리자를 사용하여 프로젝트에 dhtmlxGantt 패키지를 설치할 수 있습니다.

필요한 JS/CSS 파일을 CDN에서 포함하는 것도 가능합니다.

:::tip 프레임워크를 사용하고 계신가요?
React, Angular 또는 Vue로 빌드하는 경우 핵심 라이브러리 대신 해당 래퍼 패키지와 설치 가이드를 사용하십시오:

- [React Gantt 설치](integrations/react/installation.md)
- [Angular Gantt 설치](integrations/angular/installation.md)
- [Vue Gantt 설치](integrations/vue/installation.md)

| 프레임워크 | Community (MIT) | PRO | 공개 평가판 |
| --- | --- | --- | --- |
| React | `@dhtmlx/react-gantt-community` | `@dhx/react-gantt` | `@dhtmlx/trial-react-gantt` |
| Vue | `@dhtmlx/vue-gantt-community` | `@dhx/vue-gantt` | `@dhtmlx/trial-vue-gantt` |
| Angular | `@dhtmlx/angular-gantt-community` | `@dhx/angular-gantt` | `@dhtmlx/trial-angular-gantt` |

Community 래퍼는 `dhtmlx-gantt`를, PRO 래퍼는 `@dhx/gantt`를 래퍼와 동일한 버전으로 설치합니다. 공개 평가판에는 코어가 포함되어 있습니다. 비공개 평가판(`@dhx/trial-react-gantt`, `@dhx/trial-vue-gantt`, `@dhx/trial-angular-gantt`)은 일치하는 `@dhx/trial-gantt`를 설치합니다.

이 가이드의 나머지 부분은 핵심 JavaScript 라이브러리를 다룹니다.
:::

## npm - 평가 및 PRO 버전 {#npmevaluationandproversions}

Evaluation 및 Professional 빌드는 `@dhx` 스코프 아래 비공개 DHTMLX npm 레지스트리에 게시됩니다. 먼저 `@dhx` 스코프가 레지스트리를 가리키도록 설정하십시오:

~~~bash
npm config set @dhx:registry=https://npm.dhtmlx.com
~~~

**전문가 평가 버전**

평가 빌드는 완전히 작동하지만 평가 모드로 실행 중임을 나타내는 워터마크가 표시됩니다. npm으로 설치하십시오:

~~~bash
npm install @dhx/trial-gantt
~~~

웹사이트에서 [공식 평가를 시작](https://dhtmlx.com/docs/products/dhtmlxGantt/download.shtml)할 수도 있습니다. 정식 트라이얼은 30일 평가 기간 동안 무료 기술 지원을 제공하며 다운로드 가능한 오프라인 예제를 포함합니다.

**전문 버전**

Professional 빌드는 프로덕션용이며 활성 상용 라이선스가 필요합니다. 라이선스를 얻은 후 [Client's Area](https://dhtmlx.com/clients/)에서 npm 자격 증명을 생성하고 레지스트리에 로그인하십시오:

~~~bash
npm login --registry=https://npm.dhtmlx.com --scope=@dhx
~~~

그런 다음 패키지를 설치합니다:

~~~bash
npm install @dhx/gantt
~~~

구독이 만료된 후에도 활성 기간 동안 이용할 수 있었던 패키지 버전은 계속 설치할 수 있습니다. 최신 버전을 받으려면 구독을 갱신하십시오. 자세한 내용은 [구독 만료 후 패키지 사용하기](guides/using-packages-after-subscription-expires.md)를 참조하십시오.

## 평가 패키지에서 상용 패키지로의 전환 {#moving-from-the-trial-package-to-the-commercial-one}

대부분의 프로젝트는 평가 패키지로 시작하고 상용 라이선스가 준비되면 전환합니다. 두 패키지는 동일한 API를 공유하므로 전환은 대부분 기계적인 작업입니다:

1. 상용 자격 증명으로 [비공개 레지스트리를 구성하고 로그인](#npmevaluationandproversions)하십시오.
2. `package.json`에서 `@dhx/trial-gantt` 의존성을 `@dhx/gantt`로 교체하십시오(필요한 버전은 그대로 유지).
3. 코드에 있는 모든 `@dhx/trial-gantt` 참조를 `@dhx/gantt`로 변경하십시오. 설정에서 CSS를 별도로 임포트하는 경우 스타일시트 임포트도 포함됩니다.
4. `npm install`을 실행하고 다시 빌드하십시오.

프로젝트에서 남아 있는 `@dhx/trial-gantt` 언급을 검색하십시오. CSS 임포트를 잊기 가장 쉽습니다. 평가판 파일이 남아 있지 않은지 확인하는 방법은 [Uninstall trial version](#uninstall-trial-version)을 참조하십시오. 워터마크가 사라지고 UI가 동일하게 동작하면 전환이 완료된 것입니다.

## npm - Community edition

다음 명령을 실행하여 [npmjs.com](https://www.npmjs.com/package/dhtmlx-gantt)에서 dhtmlxGantt의 무료 커뮤니티 에디션을 설치할 수 있습니다:

~~~html
npm install dhtmlx-gantt
~~~

:::note
버전 10부터 공개 `dhtmlx-gantt` 패키지는 **MIT 라이선스** 하의 **커뮤니티 에디션**입니다. 패키지의 이전 버전(v9.x 및 그 이하)은 레거시 **GPL** 에디션이며; 그들의 GPL v2가 여전히 적용됩니다.
:::


## CDN

CDN에서 JS/CSS 파일을 포함하려면 **dhtmlxgantt.js**와 **dhtmlxgantt.css** 파일에 대한 직접 링크를 설정해야 합니다:

~~~html
<link rel="stylesheet" href="https://cdn.dhtmlx.com/gantt/edge/dhtmlxgantt.css" 
    type="text/css"> 
<script src="https://cdn.dhtmlx.com/gantt/edge/dhtmlxgantt.js"></script>
~~~

CDN에서 포함할 수 있는 전체 링크 목록은 dhtmlxGantt의 버전에 따라 [별도 문서](guides/cdn-links-list.md)에 있습니다.

:::note
버전 10 이상에서 CDN은 **MIT 라이선스** 하의 **커뮤니티 에디션**을 제공합니다.
:::

## 패키지 다운로드

### 커뮤니티 에디션

[GitHub에서 무료 dhtmlxGantt Community edition 다운로드](https://github.com/DHTMLX/gantt).

### 레거시 GPL 버전

버전 10 이전의 무료 에디션은 **GPL** 라이선스 하에 배포되었습니다. 이들 버전(v9.x 및 그 이전)은 여전히 사용 가능하며 GPL v2가 여전히 적용됩니다; 이들은 [주 저장소의 메인 GitHub 저장소](https://github.com/DHTMLX/gantt)의 전용 브랜치에 존재하지만 더 이상 적극적으로 유지되지 않습니다.

### PRO 버전

컴포넌트의 PRO 버전이 있다면 [Client Area](https://dhtmlx.com/clients/)로 이동하여 거기에서 PRO 패키지를 다운로드해야 합니다.

버전에 관계없이 다운로드한 패키지를 프로젝트의 폴더에 압축 해제합니다.  
그 다음 페이지에 **dhtmlxgantt.js**와 **dhtmlxgantt.css** 파일을 포함합니다. 이 파일들에 대한 올바른 상대 경로를 설정했는지 확인하십시오:

~~~html
<script type="text/javascript" src="codebase/dhtmlxgantt.js"></script>  
<link rel="stylesheet" href="codebase/dhtmlxgantt.css">
~~~


## PRO Edition을 프로젝트에 추가 {#adding-pro-edition-into-project}

### **PRO 버전 설치**

:::note
Gantt의 Pro 버전을 설치하기 전에 (이미 설치되어 있다면) 반드시 트라이얼 버전 패키지를 제거해야 합니다
:::

Professional 및 Evaluation 빌드는 위에 설명된 [비공개 npm 레지스트리](#npmevaluationandproversions)에서 설치됩니다. 이 방법을 사용할 수 없는 경우 Pro 버전을 추가하는 두 가지 다른 방법이 있습니다:

- 수동으로 Pro 버전을 프로젝트에 추가할 수 있습니다
- 로컬 디렉터리에서 npm을 통해 프로젝트에 Pro 버전을 설치할 수 있습니다

### 로컬 폴더에서 패키지 설치 {#installfromlocalfolder}

**npm**의 경우 로컬 폴더에서 Pro 패키지를 설치하려면 [`npm install ./local_path`](https://docs.npmjs.com/cli/install/) 또는 [`npm link`](https://docs.npmjs.com/cli/link/)를 사용합니다. 두 가지 변형에 대한 단계별 지침이 있습니다:

#### npm install

1. Gantt 패키지를 로컬 디렉터리에 복사합니다.
2. 프로젝트 디렉터리로 이동합니다.
3. `npm install ../gantt-local-package-path`를 실행합니다.

#### npm link

1. Gantt 패키지를 로컬 디렉터리에 복사합니다.
2. 패키지 폴더에서 `npm link`를 실행합니다.
3. 프로젝트 디렉터리로 이동합니다.
4. `npm link dhtmlx-gantt`를 실행합니다.

dhtmlxGantt 라이브러리의 커뮤니티 버전과 PRO 버전 간 차이를 확인하려면 관련 문서 [커뮤니티 버전 vs PRO 라이브러리 버전](guides/editions-comparison.md)를 참조하십시오.

### **Uninstall trial version**

Pro 버전을 올바르게 설치하려면 트라이얼 버전 패키지를 제거하는 것이 좋습니다:

~~~js
npm uninstall @dhx/trial-gantt
~~~

그 후 애플리케이션에 *dhtmlxgantt.js* 파일이 전혀 남지 않았는지 철저히 확인하십시오.

**Linux 및 MacOS**에서는 터미널에서 다음 명령을 사용할 수 있습니다:

~~~js
grep -rin "dhtmlxGantt v"
grep -rin evaluation
~~~

**Windows**에서는 명령 프롬프트에서 다음 명령을 사용할 수 있습니다:

~~~js
findstr /mis "dhtmlxGantt v" path_to_your_app\*
findstr /mis "evaluation" path_to_your_app\*
~~~

그 후 위에서 설명한 대로 Gantt 차트의 Pro 버전을 설치할 수 있습니다.