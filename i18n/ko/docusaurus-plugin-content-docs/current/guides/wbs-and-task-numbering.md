---
title: "WBS 코드와 작업 번호 매기기"
sidebar_label: "WBS 코드와 작업 번호 매기기"
---

# WBS 코드와 작업 번호 매기기

개요 번호로 작업이 계층에서 차지하는 위치를, 행 번호로 작업의 순서를, 저장된 작업 분류 체계(WBS) 코드로 프로젝트와 함께 저장할 수 있는 코드로 작업을 식별할 수 있습니다.

여기에 설명된 개요, 행, 저장된 코드 API는 유료 에디션에서 사용할 수 있습니다.

| 값 | 예시 | 출처 |
| --- | --- | --- |
| 개요 번호 | `2.3.1` | [getOutlineNumber](api/method/getoutlinenumber.md)는 계층과 형제 순서를 따릅니다. |
| 행 번호 | `12` | [getRowNumber](api/method/getrownumber.md)는 각 작업을 하위 작업보다 먼저 계산합니다. |
| 저장된 WBS 코드 | `PRJ-B.003` | `wbs` 확장은 작업 필드에 코드를 저장하며 마스크로 코드를 생성할 수 있습니다. |
| 레거시 WBS 번호 | `2.3.1` | [getWBSCode](api/method/getwbscode.md)는 그리드를 정렬하면 바뀔 수 있는 표시 순서 번호를 반환합니다. |

## 개요 번호와 행 번호

작업 객체로 번호 매기기 메서드를 호출합니다. 대응하는 조회 메서드는 번호로 로드된 작업을 찾습니다.

~~~js
const task = gantt.getTask(taskId);
const outline = gantt.getOutlineNumber(task);
const row = gantt.getRowNumber(task);

const taskByOutline = gantt.getTaskByOutlineNumber(outline);
const taskByRow = gantt.getTaskByRowNumber(row);
~~~

개요 번호와 행 번호는 그리드를 정렬, 필터링 또는 접어도 안정적으로 유지됩니다. 작업을 삽입, 삭제 또는 이동하면 번호가 바뀔 수 있습니다. 그룹화가 활성화된 동안 메서드는 그룹화된 계층을 따릅니다. 생성된 그룹 행은 개요 경로에서 한 자리를 차지할 수 있지만, 자체 표시 번호를 갖지 않으며 행 개수에도 포함되지 않습니다.

