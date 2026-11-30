---
layout: post
title: Working with Headers and Footers in JavaScript PowerPoint | Syncfusion
description: Learn how to add, modify, and remove headers and footers in a PowerPoint presentation using the Syncfusion JavaScript PowerPoint Library.
platform: document-processing
control: PowerPoint
documentation: ug
keywords: javascript, powerpoint
---

# Working with Headers and Footers in JavaScript PowerPoint

Headers and footers show repeated content on a slide, such as a footer string, the date and time, or the slide number. Access them through `headersFooters` on a slide, layout slide, master slide, or notes slide. Set `visible` before setting text or a date format. A hidden entry does not keep a later text or format assignment.

Header text exists only on a notes slide. Setting `header` on a slide, layout slide, or master slide throws.

## Add Headers and Footers in PowerPoint

### Add Footer to a Slide in PowerPoint

The following code example adds a footer to a blank slide and places body text in a text box.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';
// Creates an instance of Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Sets the visibility of footer content in the slide.
slide.headersFooters.footer.visible = true;
// Sets the text to be added to the footer.
slide.headersFooters.footer.text = 'Footer content';
// Adds a text box to the slide. Bounds are in points.
let textboxShape = slide.shapes.addTextBox({
    bounds: { x: 0, y: 0, width: 500, height: 500 }
});
// Adds a paragraph to the text body of the text box.
textboxShape.textBody.addParagraph('AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is located in Washington with 290 employees, several regional sales teams are located throughout their market base.');
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Creates an instance of Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Sets the visibility of footer content in the slide.
slide.headersFooters.footer.visible = true;
// Sets the text to be added to the footer.
slide.headersFooters.footer.text = 'Footer content';
// Adds a text box to the slide. Bounds are in points.
var textboxShape = slide.shapes.addTextBox({
    bounds: { x: 0, y: 0, width: 500, height: 500 }
});
// Adds a paragraph to the text body of the text box.
textboxShape.textBody.addParagraph('AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is located in Washington with 290 employees, several regional sales teams are located throughout their market base.');
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

### Add Date and Time in PowerPoint Slide

The following code example shows the date and time on a slide and sets its format. Turning date and time on without a format uses `DateTimeMdyy` (M/d/yyyy).

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, DateTimeFormatType } from '@syncfusion/ej2-pptx';
// Creates an instance of Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Sets the visibility of date and time in the slide.
slide.headersFooters.dateAndTime.visible = true;
// Sets the format of the date and time.
slide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimehmmssAMPM;
// Adds a text box to the slide. Bounds are in points.
let textboxShape = slide.shapes.addTextBox({
    bounds: { x: 0, y: 0, width: 500, height: 500 }
});
// Adds a paragraph to the text body of the text box.
textboxShape.textBody.addParagraph('AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is located in Washington with 290 employees, several regional sales teams are located throughout their market base.');
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Creates an instance of Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Sets the visibility of date and time in the slide.
slide.headersFooters.dateAndTime.visible = true;
// Sets the format of the date and time.
slide.headersFooters.dateAndTime.format = ej.pptx.DateTimeFormatType.DateTimehmmssAMPM;
// Adds a text box to the slide. Bounds are in points.
var textboxShape = slide.shapes.addTextBox({
    bounds: { x: 0, y: 0, width: 500, height: 500 }
});
// Adds a paragraph to the text body of the text box.
textboxShape.textBody.addParagraph('AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is located in Washington with 290 employees, several regional sales teams are located throughout their market base.');
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

### Add Slide Number to PowerPoint Slides

The following code example shows the slide number on a slide. When no text is assigned, the displayed value is the 1-based slide index.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';
// Creates an instance of Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Sets the visibility of the slide number in the slide.
slide.headersFooters.slideNumber.visible = true;
// Adds a text box to the slide. Bounds are in points.
let textboxShape = slide.shapes.addTextBox({
    bounds: { x: 0, y: 0, width: 500, height: 500 }
});
// Adds a paragraph to the text body of the text box.
textboxShape.textBody.addParagraph('AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is located in Washington with 290 employees, several regional sales teams are located throughout their market base.');
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Creates an instance of Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Sets the visibility of the slide number in the slide.
slide.headersFooters.slideNumber.visible = true;
// Adds a text box to the slide. Bounds are in points.
var textboxShape = slide.shapes.addTextBox({
    bounds: { x: 0, y: 0, width: 500, height: 500 }
});
// Adds a paragraph to the text body of the text box.
textboxShape.textBody.addParagraph('AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is located in Washington with 290 employees, several regional sales teams are located throughout their market base.');
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

### Add Footer to Master and Layout Slides

