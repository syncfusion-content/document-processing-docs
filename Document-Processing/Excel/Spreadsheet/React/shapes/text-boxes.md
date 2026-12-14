---
layout: post
title: Text Boxes in React Spreadsheet | Syncfusion
description: Learn how to add, edit, and define text boxes in the Syncfusion React Spreadsheet component, including line breaks, saving and cancelling edits, and how text boxes are saved to Excel.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Text Boxes in React Spreadsheet

A text box is a shape that holds editable text. Use it to add notes, labels, or explanations over the cells. Like other shapes, a text box does not change cell values.

![Inserting and editing a text box in React Spreadsheet](../images/spreadsheet-insert-text-box.gif)

## Adding a Text Box

A text box can be added in the following ways:

* **Ribbon**: Go to **Insert > Shapes**, select **Text Box** in the **Basic Shapes** group, and then click or drag on the worksheet. See [Insert Shapes](./insert-shapes) for how click and drag set the size.
* **Programmatically**: Define a shape with `type` set to `Rect` and `isTextBox` set to `true`, and then call `insertShape`. See [Define a text box in code](#define-a-text-box-in-code).

A new text box has a white fill, a 1-pixel light gray outline (`#BCBCBC`), and black text.

## Editing Text

Edit the text of a text box in one of the following ways:

* **Click** a text box to start editing its text. **Double-click** any other shape to start editing its text.
* Press <kbd>Enter</kbd> to start a new line.
* Press <kbd>Ctrl</kbd> + <kbd>A</kbd> to select all the text in the text box.
* Click outside the text box to save the text.
* Press <kbd>Escape</kbd> to discard the edit. The text returns to the value it had before you started editing.

Use [Undo and Redo](../undo-redo) to reverse a text edit after you save it.

## Define a Text Box in Code

A text box is a shape with `type` set to `Rect` and `isTextBox` set to `true`. Do not use `TextBox` as the `type` value.

```ts
const notes: ShapeModel = {
  id: 'notes-box',
  type: 'Rect',
  isTextBox: true,
  address: [2, 5],
  width: 220,
  height: 100,
  text: 'Review the figures before Friday.',
  style: { backgroundColor: '#FFFFFF', outline: '1px solid #BCBCBC', color: '#000000' }
};
```

Add the text box with the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method, or include it in the `shapes` collection of a sheet. See [Programmatic Shape Operations](./programmatic-shape-operations).

## Important Notes

* **Text box type**: Use `Rect` with `isTextBox` set to `true`. The gallery lists **Text Box**, but you cannot change an existing shape into a text box from the **Change Shape** control.
* **Saving**: Server-side save keeps text boxes as text boxes. Client-side save does not keep the text box flag. See [Saving a Workbook with Shapes](./overview#saving-a-workbook-with-shapes).
