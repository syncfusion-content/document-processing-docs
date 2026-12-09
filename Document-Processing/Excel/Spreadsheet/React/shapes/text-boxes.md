---
layout: post
title: Text Boxes in React Spreadsheet | Syncfusion
description: Learn how to insert, edit, and define text boxes in the Syncfusion React Spreadsheet component, including line breaks, committing and cancelling edits, and how text boxes are saved.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Text Boxes in React Spreadsheet

A text box is a shape that holds editable text. Use it to add notes, labels, or explanations over the cells. Like other shapes, a text box does not change cell values.

![Inserting and editing a text box in React Spreadsheet](../images/spreadsheet-insert-text-box.gif)

## Insert a Text Box Using the UI

1. Open the **Insert** tab and select **Shapes**.
2. Select **Text Box** in the **Basic Shapes** group.
3. Click or drag on the worksheet to place the text box. See [Insert Shapes](./insert-shapes) for how click and drag set the size.

A new text box has a white fill, a 1-pixel light gray outline (`#BCBCBC`), and black text.

## Edit Text in a Text Box

1. Click a text box to start editing its text. Double-click any other shape to start editing its text.
2. Type the text. Press <kbd>Enter</kbd> to start a new line.
3. Click outside the text box to save the text. Press <kbd>Escape</kbd> to discard your changes and restore the text from before the edit.

Press <kbd>Ctrl</kbd> + <kbd>A</kbd> while you edit to select all the text in the text box. Use [Undo and Redo](../undo-redo) to reverse a text edit after you save it.

## Define a Text Box Programmatically

A text box is a shape with `type` set to `Rect` and `isTextBox` set to `true`. Do not use `TextBox` as the `type` value.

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

Add the text box with the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) method, or include it in the `shapes` collection of a sheet. See [Programmatic Shape Operations](./programmatic-shape-operations).

## Save Text Boxes

Server-side save writes text boxes to the Excel file as text boxes. Client-side save does not write the text box flag. See [Save Excel files](../save-excel-files).
