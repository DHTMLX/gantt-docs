---
title: "链接属性"
sidebar_label: "链接属性"
---

# 链接属性 

在本页面，你将看到链接对象可能包含的所有属性的完整列表。

本文介绍数据加载后在 Gantt 内部使用的客户端运行时链接对象。有关 [gantt.parse()](api/method/parse.md)、[gantt.load()](api/method/load.md) 以及后端数据交换中使用的序列化 JSON 结构，请参阅[数据模型](guides/data-model.md)。

任务对象的完整属性列表请参阅 [任务属性](guides/task-properties.md) 文章。

## 运行时结构概览 {#runtime-shape-at-a-glance}

~~~ts
// Exported from @dhx/gantt as "Link"
interface Link {
    id: string | number;
    source: string | number;
    target: string | number;
    type: string;
    lag?: number;
    readonly?: boolean;
    editable?: boolean;
    [customProperty: string]: any;
}
~~~

运行时链接对象与序列化链接具有相同的结构——它们是由 `gantt.getLink()` 等方法返回的客户端对象。有关序列化结构，请参阅[数据模型 - SerializedLink](guides/data-model.md#serializedlink)。


## 必填属性 {#required-properties}

<table>
  <tbody>
  <tr>
  <th>名称</th><th>类型</th><th>描述</th>
  </tr>
  <tr>
  <td><b class="subproperty">id</b></td>
  <td><i>string | number</i></td>
  <td>链接的 id</td>
  </tr>
  <tr>
  <td><b class="subproperty">source</b></td>
  <td><i>string | number</i></td>
  <td>作为依赖关系起点的任务的 id</td>
  </tr>
  <tr>
  <td><b class="subproperty">target</b></td>
  <td><i>string | number</i></td>
  <td>作为依赖关系终点的任务的 id</td>
  </tr>
  <tr>
  <td><b class="subproperty">type</b></td>
  <td><i>string</i></td>
  <td>依赖类型。可用值存储在 [links](api/config/links.md) 对象中。默认值为：<ul> <li><b>"0"</b> - 'finish_to_start'.</li> <li><b>"1"</b> - 'start_to_start'.</li> <li><b>"2"</b> - 'finish_to_finish'.</li> <li><b>"3"</b> - 'start_to_finish'.</li> </ul></td>
  </tr>
  </tbody>
</table>

如果你想以除了默认值 ('0','1','2') 之外的方式存储依赖类型，可以修改 [links](api/config/links.md) 对象的相关属性的值。举例：

~~~js
gantt.config.links.start_to_start = "start2start";
~~~

注意，这些值仅影响依赖类型的存储方式，而不影响可视化的行为。 

## 可选属性 {#optional-properties}

<table>
  <tbody>
  <tr>
  <th>名称</th><th>类型</th><th>描述</th>
  </tr>
  <tr>
  <td><b class="subproperty">active</b></td>
  <td><i>boolean</i></td>
  <td>设置为 <i>false</i> 可使链接变为[非活动](guides/inactive-tasks-links.md)状态。当任一端点任务为非活动状态时，该链接同样为非活动。</td>
  </tr>
  <tr>
  <td><b class="subproperty">lag</b></td>
  <td><i>number</i></td>
  <td>[任务的滞后时间](guides/auto-scheduling.md#settinglagandleadtimesbetweentasks)</td>
  </tr>
  <tr>
  <td><b class="subproperty">readonly</b></td>
  <td><i>boolean</i></td>
  <td>可以将链接标记为 [只读](guides/readonly-mode.md)</td>
  </tr>
  <tr>
  <td><b class="subproperty">editable</b></td>
  <td><i>boolean</i></td>
  <td>可以将链接标记为 [可编辑](guides/readonly-mode.md#details-of-the-editable_property-config-option)</td>
  </tr>
  </tbody>
</table>

## 示例 {#example}

~~~js
gantt.parse({
    tasks: [
        { id: 1, text: "Project #1", start_date: "2026-04-01", duration: 18 },
        { id: 2, text: "Task #1", start_date: "2026-04-02", duration: 8, parent: 1 }
    ],
    links: [
        { id: 1, source: 1, target: 2, type: "0" }
    ]
});

const link = gantt.getLink(1);

console.log(link.type); // "0"
console.log(link.source); // 1
~~~

