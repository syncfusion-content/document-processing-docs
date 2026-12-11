---
layout: post
title: Find and Replace in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to find and replace text in the Syncfusion .NET MAUI Spreadsheet with the Find and Replace dialog and the find bar.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Find and replace in .NET MAUI Spreadsheet

Find and Replace searches the cells of the active worksheet or the whole workbook for a text value, and can replace the matches with another value. The command is in the **Editing** group of the **Home** tab.

## Open Find and Replace

1. Select the **Home** tab in the ribbon.
2. In the **Editing** group, select **Find**. The ScreenTip reads "Find and Replace (Ctrl+F)" and "Find and replace text in the workbook."

   **Screenshot unavailable in the repository:** Find command in the Editing group of the Home tab
3. The Spreadsheet shows a find bar at the upper-right corner of the worksheet. It contains a **Find value** box, **Find Previous** and **Find Next** buttons, a **More Options** button, and a **Close** button.

   ![Find bar in the upper-right corner of the worksheet](./images/maui-spreadsheet-find-bar.png)

4. Select **More Options** in the find bar to open the **Find and Replace** dialog.

   ![Find and Replace dialog](./images/maui-spreadsheet-dialog-box.png)

The **Find** command is enabled when the Spreadsheet has finished loading and is not busy.

## Find and Replace dialog options

| Option | Description |
| --- | --- |
| **Find what** | The text to search for. |
| **Replace with** | The text that replaces each match. |
| **Search within** | **Sheet** searches the active worksheet. **Workbook** searches every worksheet. The default is **Sheet**. |
| **Search by** | **By Rows** searches across each row in turn. **By Columns** searches down each column in turn. The default is **By Rows**. |
| **Match case** | When selected, the search treats uppercase and lowercase letters as different. |
| **Match entire cell contents** | When selected, a cell matches only when its whole value equals the **Find what** text. |

The buttons in the dialog are **Find Previous**, **Find Next**, **Replace**, and **Replace All**. All four are disabled until you type text in **Find what**. **Replace** and **Replace All** are enabled when **Replace with** also has text.

## Find text

1. Open the **Find and Replace** dialog, or use the find bar.
2. Type the text in **Find what**.
3. Select **Find Next** to move the selection to the next match, or **Find Previous** to move to the previous match.

   Verify the result as shown in the following image.

   ![Matching cell selected after Find Next](./images/maui-spreadsheet-find-result.png)

The find bar shows the match count as a position, for example `2 of 5`. When nothing matches, it shows `0 of 0`, and the dialog shows the message "We couldn't find what you were looking for."

The find bar always searches the active worksheet, with **Match case** and **Match entire cell contents** turned off. Open the dialog to change those options.

## Replace text

1. Open the **Find and Replace** dialog.
2. Type the text to find in **Find what**, and the new text in **Replace with**.
3. Set **Search within**, **Search by**, **Match case**, and **Match entire cell contents** as needed.
4. Select **Replace** to replace the current match, or **Replace All** to replace every match.

   ![Cells updated after Replace All](./images/maui-spreadsheet-replace-all.png)

## Close Find and Replace

Select **Close** in the find bar, or the close button of the dialog. Closing from the keyboard with **Esc** is also supported.

## Limitations

* The ribbon does not offer **Go To** or special search options. Only the options in the table above are available.
* A protected worksheet that does not allow selecting cells does not allow find operations.
* The dialog is part of the Spreadsheet engine that the control hosts. The repository does not describe how a protected or read-only worksheet affects **Replace**, so that behavior could not be verified.
* A public API for find and replace is not available in `SfSpreadsheet`. The repository does not expose a find or replace method, so searching by code could not be documented.

## See also

* [Sort](./sort)
* [Filter](./filter)
* [Undo and redo](./undo-and-redo)
