---
sidebar_label: auto_scheduling_move_projects
title: auto_scheduling_move_projects 설정
description: "전체 프로젝트가 이동될지 여부를 정의합니다(아래 세부 정보를 참조하십시오)"
---

# auto_scheduling_move_projects

:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다. 
:::

:::warning
이 속성은 v9.1에서 더 이상 사용되지 않습니다. 대신 [gantt.config.auto_scheduling](api/config/auto_scheduling.md#move_projects)의 `move_projects` 속성을 사용하십시오.
:::

### Description

@short: 전체 프로젝트가 이동될지 여부를 정의합니다(아래 세부 정보를 참조하십시오)

@signature: auto_scheduling_move_projects: boolean

### Example

~~~jsx
gantt.config.auto_scheduling_move_projects = true;

gantt.init("gantt_here");
~~~

**Default value:** true


### Related samples
- [Auto Scheduling extension](https://docs.dhtmlx.com/gantt/samples/02_extensions/12_auto_scheduling.html)

### Details

:::note
이 설정은 **auto_scheduling** 확장에서 정의되므로 [auto_scheduling](guides/extensions-list.md#autoscheduling) 플러그인을 활성화해야 합니다. 자세한 내용은 [Auto Scheduling](guides/auto-scheduling.md) 문서를 참조하십시오. 
:::

기본적으로(속성이 *true*로 설정된 경우) 자동 스케줄링 중에 전체 프로젝트가 이동합니다. 즉, 프로젝트의 모든 작업이 서로에 대한 상대 위치와 프로젝트 시작 지점에 대한 상대 위치를 그대로 유지합니다.

![moving_project_true](/img/moving_project_true.png)

*auto_scheduling_move_projects*가 *false*로 설정되면 자동 스케줄링은 프로젝트 내부의 개별 작업을 이동합니다. 따라서 일부 작업은 이동하고 다른 작업은 제자리에 남습니다.

![moving_project_false](/img/moving_project_false.png)

:::note
제약 조건 스케줄링(*gantt.config.auto_scheduling_compatibility = false*)을 사용하는 경우 *auto_scheduling_move_projects* 설정은 strict 모드가 비활성화된 경우에만 활성화됩니다.
:::

~~~js
gantt.config.auto_scheduling_compatibility = false;
gantt.config.auto_scheduling_strict = false;
~~~

### Related API
- [auto_scheduling](api/config/auto_scheduling.md)
- [auto_scheduling_descendant_links](api/config/auto_scheduling_descendant_links.md)
- [auto_scheduling_initial](api/config/auto_scheduling_initial.md)
- [auto_scheduling_project_constraint](api/config/auto_scheduling_project_constraint.md)
- [auto_scheduling_strict](api/config/auto_scheduling_strict.md)
- [auto_scheduling_use_progress](api/config/auto_scheduling_use_progress.md)
- [findCycles](api/method/findcycles.md)
- [isCircularLink](api/method/iscircularlink.md)
- [onAfterAutoSchedule](api/event/onafterautoschedule.md)
- [onAfterTaskAutoSchedule](api/event/onaftertaskautoschedule.md)
- [onBeforeAutoSchedule](api/event/onbeforeautoschedule.md)
- [onBeforeTaskAutoSchedule](api/event/onbeforetaskautoschedule.md)
- [onCircularLinkError](api/event/oncircularlinkerror.md)
- [onAutoScheduleCircularLink](api/event/onautoschedulecircularlink.md)

### Related Guides
- [Auto Scheduling](guides/auto-scheduling.md)

### Change log
- 이 속성은 v9.1에서 더 이상 사용되지 않습니다
- 버전 4.1에 추가되었습니다