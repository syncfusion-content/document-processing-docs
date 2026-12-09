---
layout: post
title: Insert Shapes in React Spreadsheet | Syncfusion
description: Learn how to insert shapes from the ribbon gallery in the Syncfusion React Spreadsheet component by clicking or dragging on the worksheet.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Insert Shapes in React Spreadsheet

Users add a shape from the ribbon. Open the **Insert** tab, choose **Shapes**, and pick a shape from the gallery. The gallery is grouped into Rectangles, Basic Shapes, Equation Shapes, Stars, Block Arrows, Callouts, Flowchart, and other categories. The gallery's callout entries (`WedgeRectCallout` and `WedgeRoundRectCallout`) are not in the approved `ShapeType` list, so this section does not cover them.

![Shapes gallery in the Insert tab of the Spreadsheet](../images/spreadsheet-shapes-gallery.png)

## Insert a shape by clicking

1. Select a shape in the **Shapes** gallery.
2. Click a cell on the worksheet. The shape is placed at that position with a default size of 200 × 200 pixels.

## Insert a shape by dragging

1. Select a shape in the **Shapes** gallery.
2. Press the mouse button on the worksheet and drag to set the area. The shape takes the size of the dragged area.

## Insert a shape in code

Use the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method to add shapes from code. See [Programmatic shape operations](./programmatic-shape-operations) for an example.
