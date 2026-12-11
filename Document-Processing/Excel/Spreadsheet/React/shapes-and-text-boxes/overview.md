---
layout: post
title: Shapes and Text Boxes in React Spreadsheet | Syncfusion
description: Learn about shapes and text boxes in the Syncfusion React Spreadsheet component, including inserting, formatting, managing, and file support.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Shapes and Text Boxes in React Spreadsheet

## Understanding Shapes

**Shapes** are drawn objects that you place on a worksheet over the cells. Shapes are separate from cell values, so they do not change the data in the cells. You can insert a Shape from the ribbon, move and resize it, change its type and format, edit its text, and delete it. You can also insert and delete Shapes in code.

![Shapes and a Text Box in React Spreadsheet](../images/spreadsheet-shapes-and-text-box.png)

## Understanding Text Boxes

A **Text Box** is a Shape of the Text Box type that holds text in a rectangle. A Text Box has a white fill and a 1-pixel light gray outline by default, and it keeps its Text Box behavior even after you change its type to another Shape.

## Supported Shape Types

The Shapes gallery groups the supported Shapes into the following categories:

>* Rectangles
>* Basic Shapes (including Text Box)
>* Block Arrows
>* Equation Shapes
>* Stars
>* Callouts
>* Flowchart

For the Shapes in each category, see [Insert Shapes and Text Boxes](./insert-shapes-and-text-boxes#supported-shape-categories).

## Shape Behavior

By default, Shapes are enabled in the Spreadsheet (via the [allowShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowshape) property). Set it to `false` to hide the Shapes gallery. Once inserted, Shapes behave as objects within the worksheet. They can be selected, moved, resized, and formatted without affecting the underlying data. Only one Shape is selected at a time. Each Shape is drawn as an SVG path that matches its type, and the path is drawn again when you resize the Shape.

## How Shapes Are Stored

Shapes are stored in the `shapes` collection of each sheet, so they are part of the worksheet model. The JSON that `saveAsJson` returns includes them. Set `ignoreShape` to `true` in the options of `saveAsJson` or `openFromJson` to leave Shapes out of the JSON. For more details, see [Shapes API and File Support](./shapes-api-and-file-support).

## Overview of Shape Operations

The React Spreadsheet component provides a variety of features for working with Shapes and Text Boxes. Below is a quick overview of each feature, with links to their respective documentation sections:

- **[Insert Shapes](./insert-shapes-and-text-boxes)**: Add Shapes and Text Boxes to the worksheet using the UI or code.
- **[Format Shapes](./format-shapes-and-text)**: Change the Shape type, style, fill, outline, and text appearance.
- **[Edit Shape Text](./format-shapes-and-text#edit-shape-text)**: Add and edit text inside a Shape or Text Box.
- **[Manage Shapes](./manage-shapes)**: Select, move, resize, delete, and use the context menu, Undo, and Redo.
- **[Open and Save Shapes](./shapes-api-and-file-support#excel-open-and-save-support)**: Keep Shapes when you open and save Excel files with server-side processing.

## Limitations of Shapes

The following features have some limitations in Shapes:

* Only the Shapes in the gallery are documented as supported. Other Shape types are not documented.
* Corner resizing option in Shapes. Use the edge handles to resize.
* The Spreadsheet has no UI option to rotate a Shape. Rotation is available only through the model.
* A Shape cannot be changed into a Text Box, because the Text Box type is not listed in the **Change Shape** gallery.
* Changes made through the `insertShape` and `deleteShape` methods are not added to the Undo stack.
* Excel shapes that cannot be converted are skipped when the file is opened or saved.

## See Also
* [Images](../images-and-illustrations/overview)
* [Charts](../charts-and-visualizations/overview)
* [Undo and Redo](../undo-redo)
* [Context menu](../context-menu)
* [Keyboard shortcuts](../keyboard-shortcuts)
* [Open Excel files](../open-excel-files)
* [Save Excel files](../save-excel-files)
