---
layout: post
title: Format Shapes and Text in React Spreadsheet | Syncfusion
description: Learn how to change the type, style, fill, outline, and text formatting of shapes and text boxes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Format Shapes and Text in React Spreadsheet

## Shape Format Ribbon

The **Shape Format** tab appears when you select a Shape. The tab contains the following controls:

* **Change Shape**: Changes the Shape type.
* **Shape Styles**: Applies a preset style to the Shape.
* **Shape Fill**: Sets the fill color of the Shape.
* **Shape Outline**: Sets the outline color of the Shape.
* **Shape Format**: Opens the **Format Shape** pane in the side panel of the Spreadsheet.

![Shape Format options in React Spreadsheet](../images/spreadsheet-shape-format-options.png)

### Change Shape Type

To change the type of a selected Shape without losing its content:

1. Select the Shape.
2. In the **Shape Format** tab, select **Change Shape**.
3. Select the new Shape type from the gallery.

The Shape keeps its position, size, text, and style. The Text Box type is not listed in the **Change Shape** gallery, so you cannot change a Shape into a Text Box. A Text Box can be changed into another Shape type and keeps its Text Box behavior.

![Changing a Shape type in React Spreadsheet](../images/spreadsheet-change-shape.gif)

### Shape Styles

**Shape Styles** applies a preset fill, outline, and text color to the selected Shape. The gallery contains 21 presets in three rows:

* **Outline**: A white fill with a colored border. The text is dark.
* **Solid with Border**: A solid fill with a border. The text is white.
* **Without Border**: A solid fill with no border. The text is white.

Each row has seven color options: Neutral, Blue, Orange, Green, Cyan, Purple, and Lime. The first row of the style gallery appears as preview tiles in the Shape Styles control. Select a tile or open the dropdown to choose any style.

### Shape Fill

Use **Shape Fill** to change the fill color of the selected Shape. The control opens a color palette. The background color picker in the **Home** tab also changes the fill color of the selected Shape.

### Shape Outline

Use **Shape Outline** to change the outline color of the selected Shape. The control opens a color palette.

## Format Shape Pane

Select **Shape Format** in the **Shape Format** tab, or **Shape Format** in the context menu, to open the **Format Shape** pane. The pane has two tabs: **Shape Options** and **Text Options**.

### Shape Options

* **Fill**: Select **No Fill** to remove the fill, or **Solid Fill** and then pick a color.
* **Line**: Select **No Line** to hide the outline, or **Solid Line** to show it. When you select **Solid Line**, the line width is set to 1 pixel.
* **Color**: The outline color.
* **Width**: The outline width in pixels, from 0 to 100. Set the value to 0 to hide the outline.
* **Dash Type**: Select **1px**, **2px**, or **3px** for a solid line of that width, or select **dashed** or **dotted**.

### Text Options

* **Text Fill**: The color of the Shape text.
* **Font Size**: The font size of the Shape text.
* **Font Family**: The font family of the Shape text.
* **Font Style**: **Normal** or **Italic**.
* **Font Weight**: **Normal** or **Bold**.

## Edit Shape Text

To add text to a Shape or Text Box:

1. Double-click the text area of the Shape. The text area is the central part of the Shape, and its size depends on the Shape type. For a Text Box, click it to start editing.
2. Type the text.
3. Press <kbd>Enter</kbd> to finish editing. Press <kbd>Shift</kbd> + <kbd>Enter</kbd> to add a line break.

To finish editing, you can also click outside the Shape. To cancel your changes, press <kbd>Escape</kbd>. The text returns to its value before you started editing. You can also select **Edit Text** in the Shape context menu.

![Inserting and editing a Text Box in React Spreadsheet](../images/spreadsheet-insert-text-box.gif)

## Rich Text Formatting

The Home tab text controls apply to the text of the selected Shape. When you edit the text, the controls apply to the selected text instead. The following controls are supported:

* Font family and font size
* Bold, italic, underline, and strikethrough
* Font color

With server-side processing, rich text formatting is kept when you save and reopen the workbook. See [Excel Open and Save Support](./shapes-api-and-file-support#excel-open-and-save-support).

## See Also
* [Insert Shapes and Text Boxes](./insert-shapes-and-text-boxes)
* [Manage Shapes](./manage-shapes)
* [Shapes API and File Support](./shapes-api-and-file-support)
