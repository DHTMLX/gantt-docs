---
sidebar_label: types
title: types config
description: "라이트박스 구조의 이름을 저장합니다 (다양한 유형의 작업에 사용됨)"
---

# types

### Description {#description}

@short: 라이트박스 구조의 이름을 저장합니다(다양한 작업 유형에 사용)

@signature: types: \{ task?: string | number; project?: string | number; milestone?: string | number; placeholder?: string | number; [typeName: string]: string | number | undefined; \}

### Example {#example}

~~~jsx
var type1 = gantt.config.types.task;
~~~

**기본값:** types : \{task:'task',project:'project',milestone:'milestone', placeholder: "placeholder"\}

### Related samples {#related-samples}
- [Projects and milestones](https://docs.dhtmlx.com/gantt/samples/01_initialization/16_projects_and_milestones.html)

### Details {#details}

:::note
이 기능은 PRO 에디션에서만 사용할 수 있습니다. 
:::

'types' 객체는 **"type programmatic name"**: **"type identifier"** 쌍으로 구성됩니다:


  타입의 프로그램 내 이름은 어떤 것에도 영향을 주지 않습니다. 이 이름의 유일한 목적은 타입 작업을 더 읽기 쉽게 만드는 것입니다.
  타입 식별자는 데이터베이스에 저장됩니다. types 객체 내에서 고유해야 하며, 필요에 따라 타입 식별자를 원하는 값으로 변경할 수 있습니다:
~~~js
{"task":0,"project":1,"milestone":2}
~~~
  


예상되는 타입은 다음과 같습니다:

- **task** - (*string | number*) - 작업 타입의 이름입니다.
- **project** - (*string | number*) - 프로젝트 타입의 이름입니다.
- **milestone** - (*string | number*) - 마일스톤 타입의 이름입니다.
- **placeholder** - (*string | number*) - 플레이스홀더 타입의 이름입니다.
- **[typeName: string]** - (*string | number | undefined*) - 사용자 정의 타입의 이름입니다.


Gantt는 작업 타입에 따라 라이트박스를 사용합니다:

~~~js
types: {
    'task':'task',            // 일반 작업용 라이트박스
    'project':'project',      // 프로젝트 작업용 라이트박스
    'milestone':'milestone'   // 마일스톤용 라이트박스
}
~~~

### Related Guides {#related-guides}
- [작업 유형](guides/task-types.md)
