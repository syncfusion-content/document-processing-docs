---
layout: post
title: Text Boxes in React Spreadsheet | Syncfusion
description: Learn how to insert and edit text boxes in the Syncfusion React Spreadsheet component, including line breaks and committing or cancelling edits.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Text Boxes in React Spreadsheet

A text box is a shape whose content is edited as text. It is inserted from the **Insert > Shapes > Basic Shapes** gallery, or by setting `isTextBox` to `true` on a shape defined in code.

## Insert a text box

1. Open the **Insert** tab and choose **Shapes**.
2. Select **Text Box** from the **Basic Shapes** group.
3. Click or drag on the worksheet to place the text box.

## Edit text in a text box

* **Click** a text box to start editing its text.
* **Double-click** any shape to start editing its text.
* Press **Enter** to insert a line break inside the text box.
* Press **Escape** to discard your changes and restore the previous text.
* Click outside the text box (blur) to commit the text.

While a shape is in text edit mode, keyboard shortcuts for the grid are not applied to the worksheet.

## Define a text box in code

The following example adds a text box to the sheet model. It is rendered when the sheet loads.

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

* Text boxes are not included in the client-side XLSX export. Use server-side save to keep them.
