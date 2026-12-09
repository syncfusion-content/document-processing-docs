---
layout: post
title: Insert Shapes in React Spreadsheet | Syncfusion
description: Learn how to insert shapes in the Syncfusion React Spreadsheet component from the Shapes gallery, by clicking or dragging on the worksheet, or programmatically.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Insert Shapes in React Spreadsheet

Add a shape to a sheet to mark up data or add a label. You can insert a shape from the ribbon, by clicking or dragging on the worksheet, or in code.

![Shapes gallery in the Insert tab of the Spreadsheet](../images/spreadsheet-shapes-gallery.png)

## Adding a Shape

A shape can be added in the following ways:

* **Ribbon**: Go to **Insert > Shapes**, and choose a shape from a group such as **Rectangles**, **Basic Shapes**, **Block Arrows**, **Stars**, or **Flowchart**. The shape types in each group are listed in [Shapes in React Spreadsheet](./overview#supported-shape-types).
* **Click**: After you choose a shape, click a cell. The top-left corner of the shape is placed at the clicked position.
* **Drag**: After you choose a shape, drag across the worksheet. The shape takes the size of the dragged area.
* **Programmatically**: Call the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method. See [Insert a shape in code](#insert-a-shape-in-code).

![Inserting a shape in React Spreadsheet](../images/spreadsheet-insert-shape.gif)

### Insert a shape by clicking

Choose a shape in the gallery, and then click a cell. The shape has a default size of 200 by 200 pixels.

### Insert a shape by dragging

Choose a shape in the gallery, press the mouse button on the worksheet, drag to set the area, and then release the button. Drag when you want a shape to cover a specific block of cells.

### Insert a shape in code

Use the `insertShape` method to add one or more shapes. The method takes an array of `ShapeModel` objects.

| Parameter | Type | Description |
|-----|------|----|
| shapes | `ShapeModel[]` | The shapes to insert into the active sheet. |

The following example inserts a shape at cell C5. The shape `address` is a zero-based `[row, column]` array, so `[4, 2]` is C5.

```jsx
spreadsheet.insertShape([{ id: 'budget-flag', type: 'RoundRect', address: [4, 2], width: 180, height: 60, text: 'Over budget' }]);
```

For the full list of properties, see [Programmatic Shape Operations](./programmatic-shape-operations).

## Default Appearance

A new shape uses the following default styles. Change them with the formatting options. See [Format Shapes](./format-shapes).

| Shape | Fill | Outline | Text color |
|---|---|---|---|
| Shape | `#176481` (blue) | `2px solid #000000` | `#FFFFFF` (white) |
| Text box | `#FFFFFF` (white) | `1px solid #BCBCBC` (light gray) | `#000000` (black) |

## Important Notes

* Set a unique `id` for each shape that you plan to delete later. `deleteShape` needs the `id`. If you omit the `id`, the Spreadsheet generates one.
* A shape inserted by clicking is 200 by 200 pixels. Drag, or set `width` and `height` in code, to choose another size.
* The **Shapes** gallery is not available when `allowShape` is `false`. See [Shapes in React Spreadsheet](./overview#enabling-shapes).
