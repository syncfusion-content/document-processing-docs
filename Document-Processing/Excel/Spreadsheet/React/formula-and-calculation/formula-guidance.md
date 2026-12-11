---
layout: post
title: Insert Function and Formula Guidance in Spreadsheet | Syncfusion
description: Learn how to insert functions with the Insert Function dialog and how formula guidance suggests functions, shows syntax and highlights arguments in the Syncfusion Spreadsheet component.
control: Formulas
platform: document-processing
documentation: ug
---

# Insert Function and Formula Guidance in Spreadsheet

The Spreadsheet component helps you find and enter formulas in two ways. The **Insert Function** dialog lets you browse functions by category, read their description and syntax, and insert one into a cell. **Formula Guidance** suggests functions as you type, shows the syntax of the function you are entering, and highlights the argument you are currently editing.

## Insert Function dialog

The Insert Function dialog inserts a function into the active cell without typing its name.

### Open the Insert Function dialog

Use any of these methods:

* Select the cell where the formula should go, then click the **Insert Function (fx)** button at the left of the formula bar.
* Select the cell, open the **Formulas** tab in the ribbon, then click **Insert Function**.
* Select the cell, then press **Shift+F3**.

The dialog does not open when the active cell is locked on a protected sheet or is read-only. The Spreadsheet shows an alert instead.

### Find a function by category

The dialog does not have a keyword search. Find a function by its category:

1. In the **Pick a category** dropdown, select a category, such as **Math & Trig**.
2. The function list shows only the functions in that category, in alphabetical order.
3. To list every function, select **All** in the dropdown.

### Read a function's description and syntax

Select a function in the list. The panel below the list shows the function's description and syntax, so you can check its arguments before you insert it.

### Insert a function

Insert the selected function with either method:

* Select the function, then click **OK**.
* Double-click the function in the list.

The active cell receives **=FUNCTIONNAME(**, and the formula bar shows the same text. Type the arguments, then press **Enter**.

![Insert Function Dialog](../images/insert-function.png)

### Step-by-step: insert SUM into cell B7

| Step | Action | Result |
|------|--------|--------|
| 1 | Click cell F12. | F12 is the active cell. |
| 2 | Click the **Insert Function (fx)** button, select **Formulas** > **Insert Function**, or press **Shift+F3**. | The Insert Function dialog opens. |
| 3 | In the **Pick a category** dropdown, select **Math & Trig**. | The list shows the math and trigonometry functions. |
| 4 | Select **SUM**. | The panel shows the description and syntax of SUM. |
| 5 | Click **OK**. | The formula bar shows **=SUM(**. |
| 6 | Type **F1:F11)** and press **Enter**. | F12 shows the sum of F1 to F11. |

The image demo shows how to insert a formula using the Insert Function dialog box by selecting a function, reviewing its details, and applying it to the selected cell.

![Insert Function Demo](../images/insert-function-demo.gif)

## Formula Guidance

Formula Guidance works while you type a formula. It has three parts: function suggestions, the syntax popup, and argument highlighting.

### Function suggestions

1. In a cell, type **=** followed by the first letter of a function name. For example, type **=S**.
2. A list of functions whose names start with the typed text appears. For example, **=SU** lists SUM, SUMIF, and other matching functions.
3. Select a function with the mouse, or with the arrow keys and **Enter**.
4. The formula editor receives **=FUNCTIONNAME(**, so you can type the arguments.

A bare **=** does not show the list. Type at least one letter of the function name first.

![Formula Suggestion](../images/formula-suggestion.png)

### Syntax popup

When you type an opening parenthesis after a function name, a popup shows the syntax of that function. The popup stays open while you enter the arguments.

### Argument highlighting

In the syntax popup, the argument you are currently entering is highlighted. To move to the next argument, type the list separator (a comma). The highlight moves to the next argument.

![Syntax and Argument Highlighting](../images/formula-argument-highlight.png)

### Formula entry example

| You type | What you see |
|----------|--------------|
| **=SU** | The suggestion list shows SUM, SUMIF, and other matching functions. |
| **=SUM(** | The syntax popup shows **SUM(number1, [number2], …)**, with **number1** highlighted. |
| **=SUM(F1:F5,** | The highlight moves to **number2**. |
| **=SUM(F1:F5,F6:F11)** | Press **Enter**. The cell shows the total of **F1:F5** and **F6:F11.** |

The demo below shows how Formula Guidance helps users create formulas efficiently through function suggestions, syntax hints, and active argument highlighting during formula entry.

![Formula Suggestion and Syntax Demo](../images/formula-suggestion-demo.gif)