The following code example sets footer and date and time content on the first master slide and on each of its layout slides. `data` is a `Uint8Array` or `ArrayBuffer` of an existing .pptx file.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, DateTimeFormatType } from '@syncfusion/ej2-pptx';
// Loads or opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Accesses the first master slide in the PowerPoint file.
let masterSlide = pptxDoc.masters[0];
// Sets the visibility of footer content in the master slide.
masterSlide.headersFooters.footer.visible = true;
// Sets the text to be added to the footer of the master slide.
masterSlide.headersFooters.footer.text = 'Master Slide Footer';
// Sets the visibility of date and time in the master slide.
masterSlide.headersFooters.dateAndTime.visible = true;
// Sets the format of the date and time in the master slide.
masterSlide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimehmmssAMPM;
// Iterates each layout slide in the master slide.
for (let layoutSlide of masterSlide.layouts) {
    // Sets the visibility of footer content in the layout slide.
    layoutSlide.headersFooters.footer.visible = true;
    // Sets the text to be added to the footer of the layout slide.
    layoutSlide.headersFooters.footer.text = 'Layout slide Footer';
    // Sets the visibility of date and time in the layout slide.
    layoutSlide.headersFooters.dateAndTime.visible = true;
    // Sets the format of the date and time in the layout slide.
    layoutSlide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimeMMddyyhmmAMPM;
}
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Loads or opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Accesses the first master slide in the PowerPoint file.
var masterSlide = pptxDoc.masters[0];
// Sets the visibility of footer content in the master slide.
masterSlide.headersFooters.footer.visible = true;
// Sets the text to be added to the footer of the master slide.
masterSlide.headersFooters.footer.text = 'Master Slide Footer';
// Sets the visibility of date and time in the master slide.
masterSlide.headersFooters.dateAndTime.visible = true;
// Sets the format of the date and time in the master slide.
masterSlide.headersFooters.dateAndTime.format = ej.pptx.DateTimeFormatType.DateTimehmmssAMPM;
// Iterates each layout slide in the master slide.
for (var i = 0; i < masterSlide.layouts.length; i++) {
    var layoutSlide = masterSlide.layouts[i];
    // Sets the visibility of footer content in the layout slide.
    layoutSlide.headersFooters.footer.visible = true;
    // Sets the text to be added to the footer of the layout slide.
    layoutSlide.headersFooters.footer.text = 'Layout slide Footer';
    // Sets the visibility of date and time in the layout slide.
    layoutSlide.headersFooters.dateAndTime.visible = true;
    // Sets the format of the date and time in the layout slide.
    layoutSlide.headersFooters.dateAndTime.format = ej.pptx.DateTimeFormatType.DateTimeMMddyyhmmAMPM;
}
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

### Add Headers and Footers into Notes Slide

The following code example adds a header, date and time, and footer to a notes slide. `addNotesSlide()` returns the existing notes slide when one is already present.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, DateTimeFormatType } from '@syncfusion/ej2-pptx';
// Creates an instance of Presentation.
let pptxDoc = Presentation.create();
// Adds a new slide with the blank slide layout type.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a notes slide in the specified slide.
let notesSlide = slide.addNotesSlide();
// Sets the visibility of the header in the notes slide.
notesSlide.headersFooters.header.visible = true;
// Sets the text to be added to the header of the notes slide.
notesSlide.headersFooters.header.text = 'Header is added to Notes slide';
// Sets the visibility of date and time in the notes slide.
notesSlide.headersFooters.dateAndTime.visible = true;
// Sets the format of the date and time in the notes slide.
notesSlide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimeMMMyy;
// Sets the visibility of footer content in the notes slide.
notesSlide.headersFooters.footer.visible = true;
// Sets the text to be added to the footer of the notes slide.
notesSlide.headersFooters.footer.text = 'Notes slide Footer';
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Creates an instance of Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a new slide with the blank slide layout type.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a notes slide in the specified slide.
var notesSlide = slide.addNotesSlide();
// Sets the visibility of the header in the notes slide.
notesSlide.headersFooters.header.visible = true;
// Sets the text to be added to the header of the notes slide.
notesSlide.headersFooters.header.text = 'Header is added to Notes slide';
// Sets the visibility of date and time in the notes slide.
notesSlide.headersFooters.dateAndTime.visible = true;
// Sets the format of the date and time in the notes slide.
notesSlide.headersFooters.dateAndTime.format = ej.pptx.DateTimeFormatType.DateTimeMMMyy;
// Sets the visibility of footer content in the notes slide.
notesSlide.headersFooters.footer.visible = true;
// Sets the text to be added to the footer of the notes slide.
notesSlide.headersFooters.footer.text = 'Notes slide Footer';
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

## Modify Headers and Footers in PowerPoint

### Edit Footer Text of an Existing Slide

