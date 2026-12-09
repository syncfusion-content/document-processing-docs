---
layout: post
title: Insert Shapes in React Spreadsheet | Syncfusion
description: Learn how to insert shapes in the Syncfusion React Spreadsheet component from the Shapes gallery, by clicking or dragging on the worksheet, or programmatically.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Insert Shapes in React Spreadsheet

## Insert a Shape Using the UI

Open the **Insert** tab, select **Shapes**, and then choose a shape from a group such as **Rectangles**, **Basic Shapes**, **Block Arrows**, **Stars**, or **Flowchart**. The shape types in each group are listed in [Shapes in React Spreadsheet](./overview#supported-shape-types).

![Shapes gallery in the Insert tab of the Spreadsheet](../images/spreadsheet-shapes-gallery.png)

Place the shape on the worksheet in one of two ways:

* **Click** a cell. The top-left corner of the shape is placed at the clicked position. A shape inserted by click is 200 by 200 pixels.
* **Drag** across the worksheet. The shape takes the size of the dragged area. Use this method to make a shape cover a specific block of cells.

![Inserting a shape in React Spreadsheet](../images/spreadsheet-insert-shape.gif)

A new shape uses these default styles. Change them with the formatting options. See [Format Shapes](./format-shapes).

| Shape | Fill | Outline | Text color |
|---|---|---|---|
| Shape | `#176481` (blue) | `2px solid #000000` | `#FFFFFF` (white) |
| Text box | `#FFFFFF` (white) | `1px solid #BCBCBC` (light gray) | `#000000` (black) |

## Insert a Shape Programmatically

Use the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method to add shapes from code. The method takes an array of shape objects.

The following table describes the parameter.

| Parameter | Type | Description |
|-----|------|----|
| shapes | `ShapeModel[]` | The shapes to insert into the active sheet. |

Each `ShapeModel` sets the position, size, type, and style of one shape. Set `address` to place the shape at a specific cell, using a zero-based `[row, column]` array. For example, `[4, 2]` is cell C5. Set `id` when you plan to delete the shape later. See [Programmatic Shape Operations](./programmatic-shape-operations) for the full list of properties and a complete example.
