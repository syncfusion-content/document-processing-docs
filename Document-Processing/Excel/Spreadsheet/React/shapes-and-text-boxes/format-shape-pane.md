---
layout: post
title: Format Shape Pane in React Spreadsheet | Syncfusion
description: Learn how to use the Format Shape pane to set the fill, line, and text options of shapes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Format Shape Pane in React Spreadsheet

## Understanding the Format Shape Pane

The **Format Shape** pane is a panel on the right side of the Spreadsheet. It collects the appearance settings of the selected shape in one place. Changes apply to the selected shape as you make them, and the pane shows the current settings of the shape you select. It has two tabs: **Shape Options** and **Text Options**.

### Open and close the pane

To open the pane:

1. Select a shape.
2. In the **Shape Format** tab, select **Shape Format**. Or right-click the shape and select **Shape Format**.

To close the pane, use the close button in the pane header.

## Shape Options

Use **Shape Options** to change the fill and the outline of the shape.

![Format Shape pane shape options in React Spreadsheet](../images/spreadsheet-shape-pane.png)

### Fill

| Option | Effect |
|---|---|
| **No Fill** | Removes the fill. The cells under the shape are visible. |
| **Solid Fill** | Fills the shape with one color. |
| **Fill Color** | The fill color, available with **Solid Fill**. |

### Line

| Option | Effect |
|---|---|
| **No Line** | Hides the outline. |
| **Solid Line** | Shows the outline. The line width is set to 1 pixel. |
| **Outline Color** | The outline color, available with **Solid Line**. |
| **Width** | The outline width in pixels, from 0 to 100. A width of 0 hides the outline. |
| **Dash Type** | The line style of the outline. |

The available dash types are:

| Dash type | Outline |
|---|---|
| 1px, 2px, 3px | A solid line of that width. |
| dashed | A line made of dashes. |
| dotted | A line made of dots. |

## Text Options

Use **Text Options** to change how the text of the shape looks. The settings apply to all the text in the shape. To format only part of the text, see [Shape Text Editing and Formatting](./shape-text-editing-and-formatting#format-selected-text).

![Format Shape pane text options in React Spreadsheet](../images/spreadsheet-shape-pane-text.png)

### Text Fill

| Option | Effect |
|---|---|
| **No Fill** | Hides the text. |
| **Solid Fill** | Shows the text in one color. |
| **Text Color** | The text color, available with **Solid Fill**. |

### Text Font

| Option | Values |
|---|---|
| **Font Size** | The size of the text. |
| **Font Family** | The font of the text. |
| **Font Style** | **Normal** or **Italic**. |
| **Font Weight** | **Normal** or **Bold**. |

## Formatting Behavior

1. Select a shape. The pane shows the settings of that shape.
2. Select a different shape. The pane updates to the new shape.
3. Switch between **Shape Options** and **Text Options** at any time. Each tab shows the same selected shape.
4. Change a setting. The change applies to the selected shape at once and can be undone with **Undo**.

## Format a Shape Programmatically

The `style` property of a shape takes a `ShapeStyleModel`.

| Property | Type | Description |
|---|---|---|
| `fillColor` | `string` | The fill color, for example `#FFE699`. |
| `outline` | `string` | The outline in the format `<width>px <style> <color>`, for example `2px dashed #000000`. |
| `color` | `string` | The text color. |
| `fontFamily` | `string` | The font family of the text. |
| `fontSize` | `string` | The font size, for example `16pt`. |
| `fontWeight` | `string` | `normal` or `bold`. |
| `fontStyle` | `string` | `normal` or `italic`. |
| `textDecoration` | `string` | `none`, `underline`, `line-through`, or `underline line-through`. |

The following example inserts a Hexagon with a fill color, a dashed outline, and formatted text.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-format-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-format-cs1/app/app.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/shapes-format-cs1" %}

## See Also
* [Shape Ribbon Operations](./shape-ribbon-operations)
* [Shape Text Editing and Formatting](./shape-text-editing-and-formatting)
* [Text Boxes](./text-boxes)
