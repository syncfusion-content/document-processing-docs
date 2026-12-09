---
layout: post
title: Programmatic Shape Operations in React Spreadsheet | Syncfusion
description: Learn how to insert and delete shapes in code, define shapes in the sheet model, and use the Shape model properties in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Programmatic Shape Operations in React Spreadsheet

Use code to insert and delete shapes after the Spreadsheet loads. Use the sheet model to define the shapes that appear when the sheet loads.

## Inserting and Deleting Shapes

Call these methods on a `SpreadsheetComponent` reference.

| Method | Description |
|---|---|
| [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) | Inserts one or more shapes, given as an array of `ShapeModel` objects, into the active sheet. |
| [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) | Deletes the shape with the given `id`. |

The following example adds status shapes and text boxes beside a project table. It keeps the `id` of each shape, so the buttons can delete the shapes they added. The sample also enables the save and open web services, so you can test saving the workbook with shapes.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs2/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs2/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs2/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs2/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/shapes-cs2" %}

## Shape Model

Each shape is a `ShapeModel` object. The following table lists the properties and their default values.

| Property | Type | Default | Description |
|---|---|---|---|
| `id` | `string` | Generated | A unique identifier. Pass it to `deleteShape`. If you omit it, the Spreadsheet generates one. |
| `type` | `ShapeType` | `Rect` | The shape type. See [Supported Shape Types](./overview#supported-shape-types). |
| `address` | `number[]` | Active selection | The anchor cell as a zero-based `[row, column]` array. For example, `[4, 2]` is cell C5. If you omit it, the shape uses the active selection. |
| `left` | `number` | `0` | The horizontal position in pixels. |
| `top` | `number` | `0` | The vertical position in pixels. |
| `width` | `number` | `0` | The width in pixels. |
| `height` | `number` | `0` | The height in pixels. |
| `text` | `string` | `''` | The text of the shape. |
| `isTextBox` | `boolean` | `false` | Set to `true` to make the shape a text box. See [Text Boxes](./text-boxes). |
| `style` | `ShapeStyleModel` | `{}` | The appearance of the shape. See [Format Shapes](./format-shapes). |
| `richText` | `RichTextModel[]` | `[]` | Text segments with their own style. See [Format Shapes](./format-shapes#formatting-part-of-the-text). |
| `rotation` | `number` | `0` | The rotation angle in degrees, applied when the shape is rendered. Rotation can be set only in code. |

## Defining Shapes in the Sheet Model

The `shapes` property of a sheet holds the shapes of that sheet. Set it when you create the sheet, and the shapes appear when the sheet loads. The default value is an empty array.

```ts
const sheets: SheetModel[] = [{
  name: 'Launch Plan',
  shapes: [
    {
      id: 'launch-gate',
      type: 'Diamond',
      address: [4, 2],
      width: 160,
      height: 90,
      text: 'Go or No-Go',
      style: { backgroundColor: '#fde68a', outline: '2px solid #d97706', color: '#1e293b' }
    }
  ]
}];
```

## Complete Example: Product Launch Dashboard

The following example builds a launch dashboard. It defines the shapes in the sheet model, uses rich text in the KPI shapes, adds text boxes for labels, and inserts all shapes with `insertShape` when the sheet is created. It also formats cells with `cellFormat`, sets borders with `setBorder`, and uses the `=TODAY()+30` formula.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs1/app/app.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/shapes-cs1" %}

## Important Notes

* **Unique ids**: Give each shape you plan to delete a unique `id`. `deleteShape` finds the shape by its `id`.
* **Text boxes**: Set `isTextBox` to `true` on a `Rect` shape. Do not set `type` to `TextBox`.
* **Rotation**: Set `rotation` in code only. The UI does not rotate shapes.
