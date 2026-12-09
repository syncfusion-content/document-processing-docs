---
layout: post
title: Shapes in React Spreadsheet | Syncfusion
description: Learn how shapes and text boxes work in the Syncfusion React Spreadsheet, which shape types are supported, and how to enable, insert, format, and manage them.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Shapes in React Spreadsheet

Shapes are drawn objects that sit on top of the worksheet grid. Users add them to a sheet to show callouts, labels, status boxes, and diagrams. A shape has its own position, size, text, and style. It does not hold a cell value, so changing a shape does not change the data in any cell.

A text box is a shape whose text can be edited directly on the sheet. In the sheet model, a text box is a shape with `isTextBox` set to `true`.

![Shapes and a text box in React Spreadsheet](../images/spreadsheet-shapes-and-text-box.png)

## What you can do

* [Insert shapes](./insert-shapes) from the **Insert > Shapes** gallery by clicking or dragging on the worksheet.
* [Work with text boxes](./text-boxes) to add and edit text on the sheet.
* [Select, move, resize, and delete shapes](./select-move-and-delete-shapes), and use cut, copy, and paste.
* [Format shapes](./format-shapes) with fill, outline, and text settings.
* [Manage shapes in code](./programmatic-shape-operations) with the `insertShape` and `deleteShape` methods, and define shapes in the sheet model.

## Supported shape types

The **Shapes** gallery groups the shapes by category. Set the `type` property of a shape to one of the values below.

| Gallery group | Shape type values |
|---|---|
| Rectangles | `Rect`, `RoundRect`, `Snip1Rect`, `Snip2SameRect`, `Snip2DiagRect`, `SnipRoundRect`, `Round1Rect`, `Round2SameRect`, `Round2DiagRect` |
| Basic Shapes | `Ellipse`, `Parallelogram`, `Trapezoid`, `Diamond`, `Pentagon`, `Hexagon`, `Heptagon`, `Octagon`, `Decagon`, `Dodecagon`, `Frame`, `HalfFrame`, `Pie`, `Teardrop`, `Chord`, `Plus`, `Donut`, `Heart` |
| Block Arrows | `RightArrow`, `LeftArrow`, `UpArrow`, `DownArrow`, `LeftRightArrow`, `UpDownArrow`, `QuadArrow`, `NotchedRightArrow`, `StripedRightArrow`, `HomePlate`, `Chevron`, `RightArrowCallout`, `LeftArrowCallout`, `UpArrowCallout`, `DownArrowCallout` |
| Equation Shapes | `MathPlus`, `MathMinus`, `MathMultiply`, `MathDivide`, `MathEqual` |
| Stars | `Star4`, `Star5`, `Star6`, `Star7`, `Star8`, `Star10`, `Star12`, `Star16`, `Star24`, `Star32` |
| Flowchart | `FlowChartProcess`, `FlowChartAlternateProcess`, `FlowChartDecision`, `FlowChartInputOutput`, `FlowChartTerminator`, `FlowChartConnector`, `FlowChartOffpageConnector`, `FlowChartDelay` |

A text box uses the type `Rect` with `isTextBox` set to `true`. The Basic Shapes group in the gallery lists the text box, but do not use `TextBox` as a `type` value in code. See [Text boxes](./text-boxes).

The Callouts group in the gallery contains two wedge callouts. This guide does not cover them. Use the callout types in the table above, such as `RightArrowCallout`, when you need a callout.

## Enable or disable shapes

Shapes are enabled by default. Set the [allowShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowshape) property to `false` to turn off shape support. When `allowShape` is `false`, the **Shapes** gallery is not available.

```jsx
<SpreadsheetComponent allowShape={false}></SpreadsheetComponent>
```

## Frequently asked questions

**Does a shape change cell values?**
No. A shape is an object over the grid. Cell values, formulas, and formats stay the same when you add, move, or change a shape.

**Where are shapes stored?**
Each sheet has a `shapes` collection. The shapes you add in the UI and the shapes you define in code are both stored there.

**Can I save shapes to an Excel file?**
Yes. Server-side save writes shapes and text boxes to the Excel file. Client-side save writes shapes that have a supported type, but it does not write the text box flag. For text boxes, use server-side save. See [Save Excel files](../save-excel-files).

**Can users rotate a shape?**
No. The `rotation` property is part of the shape model, but rotating a shape from the UI is not supported in this release.

**Can I use a shape type that is not in the table?**
Use only the values in the table. Shape types outside the table are not covered by this guide.

## Limitations

* Client-side save does not write the `isTextBox` flag. A text box saved this way becomes a plain shape. A text box inserted from the gallery is not written at all.
* Rotating a shape from the UI is not supported in this release.
* The gallery's wedge callouts are not covered by this guide.

## See Also

* [Undo and Redo](../undo-redo)
* [Context menu](../context-menu)
* [Images and illustrations](../images-and-illustrations/overview)
* [Charts and visualizations](../charts-and-visualizations/overview)
* [Open Excel files](../open-excel-files)
* [Save Excel files](../save-excel-files)
