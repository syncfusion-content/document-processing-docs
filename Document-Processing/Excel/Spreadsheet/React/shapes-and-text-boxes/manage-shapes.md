---
layout: post
title: Manage Shapes in React Spreadsheet | Syncfusion
description: Learn how to select, move, resize, delete, and use the context menu, undo, and redo with shapes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Manage Shapes in React Spreadsheet

## Select a Shape

Click a Shape to select it. A selected Shape shows resize handles on its top, right, bottom, and left edges. Only one Shape is selected at a time.

## Move a Shape

Drag the selected Shape to a new position on the worksheet.

## Resize a Shape

Drag one of the edge handles. Drag the right or left handle to change the width, and the top or bottom handle to change the height. Corner resizing is not supported.

![Moving and resizing a Shape in React Spreadsheet](../images/spreadsheet-move-resize-shape.gif)

## Delete a Shape

To delete a Shape or Text Box:

* Select the Shape or Text Box, and then press <kbd>Delete</kbd>.
* Right-click the Shape or Text Box, and then select **Delete**.

You can also delete a Shape in code using the [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) method. See [Shapes API and File Support](./shapes-api-and-file-support#methods).

## Context Menu Operations

Right-click a selected Shape to open its context menu. The menu contains these actions:

* **Cut**: Cuts the Shape. Paste it to place the Shape on the worksheet.
* **Copy**: Copies the Shape. Paste it to place a copy on the worksheet.
* **Paste**: Places the cut or copied Shape on the worksheet.
* **Delete**: Deletes the Shape.
* **Edit Text**: Opens the Shape for text editing.
* **Shape Format**: Opens the **Format Shape** pane.

## Undo and Redo

Undo and Redo reverse the following Shape actions:

* Inserting and deleting a Shape or Text Box
* Moving and resizing a Shape
* Changing the Shape type
* Applying a Shape style
* Changing the Shape fill and outline
* Editing Shape text
* Changing the Shape text formatting

For more information about the Undo and Redo commands, see [Undo and Redo](../undo-redo).

Changes made through the `insertShape` and `deleteShape` methods are not added to the Undo stack.

## Supported Operations

| Operation | UI | Undo and Redo |
|-----|------|----|
| Insert | Insert > Shapes | Yes |
| Delete | <kbd>Delete</kbd> key, context menu | Yes |
| Move | Drag | Yes |
| Resize | Edge handles | Yes |
| Change Type | Shape Format > Change Shape | Yes |
| Formatting | Shape Format tab, Format Shape pane, Home tab | Yes |
| Text Editing | Double-click, Edit Text | Yes |

## See Also
* [Insert Shapes and Text Boxes](./insert-shapes-and-text-boxes)
* [Format Shapes and Text](./format-shapes-and-text)
* [Context menu](../context-menu)
* [Keyboard shortcuts](../keyboard-shortcuts)
