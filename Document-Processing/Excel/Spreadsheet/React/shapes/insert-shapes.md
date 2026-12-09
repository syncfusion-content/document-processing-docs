---
layout: post
title: Insert Shapes in React Spreadsheet | Syncfusion
description: Learn how to insert shapes from the Shapes gallery by clicking or dragging on the worksheet in the Syncfusion React Spreadsheet, and how new shapes look by default.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Insert Shapes in React Spreadsheet

Users add a shape from the ribbon. The **Shapes** gallery is on the **Insert** tab. Choose a shape, and then click or drag on the worksheet to place it.

![Shapes gallery in the Insert tab of the Spreadsheet](../images/spreadsheet-shapes-gallery.png)

## Insert a shape from the gallery

1. Open the **Insert** tab and select **Shapes**.
2. Pick a shape from a group, such as **Rectangles**, **Basic Shapes**, **Block Arrows**, **Stars**, or **Flowchart**. The shape types are listed in [Shapes in React Spreadsheet](./overview#supported-shape-types).
3. Place the shape on the worksheet, either by clicking or by dragging.

### Click to insert

Click a cell to place the shape. The shape's top-left corner is placed at the clicked position, and the shape has a default size of 200 by 200 pixels.

### Drag to insert

Press the mouse button on the worksheet, drag to set the area, and then release the button. The shape takes the size of the dragged area. Use this method when you want a shape to cover a specific block of cells.

![Inserting a shape in React Spreadsheet](../images/spreadsheet-insert-shape.gif)

## Default appearance

A new shape uses the following default style. You can change it with the formatting options. See [Format shapes](./format-shapes).

| Shape | Fill | Outline | Text color |
|---|---|---|---|
| Shape | `#176481` (blue) | `2px solid #000000` | `#FFFFFF` (white) |
| Text box | `#FFFFFF` (white) | `1px solid #BCBCBC` (light gray) | `#000000` (black) |

## Insert a shape in code

Use the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method to add shapes from code. Pass an array of shape objects. Set a unique `id` for each shape you plan to delete later, because `deleteShape` needs it. If you omit the `id`, the Spreadsheet generates one. The shape can also be defined in the `shapes` collection of a sheet. See [Programmatic shape operations](./programmatic-shape-operations).

## Frequently asked questions

**Can I insert a shape when the Shapes gallery is hidden?**
No. Set `allowShape` to `true`, or leave it at its default value. When `allowShape` is `false`, the gallery is not available. See [Shapes in React Spreadsheet](./overview#enable-or-disable-shapes).

**Can I insert a shape into a specific cell?**
Yes, in code. Set the `address` property of the shape to the cell, for example `[4, 2]` for row 5, column C. The `address` property is a zero-based `[row, column]` index. In the UI, the shape is placed where the user clicks or drags.

**What size is a shape after a click?**
A click creates a shape of 200 by 200 pixels. To set another size, drag on the worksheet, or set `width` and `height` in code.

## Limitations

* Only the shape types in the gallery are supported. See [the supported shape types](./overview#supported-shape-types).
* The gallery's wedge callouts are not covered by this guide.
