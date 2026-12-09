---
layout: post
title: Shapes in React Spreadsheet | Syncfusion
description: Learn about shapes and text boxes in the Syncfusion React Spreadsheet component, including supported shape types, shape behavior, and the operations available for shapes.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Shapes in React Spreadsheet

## Understanding Shapes

The [React Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor) component supports shapes, which are drawn objects placed over the worksheet grid. Use shapes to add callouts, labels, status boxes, and simple diagrams next to your data.

A shape has its own position, size, text, and style. It does not hold a cell value, so changing a shape does not change the data in any cell.

A text box is a shape whose text you can edit directly on the sheet.

![Shapes and a text box in React Spreadsheet](../images/spreadsheet-shapes-and-text-box.png)

## Supported Shape Types

The **Shapes** gallery in the **Insert** tab groups the shapes by category. Set the `type` property of a shape to one of the following values.

| Gallery group | Shape type values |
|---|---|
| Rectangles | `Rect`, `RoundRect`, `Snip1Rect`, `Snip2SameRect`, `Snip2DiagRect`, `SnipRoundRect`, `Round1Rect`, `Round2SameRect`, `Round2DiagRect` |
| Basic Shapes | `Ellipse`, `Parallelogram`, `Trapezoid`, `Diamond`, `Pentagon`, `Hexagon`, `Heptagon`, `Octagon`, `Decagon`, `Dodecagon`, `Frame`, `HalfFrame`, `Pie`, `Teardrop`, `Chord`, `Plus`, `Donut`, `Heart` |
| Block Arrows | `RightArrow`, `LeftArrow`, `UpArrow`, `DownArrow`, `LeftRightArrow`, `UpDownArrow`, `QuadArrow`, `NotchedRightArrow`, `StripedRightArrow`, `HomePlate`, `Chevron`, `RightArrowCallout`, `LeftArrowCallout`, `UpArrowCallout`, `DownArrowCallout` |
| Equation Shapes | `MathPlus`, `MathMinus`, `MathMultiply`, `MathDivide`, `MathEqual` |
| Stars | `Star4`, `Star5`, `Star6`, `Star7`, `Star8`, `Star10`, `Star12`, `Star16`, `Star24`, `Star32` |
| Flowchart | `FlowChartProcess`, `FlowChartAlternateProcess`, `FlowChartDecision`, `FlowChartInputOutput`, `FlowChartTerminator`, `FlowChartConnector`, `FlowChartOffpageConnector`, `FlowChartDelay` |

A text box uses the type `Rect` with `isTextBox` set to `true`. See [Text Boxes](./text-boxes).

## Shape Behavior

Shapes are enabled by default. The [allowShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowshape) property controls shape support. Set it to `false` to hide the **Shapes** gallery.

```jsx
<SpreadsheetComponent allowShape={false}></SpreadsheetComponent>
```

Each sheet stores its shapes in the `shapes` collection. Shapes you insert from the UI and shapes you define in code are both stored there.

Shapes stay in place when cell values change. Select a shape to move it, resize it, or format it without changing the data under it.

## Overview of Shape Operations

The React Spreadsheet component provides the following operations for shapes. Each link opens the page that explains the operation.

- **[Insert Shapes](./insert-shapes)**: Add a shape from the gallery by clicking or dragging on the worksheet.
- **[Text Boxes](./text-boxes)**: Add a text box and edit its text on the sheet.
- **[Select, Move, Resize and Delete Shapes](./select-move-and-delete-shapes)**: Select a shape, change its position and size, copy or cut it, and delete it.
- **[Format Shapes](./format-shapes)**: Change the fill, outline, and text of a shape.
- **[Programmatic Shape Operations](./programmatic-shape-operations)**: Insert and delete shapes in code, and define shapes in the sheet model.

## Limitations of Shapes

The following limitations apply to shapes:

* You cannot rotate a shape in the UI. Set the `rotation` property in code to rotate a shape.
* Client-side save does not write the text box flag. A text box defined in code is saved as a plain shape. A text box inserted from the gallery is not saved. Use server-side save to keep text boxes in the Excel file.
* Only the shape types listed above are supported. The wedge callouts in the gallery's **Callouts** group are not covered by this guide.

## See Also

* [Images and Illustrations](../images-and-illustrations/overview)
* [Charts and Visualizations](../charts-and-visualizations/overview)
* [Undo and Redo](../undo-redo)
* [Context menu](../context-menu)
* [Open Excel files](../open-excel-files)
* [Save Excel files](../save-excel-files)
