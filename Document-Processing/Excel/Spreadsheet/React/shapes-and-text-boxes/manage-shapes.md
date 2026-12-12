---
layout: post
title: Manage Shapes in React Spreadsheet | Syncfusion
description: Learn how to select, move, resize, delete, copy, undo, and save shapes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Manage Shapes in React Spreadsheet

## Select Shapes

Click a shape to select it. A selected shape shows resize handles on its edges, and the **Shape Format** tab appears in the ribbon. Only one shape is selected at a time.

## Move Shapes

Drag a selected shape to a new position on the worksheet.

## Resize Shapes

Drag an edge handle of the selected shape. The left and right handles change the width, and the top and bottom handles change the height. Corner resizing is not available.

![Moving and resizing a shape in React Spreadsheet](../images/spreadsheet-shape-move-resize.gif)

## Rotate Shapes

The Spreadsheet has no UI option to rotate a shape. The `rotation` property of `ShapeModel` stores the angle in degrees, and positive values rotate the shape clockwise. This property is part of the model only.

## Delete Shapes

Select the shape and press <kbd>Delete</kbd>, or right-click the shape and select **Delete**.

## Shape Context Menu

Right-click a shape to open its context menu:

![Shape context menu in React Spreadsheet](../images/spreadsheet-shape-context-menu.png)

| Item | Action |
|---|---|
| **Cut** | Cuts the shape. |
| **Copy** | Copies the shape. |
| **Delete** | Deletes the shape. |
| **Edit Text** | Starts text editing. |
| **Shape Format** | Opens the [Format Shape pane](./format-shape-pane). |

## Cut, Copy, and Paste

1. Select the shape.
2. Select **Cut** or **Copy** in the context menu.
3. Paste to place the shape on the worksheet. **Cut** moves the shape, and **Copy** places a copy.

## Undo and Redo

**Undo** and **Redo** reverse these actions:

* Inserting and deleting a shape
* Moving and resizing a shape
* Changing the shape type
* Applying a shape style, fill, or outline
* Editing shape text and text formatting

For more information, see [Undo and Redo](../undo-redo). Changes made with the `insertShape` and `deleteShape` methods are not added to the undo stack.

## Insert and Delete Shapes Programmatically

You can add shapes in two ways:

* Set the `shapes` collection of a sheet. The shapes are rendered when the sheet loads.
* Call the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method. See [Shape Ribbon Operations](./shape-ribbon-operations#insert-a-shape-programmatically).

Use the [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) method to delete a shape.

| Parameter | Type | Description |
|-----|------|----|
| id | `string` | The `id` of the shape to delete. |

The following example is a project tracker. A status shape is defined in the `shapes` collection of the sheet. The **Add Risk Flag** button inserts a shape with `insertShape`, and the **Remove Risk Flag** button deletes it with `deleteShape`.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-sheet-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-sheet-cs1/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-sheet-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-sheet-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/shapes-sheet-cs1" %}

## Open and Save Shapes

Shapes are opened and saved as part of an Excel file with server-side processing. For more information, see [Open Excel files](../open-excel-files) and [Save Excel files](../save-excel-files).

* **Open**: Supported Excel shapes open as shapes, and Excel text boxes open as Text Boxes.
* **Save**: Shapes are saved as Excel shapes, and Text Boxes as Excel text boxes.
* **Kept**: Position, size, text, rich text formatting (bold, italic, underline, strikethrough, font family, size, and color), fill color, and outline width, color, and dash style.
* **Not kept exactly**: A dash-dot outline opens as dashed. An outline with a dash style other than dashed or dotted is saved as solid.
* **Skipped**: Excel shapes that cannot be converted are skipped.

## JSON Serialization

Shapes are stored in the `shapes` collection of each sheet (`SheetModel.shapes`), so the JSON from `saveAsJson` includes them and `openFromJson` restores them. Set `ignoreShape` to `true` in the options of either method to leave shapes out.

## See Also
* [Shape Ribbon Operations](./shape-ribbon-operations)
* [Context menu](../context-menu)
* [Keyboard shortcuts](../keyboard-shortcuts)
