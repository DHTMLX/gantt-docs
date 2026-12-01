---
sidebar_label: 上下文菜单
title: 上下文菜单
description: "启用并自定义任务、依赖关系和网格列的上下文菜单。"
---

# 上下文菜单

启用 `context_menu` 插件后，用户右键单击图表的受支持区域时会显示 Gantt 操作。

~~~js
gantt.plugins({ context_menu: true });
gantt.init("gantt_here");
~~~

该插件在 Community 版和 PRO 版中均可使用。依赖于某项功能的操作会在该功能可用时显示。

## 区域和默认菜单

| 区域 | 打开位置 | 默认项 |
| --- | --- | --- |
| `task` | 网格行或时间线任务条 | 编辑、添加、转换为里程碑或任务、缩进、取消缩进、删除 |
| `link` | 依赖关系链接 | 停用或启用链接、删除链接 |
| `empty` | 网格或时间线中的空白区域 | 添加任务、全部展开、全部折叠 |
| `header` | 网格列标题 | 升序排序、降序排序、隐藏列、列 |

排序需要 [`gantt.config.sort`](api/config/sort.md) 和可排序的列。如果列隐藏功能可用，标题菜单会显示列可见性操作。时间线刻度、资源面板、调整大小手柄和滚动条仍使用浏览器的上下文菜单。

## 自定义区域

可以在初始化之前或之后设置 [`gantt.config.context_menu`](api/config/context_menu.md)。每次请求上下文菜单时，Gantt 都会读取该配置。将某个区域设置为数组可替换其菜单项，设置为 `false` 则禁用该区域。省略的区域使用默认项。将整个配置设置为 `false` 可禁用所有区域。

~~~js
gantt.config.context_menu = {
    task: [
        "edit",
        "add",
        "|",
        { id: "mark_review", label: "Needs review", checked: false },
        "delete"
    ],
    empty: false,
    header: ["sort_asc", "sort_desc", "|", "columns"]
};

gantt.attachEvent("onBeforeContextMenu", function (context) {
    if (context.zone === "task" && context.task) {
        const item = context.items.find(item => item.id === "mark_review");
        if (item) item.checked = Boolean(context.task.needs_review);
    }
    return true;
});

gantt.attachEvent("onContextMenuItemClick", function (id, item, context) {
    if (id === "mark_review" && context.task) {
        context.task.needs_review = Boolean(item.checked);
        gantt.updateTask(context.task.id);
    }
    return true;
});
~~~

配置接受内置字符串或菜单项对象。菜单项字段包括 `id`、`label`、`icon`、`disabled`、`separator`、`checked`、`radio` 和嵌套的 `items`。将 `checked` 设置为 `true` 或 `false` 可创建复选框项。默认情况下，选择该项会切换勾选状态而不关闭菜单。但像上面的自定义任务更新这样的操作，仍可能因触发图表重新渲染而关闭菜单。使用 `radio: true` 和 `checked` 可创建互斥项。嵌套条目可以通过 ID 引用内置操作。

### 内置操作 ID

| 区域 | ID |
| --- | --- |
| 任务编辑 | `edit`, `add`, `add_child`, `add_before`, `add_after`, `add_predecessor`, `add_successor`, `convert_to_milestone`, `indent`, `outdent`, `delete` |
| 任务剪贴板 | `cut`, `copy`, `paste_child`, `paste_after`, `clear_clipboard` |
| 任务外观 | `split`, `unsplit`, `complete`, `rollup`, `hide_bar` |
| 链接 | `deactivate_link`, `delete_link` |
| 空白区域 | `add_task`, `expand_all`, `collapse_all`, `clear_clipboard` |
| 标题 | `sort_asc`, `sort_desc`, `hide_column`, `columns` |
| 任何受支持的区域 | `theme` |
| 分隔线 | `"\|"` 或 `separator` |

`add` 会打开一个包含五个 `add_*` 任务操作的子菜单。`deactivate_link` 用于切换链接自身的[激活状态](guides/link-properties.md)。拆分操作需要指针下方在时间线中有对应日期。拆分和汇总（rollup）操作还需要各自的功能。只读模式下会隐藏任务和链接的编辑操作。

复制会复制一个分支，以及两端都在该分支内的链接。剪切会在粘贴时移动该分支。已剪切的分支不能粘贴到其自身的子树中。当有内容可清除时，会显示“清除剪贴板”。

## 事件和上下文

[onBeforeContextMenu](api/event/onbeforecontextmenu.md) 在 Gantt 解析完菜单项之后触发。可使用该事件编辑 `context.items` 或取消菜单。如果它返回 `false` 或菜单项列表为空，Gantt 会保留浏览器的上下文菜单。

[onContextMenuItemClick](api/event/oncontextmenuitemclick.md) 对自定义项和内置项均会触发。返回 `false` 可取消内置操作。现有的 [onContextMenu](api/event/oncontextmenu.md) 事件仍会接收原生右键单击。

| 上下文字段 | 值 |
| --- | --- |
| `zone`, `id` | 区域，以及任务或链接的 ID；没有项目 ID 时为 `null`。 |
| `task`, `link` | 适用时为任务或链接对象。 |
| `area`, `date`, `column` | 图表区域（`"grid"` 或 `"timeline"`）、指针下方的日期（如果可用），或标题区域中的列名。 |
| `items` | 解析后的菜单项数组。 |
| `event`, `x`, `y` | 指针请求的原生事件以及菜单坐标。通过编程方式发起的请求没有触发它的事件。 |

任务操作作用于打开菜单的那个任务。启用任务选择时，在未选中的任务上打开菜单会选中该任务，并清除已有的多选。滚动、数据重新渲染、点击菜单外部或按 Escape 会关闭菜单。菜单打开后，支持使用方向键、Enter 和 Escape。可通过右键单击或派发上下文菜单事件的平台手势来打开菜单。

## 通过代码打开菜单

使用 `gantt.ext.contextMenu.open(request)` 在指定位置打开某个区域的菜单。request 接受 `zone`，以及可选的 `id`、`x`、`y`、`area`、`column` 和 `items`。显式提供的 `items` 会绕过内置操作的解析。

~~~js
gantt.ext.contextMenu.open({ zone: "task", id: 5, x: 300, y: 120 });
~~~

使用 `close()` 关闭菜单，使用 `isOpen()` 检查其状态，使用 `getMenu()` 访问其 widget。可通过[语言环境标签](guides/localization.md)自定义内置标题，例如 `gantt.locale.labels.ui_menu_add_task`。

源码示例中包含 **Built-in context menu** 示例，路径为 `samples/04_customization/10_context_menu.html`。
