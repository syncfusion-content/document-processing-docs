---
layout: post
title: Programmatic Shape Operations in React Spreadsheet | Syncfusion
description: Learn how to insert and delete shapes in code, define shapes in the sheet model, and use the Shape model properties in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Programmatic Shape Operations in React Spreadsheet

Code can add shapes, remove shapes, and set the initial shapes of a sheet. Use the methods to change shapes after the Spreadsheet loads. Use the sheet model to define the shapes that appear on load.

## Methods

Call these methods on a `SpreadsheetComponent` reference.

| Method | Description |
|---|---|
| [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) | Inserts one or more shapes, given as an array of `ShapeModel` objects, into the active sheet. |
| [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) | Deletes the shape with the given `id`. |

The following example inserts an ellipse when a button is clicked, and deletes it when another button is clicked.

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

Each shape is a `ShapeModel` object. The following table lists the properties and their default values.

| Property | Type | Default | Description |
|---|---|---|---|
| `id` | `string` | Generated | A unique identifier. Pass it to `deleteShape`. If you omit it, the Spreadsheet generates one. |
| `type` | `ShapeType` | `Rect` | The shape type. See [the supported shape types](./overview#supported-shape-types). |
| `address` | `number[]` | Active selection | The anchor cell as a zero-based `[row, column]` array. For example, `[4, 2]` is cell C5. If you omit it, the shape uses the active selection. |
| `left` | `number` | `0` | The horizontal position in pixels. |
| `top` | `number` | `0` | The vertical position in pixels. |
| `width` | `number` | `0` | The width in pixels. |
| `height` | `number` | `0` | The height in pixels. |
| `text` | `string` | `''` | The text of the shape. |
| `isTextBox` | `boolean` | `false` | Set to `true` to make the shape a text box. See [Text boxes](./text-boxes). |
| `style` | `ShapeStyleModel` | `{}` | The appearance of the shape. See [Format shapes](./format-shapes). |
| `richText` | `RichTextModel[]` | `[]` | Text segments with their own style. See [Format shapes](./format-shapes#format-parts-of-the-text-with-rich-text). |
| `rotation` | `number` | `0` | The rotation angle in degrees. The UI does not offer rotation in this release. |

## Define shapes in the sheet model

The `shapes` property of a sheet holds the shapes of that sheet. Set it when you create the sheet, and the shapes appear when the sheet loads. The default value is an empty array.

```ts
const sheets: SheetModel[] = [{
  name: 'Launch Plan',
  shapes: [
    {
      id: 'launch-gate',
      type: 'Diamond',
      left: 120,
      top: 80,
      width: 160,
      height: 90,
      text: 'Go or No-Go',
      style: { backgroundColor: '#fde68a', outline: '2px solid #d97706', color: '#1e293b' }
    }
  ]
}];
```

## Complete example: a product launch dashboard

The following example builds a launch dashboard with shapes and cell formatting. It defines the shapes in the sheet model, uses rich text in the KPI shapes, adds text boxes for labels, and inserts all shapes with the `insertShape` method when the sheet is created.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs1/app/app.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/shapes-cs1" %}

The example also uses these cell features: `cellFormat` for cell styles, `setBorder` for borders, and formulas such as `=TODAY()+30`. These features are not part of the shape API.

## Limitations

* Rotating a shape from the UI is not supported in this release.
* Set the `isTextBox` flag for text boxes. Do not set `type` to `TextBox`.
