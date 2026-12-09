---
layout: post
title: Format Shapes in React Spreadsheet | Syncfusion
description: Learn how to change the fill, outline and text formatting of shapes and text boxes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Format Shapes in React Spreadsheet

Select a shape to open the **Shape Format** tab. The tab provides **Shape Styles**, **Shape Fill** and **Shape Outline** options, and the **Format Shape** pane.

## Fill color

Select a shape and choose a color from **Shape Fill**. The fill applies to the selected shape.

## Outline

Choose a color, width and dash type for the shape border from **Shape Outline**.

## Format Shape pane

The **Format Shape** pane shows the Fill and Line options for the selected shape. Use the **Shape Options** tab for fill and line settings, and the **Text Options** tab for text settings.

![Shape Format tab and Format Shape pane in the Spreadsheet](../images/spreadsheet-shape-format-pane.png)

## Set the style in code

Shape styles are defined in the `style` property of the shape model. The following properties are supported.

| Property | Description |
|---|---|
| `backgroundColor` | Fill color of the shape. |
| `outline` | Border, for example `2px solid #000000`. |
| `color` | Text color. |

```ts
const shape: ShapeModel = {
  id: 'shape-1',
  type: 'Rect',
  left: 50,
  top: 50,
  width: 200,
  height: 120,
  style: { backgroundColor: '#176481', outline: '2px solid #000000', color: '#FFFFFF' }
};
```
