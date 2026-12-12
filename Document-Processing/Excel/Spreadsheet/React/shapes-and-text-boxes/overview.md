---
layout: post
title: Shapes and Text Boxes in React Spreadsheet | Syncfusion
description: Learn about shapes and text boxes in the Syncfusion React Spreadsheet component, including supported shape types, behavior, and operations.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Shapes and Text Boxes in React Spreadsheet

## Understanding Shapes

Shapes are drawn objects that sit on top of the cells of a worksheet. You can use them to highlight data, add labels and callouts, or build simple diagrams without changing cell values.

You insert a shape from the **Insert** tab of the ribbon or with the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method. After you insert a shape, you can move it, resize it, format its fill and outline, and add text to it. Shapes are part of the worksheet, so they are saved with it.

![Shapes in React Spreadsheet](../images/spreadsheet-shapes-overview.png)

## Supported Shape Types

The `type` property of a shape takes the API type names in the following tables.

**Rectangles**

| Display name | API type |
|---|---|
| Rectangle | `Rect` |
| Rounded Rectangle | `RoundRect` |
| Snip Single Corner Rectangle | `Snip1Rect` |
| Snip Same Side Corner Rectangle | `Snip2SameRect` |
| Snip Diagonal Corner Rectangle | `Snip2DiagRect` |
| Snip and Round Single Corner Rectangle | `SnipRoundRect` |
| Round Single Corner Rectangle | `Round1Rect` |
| Round Same Side Corner Rectangle | `Round2SameRect` |
| Round Diagonal Corner Rectangle | `Round2DiagRect` |

**Basic Shapes**

| Display name | API type |
|---|---|
| Oval | `Ellipse` |
| Parallelogram | `Parallelogram` |
| Trapezoid | `Trapezoid` |
| Diamond | `Diamond` |
| Pentagon | `Pentagon` |
| Hexagon | `Hexagon` |
| Heptagon | `Heptagon` |
| Octagon | `Octagon` |
| Decagon | `Decagon` |
| Dodecagon | `Dodecagon` |
| Frame | `Frame` |
| Half Frame | `HalfFrame` |
| Pie | `Pie` |
| Teardrop | `Teardrop` |
| Chord | `Chord` |
| Cross | `Plus` |
| Donut | `Donut` |
| Heart | `Heart` |

**Block Arrows**

| Display name | API type |
|---|---|
| Right Arrow | `RightArrow` |
| Left Arrow | `LeftArrow` |
| Up Arrow | `UpArrow` |
| Down Arrow | `DownArrow` |
| Left-Right Arrow | `LeftRightArrow` |
| Up-Down Arrow | `UpDownArrow` |
| Quad Arrow | `QuadArrow` |
| Notched Right Arrow | `NotchedRightArrow` |
| Striped Right Arrow | `StripedRightArrow` |
| Pentagon Arrow | `HomePlate` |
| Chevron | `Chevron` |
| Right Arrow Callout | `RightArrowCallout` |
| Left Arrow Callout | `LeftArrowCallout` |
| Up Arrow Callout | `UpArrowCallout` |
| Down Arrow Callout | `DownArrowCallout` |

**Equation Shapes**

| Display name | API type |
|---|---|
| Plus | `MathPlus` |
| Minus | `MathMinus` |
| Multiply | `MathMultiply` |
| Divide | `MathDivide` |
| Equal | `MathEqual` |

**Stars**

| Display name | API type |
|---|---|
| 4-Point Star | `Star4` |
| 5-Point Star | `Star5` |
| 6-Point Star | `Star6` |
| 7-Point Star | `Star7` |
| 8-Point Star | `Star8` |
| 10-Point Star | `Star10` |
| 12-Point Star | `Star12` |
| 16-Point Star | `Star16` |
| 24-Point Star | `Star24` |
| 32-Point Star | `Star32` |

**Callouts**

| Display name | API type |
|---|---|
| Rectangular Callout | `WedgeRectCallout` |
| Rounded Rectangular Callout | `WedgeRoundRectCallout` |

**Flowchart**

| Display name | API type |
|---|---|
| Process | `FlowChartProcess` |
| Alternate Process | `FlowChartAlternateProcess` |
| Decision | `FlowChartDecision` |
| Data | `FlowChartInputOutput` |
| Terminator | `FlowChartTerminator` |
| Connector | `FlowChartConnector` |
| Off-page Connector | `FlowChartOffpageConnector` |
| Delay | `FlowChartDelay` |

>The **Text Box** is listed under **Basic Shapes** in the ribbon, but it has its own behavior. For details, see [Text Boxes](./text-boxes).

## Shape Behavior

By default, shapes are enabled in the Spreadsheet through the `allowShape` property. A shape behaves as an object on the worksheet, not as cell content:

* **Selection**: Click a shape to select it. One shape is selected at a time. Selecting a shape shows the **Shape Format** tab in the ribbon.
* **Positioning**: A shape is placed at a cell address and can be dragged to a new position.
* **Resizing**: Drag the edge handles of a selected shape to change its width or height.
* **Formatting**: You can change the fill, outline, and text appearance of a shape from the ribbon or the **Format Shape** pane.
* **Text**: A shape can hold text, including text with mixed formatting.
* **Cells**: A shape does not change cell values or formulas. Moving or editing cells does not edit the shape.

## Overview of Shape Operations

The following pages describe how to work with shapes:

- **[Shape Ribbon Operations](./shape-ribbon-operations)**: Insert shapes, and use the **Shape Format** tab to change the shape type, style, fill, and outline. Also covers the `insertShape` method.
- **[Format Shape Pane](./format-shape-pane)**: Set fill, line, and text options in the side pane, and format shapes in code.
- **[Shape Text Editing and Formatting](./shape-text-editing-and-formatting)**: Add, edit, and format text inside a shape, including rich text.
- **[Text Boxes](./text-boxes)**: Insert and format Text Boxes.
- **[Manage Shapes](./manage-shapes)**: Select, move, resize, delete, copy, and save shapes.

## Limitations of Shapes

The following features have some limitations in shapes:

* Corner resizing is not available. Resize a shape from its edge handles.
* The Spreadsheet has no UI option to rotate a shape.
* A shape cannot be changed into a Text Box.
* Changes made with the `insertShape` and `deleteShape` methods are not added to the undo stack.

## See Also
* [Images](../images-and-illustrations/overview)
* [Charts](../charts-and-visualizations/overview)
* [Undo and Redo](../undo-redo)
* [Context menu](../context-menu)
