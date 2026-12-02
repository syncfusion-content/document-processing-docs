---
layout: post
title: Working with Hyperlinks in JavaScript PowerPoint | Syncfusion
description: Learn how to add, read, and remove hyperlinks on shapes, text, and pictures in a PowerPoint presentation using the Syncfusion JavaScript PowerPoint Library.
platform: document-processing
control: PowerPoint
documentation: ug
keywords: javascript, powerpoint, hyperlink, shape hyperlink, text hyperlink, picture hyperlink
---

# Working with Hyperlinks in JavaScript PowerPoint

A hyperlink opens a web page, an e-mail message, a file, or another slide when the user clicks a shape, a picture, or a piece of text. You can add, read, and remove hyperlinks in a PowerPoint presentation using the Syncfusion<sup>&reg;</sup> JavaScript PowerPoint Library.

N> Refer to the appropriate tabs in the code snippet section: **TypeScript** for TypeScript applications and **JavaScript** for JavaScript applications.

## Prerequisites

Before you begin, make sure the following npm package is installed in your application.

```sh
npm install @syncfusion/ej2-pptx
```

For more information on package setup for each platform, refer to [Getting Started](./Getting-Started).

## Add Hyperlink to PowerPoint Shape

The following code example demonstrates how to add a hyperlink to a shape. The hyperlink target is the second slide of the presentation.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a slide with blank layout to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a second slide that the hyperlink will target.
let slide2 = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a rectangle shape to the first slide. Bounds are in points.
let shape = slide.shapes.addShape(AutoShapeType.Rectangle, {
    x: 100, y: 20, width: 200, height: 100
});
// Sets the slide number (1-based) as the hyperlink target. "2" targets the second slide.
let hyperlink = shape.setHyperlink('2');
// Gets the target slide resolved by the hyperlink.
let targetSlide = hyperlink.targetSlide;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a slide with blank layout to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a second slide that the hyperlink will target.
var slide2 = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a rectangle shape to the first slide. Bounds are in points.
var shape = slide.shapes.addShape(ej.pptx.AutoShapeType.Rectangle, {
    x: 100, y: 20, width: 200, height: 100
});
// Sets the slide number (1-based) as the hyperlink target. "2" targets the second slide.
var hyperlink = shape.setHyperlink('2');
// Gets the target slide resolved by the hyperlink.
var targetSlide = hyperlink.targetSlide;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

N> The target is a 1-based slide number. The value `'1'` targets the first slide and `'2'` targets the second slide. A value that starts with `mailto:` or a URL scheme is an external address. Any other string is treated as a file name.

## Add Hyperlink to Text

The following code example demonstrates how to add a hyperlink to a text part.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a slide with blank layout to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a text box to the slide.
let textBox = slide.shapes.addTextBox({
    bounds: { x: 100, y: 20, width: 200, height: 100 }
});
// Adds a paragraph into the text box.
let paragraph = textBox.textBody.addParagraph();
// Adds a text part with the text to the paragraph.
paragraph.addTextPart('Syncfusion');
// Sets the web hyperlink to the text part.
let hyperlink = paragraph.textParts[0].setHyperlink('http://www.syncfusion.com');
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a slide with blank layout to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a text box to the slide.
var textBox = slide.shapes.addTextBox({
    bounds: { x: 100, y: 20, width: 200, height: 100 }
});
// Adds a paragraph into the text box.
var paragraph = textBox.textBody.addParagraph();
// Adds a text part with the text to the paragraph.
paragraph.addTextPart('Syncfusion');
// Sets the web hyperlink to the text part.
var hyperlink = paragraph.textParts[0].setHyperlink('http://www.syncfusion.com');
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## Add Hyperlink to Picture

The following code example demonstrates how to add an e-mail hyperlink to a picture.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

// pictureBytes is a base64 string of a PNG, JPEG, or GIF image.
let pictureBytes = '/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z';
// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a slide with blank layout to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds the picture to the slide by specifying its size and position.
let picture = slide.shapes.addPicture({
    data: pictureBytes,
    bounds: { x: 0, y: 0, width: 250, height: 250 }
});
// Sets the e-mail hyperlink to the picture.
let hyperlink = picture.setHyperlink('mailto:sales@syncfusion.com');
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// pictureBytes is a base64 string of a PNG, JPEG, or GIF image.
var pictureBytes = '/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z';
// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a slide with blank layout to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds the picture to the slide by specifying its size and position.
var picture = slide.shapes.addPicture({
    data: pictureBytes,
    bounds: { x: 0, y: 0, width: 250, height: 250 }
});
// Sets the e-mail hyperlink to the picture.
var hyperlink = picture.setHyperlink('mailto:sales@syncfusion.com');
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

### Add File Hyperlink to Picture

The following code example demonstrates how to add a file hyperlink to a picture.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