The following code example opens a presentation and replaces the footer text of the first slide. `data` is a `Uint8Array` or `ArrayBuffer` of an existing .pptx file. The footer must already be visible, or the text assignment is ignored.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';
// Loads or opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Gets the first slide from the PowerPoint presentation.
let slide = pptxDoc.slides[0];
// Modifies the footer text.
slide.headersFooters.footer.text = 'Footer content modified';
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Loads or opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Gets the first slide from the PowerPoint presentation.
var slide = pptxDoc.slides[0];
// Modifies the footer text.
slide.headersFooters.footer.text = 'Footer content modified';
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

### Edit Header Text of an Existing Notes Slide

The following code example opens a presentation and replaces the header text of the first slide's notes. `data` is a `Uint8Array` or `ArrayBuffer` of an existing .pptx file. `addNotesSlide()` returns the existing notes slide.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';
// Opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Gets the notes slide from the presentation.
let notesSlide = pptxDoc.slides[0].addNotesSlide();
// Modifies the existing content of the header.
notesSlide.headersFooters.header.text = 'Header content is modified';
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Gets the notes slide from the presentation.
var notesSlide = pptxDoc.slides[0].addNotesSlide();
// Modifies the existing content of the header.
notesSlide.headersFooters.header.text = 'Header content is modified';
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

### Modify Date and Time Format of an Existing Slide

The following code example changes the date and time format of the first slide. `data` is a `Uint8Array` or `ArrayBuffer` of an existing .pptx file. Date and time must already be visible, or the format assignment is ignored.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, DateTimeFormatType } from '@syncfusion/ej2-pptx';
// Loads or opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Gets the first slide from the PowerPoint presentation.
let slide = pptxDoc.slides[0];
// Modifies the date and time format.
slide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimeddddMMMMddyyyy;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Loads or opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Gets the first slide from the PowerPoint presentation.
var slide = pptxDoc.slides[0];
// Modifies the date and time format.
slide.headersFooters.dateAndTime.format = ej.pptx.DateTimeFormatType.DateTimeddddMMMMddyyyy;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

### Modify Font of the Footer Text

The following code example finds the footer placeholder on the first slide and changes its font name and size. `data` is a `Uint8Array` or `ArrayBuffer` of an existing .pptx file. A footer placeholder type is `ftr`.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';
// Loads or opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Gets the first slide from the PowerPoint presentation.
let slide = pptxDoc.slides[0];
// Iterates each shape in the slide.
for (let shape of slide.shapes) {
    // Checks whether the shape is a footer placeholder.
    if (shape.placeholder !== undefined && shape.placeholder.type === 'ftr') {
        // Changes the font name for the footer content.
        shape.textBody.paragraphs[0].font.fontName = 'Verdana';
        // Changes the font size for the footer content.
        shape.textBody.paragraphs[0].font.fontSize = 18;
    }
}
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Loads or opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Gets the first slide from the PowerPoint presentation.
var slide = pptxDoc.slides[0];
// Iterates each shape in the slide.
for (var i = 0; i < slide.shapes.length; i++) {
    var shape = slide.shapes[i];
    // Checks whether the shape is a footer placeholder.
    if (shape.placeholder !== undefined && shape.placeholder.type === 'ftr') {
        // Changes the font name for the footer content.
        shape.textBody.paragraphs[0].font.fontName = 'Verdana';
        // Changes the font size for the footer content.
        shape.textBody.paragraphs[0].font.fontSize = 18;
    }
}
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

## Remove Headers and Footers from Title Slides

The following code example hides the date and time, footer, and slide number on slides whose layout type is Title. `data` is a `Uint8Array` or `ArrayBuffer` of an existing .pptx file. Layout type is the `type` string on the layout slide (`title` for a title layout).

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';
// Loads or opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Iterates each slide in the presentation.
for (let slide of pptxDoc.slides) {
    // Checks whether the layout type of the layout slide is Title.
    if (slide.layout.type === SlideLayoutType.Title) {
        // Sets the visibility of date and time in the title slide.
        slide.headersFooters.dateAndTime.visible = false;
        // Sets the visibility of the footer in the title slide.
        slide.headersFooters.footer.visible = false;
        // Sets the visibility of the slide number in the title slide.
        slide.headersFooters.slideNumber.visible = false;
    }
}
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Loads or opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Iterates each slide in the presentation.
for (var i = 0; i < pptxDoc.slides.length; i++) {
    var slide = pptxDoc.slides[i];
    // Checks whether the layout type of the layout slide is Title.
    if (slide.layout.type === ej.pptx.SlideLayoutType.Title) {
        // Sets the visibility of date and time in the title slide.
        slide.headersFooters.dateAndTime.visible = false;
        // Sets the visibility of the footer in the title slide.
        slide.headersFooters.footer.visible = false;
        // Sets the visibility of the slide number in the title slide.
        slide.headersFooters.slideNumber.visible = false;
    }
}
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}
