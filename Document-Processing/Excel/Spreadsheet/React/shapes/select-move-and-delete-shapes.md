---
layout: post
title: Select, Move, Resize and Delete Shapes in React Spreadsheet | Syncfusion
description: Learn how to select, move, resize, copy, cut, paste, and delete shapes and text boxes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Select, Move, Resize and Delete Shapes in React Spreadsheet

After a shape is on the worksheet, you can select it, move it, resize it, copy it, and delete it. These actions do not change cell values.

## Selecting a Shape

Click a shape to select it. The selected shape shows resize handles around its edges.

## Moving a Shape

1. Select the shape.
2. Press the mouse button on the shape and drag it to a new position.
3. Release the mouse button.

![Moving and resizing a shape in React Spreadsheet](../images/spreadsheet-move-resize-shape.gif)

## Resizing a Shape

1. Select the shape.
2. Drag a resize handle. Drag a handle on the left or right edge to change the width. Drag a handle on the top or bottom edge to change the height.

The shape is redrawn at its new size, and its outline keeps the same width.

## Copying, Cutting, and Pasting a Shape

Right-click a shape to open its context menu:

* **Copy** keeps a copy of the shape for pasting. The shape stays on the worksheet.
* **Cut** removes the shape from the worksheet and keeps a copy of it for pasting.

To paste, select a cell and use the paste command. The pasted shape keeps the size, text, and style of the original, and it starts at the top-left corner of the selected cell. A pasted shape gets a new `id`, so the original shape is not replaced.

## Deleting a Shape

### Delete a shape from the context menu

1. Right-click the shape.
2. Select **Delete Shape**.

### Delete a shape in code

Call the [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) method with the shape `id`. Set the `id` when you insert the shape, so you can find it later.

```jsx
spreadsheet.deleteShape('budget-flag');
```

See [Programmatic Shape Operations](./programmatic-shape-operations) for a complete example.

## Other Shape Actions

The context menu also has these actions:

* **Edit Shape Text** starts text editing in the shape. See [Text Boxes](./text-boxes).
* **Shape Format** opens the **Format Shape** pane. See [Format Shapes](./format-shapes).

## Undo and Redo

[Undo and Redo](../undo-redo) reverse the following shape actions:

* Inserting and deleting a shape or text box
* Changing the shape type
* Applying a shape style
* Changing the fill and outline
* Editing the shape text and text formatting
