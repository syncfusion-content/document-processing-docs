---
layout: post
title: Text Boxes in React Spreadsheet | Syncfusion
description: Learn how to insert and edit text boxes in the Syncfusion React Spreadsheet component, including line breaks and committing or cancelling edits.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Text Boxes in React Spreadsheet

A text box is a shape whose content is edited as text. Insert one from the **Insert > Shapes > Basic Shapes** gallery. In code, create a shape with `type: 'Rect'` and set `isTextBox` to `true`. The `ShapeType` list does not include `TextBox`, so do not set `type` to `'TextBox'` in your code.

## Insert a text box

1. Open the **Insert** tab and choose **Shapes**.
2. Select the text box entry in the **Basic Shapes** group.
3. Click or drag on the worksheet to place the text box.

## Edit text in a text box

* **Click** a text box to start editing its text.
* **Double-click** any shape to start editing its text.
* Press **Enter** to insert a line break inside the text box.
* Press **Escape** to discard your changes and restore the previous text.
* Click outside the text box to commit the text.

While a shape is in text edit mode, the grid keyboard shortcuts do not apply.

## Define a text box in the sheet model

The following example adds a rounded rectangle and a text box to the sheet model. The `shapes` property of each sheet holds the shapes, and they are rendered when the sheet loads.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/shapes-cs1/app/app.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/shapes-cs1" %}

## Limitations

* Client-side XLSX export does not write the `isTextBox` flag. A shape defined with `isTextBox` is exported as a plain shape. A text box inserted from the gallery (`type` `TextBox`) is left out of the export. Use server-side save to keep text boxes.
