---
layout: post
title: Shape Ribbon Operations in React Spreadsheet | Syncfusion
description: Learn how to insert shapes and use the Shape Format ribbon tab in the Syncfusion React Spreadsheet component, and how to insert shapes with the insertShape method.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Shape Ribbon Operations in React Spreadsheet

## Insert Shapes

To insert a shape:

1. Select the **Insert** tab in the ribbon.
2. Select **Shapes** to open the dropdown.
3. Select a shape from the gallery. The pointer changes to a drawing cursor.
4. Click and drag on the worksheet to set the size of the shape.
5. Release the mouse button. The shape is placed where you drew it.

If you click without dragging, the shape is inserted at a default size of 200 by 200 pixels. A new shape has a solid blue fill and a 2-pixel black outline.

![Inserting a shape in React Spreadsheet](../images/spreadsheet-insert-shape.gif)

## Shapes Dropdown

The **Shapes** dropdown groups the shapes into these categories:

* Rectangles
* Basic Shapes
* Block Arrows
* Equation Shapes
* Stars
* Callouts
* Flowchart

Select a shape in the gallery to start drawing it. The dropdown closes, and the selected shape is drawn when you drag on the worksheet. For the shapes in each category, see [Supported Shape Types](./overview#supported-shape-types). To insert a Text Box, see [Text Boxes](./text-boxes#insert-a-text-box-using-the-ribbon).

## Shape Format Tab

The **Shape Format** tab appears in the ribbon when you select a shape. It is hidden when no shape is selected. It contains these options:

| Option | Purpose |
|---|---|
| **Change Shape** | Changes the type of the selected shape. |
| **Shape Styles** | Applies a predefined style. |
| **Shape Fill** | Sets the fill color. |
| **Shape Outline** | Sets the outline color. |
| **Shape Format** | Opens the [Format Shape pane](./format-shape-pane). |

![Shape Format tab in React Spreadsheet](../images/spreadsheet-shape-format-tab.png)

## Change Shape

To change the type of a shape:

1. Select the shape.
2. In the **Shape Format** tab, select **Change Shape**.
3. Select the new shape type from the dropdown.

The shape keeps its position, size, text, and style. The Text Box type is not listed in the dropdown, so you cannot change a shape into a Text Box.

![Changing a shape in React Spreadsheet](../images/spreadsheet-change-shape.gif)

## Shape Styles

To apply a predefined style:

1. Select the shape.
2. In the **Shape Format** tab, select a style tile or open the **Shape Styles** dropdown.
3. Select a style.

A style sets the fill, outline, and text color of the selected shape in one step. The gallery has three rows of seven colors (Neutral, Blue, Orange, Green, Cyan, Purple, and Lime):

* **Outline**: A white fill with a colored outline and dark text.
* **Solid with Border**: A solid fill with an outline and white text.
* **Without Border**: A solid fill with no outline and white text.

![Shape style options in React Spreadsheet](../images/spreadsheet-shape-style-option.gif)

## Shape Fill

To change the fill color:

1. Select the shape.
2. In the **Shape Format** tab, select **Shape Fill**.
3. Select a color from the palette.

The color replaces the fill of the selected shape. The background color option in the **Home** tab changes the fill of the selected shape in the same way.

## Shape Outline

To change the outline color:

1. Select the shape.
2. In the **Shape Format** tab, select **Shape Outline**.
3. Select a color from the palette.

The ribbon changes only the outline color. To change the width or the dash type, use the [Format Shape pane](./format-shape-pane#line).

## Insert a Shape Programmatically

Use the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method to insert shapes into the active sheet.

| Parameter | Type | Description |
|-----|------|----|
| shapes | `ShapeModel[]` | The shapes to insert. |

The following `ShapeModel` properties are used to insert a shape:

| Property | Type | Description |
|---|---|---|
| `type` | `string` | The shape type. Use an API type name from [Supported Shape Types](./overview#supported-shape-types), for example `RoundRect`. |
| `address` | `string \| number[]` | The cell where the shape is placed. This is a single cell, not a range. |
| `left`, `top` | `number` | The position in pixels. If you do not set them, the position is calculated from `address`. |
| `width` | `number` | The width in pixels. |
| `height` | `number` | The height in pixels. |
| `style` | `ShapeStyleModel` | The appearance of the shape. See [Format Shape Pane](./format-shape-pane#format-a-shape-programmatically). |

### Address

Set `address` as a cell name, or as a zero-based `[rowIndex, columnIndex]` array. Row and column indices start at 0, so the first row is `0` and the first column is `0`.

| Value | Cell |
|---|---|
| `address: 'C5'` | C5 |
| `address: [4, 2]` | C5 (row index 4, column index 2) |
| `address: [0, 0]` | A1 |

You can also define shapes in the sheet model. Store the shape models in a variable and assign it to the `shapes` property of the sheet directive, for example `<SheetDirective shapes={topRegionShape}>`. These shapes are rendered when the sheet loads.

The following example is a regional sales report. A Rounded Rectangle highlights the top region and is defined in the sheet model with a cell name address. A Star marks the Q4 result and is added with `insertShape` by using an index address.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-insert-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-insert-cs1/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-insert-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-insert-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/shapes-insert-cs1" %}

## See Also
* [Format Shape Pane](./format-shape-pane)
* [Shape Text Editing and Formatting](./shape-text-editing-and-formatting)
* [Manage Shapes](./manage-shapes)
