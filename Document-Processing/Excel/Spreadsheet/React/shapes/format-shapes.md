---
layout: post
title: Format Shapes in React Spreadsheet | Syncfusion
description: Learn how to change the fill, outline and text style of shapes and text boxes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Format Shapes in React Spreadsheet

Select a shape to show the **Shape Format** tab. The tab has **Shape Styles**, **Shape Fill**, and **Shape Outline** options.

![Shape Format tab and Format Shape pane in the Spreadsheet](../images/spreadsheet-shape-format-pane.png)

## Format a shape in the UI

* **Shape Fill**: Choose **No Fill** or **Solid Fill**, then pick a fill color.
* **Shape Outline**: Choose **No Line** or **Solid Line**, then set the line color, width, and dash type.

The **Format Shape** pane shows these options. It has two tabs: **Shape Options** for fill and line settings, and **Text Options** for text settings.

## Set the style in code

Set the `style` property of a shape to define its appearance. The following `ShapeStyle` properties are available.

| Property | Default | Description |
|---|---|---|
| `backgroundColor` | `#ffffff` | Fill color of the shape. Accepts any CSS color value. |
| `outline` | `''` | Outline in the format `<width>px <style> <color>`, for example `2px dashed #000000`. |
| `color` | `#000000` | Font color of the shape text. |
| `fontFamily` | `Calibri` | Font family of the shape text. |
| `fontSize` | `11pt` | Font size of the shape text. |
| `fontWeight` | `normal` | Font weight of the shape text. |
| `fontStyle` | `normal` | Font style of the shape text. |
| `textDecoration` | `none` | Text decoration. Supported values are `none`, `underline`, `line-through`, and `underline line-through`. |

The following example defines a shape with a fill, an outline, and bold text.

```ts
const shape: ShapeModel = {
  id: 'shape-1',
  type: 'Rect',
  left: 50,
  top: 50,
  width: 200,
  height: 120,
  text: 'Status',
  style: {
    backgroundColor: '#176481',
    outline: '2px dashed #000000',
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
};
```

Use `richText` to set different formatting for parts of the shape text.
