---
layout: post
title: Shape Text Editing and Formatting in ASP.NET Core Spreadsheet | Syncfusion
description: Learn how to add, edit, and format text and rich text inside shapes in the Syncfusion ASP.NET Core Spreadsheet control.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Shape Text Editing and Formatting in ASP.NET Core Spreadsheet

## Add Text to a Shape

To add text to a shape:

1. Double-click the text area of the shape. The text area is the central part of the shape, and its size depends on the shape type. You can also right-click the shape and select **Edit Text**.
2. Type the text. Press <kbd>Enter</kbd> or <kbd>Shift</kbd> + <kbd>Enter</kbd> to add a new line.
3. Click outside the shape to finish editing.

To cancel your changes, press <kbd>Escape</kbd>. The text returns to its value before you started editing.

![Adding text to a shape in ASP.NET Core Spreadsheet](../images/spreadsheet-shape-text-edit.gif)

## Edit Existing Text

Double-click the shape, or select **Edit Text** in the context menu, to edit the text that is already in the shape. The existing text and its formatting are kept, and your changes are added to it.

### Multiline text

Press <kbd>Enter</kbd> or <kbd>Shift</kbd> + <kbd>Enter</kbd> to add a new line while you edit. Click outside the shape to finish editing.

## Format Shape Text

Format the whole text of a shape in either of these ways:

* Select the shape (do not start editing), and use the text controls in the **Home** tab.
* Select the shape, and use the [Text Options](./format-shape-pane#text-options) tab of the **Format Shape** pane.

The following settings are available:

* **Text color**
* **Font size**
* **Font family**
* **Font style**: Normal or italic
* **Font weight**: Normal or bold

The **Home** tab also supports underline and strikethrough.

## Rich Text Formatting

Rich text means that different parts of the same text can have different formatting. For example, one word in a shape can be bold and red while the rest is normal.

### Format selected text

1. Double-click the shape to start editing.
2. Select the part of the text to change.
3. Use the **Home** tab controls: font family, font size, bold, italic, underline, strikethrough, and font color.
4. Click outside the shape to finish.

![Rich text in a shape in ASP.NET Core Spreadsheet](../images/spreadsheet-shape-richtext.png)

### Selected text and whole text

| Action | What changes |
|---|---|
| Format while editing, with text selected | Only the selected text. |
| Format while editing, with no text selected | The text you type next. |
| Format with the shape selected, not editing | All the text in the shape. |
| Format in the **Format Shape** pane | All the text in the shape. |

When the whole text is formatted, the new setting is applied to the whole text, including parts that had their own formatting.

### Rich text is kept

Rich text formatting is kept in the shape when you edit it again. With server-side processing, it is also kept when you save the workbook to Excel and open it again. See [Manage Shapes](./manage-shapes#open-and-save-shapes).

## Shape Text Model

| Property | Type | Description |
|---|---|---|
| `text` | `string` | The plain text of the shape. Use a `\n` for a line break. |
| `richText` | `RichTextModel[]` | The text runs that carry the mixed formatting. The Spreadsheet creates it when you format selected text. |
| `style` | `ShapeStyleModel` | The formatting of the whole text. See [Format a Shape Programmatically](./format-shape-pane#format-a-shape-programmatically). |

The text-related `ShapeStyleModel` properties are `color`, `fontFamily`, `fontSize`, `fontWeight`, `fontStyle`, and `textDecoration`. To set plain text and its formatting in code, see [Format a Shape Programmatically](./format-shape-pane#format-a-shape-programmatically).

## Text Editing Behavior

* Selecting a shape and editing its text are different states. A single click selects the shape. A double-click starts editing.
* While you edit, the text controls apply to the selected text. When you are not editing, they apply to all the text.
* Changes to text and text formatting can be undone and redone.

## See Also
* [Format Shape Pane](./format-shape-pane)
* [Text Boxes](./text-boxes)
* [Manage Shapes](./manage-shapes)
