---
layout: post
title: Text Boxes in React Spreadsheet | Syncfusion
description: Learn how to insert, edit, and define text boxes in the Syncfusion React Spreadsheet, including line breaks, committing and cancelling edits, and export behavior.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Text Boxes in React Spreadsheet

A text box is a shape that holds editable text. Users place it over the cells to add notes, labels, or explanations. Like other shapes, a text box does not change cell values.

![Inserting and editing a text box in React Spreadsheet](../images/spreadsheet-insert-text-box.gif)

## Insert a text box

1. Open the **Insert** tab and select **Shapes**.
2. Select **Text Box** in the **Basic Shapes** group.
3. Click or drag on the worksheet to place the text box. See [Insert shapes](./insert-shapes) for how click and drag size the shape.

A new text box has a white fill, a 1-pixel light gray outline (`#BCBCBC`), and black text.

## Edit text in a text box

* **Click** a text box to start editing its text.
* **Double-click** any other shape to start editing its text.
* Press <kbd>Enter</kbd> to start a new line inside the text box.
* Press <kbd>Ctrl</kbd> + <kbd>A</kbd> to select all the text in the text box.
* Click outside the text box to save the text.
* Press <kbd>Escape</kbd> to discard your changes. The text returns to the value it had before you started editing.

While a text box is in edit mode, the grid keyboard shortcuts do not run. Type in the text box, or click outside it to return to the grid. See [Keyboard shortcuts](../keyboard-shortcuts).

Use [Undo and Redo](../undo-redo) to reverse a text edit after you save it.

## Define a text box in code

A text box is a shape with `type` set to `Rect` and `isTextBox` set to `true`. Do not set `type` to `TextBox` in code. The Spreadsheet uses `TextBox` for the gallery entry, but the shape model does not accept it as a documented type value.

```ts
const notes: ShapeModel = {
  id: 'notes-box',
  type: 'Rect',
  isTextBox: true,
  left: 300,
  top: 50,
  width: 220,
  height: 100,
  text: 'Review the figures before Friday.',
  style: { backgroundColor: '#FFFFFF', outline: '1px solid #BCBCBC', color: '#000000' }
};
```

Add the text box with the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method, or include it in the `shapes` collection of a sheet. The [Programmatic shape operations](./programmatic-shape-operations) page has a complete example.

## Change a text box

Select the text box and use the **Change Shape** control to choose another shape type. The **Change Shape** gallery does not list **Text Box**, so you cannot change a shape into a text box from the UI. To create a text box, insert one from the gallery or define it in code.

## Save and export text boxes

* **Server-side save** writes text boxes to the Excel file as text boxes. See [Save Excel files](../save-excel-files).
* **Client-side save** does not write the `isTextBox` flag. A text box defined in code with `isTextBox` is saved as a plain shape.
* **Client-side save** does not write a text box inserted from the gallery. Use server-side save if you need these text boxes in the file.

## Limitations

* The `TextBox` type value is not documented for code. Use `Rect` with `isTextBox` instead.
