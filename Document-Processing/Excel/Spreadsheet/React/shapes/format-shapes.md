---
layout: post
title: Format Shapes in React Spreadsheet | Syncfusion
description: Learn how to change the fill, outline, text color, and font of shapes and text boxes in the Syncfusion React Spreadsheet component, in the UI and in code.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Format Shapes in React Spreadsheet

A shape has a fill, an outline, and text. You can change all three in the UI, or in code with the `style` property of a shape.

![Shape Format tab and Format Shape pane in the Spreadsheet](../images/spreadsheet-shape-format-pane.png)

## Formatting a Shape in the Ribbon

Select a shape to show the **Shape Format** tab in the ribbon. The tab has these controls:

* **Change Shape** changes the shape type. The **Change Shape** gallery does not list **Text Box**.
* **Shape Styles** applies a preset style to the shape.
* **Shape Fill** sets the fill color of the shape.
* **Shape Outline** sets the outline color, width, and dash style of the shape.
* **Shape Format** opens the **Format Shape** pane.

![Shape Format options in React Spreadsheet](../images/spreadsheet-shape-format-options.png)

## Formatting a Shape in the Format Shape Pane

Open the pane with **Shape Format**, or right-click the shape and select **Shape Format**. The pane has two tabs:

* **Shape Options** sets the fill and outline of the shape.
* **Text Options** sets the text color, size, family, style, and weight of the shape text.

## Setting a Style in Code

Set the `style` property of a shape to define its appearance. The `ShapeStyle` object has these properties.

| Property | Default | Description |
|---|---|---|
| `backgroundColor` | `#ffffff` | The fill color of the shape. Accepts any CSS color value. |
| `outline` | `''` | The outline, in the format `<width>px <style> <color>`, for example `2px dashed #000000`. |
| `color` | `#000000` | The color of the shape text. |
| `fontFamily` | `Calibri` | The font family of the shape text. |
| `fontSize` | `11pt` | The font size of the shape text. |
| `fontWeight` | `normal` | The font weight of the shape text. |
| `fontStyle` | `normal` | The font style of the shape text. |
| `textDecoration` | `none` | The text decoration of the shape text. |

The following example creates a shape with a fill, a dashed outline, and bold white text.

```ts
const status: ShapeModel = {
  id: 'status-shape',
  type: 'RoundRect',
  address: [2, 5],
  width: 200,
  height: 120,
  text: 'Approved',
  style: {
    backgroundColor: '#176481',
    outline: '2px dashed #000000',
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
};
```

## Formatting Part of the Text

Use the `richText` property to format parts of the shape text differently. Each `richText` item has a `text` value and a `style` object. The rendering code applies these style properties to each part:

* `fontWeight`
* `fontSize`
* `color`

```ts
richText: [
  { text: 'Revenue\n', style: { fontWeight: 'bold', fontSize: '11pt', color: '#0f3d68' } },
  { text: '+24% vs forecast', style: { fontSize: '9pt', color: '#15803d' } }
]
```

When `richText` is set, it is shown instead of the `text` value. Set the same text in both properties so that the shape content stays consistent.

## Important Notes

* **Shape Styles presets** are available only in the ribbon. Set `style` in code to apply the same look.
* **Rotation** is set in code with the `rotation` property. See [Limitations](./overview#limitations).
