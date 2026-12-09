---
layout: post
title: Select, Move, Resize and Delete Shapes in React Spreadsheet | Syncfusion
description: Learn how to select, move, resize, cut, copy, paste, and delete shapes and text boxes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Select, Move, Resize and Delete Shapes in React Spreadsheet

After a shape is on the worksheet, users can select it, move it, resize it, copy it, and delete it. These actions do not change cell values.

## Select a shape

Click a shape to select it. The selected shape shows resize handles around its edges.

## Move a shape

1. Select the shape.
2. Press the mouse button on the shape and drag it to a new position.
3. Release the mouse button.

![Moving and resizing a shape in React Spreadsheet](../images/spreadsheet-move-resize-shape.gif)

## Resize a shape

1. Select the shape.
2. Drag one of the resize handles. Drag a handle on the left or right edge to change the width. Drag a handle on the top or bottom edge to change the height.

The shape path is drawn again at the new size. The outline keeps its width.

## Open the shape context menu

Right-click a shape to open its context menu. The menu contains these actions:

| Action | What it does |
|---|---|
| **Cut** | Removes the shape from the worksheet and keeps a copy of it for pasting. |
| **Copy** | Keeps a copy of the shape for pasting. The shape stays on the worksheet. |
| **Delete Shape** | Deletes the shape. |
| **Edit Shape Text** | Starts text editing in the shape. See [Text boxes](./text-boxes). |
| **Shape Format** | Opens the **Format Shape** pane. See [Format shapes](./format-shapes). |

## Copy, cut, and paste a shape

To copy or move a shape to another place on the sheet:

1. Right-click the shape and select **Copy** or **Cut**.
2. Select a cell where you want the shape.
3. Paste the shape with the paste command.

The pasted shape keeps the size, text, and style of the original. It is placed at the top-left corner of the selected cell. A pasted shape gets a new `id`, so it does not replace the original shape.

## Delete a shape

To delete a shape from the UI, right-click it and select **Delete Shape**.

To delete a shape in code, call the [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) method with the shape `id`. Set the `id` when you insert the shape, so you can find it later. See [Programmatic shape operations](./programmatic-shape-operations).

## Undo a change

[Undo and Redo](../undo-redo) reverse the following shape actions:

* Inserting and deleting a shape or text box
* Changing the shape type
* Applying a shape style
* Changing the fill and outline
* Editing the shape text and text formatting

## Limitations

* Rotating a shape from the UI is not supported in this release. See [Shapes in React Spreadsheet](./overview).