번호를 [그리드 열](guides/specifying-columns.md#task-number-columns)에 표시하거나 [선행 및 후속 작업 에디터](guides/inline-editing.md#linkformatter)에서 사용합니다. 구조 편집 후에는 번호가 바뀔 수 있으므로 데이터 관계에는 작업 ID를 유지하세요.

## 저장된 WBS 코드 활성화

Gantt를 초기화하기 전에 `wbs` 플러그인을 활성화합니다. 기본적으로 작업 속성 `wbs_code`와 `wbs_locked`를 읽고 씁니다. [wbs 구성](api/config/wbs.md)을 사용하면 다른 필드 이름과 자동 업데이트 규칙을 선택할 수 있습니다.

~~~js
gantt.plugins({ wbs: true });
gantt.init("gantt_here");
~~~

비어 있거나 누락되었거나 `null`인 코드는 작업이 할당되지 않았음을 의미합니다. `wbs_locked: true`인 비어 있지 않은 코드는 자동 변경으로부터 보호됩니다. 코드가 없는 잠긴 작업은 유효하지 않습니다. 로드된 코드는 대소문자를 구분하여 정확히 비교됩니다. Gantt는 진단하고 해결할 수 있도록 로드된 데이터에서 발견된 중복 코드를 유지합니다.

작업을 이동해도 업데이트 정책이 코드를 변경하지 않는 한 저장된 필드는 유지됩니다. 작업을 복사하면 복사본의 코드와 잠금이 지워집니다.

저장된 코드를 읽으려면 `getCode(taskOrId)`를, 코드를 할당하거나 잠금을 변경하려면 `setCode(id, code, { locked })`를 사용합니다. 코드를 지우려면 코드로 `null`을 전달하고, 작업의 잠금도 해제해야 하면 `locked: false`를 전달합니다.

[onLightboxSave](api/event/onlightboxsave.md) 핸들러에서 잠금이나 코드를 기록하는 경우, 라이트박스가 값을 저장할 수 있도록 핸들러의 `task` 인수를 업데이트합니다.

~~~js
const result = gantt.ext.wbs.setCode(taskId, "PRJ-A", { locked: true });
if (result.status === "rejected") {
    console.log(result.conflicts);
}
~~~

## 마스크 설정과 코드 생성

마스크에는 `prefix`와 `levels` 배열이 있습니다. 각 레벨은 `sequence`, `length`, `separator`를 지정합니다. 내장 시퀀스는 `numeric`, `uppercase`, `lowercase`입니다. 가변 길이에는 `null`을, 고정 길이에는 양의 정수를 사용합니다. 레벨의 값이 소진되면 생성 시 용량 충돌이 보고됩니다. 마지막으로 구성된 레벨보다 아래의 레벨은 해당 레벨을 재사용합니다.

~~~js
gantt.ext.wbs.setMask({
    prefix: "PRJ-",
    levels: [
        { sequence: "uppercase", length: null, separator: "." },
        { sequence: "numeric", length: 3, separator: "." }
    ]
});

const request = { mode: "renumber", includeMissing: true };
const preview = gantt.ext.wbs.generate({ ...request, dryRun: true });
if (preview.status === "preview" && preview.conflicts.length === 0) {
    gantt.ext.wbs.generate(request);
}
~~~

이 예제는 `PRJ-A`, `PRJ-A.001`과 같은 코드를 생성합니다. 마스크는 애플리케이션이 프로젝트와 함께 저장할 수 있는 일반 데이터입니다. 기본 숫자 마스크로 복원하려면 `setMask(null)`을 호출합니다. 마스크를 변경해도 대체 코드를 생성하기 전까지는 기존 코드가 그대로 유지됩니다.

| 모드 | 효과 |
| --- | --- |
| `assignMissing` | 기존 코드는 유지하고 빈 코드를 채웁니다. |
| `renumber` | 작업 위치를 기반으로 코드를 생성합니다. 빈 코드도 채우려면 `includeMissing: true`를 사용합니다. |
| `rebaseChildren` | 지정한 상위 작업의 코드는 유지하고 그 하위 작업의 코드를 생성합니다. `scope`에 상위 작업 ID를 전달합니다. 빈 코드를 채우려면 `includeMissing: true`를 사용합니다. |

작업을 특정 분기로 제한하려면 `scope`를 전달합니다. `renumber`와 `rebaseChildren`에서 `skipLocked: true`는 적합한 하위 작업을 처리하는 동안 잠긴 코드를 유지합니다. 드라이 런은 제안된 변경 사항과 충돌을 반환합니다. `generate()`를 다시 호출하면 현재 데이터를 기준으로 작업을 다시 계산합니다.

생성기는 삭제로 비워진 코드를 재사용할 수 있습니다. 프로젝트에 영구 식별자가 필요하다면 서버에서 코드를 할당하세요.

결과에는 `status`(`"applied"`, `"preview"` 또는 `"rejected"`), 작업 ID와 변경 전후 코드가 있는 `changes` 배열, `conflicts` 배열이 포함됩니다. 보호된 코드, 중복, 용량이 부족한 마스크 등의 문제는 `conflicts`에서 확인합니다. 거부된 생성은 코드 변경을 적용하지 않습니다.

## 작업 이동 시 코드 업데이트

| 업데이트 정책 | 효과 |
| --- | --- |
| `preserve`(기본값) | 이동, 순서 변경, 삭제 시 코드를 유지합니다. |
| `reparent` | 작업이 다른 상위 작업으로 이동하면 새 코드를 할당하고 하위 작업을 업데이트합니다. 같은 상위 작업 아래에서 순서를 변경하면 코드가 유지됩니다. |
| `structure` | 구조 변경 후 형제 순서를 따르도록 영향을 받는 코드를 업데이트합니다. |

상위 작업에서 하위 코드를 생성하는 정책에서 Gantt는 상위 작업의 저장된 코드를 접두사로 사용합니다. 이 코드는 수동으로 할당한 코드일 수 있습니다. 상위 코드를 직접 편집해도 하위 코드는 그대로 유지됩니다. 이를 맞추려면 `rebaseChildren`을 사용합니다.

잠긴 코드와 같은 충돌은 일반적으로 구조 편집을 막습니다. 새 작업의 자동 생성이 코드를 할당하지 못하는 경우에도 Gantt는 코드 없이 작업을 추가할 수 있습니다. 정렬, 필터링, 그룹화, 접기는 저장된 코드를 그대로 둡니다.

## 코드 조회와 검증

비어 있지 않은 코드로 `getTaskByCode(code)`를 호출합니다. 일치하는 로드된 작업을 반환하며, 일치하는 작업이 없으면 `null`을 반환합니다. 코드가 유효하지 않거나 둘 이상의 로드된 작업이 같은 코드를 가지면 예외를 던집니다.

[저장된 코드 샘플](https://docs.dhtmlx.com/gantt/samples/07_grid/15_wbs_stored_codes.html)은 사용자 정의 마스크 에디터, 고유성 검사가 있는 인라인 코드 에디터, 잠금 필드를 보여줍니다. [행 번호 샘플](https://docs.dhtmlx.com/gantt/samples/07_grid/16_row_numbers.html)은 의존성 에디터에서 행 번호를 사용하는 방법을 보여줍니다.

### 확장 메서드

| 메서드 | 용도 |
| --- | --- |
| `getCode(taskOrId)` | 저장된 코드를 반환하며, 작업에 코드가 없으면 `null`을 반환합니다. |
| `getTaskByCode(code)` | 저장된 코드가 정확히 일치하는 로드된 작업을 조회합니다. |
| `setCode(id, code, options?)` | 코드를 설정하거나 지우며 선택적으로 잠금 플래그를 설정합니다. `WBSResult`를 반환합니다. |
| `generate(request)` | 코드 변경을 생성하거나 미리 보고 `WBSResult`를 반환합니다. |
| `validate()` | 중복, 잘못된 형식의 코드, 코드가 없는 잠긴 작업, 상위 작업의 코드에서 파생되지 않은 하위 코드를 보고합니다. 이 메서드는 작업 데이터를 변경하지 않습니다. |
| `setMask(mask)` | 마스크를 검증하고 설정합니다. 기본값으로 복원하려면 `null`을 전달합니다. |
| `addSequence(name, { format, parse })` | 사용자 정의 시퀀스를 등록합니다. 각 핸들러는 두 번째 인수로 구성된 세그먼트 길이를 받습니다. 첫 번째 인수는 `format`에서는 서수, `parse`에서는 세그먼트 문자열입니다. 값을 변환할 수 없으면 `null`을 반환합니다. |

## WBS 이벤트 {#wbs-events}

제안된 편집을 승인하거나 취소하려면 [onBeforeWBSOperation](api/event/onbeforewbsoperation.md)을, 적용된 변경 사항을 읽으려면 [onAfterWBSOperation](api/event/onafterwbsoperation.md)을 사용합니다. 두 이벤트 모두 `operationId`, `reason`, `origin`, `codeChanges`가 있는 계획을 받습니다. 각 변경에는 작업 ID와 작업 전후의 코드가 포함됩니다.

코드를 변경하지 않는 작업과 미리보기는 이러한 이벤트를 발생시키지 않습니다.

## 저장된 코드 저장 {#save-stored-codes}

코드와 잠금 필드를 각 작업과 함께 저장합니다. 하나의 작업은 표시된 그리드 밖의 작업을 포함하여 여러 작업을 업데이트할 수 있습니다. 데이터 프로세서는 변경된 작업 레코드를 일반 업데이트 경로로 전송합니다. 서버가 배치 형식을 허용하면 [배치 JSON 요청](guides/server-side.md#batched-json-requests)을 사용합니다. 특히 브라우저가 프로젝트의 일부만 로드한 경우, 전체 프로젝트에 대해 서버에서 고유성을 강제하세요.

`wbs` 확장이 활성화되어 있으면 [serialize()](api/method/serialize.md)는 JSON에 대해 기본적으로 표준 순서를 사용합니다. 현재 그리드 순서를 유지하려면 두 번째 인수로 `{ order: "display" }`를 전달합니다. undo 확장이 활성화되어 있으면 한 번의 실행 취소 단계로 하나의 WBS 작업이 변경한 구조, 코드, 잠금이 복원됩니다.

## 프레임워크 래퍼

React 래퍼는 [useWBS 훅](integrations/react/hooks.md#usewbs)을 제공하고, Vue 래퍼는 [useWBS 컴포저블](integrations/vue/customization-patterns.md#usewbs)을 제공합니다. Angular에서는 [래퍼 구성](integrations/angular/configuration-props.md)을 통해 플러그인을 활성화하고 Gantt 인스턴스의 `gantt.ext.wbs`를 사용합니다.
