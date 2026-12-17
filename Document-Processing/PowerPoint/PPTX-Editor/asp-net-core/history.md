---
layout: post
title: History in ASP.NET Core PPTX Editor | Syncfusion
description: Learn how to undo and redo changes, see which elements support history, and use the keyboard shortcuts in the ASP.NET Core PPTX Editor.
control: History
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# History in ASP.NET Core PPTX Editor

The ASP.NET Core PPTX Editor records each change a user makes, so the user can step back or forward through their editing. Undo reverses the last change, and redo brings back a change that was undone. Use them to fix a mistake, or to compare a slide with an earlier version, without rebuilding the content by hand.

## Undo and Redo

Undo takes the presentation back one step, to the state before the last change. Redo puts back the change that was last undone. Each change is one step, so a single undo removes one action, such as one typed word run, one moved shape, or one new slide. When there is nothing to undo or redo, the matching command is unavailable.

A new change made after an undo replaces the changes that could be redone. Make a change after undoing, and the redo steps are cleared.

![Undo and Redo](../images/UndoRedo.png)

## Elements That Support Undo and Redo

Undo and redo work on the content and structure of the presentation. The table below lists the elements and the changes that can be undone.

| Element | Changes that can be undone and redone |
|---|---|
| Text | Typing, deleting text, and starting a new paragraph inside a text box or placeholder. |
| Text formatting | Font family, font size, bold, italic, underline, strikethrough, font color, bullets, numbering, indent, and alignment. |
| Shapes | Adding a shape or a text box, moving, resizing, and deleting a shape, and moving the end of a line or connector. |
| Pictures | Inserting a picture and changing a picture. |
| Tables | Inserting a table, adding or deleting rows and columns, and changing row height. |
| Slides | Adding a new slide, deleting a slide, and moving a slide to a new position. |
| Paste | Pasting content onto a slide. |
| Notes | Typing and formatting in the speaker notes. |

## Keyboard Shortcuts for Undo and Redo

Use the keyboard to undo and redo without opening the ribbon.

* Press **Ctrl+Z** to undo the last change.
* Press **Ctrl+Y** to redo the change that was last undone.
* Press **Ctrl+Shift+Z** to redo as well.

The shortcuts work while the presentation is open for editing. Use them while a slide, shape, or text box is selected.

## Undo and Redo on the Home Tab

The **Undo** group is the first group on the **Home** tab. It has two buttons:

* **Undo** reverses the last change. Its tooltip shows the shortcut, Ctrl+Z.
* **Redo** brings back the last undone change. Its tooltip shows the shortcut, Ctrl+Y.

The buttons are unavailable when there is no change to reverse or repeat. The group appears only while the presentation can be edited.
