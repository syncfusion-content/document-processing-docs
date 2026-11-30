---
layout: post
title: Shapes and Text Box in React Spreadsheet | Syncfusion
description: Learn how to insert, draw, edit, format, move, resize, import, and export shapes and text boxes in the Syncfusion React Spreadsheet.
platform: document-processing
control: Shapes
documentation: ug
---

# Shapes and Text Box in React Spreadsheet

The **Shapes** feature allows users to insert, draw, edit, and format graphical objects directly over worksheet content. Shapes are rendered using an SVG-based geometry engine as overlay objects, similar to images and charts. Shapes support selection, movement, resizing, text editing, formatting, Undo and Redo, and worksheet model persistence.

The **Text Box** option extends the Shapes feature by allowing users to place editable text anywhere on the worksheet. Text Boxes can also use supported shape geometries through the **Change Shape** option while retaining Text Box behavior, text content, and supported formatting.

<!-- Replace with the final Shapes and Text Box overview image. -->
![Shapes and Text Box in React Spreadsheet](./images/spreadsheet-shapes-and-text-box.png)

## Insert a Shape

You can insert a Shape from the Spreadsheet ribbon:

1. Select the **Insert** tab.
2. Open the **Shapes** dropdown.
3. Choose a Shape from the available categories.
4. Click and drag over the worksheet to draw the Shape.

The Spreadsheet displays a live preview while drawing the Shape. After insertion, the Shape is rendered as an overlay object above the worksheet cells.

<!-- Replace with the final Shape insertion GIF. -->
![Inserting a Shape in React Spreadsheet](./images/spreadsheet-insert-shape.gif)

## Supported Shape types

The Shapes gallery provides supported Shape types under the following categories:

* Rectangle Shapes
* Basic Shapes

The server-side import process also maps supported Excel AutoShape geometries to equivalent Spreadsheet Shape types. Unsupported Excel Shape types are skipped during import.

> Verify the exact Shape names displayed in the Shapes gallery before publishing the complete supported Shape list.

## Select, move, and resize a Shape

Click a Shape to select it. A selected Shape displays resize handles around its boundary.

You can perform the following actions:

* **Move**: Drag the selected Shape to another position in the worksheet.
* **Resize**: Drag a resize handle to modify the Shape width or height.
* **Select**: Click a Shape to make it the active overlay object.

The Shape position and dimensions are maintained in the worksheet-level Shape model.

<!-- Replace with the final move and resize GIF. -->
![Moving and resizing a Shape](./images/spreadsheet-move-resize-shape.gif)

## Format a Shape

Selecting a Shape displays the contextual **Shape Format** tab. Use this tab to apply predefined styles and customize the Shape appearance.

### Apply a Shape style

Use the **Shape Styles** gallery to apply a predefined combination of supported fill and outline properties to the selected Shape.

### Change the Shape fill

Use **Shape Fill** to change the fill color of the selected Shape.

### Change the Shape outline

Use **Shape Outline** to configure the outline color, width, and supported dash style of the selected Shape.

<!-- Replace with the final Shape Format image. -->
![Shape formatting options](./images/spreadsheet-shape-format-options.png)

## Change the Shape type

Use **Change Shape** to convert the selected Shape to another supported Shape type:

1. Select the Shape.
2. Open the **Shape Format** tab.
3. Select **Change Shape**.
4. Choose another supported Shape type.

The Spreadsheet retains the Shape position, dimensions, text content, and supported formatting while changing its geometry.

<!-- Replace with the final Change Shape GIF. -->
![Changing a Shape type](./images/spreadsheet-change-shape.gif)

## Add and edit text in a Shape

You can add and edit text directly inside a Shape. Shape text uses the existing Spreadsheet text-formatting controls, allowing supported text and rich-text properties to be applied without changing the Shape geometry.

The Shape model preserves the text content and supported font formatting during worksheet operations and server-side Open and Save workflows.

## Insert and edit a Text Box

A Text Box allows editable text to be placed anywhere over the worksheet.

To insert a Text Box:

1. Select the **Insert** tab.
2. Open the **Shapes** dropdown.
3. Select **Text Box**.
4. Click and drag over the worksheet to draw the Text Box.
5. Enter and format the required text.

Text Boxes use the existing Shapes infrastructure for selection, movement, resizing, styling, text editing, Undo and Redo, and worksheet model persistence.

<!-- Replace with the final Text Box insertion GIF. -->
![Inserting a Text Box](./images/spreadsheet-insert-text-box.gif)

## Change a Text Box geometry

A Text Box can use another supported geometry through the **Change Shape** option. For example, imported or edited Text Boxes can use supported geometries such as Hexagon, Diamond, or Ellipse while retaining Text Box-specific behavior.

When the geometry is changed, the Spreadsheet preserves the supported Text Box information, including:

* Text Box identification metadata
* Geometry
* Position and dimensions
* Text content
* Supported rich-text formatting

## Delete a Shape or Text Box

Select a Shape or Text Box and use the supported delete action to remove it from the worksheet. The related model is also removed from the worksheet-level Shape collection.

The delete action can be reversed using **Undo** and reapplied using **Redo**.

## Undo and Redo

The Shapes feature supports Undo and Redo for the following operations:

* Shape and Text Box creation
* Deletion
* Formatting
* Text editing
* Resizing
* Shape type changes

Use the Spreadsheet **Undo** and **Redo** commands to reverse or reapply these operations.

## Import and export Shapes and Text Boxes

Shapes and Text Boxes can be imported from and exported to Excel files through the Spreadsheet server-side Open and Save services.

During import, supported Excel AutoShape and Text Box objects are converted into Spreadsheet Shape models. The server processes supported properties such as:

* Shape type and geometry
* Position
* Width and height
* Text content
* Supported rich-text and font formatting
* Fill color
* Outline color
* Outline width
* Supported outline dash style
* Text Box identification metadata

During export, Spreadsheet Shape models are converted back into native Excel objects. Text Box metadata determines whether the server creates an Excel Text Box or an AutoShape. Supported geometry, positioning, dimensions, text, rich text, fill, and outline properties are preserved during the round-trip workflow.

> Shapes and Text Boxes require the server-side Open and Save services for Excel import and export. Configure the `openUrl` and `saveUrl` properties to use the supported server-side workflow.

For more information, refer to:

* [Server-Side Import](./open-excel-file/server-side-processing)
* [Server-Side Export](./save-excel-file/server-side-processing)

## Limitations

* Only the Shape types supported by the Spreadsheet are rendered and exported.
* Unsupported Excel AutoShape types are skipped during import.
* Excel Shape properties that are not supported by the Spreadsheet may not be preserved during import and export.
* Advanced Shape categories and formatting options that are not available in the Spreadsheet Shapes gallery are not supported.

## See also

* [Server-Side Import](./open-excel-file/server-side-processing)
* [Server-Side Export](./save-excel-file/server-side-processing)
