---
sidebar_label: onColumnResizeEnd
title: onColumnResizeEnd-Ereignis
description: "Wird ausgelöst, nachdem der Benutzer den Rand der Spalte zum Ändern der Spaltenbreite gezogen hat"
---

# onColumnResizeEnd
:::info
Diese Funktionalität ist nur in der PRO-Edition verfügbar. 
:::
### Description {#description}

@short: Wird ausgelöst, nachdem der Benutzer den Rand der Spalte zum Ändern der Spaltenbreite gezogen hat

@signature: onColumnResizeEnd: (index: number, column: GridColumn, new_width: number) =\> boolean;

### Parameters {#parameters}

- `index` - (erforderlich) *number* - der Spaltenindex
- `column` - (erforderlich) *GridColumn* - das Spaltenobjekt
- `new_width` - (erforderlich) *number* - die neue Spaltenbreite

### Returns {#returns}
- ` result` - (boolean) - definiert, ob die Standardaktion des Events ausgelöst wird (<b>true</b>) oder abgebrochen wird (<b>false</b>)

### Example {#example}

~~~jsx
// Rückgabe von false bricht den Resize-Vorgang ab
gantt.attachEvent("onColumnResizeEnd", function(index, column, new_width){
    gantt.message.hide(message);
    message = null;
    gantt.message(`Column <b>${gantt.locale.labels["column_"+column.name]}
    </b> is now ${new_width}px width`);
    return true;
});
~~~

### Related samples {#related-samples}
- [Grid columns resize events](https://docs.dhtmlx.com/gantt/samples/02_extensions/04_grid_resize.html)

### Details {#details}

Das Ereignis kann blockiert werden. Wenn *false* zurückgegeben wird, wird das Spalten-Resizing abgebrochen.

### Related API {#related-api}
- [onColumnResize](api/event/oncolumnresize.md)
- [onColumnResizeStart](api/event/oncolumnresizestart.md)
- [onGridResizeEnd](api/event/ongridresizeend.md)

### Related Guides {#related-guides}
- [Spalten festlegen](guides/specifying-columns.md#resizing)

