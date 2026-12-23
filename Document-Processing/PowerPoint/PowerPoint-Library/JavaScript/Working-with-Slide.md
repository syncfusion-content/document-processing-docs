---
layout: post
title: Working with Slides in JavaScript PowerPoint | Syncfusion
description: Learn how to add, remove, and access slides in a PowerPoint presentation using the Syncfusion JavaScript PowerPoint Library.
platform: document-processing
control: PowerPoint
documentation: ug
keywords: javascript, powerpoint
---

# Working with Slides in JavaScript PowerPoint

## Adding a slide to a PowerPoint presentation

In a PowerPoint presentation, a slide is a container for elements such as shapes, images, charts, and text boxes. The slides may inherit the formatting and layout properties from their 'Master' and 'Layout' slides.

The following code example demonstrates how to add a blank slide to the Presentation. By default, the `slides.add()` overload adds a slide using the default layout of the master.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// Creates a Presentation instance.
let pptxDoc = Presentation.create();
// Adds a slide to the PowerPoint presentation.
let slide = pptxDoc.slides.add();
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Creates a Presentation instance.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a slide to the PowerPoint presentation.
var slide = pptxDoc.slides.add();
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

## Create a slide with predefined LayoutSlide

The [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) supports the following predefined slide layout types to create a slide as equivalent to Microsoft PowerPoint:

* Blank
* Comparison
* Content with caption
* Picture with caption
* Section header
* Title
* Title and content
* Title and vertical text
* Title only
* Two content
* Vertical title and text

The following example demonstrates how to access a slide from the predefined blank slide layout type.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

// Create a new instance of PowerPoint Presentation file.
let pptxDoc = Presentation.create();
// Add a slide of title layout type.
let slide1 = pptxDoc.slides.add({ layout: SlideLayoutType.Title });
// Save the PowerPoint file.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new instance of PowerPoint Presentation file.
var pptxDoc = ej.pptx.Presentation.create();
// Add a slide of title layout type.
var slide1 = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Title });
// Save the PowerPoint file.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

## Cloning a slide

The [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) provides the ability to create a detached copy of a slide using the `clone` method. The following code example demonstrates how to clone a slide, add a text box to the cloned slide, and add the cloned slide to the presentation.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Open the template presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the slide instance.
let slide = pptxDoc.slides[0];
// Creates a cloned copy of the slide.
let slideClone = slide.clone();
// Adds a new text box to the cloned slide. Bounds are in points.
let textboxShape = slideClone.shapes.addTextBox({
    bounds: { x: 0, y: 0, width: 250, height: 250 }
});
// Adds a paragraph with text content to the shape.
textboxShape.textBody.addParagraph('Hello Presentation');
// Adds the cloned slide to the Presentation.
pptxDoc.slides.add(slideClone);
// Save the PowerPoint file.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// data is a Uint8Array or Base64 string of an existing .pptx file.
// Open the template presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the slide instance.
var slide = pptxDoc.slides[0];
// Creates a cloned copy of the slide.
var slideClone = slide.clone();
// Adds a new text box to the cloned slide. Bounds are in points.
var textboxShape = slideClone.shapes.addTextBox({
    bounds: { x: 0, y: 0, width: 250, height: 250 }
});
// Adds a paragraph with text content to the shape.
textboxShape.textBody.addParagraph('Hello Presentation');
// Adds the cloned slide to the Presentation.
pptxDoc.slides.add(slideClone);
// Save the PowerPoint file.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

N> The cloned slide is detached. It does not belong to any presentation until it is passed to `slides.add`.

## Merging slides

The `slides.add` method also accepts a cloned slide from another presentation. The following code example demonstrates how to merge the first slide of a source presentation into a destination presentation.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// sourceData and destinationData are Uint8Array or Base64 string of existing .pptx files.
// Opens the source Presentation.
let sourcePresentation = await Presentation.open(sourceData);
// Opens the destination Presentation.
let destinationPresentation = await Presentation.open(destinationData);
// Clones the first slide of the source Presentation.
let clonedSlide = sourcePresentation.slides[0].clone();
// Merges the cloned slide into the destination Presentation.
destinationPresentation.slides.add(clonedSlide);
// Saves the destination Presentation.
await destinationPresentation.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// sourceData and destinationData are Uint8Array or Base64 string of existing .pptx files.
// Opens the source Presentation.
var sourcePresentation = await ej.pptx.Presentation.open(sourceData);
// Opens the destination Presentation.
var destinationPresentation = await ej.pptx.Presentation.open(destinationData);
// Clones the first slide of the source Presentation.
var clonedSlide = sourcePresentation.slides[0].clone();
// Merges the cloned slide into the destination Presentation.
destinationPresentation.slides.add(clonedSlide);
// Saves the destination Presentation.
await destinationPresentation.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

N> The destination presentation assigns a new slide id and part name to the merged slide. The library has no paste option, so the destination formatting and source formatting choices are not available.

## Removing a slide

The [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) provides the ability to delete a slide by its instance or by its index position in the slide collection. The following code demonstrates how to delete a slide from a presentation.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// Create a new PowerPoint presentation.
let pptxDoc = Presentation.create();
// Add a few slides.
pptxDoc.slides.add();
pptxDoc.slides.add();
pptxDoc.slides.add();
// Retrieve the slide instance to remove.
let slide = pptxDoc.slides[0];
// Remove the specified slide from the Presentation.
pptxDoc.slides.remove(slide);
// Remove the slide from the specified index.
pptxDoc.slides.removeAt(1);
// Save the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new PowerPoint presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Add a few slides.
pptxDoc.slides.add();
pptxDoc.slides.add();
pptxDoc.slides.add();
// Retrieve the slide instance to remove.
var slide = pptxDoc.slides[0];
// Remove the specified slide from the Presentation.
pptxDoc.slides.remove(slide);
// Remove the slide from the specified index.
pptxDoc.slides.removeAt(1);
// Save the Presentation to the file system.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}
