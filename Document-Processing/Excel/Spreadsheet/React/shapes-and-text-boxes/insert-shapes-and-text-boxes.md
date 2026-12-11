---
layout: post
title: Insert Shapes and Text Boxes in React Spreadsheet | Syncfusion
description: Learn how to insert shapes and text boxes in the Syncfusion React Spreadsheet component using the UI and the insertShape method.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Insert Shapes and Text Boxes in React Spreadsheet

## Insert a Shape Using the UI

To insert a Shape from the ribbon:

1. Go to **Insert > Shapes**.
2. Select a Shape from the gallery. The pointer changes to a drawing cursor.
3. Click and drag on the worksheet to set the Shape's size. The Shape appears as a preview while you drag.
4. Release the mouse button. The Shape is placed on the worksheet, and the pointer returns to normal.

![Inserting a Shape in React Spreadsheet](../images/spreadsheet-insert-shape.gif)

### Drawing behavior

While you drag, a preview of the Shape follows the pointer. The Shape is inserted when you release the mouse button.

### Default size

If you click without dragging, the Shape is inserted at the default size of 200 by 200 pixels.

### Default styling

A new Shape uses a solid blue fill (`#176481`) and a 2-pixel black outline. A new Text Box uses a white fill and a 1-pixel light gray outline (`#BCBCBC`).

## Supported Shape Categories

The Shapes gallery groups the Shapes by category. Each name in the gallery is the value you use as the Shape `type`.

* **Rectangles**: Rectangle, Rounded Rectangle, Snip Single Corner Rectangle, Snip Same Side Corner Rectangle, Snip Diagonal Corner Rectangle, Snip And Round Single Corner Rectangle, Round Single Corner Rectangle, Round Same Side Corner Rectangle, Round Diagonal Corner Rectangle
* **Basic Shapes**: Text Box, Ellipse, Parallelogram, Trapezoid, Diamond, Pentagon, Hexagon, Heptagon, Octagon, Decagon, Dodecagon, Frame, Half Frame, Pie, Teardrop, Chord, Cross, Hollow Circle, Heart
* **Arrows**: Right Arrow, Left Arrow, Up Arrow, Down Arrow, Left Right Arrow, Up Down Arrow, Quad Arrow, Notched Right Arrow, Striped Right Arrow, Home Plate, Chevron, Callout Right Arrow, Callout Left Arrow, Callout Up Arrow, Callout Down Arrow
* **Equation Shapes**: Plus Equation, Minus Equation, Multiply Equation, Division Equation, Equal To Equation
* **Stars**: 4 Point Star, 5 Point Star, 6 Point Star, 7 Point Star, 8 Point Star, 10 Point Star, 12 Point Star, 16 Point Star, 24 Point Star, 32 Point Star
* **Callouts**: Rectangular Callout, Rounded Rectangular Callout
* **Flowcharts**: Flowchart Process, Flowchart Alternate Process, Flowchart Decision, Flowchart Data, Flowchart Terminator, Flowchart Connector, Flowchart Off Page Connector, Flowchart Delay

Only the Shapes in this gallery are supported for insertion. To hide the Shapes gallery, set the [allowShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowshape) property to `false`.

## Insert a Text Box

A Text Box is a Shape of the **Text Box** type. It is listed under **Basic Shapes** in the **Shapes** gallery.

1. Go to **Insert > Shapes** and select **Text Box**.
2. Click and drag on the worksheet to set its size.
3. Click the Text Box to start editing its text. Type the text, and then press <kbd>Enter</kbd> or click outside the Text Box to finish.

![Inserting and editing a Text Box in React Spreadsheet](../images/spreadsheet-insert-text-box.gif)

## Insert a Shape Programmatically

Use the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method to insert Shapes into the active sheet programmatically.

The available parameter in the `insertShape()` method is,

| Parameter | Type | Description |
|-----|------|----|
| shapes | `ShapeModel[]` | Specifies the options to insert one or more Shapes in the spreadsheet. |

The commonly used properties in the `ShapeModel` are:

* type: Specifies the Shape type. Use the names in the gallery, such as `Rectangle` or `Text Box`.
* address: Specifies the cell address at which the Shape is placed.
* width: Specifies the width of the Shape in pixels.
* height: Specifies the height of the Shape in pixels.

For the complete list of properties, see [Shapes API and File Support](./shapes-api-and-file-support#shapemodel).

The following code example shows how to insert a Shape in the spreadsheet:

Sample files: `shapes-cs1/app/app.jsx`, `shapes-cs1/app/app.tsx` (insert Shapes and a Text Box with `insertShape`).

> Changes made through the `insertShape` method are not added to the Undo stack.

## See Also
* [Format Shapes and Text](./format-shapes-and-text)
* [Manage Shapes](./manage-shapes)
* [Shapes API and File Support](./shapes-api-and-file-support)
