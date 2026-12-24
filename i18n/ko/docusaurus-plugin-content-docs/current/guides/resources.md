---
title: "리소스 컨트롤"
sidebar_label: "리소스 컨트롤"
---

# 리소스 컨트롤

:::info
이 기능은 PRO 에디션에서만 사용할 수 있습니다.
:::

[작업에 여러 리소스와 그 수량을 할당](guides/resource-management.md#assigningresources)하는 데 사용되는 복합 컨트롤입니다.

![리소스 컨트롤 서버 옵션](/img/resources_control.png)

~~~js {3}
gantt.config.lightbox.sections = [
 { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
 { name: "owner", height: 60, type: "resources", default_value: 8 },
 { name: "time", type: "duration", map_to: "auto" }
];
~~~


**관련 샘플**: [다중 리소스 할당](https://docs.dhtmlx.com/gantt/samples/11_resources/07_assign_multiple_resources.html)


또는

![리소스 컨트롤 옵션](/img/resources_control2.png)

~~~js {3-9}
gantt.config.lightbox.sections = [
  { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
  { name: "time", type: "duration", map_to: "auto" },
  { name: "rooms", type: "resources", map_to: "rooms", options: [
      { key: 1, label: "room 1", unit: "hours" },
      { key: 2, label: "room 2", unit: "hours" },
      { key: 3, label: "room 3", unit: "hours" }
    ]
  }
];

gantt.locale.labels.section_rooms = "Rooms";
~~~


**관련 샘플**: [리소스 컨트롤](https://docs.dhtmlx.com/gantt/samples/05_lightbox/13_resources.html)


:::note
[작업에 다중 리소스를 할당하기 위한 사용자 정의 컨트롤](guides/custom-editor.md#customthirdpartyeditor)을 생성할 수도 있습니다.
:::

## 초기화 {#initialization}

다음 단계에 따라 라이트박스에 **resources** 컨트롤을 추가합니다:

1. 라이트박스 구성에 섹션을 추가합니다:

~~~js {5}
gantt.config.lightbox.sections = [
  { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
  { name: "time", type: "duration", map_to: "auto" },
  { name: "rooms", type: "resources" }
];
~~~

2. 섹션에 대한 레이블을 설정합니다:

~~~js
gantt.locale.labels.section_resources = "Rooms";
~~~

**관련 샘플**: [리소스 컨트롤](https://docs.dhtmlx.com/gantt/samples/05_lightbox/13_resources.html)


## 속성 {#properties}

다음 속성은 **resources** 컨트롤에서 가장 중요하며 일반적으로 설정하는 속성입니다(전체 목록은 [여기](api/config/lightbox.md)를 참조하십시오):

- **name** - (*string*) 섹션 이름 
- **map_to** - (*string*) 섹션에 매핑될 데이터 속성의 이름
- **type** - (*string*) [섹션 컨트롤](guides/default-edit-form.md#lightboxcontrols)의 유형
- **options** - (*array*) 객체 배열. 컨트롤의 선택 옵션을 정의합니다 (*이 옵션은 **select**, **checkbox**, **radio** 및 **resources** 컨트롤에 사용됨*). 배열의 각 객체는 단일 옵션을 지정하며 다음 속성을 포함합니다:
    - **key** - (*string*) 옵션 ID. 이 속성은 작업 데이터 속성과 비교되어 옵션을 작업에 할당합니다
    - **label** - (*string*) 옵션 라벨
    - **unit** - (*number*) 리소스의 측정 단위
- **focus** - (*boolean*) true로 설정되면 라이트박스를 열 때 해당 섹션에 포커스가 설정됩니다
- **default_value** - (*any*) 섹션 컨트롤의 기본값. 리소스의 값이 정의되지 않았을 때 적용됩니다. **options** 배열의 각 옵션에는 고유한 기본값을 지정할 수 있습니다.

:::note
기본적으로 리소스 컨트롤은 [resource_property](api/config/resource_property.md) 설정에서 지정된 속성에 매핑되므로 **map_to** 옵션은 생략할 수 있습니다.
:::
:::note
기본적으로 리소스 컨트롤은 `gantt.serverList("resourceOptions")` [컬렉션](api/method/serverlist.md)을 통해 [리소스 데이터스토어](guides/resource-management.md#working-with-resource-view-panel)에서 자동으로 채워집니다. 기본 동작을 변경하려는 경우에만 옵션 목록을 수동으로 지정하면 됩니다.
:::

## 데이터로 컨트롤 채우기 {#populating-control-with-data}

버전 8.0부터 기본적으로 리소스 컨트롤은 [리소스 데이터스토어](guides/resource-management.md#working-with-resource-view-panel)에서 옵션을 가져옵니다.

Gantt가 생성한 기본 리소스 데이터스토어를 사용하는 경우, **options** 매개변수 없이 초기화된 [리소스 컨트롤](guides/resources.md)은 **gantt.serverList("resourceOptions")** 컬렉션에 연결됩니다. 이 컬렉션은 리소스 데이터스토어의 리소스로 채워집니다. 코드를 통해 옵션에 접근할 수 있습니다:

~~~js
const options = gantt.serverList("resourceOptions");
~~~

참고로 리소스가 데이터스토어에 로드되기 전에는 options 배열이 비어 있습니다.

또한 커스텀 옵션 목록을 사용하여 이 컬렉션을 업데이트할 수 있습니다:

~~~js
gantt.updateCollection("resourceOptions", [...]);
~~~

참고: 그 이후에 gantt에 리소스를 로드하면, gantt는 이 컬렉션을 업데이트하고 변경 사항을 덮어씁니다.

라이트박스에 어떤 리소스를 표시할지 제어하려면 **gantt.config.resources.lightbox_resources** 구성을 재정의할 수 있습니다:

~~~js
gantt.config.resources = {
    lightbox_resources: function selectResourceControlOptions(resources){
          const lightboxOptions = [];
          resources.forEach(function(res) {
             if (!gantt.$resourcesStore.hasChild(res.id)) {
                const copy = gantt.copy(res);
                copy.key = res.id;
                copy.label = res.text;
                lightboxOptions.push(copy);
             }
          });
          return lightboxOptions;
       }
};
~~~

리소스 데이터스토어를 수동으로 만들 경우, 컨트롤에 옵션을 직접 채워야 합니다.

일반적으로 **resources** 컨트롤의 값을 설정하려면 [options](api/config/lightbox.md) 매개변수를 사용합니다:

~~~js
gantt.config.lightbox.sections = [
    { name: "rooms", type: "resources", map_to: "rooms",
        options: [
            { key: 1, label: "room 1", unit: "hours" },
            { key: 2, label: "room 2", unit: "hours" },
            { key: 3, label: "room 3", unit: "hours" }
        ]
    }
];
~~~

[options](api/config/lightbox.md) 매개변수의 항목에는 3개의 필수 속성이 있습니다:

- **key** - 옵션 ID
- **label** - 옵션 라벨
- **unit** - 리소스의 측정 단위


## 서버에서 데이터로 컨트롤 채우기 {#populating-control-with-data-from-the-server}

서버에서 컨트롤을 채우려면 [options](api/config/lightbox.md) 옵션을 [serverList](api/method/serverlist.md) 메서드가 반환하는 값으로 설정합니다:

~~~js
gantt.config.lightbox.sections = [
 { name: "description", height: 38, map_to: "text", type: "textarea", focus: true },
 { name: "resources", type: "resources", map_to: "owner_id", default_value: 8,
     options: gantt.serverList("resourceOptions") },
 { name: "time", type: "duration", map_to: "auto" }
];

gantt.init("gantt_here");
gantt.load("/data");
~~~


`gantt.serverList("resourceOptions")`의 내용은 옵션이 사용 가능해질 때 [updateCollection](api/method/updatecollection.md) 메서드를 사용하여 정의할 수 있습니다:

~~~js
gantt.updateCollection("resourceOptions", [
    { key: 1, label: "room 1", unit: "hours" },
    { key: 2, label: "room 2", unit: "hours" },
    { key: 3, label: "room 3", unit: "hours" }
])
~~~


**관련 샘플**: [다중 리소스 할당](https://docs.dhtmlx.com/gantt/samples/11_resources/07_assign_multiple_resources.html)

