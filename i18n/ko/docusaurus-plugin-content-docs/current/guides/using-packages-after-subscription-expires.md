---
title: "구독 만료 후 패키지 사용하기"
sidebar_label: "구독 만료 후"
description: "구독이 종료되면 유료 DHTMLX @dhx Gantt npm 패키지에 대한 접근 권한이 어떻게 되는지, 그리고 이를 백업하는 방법."
---

# 구독 만료 후 패키지 사용하기

유료 Gantt 패키지들 - 상용 JavaScript 라이브러리 (`@dhx/gantt`) 및 프레임워크 래퍼들 (`@dhx/react-gantt`, `@dhx/angular-gantt`, `@dhx/vue-gantt`) - 은 `https://npm.dhtmlx.com`의 비공개 레지스트리에 호스팅됩니다. 해당 레지스트리에서의 귀하의 계정은 구독이 만료된 후에도 활성 상태로 유지됩니다. 구독이 활성화되어 있던 동안 이용할 수 있었던 패키지 버전은 여전히 로그인하여 설치할 수 있습니다. 최신 버전을 받으려면 구독을 갱신하십시오.

라이선스 하에 귀하가 받을 수 있는 버전은 계속 사용할 수 있습니다. 로컬 백업은 선택 사항입니다. 백업을 만들면 `npm.dhtmlx.com`에 접근하지 않고도 이 버전을 설치할 수 있습니다. 예를 들어 오프라인 빌드 환경이나 자체 레지스트리에서 설치할 수 있습니다.

:::note
이 내용은 유료 `@dhx` 패키지에만 해당됩니다. 공개 저장소의 `dhtmlx-gantt`(Community) 및 `@dhtmlx/trial-*`(평가판) 패키지는 공개 npm 레지스트리에 있으며 영향받지 않습니다.
:::

## 패키지 백업하기

### 1. 패키지를 임시 프로젝트에 설치

~~~bash
mkdir dhtmlx-backup
cd dhtmlx-backup
npm init -y
npm install <your-dhtmlx-packages>   # 예: npm install @dhx/gantt @dhx/react-gantt
~~~

### 2. 각 라이브러리 패키징하기

설치된 라이브러리는 `node_modules/@dhx`에 있습니다. 보관하고 싶은 각 패키지에 대해 `npm pack`을 실행합니다:

~~~bash
cd node_modules/@dhx/<package-name>
npm pack
~~~

이 명령은 현재 디렉터리에 `.tgz` 파일(예: `dhx-gantt-9.0.10.tgz`)을 생성합니다. 생성된 `.tgz` 파일을 프로젝트의 안전한 위치에 복사합니다. 예를 들어 프로젝트의 `./lib/` 폴더에 보관합니다.

## 백업한 패키지 사용하기

레지스트리 대신 로컬의 `.tgz` 파일을 프로젝트의 `package.json`에서 참조하도록 변경합니다:

~~~json
"dependencies": {
  "@dhx/gantt": "file:./lib/dhx-gantt-9.0.10.tgz"
}
~~~

그런 다음 평소대로 `npm install`을 실행합니다. npm이 로컬 파일에서 의존성을 해결하므로 레지스트리에 접근할 필요가 없습니다.

`@dhx/gantt`에 의존하는 PRO 래퍼의 경우, 두 패키지를 동일한 버전으로 백업하십시오. npm이 코어를 로컬에서 해결할 수 있도록 두 tarball을 모두 나열하십시오. 예를 들어 아래의 파일 이름을 사용 중인 React 래퍼 및 코어 아카이브로 바꾸십시오.

~~~json
"dependencies": {
  "@dhx/react-gantt": "file:./lib/wrapper.tgz",
  "@dhx/gantt": "file:./lib/core.tgz"
}
~~~

pnpm을 사용하는 경우, 워크스페이스 루트의 `pnpm-workspace.yaml`에도 이 override를 추가하십시오. 동일한 코어 아카이브를 사용하십시오.

~~~yaml
overrides:
  "@dhx/gantt": "file:./lib/core.tgz"
~~~

## 나만의 비공개 레지스트리에 게시하기

직접 관리하는 npm 레지스트리가 있다면 로컬 파일을 참조하는 대신 백업한 패키지를 거기에 재게시할 수 있습니다. 패키지를 새로운 폴더로 추출합니다(또는 `node_modules/@dhx/<package-name>`에서 복사). 그 패키지의 `package.json`을 열고 `publishConfig`를 레지스트리로 지정합니다:

~~~json
"publishConfig": {
  "registry": "https://your.registry.example.com"
}
~~~

그다음 게시합니다:

~~~bash
npm publish
~~~

## 패키지에 접근할 수 없는 경우

`npm.dhtmlx.com`에 로그인하거나 귀하가 받을 수 있는 버전을 설치할 수 없는 경우, [info@dhtmlx.com](mailto:info@dhtmlx.com)으로 이메일을 보내주시면 귀하가 받을 수 있는 최신 버전을 보내드립니다.
