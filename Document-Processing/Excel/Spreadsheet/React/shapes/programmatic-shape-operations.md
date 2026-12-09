---
layout: post
title: Programmatic Shape Operations in React Spreadsheet | Syncfusion
description: Learn how to insert, select, deselect and delete shapes through the API of the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Programmatic Shape Operations in React Spreadsheet

The React Spreadsheet exposes methods for managing shapes from code. Use a component reference to call them.

| Method | Description |
|---|---|
| [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) | Inserts one or more shapes described by `ShapeModel` objects. |
| [selectShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#selectshape) | Selects the shape with the given `id`. If no `id` is passed, the shape at the active cell is selected. |
| [deselectShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deselectshape) | Removes the selection from the shape. |
| [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) | Removes the shape with the given `id`. |

The following code example inserts an ellipse, then selects, deselects and deletes it.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs2/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs2/app/app.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/shapes-cs2" %}

## Shape model

| Property | Description |
|---|---|
| `id` | Unique identifier, used with `selectShape` and `deleteShape`. |
| `type` | `ShapeType` value, such as `Rect`, `Ellipse` or `TextBox`. Defaults to `Rect`. |
| `left`, `top` | Position in pixels, relative to the sheet. |
| `width`, `height` | Size in pixels. |
| `text` | Text shown in the shape. |
| `isTextBox` | Set to `true` for a text box. |
| `style` | Fill, outline and text color (see [Format shapes](./format-shapes)). |
