---
title: "使用灯箱元素"
sidebar_label: "使用灯箱元素"
---

# 使用灯箱元素

## 获取/设置控件值 {#gettingsetting-the-control-value}

要获取/设置灯箱控件的值，请使用 [getLightboxSection](api/method/getlightboxsection.md) 方法，如下所示：

~~~js
//获取值
var value = gantt.getLightboxSection('description').getValue();

//设置值
gantt.getLightboxSection('description').setValue('abc');
~~~

对于高级任务表单，请使用 [`gantt.ext.taskForm`](guides/advanced-task-form.md#api) 访问已挂载的控件，或在其布局中定位字段。

## 检查灯箱是否打开 {#checking-whether-the-lighbox-is-open}

要检查当前灯箱是处于打开还是关闭状态，请使用由 [getState](api/method/getstate.md) 方法返回的状态对象中的 **lightbox** 属性。

 如果灯箱打开 -该方法将返回打开任务的 id，
否则返回 'null' 或 'undefined'

~~~js
if (gantt.getState().lightbox){
    //lightbox 打开时的代码
} else {
    //lightbox 关闭时的代码
}
~~~

## 将数据属性映射到灯箱的各个部分 {#mapping-data-properties-to-the-lightbox-sections}

要将数据属性映射到灯箱的某个部分，请使用部分对象的 **map_to** 属性：

~~~js
//将 "holders" 区块映射到名为 "holder" 的数据属性 
gantt.config.lightbox.sections = [
    {name:"description",height:38, type:"textarea", map_to:"text", focus:true},
    {name:"holders",     height:22, type:"textarea", map_to:"holder"},      /*!*/                                                                
    {name:"time",         height:72, type:"duration", map_to:"auto"}
];
~~~


## 为灯箱的控件设置默认值 {#setting-the-default-value-for-a-lightboxs-control}

要为灯箱的某个部分设置默认值，请使用该部分对象的 **default_value** 属性。

例如，你向灯箱添加了一个自定义部分 —— "Priority" —— 用来显示任务优先级。当用户创建一个新事件时，该字段将是空白的。若要纠正此行为，并默认设置某个值（例如低优先级），请按如下方式指定灯箱：

~~~js
var opts = [
    { key:1, label: "High" },                                            
    { key:2, label: "Normal" },                                         
    { key:3, label: "Low" }                                            
];

gantt.config.lightbox.sections = [
    {name:"description", height:38, type:"textarea", map_to:"text",    focus:true},
    {name:"priority",      height:22, type:"select",      map_to:"priority",  /*!*/  
    options:opts, default_value:3},      /*!*/                                                                
    {name:"time",          height:72, type:"duration", map_to:"auto"}
];
~~~

:::note
**default_value** 属性设置的是灯箱部分的默认值，而不是新事件的默认值，也就是说，新事件只有在用户打开灯箱并保存事件后才会获得指定的值。
:::

要直接为新事件设置默认值，请使用 [onTaskCreated](api/event/ontaskcreated.md) 事件：

~~~js
gantt.attachEvent("onTaskCreated", function(id, task){
    task.priority = "Low";
    return true;
});
~~~

## 让某些事件隐藏某个部分 {#making-a-section-hidden-for-some-events} 

要使某个部分对特定事件隐藏，请重新定义其 **set_value** 方法，如下所示：


~~~js
gantt.form_blocks.textarea.set_value = function(node, value, ev){
    node.firstChild.value = value || "";
    var style = ev.some_property ? "" : "none";
    node.style.display = style; // 编辑区域
    node.previousSibling.style.display = style; // 区块标题
    gantt.resizeLightbox(); // 调整 lightbox 尺寸
}
~~~

## 将部分与其标签放在同一行显示 {#setting-section-and-its-label-on-the-same-line}

可以通过将 [wide_form](api/config/wide_form.md) 配置选项设为 *true*，将灯箱的部分与标签放在同一行显示：

~~~js
gantt.config.wide_form = true; /*!*/

gantt.locale.labels.section_priority = "Priority";
gantt.locale.labels.section_status = "Status";


gantt.config.lightbox.sections = [
    {name: "description", height: 38, map_to: "text", type: "textarea", focus: true},
    {name: "status", height:22, map_to: "status", type: "select", options: [         
        {key:1, label: "New"},                                                       
          {key:2, label: "Open"},                                                     
          {key:3, label: "Done"}                                                      
    ]},                                                                            
    {name: "priority", map_to: "priority", type: "radio", options: [
        {key: 1, label: "High"},
        {key: 2, label: "Normal"},
        {key: 3, label: "Low"},
    ]},
    {name: "time", type: "duration", map_to: "auto"}
];

gantt.init("gantt_here");
~~~

**相关示例** [Aligning Lightbox](https://snippet.dhtmlx.com/hf45hvr3)

## 部分标题栏中的按钮 {#button-in-the-section-header} 

可以在部分的标题栏中放置自定义按钮。要向某个部分的标题栏添加按钮，请执行以下步骤：

- 在部分对象中指定 **button** 属性：

~~~js
{name:"description", height:130, map_to:"text", type:"textarea", button:"help"}
~~~
- 设置按钮的标签文本：

~~~js
//'help' 对应于 'button' 属性的值
gantt.locale.labels.button_help="Help label";
~~~

- 指定按钮点击的处理程序：

~~~
gantt.form_blocks.textarea.button_click = function(index,button,shead,sbody){
    // any custom logic
}
~~~
其中：

- **index** - (*number*) 部分的索引。从 0 开始编号
- **button** - (*HTMLElement*) 按钮的 HTML 元素
- **shead** - (*HTMLElement*) 部分标题栏的 HTML 元素
- **sbody** - (*HTMLElement*) 部分主体的 HTML 元素

你可以通过以下 CSS 类定义按钮所使用的图片：

~~~js
.dhx_custom_button_help{
    background-image:url(imgs/but_help.gif);
}
~~~

