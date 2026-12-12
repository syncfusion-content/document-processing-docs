---
layout: post
title: Text Boxes in React Spreadsheet | Syncfusion
description: Learn how to insert, edit, format, and manage text boxes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Text Boxes in React Spreadsheet

## Understanding Text Boxes

A Text Box is a rectangle on the worksheet that holds text. Use it for notes, titles, and labels that sit above the cells and do not belong to a cell.

A Text Box is a shape of the `TextBox` type, so you move, resize, and format it in the same way as other shapes. It differs from a regular shape in these ways:

| | Shape | Text Box |
|---|---|---|
| Main purpose | A drawn figure that can hold text. | Text that sits on the worksheet. |
| Default fill | Solid blue. | White. |
| Default outline | 2-pixel black. | 1-pixel light gray. |
| Start text editing | Double-click. | Click. |
| Change into another type | Not into a Text Box. | Into another shape. It keeps its Text Box behavior. |

## Insert a Text Box Using the Ribbon

1. Select the **Insert** tab, and then select **Shapes**.
2. Under **Basic Shapes**, select **Text Box**.
3. Click and drag on the worksheet to draw the Text Box.
4. Release the mouse button.

![Inserting a Text Box in React Spreadsheet](../images/spreadsheet-shape-textbox.gif)

## Enter and Edit Text

1. Click the Text Box to start editing.
2. Type the text. Press <kbd>Enter</kbd> or <kbd>Shift</kbd> + <kbd>Enter</kbd> to add a new line.
3. Click outside the Text Box to finish editing.

To edit existing text, click the Text Box again. To select part of the text, drag over it while you edit.

## Format a Text Box

* **Text and rich text**: Text formatting works as it does in other shapes. See [Shape Text Editing and Formatting](./shape-text-editing-and-formatting).
* **Background**: Select the Text Box, and then use **Shape Fill** in the **Shape Format** tab, or **Fill** in the [Format Shape pane](./format-shape-pane#fill).
* **Outline**: Use **Shape Outline** in the **Shape Format** tab, or **Line** in the [Format Shape pane](./format-shape-pane#line).

## Move and Resize a Text Box

* To move a Text Box, drag it to a new position.
* To resize it, drag one of the edge handles. Corner resizing is not available.

## Insert a Text Box Programmatically

Use [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) with a `ShapeModel` that sets `isTextBox` to `true`.

| Property | Description |
|---|---|
| `type` | Set to `TextBox`. |
| `isTextBox` | Set to `true` for a Text Box. |
| `text` | The text. Use `\n` for a line break. |
| `richText` | The rich text runs. The Spreadsheet creates this when you format selected text. |
| `address` | The cell where the Text Box is placed, as a cell name or a zero-based `[rowIndex, columnIndex]` array. |
| `width`, `height` | The size in pixels. |
| `style` | The appearance. See [Format Shape Pane](./format-shape-pane#format-a-shape-programmatically). |

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-textbox-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-textbox-cs1/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-textbox-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-textbox-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/shapes-textbox-cs1" %}

## Limitations of Text Boxes

* A shape cannot be changed into a Text Box, because Text Box is not in the **Change Shape** dropdown.
* Corner resizing is not available.

## See Also
* [Shape Text Editing and Formatting](./shape-text-editing-and-formatting)
* [Format Shape Pane](./format-shape-pane)
* [Manage Shapes](./manage-shapes)
