---
layout: post
title: Shapes in React Spreadsheet | Syncfusion
description: Learn about inserting, selecting, moving, resizing, formatting and deleting shapes and text boxes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Shapes in React Spreadsheet

The [React Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor) component lets users add shapes to a worksheet. A shape is drawn as an object over the grid. It has its own position, size, text, and style, so it does not change cell values. Shapes are stored in the sheet model, and a text box is a shape with `isTextBox` set to `true`.

## Supported shape types

Users pick shapes from the **Insert > Shapes** gallery. The gallery groups shapes into Rectangles, Basic Shapes, Equation Shapes, Stars, Block Arrows, Callouts, Flowchart, and other categories. The gallery's callout entries (`WedgeRectCallout` and `WedgeRoundRectCallout`) are not in the approved `ShapeType` list, so this section does not cover them.

Each shape has a `type` value from the `ShapeType` list, such as `Rect`, `RoundRect`, `Ellipse`, `Diamond`, or `RightArrow`. The list covers basic shapes, arrows, callouts, mathematical shapes, stars, and flowchart shapes.

## Shape features

The following features are available in the Spreadsheet:

* [Insert shapes](./insert-shapes): Add a shape from the gallery by clicking or dragging on the worksheet.
* [Text boxes](./text-boxes): Insert a text box and edit its text.
* [Select, move, resize, and delete](./select-move-and-delete-shapes): Change the position and size of a shape, and remove it.
* [Format shapes](./format-shapes): Change the fill, outline, and text style of a shape.
* [Programmatic operations](./programmatic-shape-operations): Insert and delete shapes through the API.

## Enable or disable shapes

Shapes are enabled by default. Use the [allowShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowshape) property to turn the shape feature on or off. When `allowShape` is `false`, the Shapes gallery is disabled.

## Limitations

The following limitations apply to shapes and text boxes in the React Spreadsheet:

* Text boxes are not included in the client-side XLSX export. Use server-side save to keep text boxes.
* Server-side open writes shape types as display names, such as `Rounded Rectangle`. These names are not `ShapeType` values. When you define shapes in code, set `type` to a `ShapeType` value, such as `RoundRect`.
* The `rotation` property is part of the shape model. Rotating a shape from the UI is not supported in this release.

## See Also

* [Images and illustrations](../images-and-illustrations/overview)
* [Charts and visualizations](../charts-and-visualizations/overview)
* [Comments](../comment)
