---
sidebar_label: buttons_right
title: buttons_right 설정
description: "라이트박스의 오른쪽 아래 모서리에 위치한 버튼들의 모음을 저장합니다"
---

# buttons_right

### Description

@short: 라이트박스의 오른쪽 아래 모서리에 위치한 버튼들의 모음을 저장합니다

@signature: buttons_right: string[]

### Example

~~~html
<style>
    .complete_button{
        margin-top: 2px;
        background-image:url("common/v_complete.png");
        width: 20px;
    }
</style>
<script>
    gantt.locale.labels["complete_button"] = "Complete";
    gantt.attachEvent("onGanttReady", function(){                               /*!*/ 
        gantt.config.buttons_right = ["gantt_delete_btn","complete_button"];   /*!*/
    });                                                                           /*!*/ 
    gantt.init("gantt_here");

    gantt.attachEvent("onLightboxButton", function(button_id, node, e){
        if(button_id == "complete_button"){
            var id = gantt.getState().lightbox;
            gantt.getTask(id).progress = 1;
            gantt.updateTask(id);
            gantt.hideLightbox();
        }
    });
</script>
~~~

**Default value:** ["gantt_delete_btn"]

### Related samples
- [Custom button in the lightbox](https://docs.dhtmlx.com/gantt/samples/05_lightbox/06_custom_button.html)

### Details

:::note
다음에 유의하십시오: [Material skin](guides/skins.md#materialskin)을 사용할 경우 버튼 구성이 재정의될 수 있습니다.
이를 방지하려면 [onGanttReady](api/event/onganttready.md) 이벤트 핸들러 내에서 버튼 구성을 지정해야 합니다.
:::

![property_buttons_left](/img/property_buttons_left.png)

Gantt를 초기화하기 전에 다음 구문을 사용하여 오른쪽 버튼의 레이블을 재정의할 수 있습니다.

~~~js
gantt.locale.labels.icon_delete= "New Label";

gantt.init("gantt_here");
~~~

Gantt를 초기화한 후에는 다음과 같이 다른 구문을 사용하여 레이블을 변경할 수도 있습니다.

~~~js
gantt.attachEvent("onGanttReady", function(){
  gantt.locale.labels.gantt_delete_btn = "New Label";
});
~~~

버전 7.0부터는 [i18n](api/other/i18n.md) 객체를 사용하여 레이블을 변경할 수도 있습니다.

~~~js
gantt.i18n.setLocale({
   labels: {
      gantt_delete_btn: "New Label"
   }
});
~~~

### Related API
- [buttons_left](api/config/buttons_left.md)
- [locale](api/other/locale.md)
- [i18n](api/other/i18n.md)

### Related Guides
- [Changing Buttons in the Lightbox](guides/custom-button.md)