// pictureBytes is a base64 string of a PNG, JPEG, or GIF image.
let pictureBytes = '/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z';
// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a slide with blank layout to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds the picture to the slide by specifying its size and position.
let picture = slide.shapes.addPicture({
    data: pictureBytes,
    bounds: { x: 0, y: 0, width: 250, height: 250 }
});
// documentData is a Uint8Array or Base64 string of the document.
// Sets the document as the hyperlink target.
let hyperlink = picture.setHyperlink(documentData);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// pictureBytes is a base64 string of a PNG, JPEG, or GIF image.
var pictureBytes = '/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z';
// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a slide with blank layout to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds the picture to the slide by specifying its size and position.
var picture = slide.shapes.addPicture({
    data: pictureBytes,
    bounds: { x: 0, y: 0, width: 250, height: 250 }
});
// documentData is a Uint8Array or Base64 string of the document.
// Sets the document as the hyperlink target.
var hyperlink = picture.setHyperlink(documentData);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## Get Hyperlink Details from Text and Shape

### Get Hyperlink from a Shape

The following code example demonstrates how to get the hyperlink details from a shape. The `hyperlink` property is `undefined` when the shape has no hyperlink.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Retrieves the first shape from the slide.
let shape = slide.shapes[0];
// Gets the hyperlink from the shape.
let hyperlink = shape.hyperlink;
// Gets the type of action performed when the hyperlink is clicked.
let action = hyperlink.action;
// Gets the target slide of the hyperlink.
let targetSlide = hyperlink.targetSlide;
// Gets the URL address of the hyperlink.
let url = hyperlink.url;
// Gets the screen tip text of the hyperlink.
let screenTip = hyperlink.screenTip;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Retrieves the first shape from the slide.
var shape = slide.shapes[0];
// Gets the hyperlink from the shape.
var hyperlink = shape.hyperlink;
// Gets the type of action performed when the hyperlink is clicked.
var action = hyperlink.action;
// Gets the target slide of the hyperlink.
var targetSlide = hyperlink.targetSlide;
// Gets the URL address of the hyperlink.
var url = hyperlink.url;
// Gets the screen tip text of the hyperlink.
var screenTip = hyperlink.screenTip;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

### Get Hyperlink from Text

The following code example demonstrates how to get the hyperlink details from a text part.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Retrieves the first shape from the slide.
let shape = slide.shapes[0];
// Retrieves the first paragraph of the shape.
let paragraph = shape.textBody.paragraphs[0];
// Retrieves the first text part of the paragraph.
let textPart = paragraph.textParts[0];
// Gets the hyperlink from the text part.
let hyperlink = textPart.hyperlink;
// Gets the type of action performed when the hyperlink is clicked.
let action = hyperlink.action;
// Gets the target slide of the hyperlink.
let targetSlide = hyperlink.targetSlide;
// Gets the URL address of the hyperlink.
let url = hyperlink.url;
// Gets the screen tip text of the hyperlink.
let screenTip = hyperlink.screenTip;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Retrieves the first shape from the slide.
var shape = slide.shapes[0];
// Retrieves the first paragraph of the shape.
var paragraph = shape.textBody.paragraphs[0];
// Retrieves the first text part of the paragraph.
var textPart = paragraph.textParts[0];
// Gets the hyperlink from the text part.
var hyperlink = textPart.hyperlink;
// Gets the type of action performed when the hyperlink is clicked.
var action = hyperlink.action;
// Gets the target slide of the hyperlink.
var targetSlide = hyperlink.targetSlide;
// Gets the URL address of the hyperlink.
var url = hyperlink.url;
// Gets the screen tip text of the hyperlink.
var screenTip = hyperlink.screenTip;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## Remove a Hyperlink from Text and Shape

### Remove Hyperlink from a Shape

The following code example demonstrates how to remove the hyperlink from a shape.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Retrieves the first shape from the slide.
let shape = slide.shapes[0];
// Removes the hyperlink from the shape.
shape.removeHyperlink();
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Retrieves the first shape from the slide.
var shape = slide.shapes[0];
// Removes the hyperlink from the shape.
shape.removeHyperlink();
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

### Remove Hyperlink from Text

The following code example demonstrates how to remove the hyperlink from a text part.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Retrieves the first shape from the slide.
let shape = slide.shapes[0];
// Retrieves the first paragraph of the shape.
let paragraph = shape.textBody.paragraphs[0];
// Retrieves the first text part of the paragraph.
let textPart = paragraph.textParts[0];
// Removes the hyperlink from the text part.
textPart.removeHyperlink();
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Retrieves the first shape from the slide.
var shape = slide.shapes[0];
// Retrieves the first paragraph of the shape.
var paragraph = shape.textBody.paragraphs[0];
// Retrieves the first text part of the paragraph.
var textPart = paragraph.textParts[0];
// Removes the hyperlink from the text part.
textPart.removeHyperlink();
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## See Also

* [Working with Shapes](./Working-with-shapes)
* [Working with Images](./Working-with-images)
* [Working with Paragraphs](./Working-with-paragraphs)
