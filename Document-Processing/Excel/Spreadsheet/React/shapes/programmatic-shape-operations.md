---
layout: post
title: Programmatic Shape Operations in React Spreadsheet | Syncfusion
description: Learn how to insert and delete shapes through the API of the Syncfusion React Spreadsheet component, and how to define shapes in the sheet model.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Programmatic Shape Operations in React Spreadsheet

Use a component reference to insert and delete shapes from code.

| Method | Description |
|---|---|
| [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) | Inserts one or more shapes, given as `ShapeModel` objects, into the active worksheet. |
| [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) | Removes the shape with the given `id` from the worksheet. |

The following code example inserts an ellipse and then deletes it.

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

Each shape is a `ShapeModel` object with the following properties.

| Property | Type | Default | Description |
|---|---|---|---|
| `id` | `string` | `''` | Unique identifier. Pass it to `deleteShape`. |
| `type` | `ShapeType` | `Rect` | Shape type, such as `Rect`, `RoundRect`, or `Ellipse`. |
| `address` | `string` or `number[]` | `null` | Cell reference, such as `C5`, or a zero-based `[row, column]` index. If `left` and `top` are not set, the position is calculated from this cell. |
| `left` | `number` | `0` | Horizontal position in pixels. |
| `top` | `number` | `0` | Vertical position in pixels. |
| `width` | `number` | `0` | Width in pixels. |
| `height` | `number` | `0` | Height in pixels. |
| `text` | `string` | `''` | Text shown in the shape. |
| `isTextBox` | `boolean` | `false` | Set to `true` to make the shape a text box. |
| `style` | `ShapeStyleModel` | `{}` | Appearance settings. See [Format shapes](./format-shapes). |
| `richText` | `RichTextModel[]` | `[]` | Rich text segments for the shape text. |
| `rotation` | `number` | `0` | Rotation angle in degrees. Rotating a shape from the UI is not supported in this release. |

## Define shapes in the sheet model

The `shapes` property of a sheet holds the shapes that are rendered when the sheet loads. The [Text boxes](./text-boxes) page shows an example.

## Limitations

* Rotating a shape from the UI is not supported in this release.
