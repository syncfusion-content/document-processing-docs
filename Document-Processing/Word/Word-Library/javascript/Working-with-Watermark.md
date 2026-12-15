---
title: Watermark in JavaScript Word | Syncfusion
description: Learn how to add text and picture watermarks to a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Watermark in JavaScript Word Library

A watermark is text or a picture that appears behind the content of every page in a document. The JavaScript Word library supports text watermarks and picture watermarks, which you assign to the `watermark` property of the `WordDocument` instance.

## Text watermark

The following code example shows how to add a text watermark to a Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, TextWatermark, WatermarkLayout } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Add content
let paragraph = document.lastParagraph;
paragraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Create a text watermark
let textWatermark = new TextWatermark('TextWatermark', '', 250, 100);

// Set watermark properties
textWatermark.size = 72;
textWatermark.layout = WatermarkLayout.Horizontal;
textWatermark.semitransparent = false;
textWatermark.color = '#000000'; // Black

// Assign the watermark to the document
document.watermark = textWatermark;

// Save the Word document
document.save('TextWatermark.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Add content
let paragraph = document.lastParagraph;
paragraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Create a text watermark
let textWatermark = new ej.docx.TextWatermark('TextWatermark', '', 250, 100);

// Set watermark properties
textWatermark.size = 72;
textWatermark.layout = ej.docx.WatermarkLayout.Horizontal;
textWatermark.semitransparent = false;
textWatermark.color = '#000000'; // Black

// Assign the watermark to the document
document.watermark = textWatermark;

// Save the Word document
document.save('TextWatermark.docx');
{% endhighlight %}
{% endtabs %}

## Picture watermark

The following code example shows how to add a picture watermark to a Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, PictureWatermark } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Add content
let paragraph = document.lastParagraph;
paragraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Create a new picture watermark
let pictureWatermark = new PictureWatermark();

// Set the scaling of the picture
pictureWatermark.scaling = 120;
pictureWatermark.washout = true;

// Assign the watermark to the document
document.watermark = pictureWatermark;

// Load the picture data into the watermark
let response = await fetch('Northwind-logo.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
pictureWatermark.loadPicture(imageBytes);

// Save the Word document
document.save('PictureWatermark.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Add content
let paragraph = document.lastParagraph;
paragraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Create a new picture watermark
let pictureWatermark = new ej.docx.PictureWatermark();

// Set the scaling of the picture
pictureWatermark.scaling = 120;
pictureWatermark.washout = true;

// Assign the watermark to the document
document.watermark = pictureWatermark;

// Load the picture data into the watermark
let response = await fetch('Northwind-logo.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
pictureWatermark.loadPicture(imageBytes);

// Save the Word document
document.save('PictureWatermark.docx');
{% endhighlight %}
{% endtabs %}
