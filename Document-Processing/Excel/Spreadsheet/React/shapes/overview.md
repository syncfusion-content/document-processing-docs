---
layout: post
title: Shapes and Text Boxes in React Spreadsheet | Syncfusion
description: Learn about inserting, selecting, editing, formatting and removing shapes and text boxes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Shapes and Text Boxes in React Spreadsheet

The [React Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor) component lets users add shapes and text boxes to a worksheet. Shapes are drawn as objects on top of the grid, anchored to a position in the sheet. They do not change cell values, and they can be moved and formatted independently of the data.

## Supported shape types

Shapes are selected from the **Insert > Shapes** gallery, which groups them into Rectangles, Basic Shapes, Equation Shapes, Stars, Block Arrows, Callouts, Flowchart and other categories. A **Text Box** is a rectangular shape whose content is edited as text.

Each shape is described by a `ShapeType` value, such as `Rect`, `RoundRect`, `Ellipse`, `Diamond`, `RightArrow` or `TextBox`. The complete list is in the [API reference](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default).

## Shape features

The following features are available in the Spreadsheet:

* [Insert shapes](./insert-shapes): Add shapes from the ribbon gallery by clicking or dragging on the worksheet.
* [Text boxes](./text-boxes): Insert a text box and edit its text, including line breaks.
* [Select, move and delete](./select-move-and-delete-shapes): Select a shape, move it, and remove it.
* [Format shapes](./format-shapes): Change the fill, outline and text color of a shape.
* [Programmatic operations](./programmatic-shape-operations): Insert, select, deselect and delete shapes through the API.

## Enable or disable shapes

Shapes are enabled by default. Use the [allowShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowshape) property to turn the shape feature on or off.

## Limitations

The following limitations apply to shapes and text boxes in the React Spreadsheet:

* Text boxes are not included in the client-side XLSX export. Use server-side save to keep text boxes.
* Shape types are not guaranteed to round-trip between server-side open and save. Display names from the server (for example, `Rounded Rectangle`) are not the same as `ShapeType` values (for example, `RoundRect`), so set `type` to a `ShapeType` value when you define shapes in code.
* No keyboard shortcut removes a selected shape. Use the context menu **Delete Shape** command or the [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) method.

## See Also

* [Images and illustrations](../images-and-illustrations/overview)
* [Charts and visualizations](../charts-and-visualizations/overview)
* [Comments](../comment)
