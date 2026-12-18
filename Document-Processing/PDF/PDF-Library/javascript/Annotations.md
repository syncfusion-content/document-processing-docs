---
title: PDF Annotations in JavaScript PDF | Syncfusion
canonical_url: https://www.syncfusion.com/document-sdk/javascript-pdf-library
description: Create, modify, and remove interactive annotations in PDF documents using Syncfusion JavaScript PDF Library.
platform: document-processing
control: PDF
documentation: UG
---
# PDF Annotations in JavaScript PDF

The [JavaScript PDF Library](https://www.syncfusion.com/document-sdk/javascript-pdf-library) provides support for interactive annotations. You can add, delete and modify the annotation from the PDF documents.

For first-time setup, refer to the [Getting Started with JavaScript PDF Library](https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/create-pdf-document-javascript) guide.

## Adding annotations to a PDF document

This example demonstrates how to add annotations to a PDF document using the [PdfPopupAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfpopupannotation) class. Adding annotations allows users to include comments, highlights, shapes, and other interactive elements within a PDF, enhancing collaboration and document review.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import {PdfDocument, PdfPage, PdfPopupAnnotation, PdfPopupIcon} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new popup annotation
let annotation: PdfPopupAnnotation = new PdfPopupAnnotation('Review this paragraph',
{x: 10, y: 40, width: 30, height: 30},
{
  author: 'Reviewer',
  subject: 'General',
  color: { r: 255, g: 255, b: 0 },
  icon: PdfPopupIcon.comment,
  open: true
}
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Close the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new popup annotation
var annotation = new ej.pdf.PdfPopupAnnotation('Review this paragraph',{x:10,y:40,width:30,height:30},{
  author:'Reviewer',
  subject:'General',
  color:{r:255,g:255,b:0},
  icon:ej.pdf.PdfPopupIcon.comment,
  open:true
});
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Close the document
document.destroy();

{% endhighlight %}
{% endtabs %}

## Supported annotation types

### File Link Annotation

This example demonstrates how to add a file link annotation to a PDF page using the [PdfFileLinkAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdffilelinkannotation) class. A file link annotation allows linking to an external file from within a PDF document, enabling users to access related resources directly.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfFileLinkAnnotation} from '@syncfusion/ej2-pdf';

// Creates a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Creates a file link annotation
let fileLink: PdfFileLinkAnnotation = new PdfFileLinkAnnotation(
    { x: 100, y: 150, width: 120, height: 18 },
    'logo.png',
    {
        text: 'Open attachment',
        author: 'Syncfusion',
        subject: 'File Link Annotation',
        color: { r: 0, g: 0, b: 255 },
        action: "app.alert('Launching file')"
    });
// Adds annotation to the page
page.annotations.add(fileLink);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Creates a file link annotation
var fileLink = new ej.pdf.PdfFileLinkAnnotation({x:100,y:150,width:120,height:18},'logo.png',{
text:'Open attachment',
author:'Syncfusion',
subject:'File Link Annotation',
color:{r:0,g:0,b:255},
action:"app.alert('Launching file')"
});
// Adds annotation to the page
page.annotations.add(fileLink);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

> The `action` property is an Acrobat JavaScript expression evaluated by the PDF viewer (for example, Adobe Reader or Acrobat), not by the Syncfusion library itself.

### Free Text Annotation

This example demonstrates how to add a free text annotation to a PDF page using the [PdfFreeTextAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdffreetextannotation) class. A free text annotation allows placing text directly on a PDF page, enabling users to add comments or notes that remain visible without requiring interaction.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfFreeTextAnnotation, PdfTextAlignment, PdfAnnotationIntent, PdfAnnotationBorder, PdfBorderStyle, PdfLineEndingStyle, PdfFontFamily, PdfFontStyle} from '@syncfusion/ej2-pdf';

// Creates a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create new free text annotation
let freeText: PdfFreeTextAnnotation = new PdfFreeTextAnnotation({ x: 250, y: 260, width: 180, height: 80 },
    {
        text: 'Free Text with Callout',
        annotationIntent: PdfAnnotationIntent.freeTextCallout,
        calloutLines: [{ x: 200, y: 320 }, { x: 260, y: 300 }, { x: 260, y: 260 }],
        lineEndingStyle: PdfLineEndingStyle.openArrow,
        font: document.embedFont(PdfFontFamily.helvetica, 10, PdfFontStyle.regular),
        textMarkUpColor: { r: 40, g: 40, b: 40 },
        innerColor: { r: 240, g: 248, b: 255 },
        borderColor: { r: 0, g: 0, b: 0 },
        textAlignment: PdfTextAlignment.left,
        opacity: 1,
        border: new PdfAnnotationBorder({ width: 1, hRadius: 0, vRadius: 0, style: PdfBorderStyle.solid })
    });
// Adds annotation to the page
page.annotations.add(freeText);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create new free text annotation
var freeText = new ej.pdf.PdfFreeTextAnnotation({x:250,y:260,width:180,height:80},{
text:'Free Text with Callout',
annotationIntent:ej.pdf.PdfAnnotationIntent.freeTextCallout,
calloutLines:[{x:200,y:320},{x:260,y:300},{x:260,y:260}],
lineEndingStyle:ej.pdf.PdfLineEndingStyle.openArrow,
font:document.embedFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.regular),
textMarkUpColor:{r:40,g:40,b:40},
innerColor:{r:240,g:248,b:255},
borderColor:{r:0,g:0,b:0},
textAlignment:ej.pdf.PdfTextAlignment.left,
opacity:1,
border:new ej.pdf.PdfAnnotationBorder({width:1,hRadius:0,vRadius:0,style:ej.pdf.PdfBorderStyle.solid})
});
// Adds annotation to the page
page.annotations.add(freeText);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Line Annotation

This example demonstrates how to add a line annotation to a PDF page using the [PdfLineAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdflineannotation) class. A line annotation allows drawing straight lines between two points on a PDF page, often used to highlight connections or indicate measurements.

The line endings are configured through the [PdfAnnotationLineEndingStyle](https://ej2.syncfusion.com/documentation/api/pdf/pdfannotationlineendingstyle) class.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfLineAnnotation, PdfAnnotationLineEndingStyle, PdfLineEndingStyle, PdfAnnotationCaption, PdfLineCaptionType} from '@syncfusion/ej2-pdf';

// Creates a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Creates a new line annotation.
let lineAnnotation: PdfLineAnnotation = new PdfLineAnnotation({ x: 80, y: 420 }, { x: 150, y: 420 }, {
    text: 'Line Annotation',
    author: 'Syncfusion',
    color: { r: 255, g: 0, b: 0 },
    innerColor: { r: 255, g: 255, b: 0 },
    lineEndingStyle: new PdfAnnotationLineEndingStyle({ begin: PdfLineEndingStyle.circle, end: PdfLineEndingStyle.diamond }),
    opacity: 0.5
});
// Assigns the leader line
lineAnnotation.leaderExt = 0;
lineAnnotation.leaderLine = 0;
// Assigns the line caption type
lineAnnotation.caption = new PdfAnnotationCaption({ cap: true, type: PdfLineCaptionType.inline });
// Adds annotation to the page
page.annotations.add(lineAnnotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Creates a new line annotation.
var lineAnnotation = new ej.pdf.PdfLineAnnotation({x:80,y:420},{x:150,y:420},{
text:'Line Annotation',
author:'Syncfusion',
color:{r:255,g:0,b:0},
innerColor:{r:255,g:255,b:0},
lineEndingStyle:new ej.pdf.PdfAnnotationLineEndingStyle({begin:ej.pdf.PdfLineEndingStyle.circle,end:ej.pdf.PdfLineEndingStyle.diamond}),
opacity:0.5
});
// Assigns the leader line
lineAnnotation.leaderExt = 0;
lineAnnotation.leaderLine = 0;
// Assigns the line caption type
lineAnnotation.caption = new ej.pdf.PdfAnnotationCaption({cap:true,type:ej.pdf.PdfLineCaptionType.inline});
// Adds annotation to the page
page.annotations.add(lineAnnotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Rubber stamp Annotation

This example demonstrates how to add a rubber stamp annotation to a PDF page using the [PdfRubberStampAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfrubberstampannotation) class. A rubber stamp annotation allows applying predefined or custom stamp to visually indicate the status or purpose of a document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRubberStampAnnotation, PdfRubberStampAnnotationIcon} from '@syncfusion/ej2-pdf';

// Creates a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Creates a new rubber stamp annotation
let stamp: PdfRubberStampAnnotation = new PdfRubberStampAnnotation({ x: 40, y: 60, width: 80, height: 20 },
    {
        icon: PdfRubberStampAnnotationIcon.draft,
        text: 'Text Properties Rubber Stamp Annotation'
    });
// Adds annotation to the page
page.annotations.add(stamp);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Creates a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Creates a new rubber stamp annotation
var stamp = new ej.pdf.PdfRubberStampAnnotation({x:40,y:60,width:80,height:20},{
  icon:ej.pdf.PdfRubberStampAnnotationIcon.draft,
  text:'Text Properties Rubber Stamp Annotation'
});
// Adds annotation to the page
page.annotations.add(stamp);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Ink Annotation

This example demonstrates how to add an ink annotation to a PDF page using the [PdfInkAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfinkannotation) class. An ink annotation allows drawing freehand marks or sketches directly on a PDF page. The `pointsCollection` option defines the actual multi-stroke ink paths; the `points` argument passed to the constructor represents the bounding geometry that encloses those paths.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfInkAnnotation} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Add a new page to the PDF
let page: PdfPage = document.addPage();
// Create an ink annotation
let annotation: PdfInkAnnotation = new PdfInkAnnotation(
    { x: 50, y: 100, width: 200, height: 150 },
    [
        { x: 60, y: 120 },
        { x: 120, y: 180 },
        { x: 200, y: 160 }
    ],
    {
        text: 'Ink',
        author: 'Syncfusion',
        subject: 'Ink Annotation',
        color: { r: 0, g: 0, b: 255 },
        thickness: 2,
        opacity: 0.8,
        pointsCollection: [
            [
                { x: 60, y: 120 },
                { x: 90, y: 130 },
                { x: 110, y: 140 }
            ],
            [
                { x: 120, y: 180 },
                { x: 150, y: 175 }
            ]
        ]
    }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Add a new page to the PDF
var page = document.addPage();
// Create an ink annotation
var annotation = new ej.pdf.PdfInkAnnotation(
  {x:50,y:100,width:200,height:150},
  [{x:60,y:120},{x:120,y:180},{x:200,y:160}],
  {
    text:'Ink',
    author:'Syncfusion',
    subject:'Ink Annotation',
    color:{r:0,g:0,b:255},
    thickness:2,
    opacity:0.8,
    pointsCollection:[
      [{x:60,y:120},{x:90,y:130},{x:110,y:140}],
      [{x:120,y:180},{x:150,y:175}]
    ]
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Pop-up Annotation

This example demonstrates how to add a popup annotation to a PDF document using the [PdfPopupAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfpopupannotation) class. A popup annotation displays a textual note anchored to a position on the page.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfPopupAnnotation, PdfPopupIcon, PdfAnnotationState, PdfAnnotationStateModel} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new popup annotation
let annotation: PdfPopupAnnotation = new PdfPopupAnnotation('Review this paragraph',
{x: 10, y: 40, width: 30, height: 30},
{
  author: 'Reviewer',
  subject: 'General',
  color: { r: 255, g: 255, b: 0 },
  icon: PdfPopupIcon.comment,
  open: true,
  state: PdfAnnotationState.accepted,
  stateModel: PdfAnnotationStateModel.review
}
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new popup annotation
var annotation = new ej.pdf.PdfPopupAnnotation('Review this paragraph',{x:10,y:40,width:30,height:30},{
  author:'Reviewer',
  subject:'General',
  color:{r:255,g:255,b:0},
  icon:ej.pdf.PdfPopupIcon.comment,
  open:true,
  state:ej.pdf.PdfAnnotationState.accepted,
  stateModel:ej.pdf.PdfAnnotationStateModel.review
});
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### File Attachment Annotation

This example demonstrates how to add a file attachment annotation to a PDF page using the [PdfAttachmentAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfattachmentannotation) class. A file attachment annotation allows embedding external files within a PDF document, enabling users to include supporting documents or resources for easy access.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfAttachmentAnnotation, PdfAttachment, PdfAttachmentIcon, PdfAnnotationBorder, PdfBorderStyle} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new attachment annotation
let annotation: PdfAttachmentAnnotation = new PdfAttachmentAnnotation(
      { x: 300, y: 200, width: 30, height: 30 },
      new PdfAttachment(imageData, 'Nature.jpg'),
       { text: 'Attachment', icon: PdfAttachmentIcon.pushPin, color: { r: 255, g: 0, b: 0 }, opacity: 1,
        border: new PdfAnnotationBorder({ width: 1, hRadius: 0, vRadius: 0, style: PdfBorderStyle.solid })}
    );
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new attachment annotation
var annotation = new ej.pdf.PdfAttachmentAnnotation(
  {x:300,y:200,width:30,height:30},
  new ej.pdf.PdfAttachment(imageData, 'Nature.jpg'),
  {
    text:'Attachment',
    icon:ej.pdf.PdfAttachmentIcon.pushPin,
    color:{r:255,g:0,b:0},
    opacity:1,
    border:new ej.pdf.PdfAnnotationBorder({width:1,hRadius:0,vRadius:0,style:ej.pdf.PdfBorderStyle.solid})
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### URI Annotation

This example demonstrates how to add a URI annotation to a PDF page using the [PdfUriAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfuriannotation) class. A URI annotation allows linking to a web address or online resource from within a PDF document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfUriAnnotation} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new URI annotation
let annotation: PdfUriAnnotation = new PdfUriAnnotation({ x: 100, y: 150, width: 200, height: 100 }, 'http://www.google.com');
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new URI annotation
var annotation = new ej.pdf.PdfUriAnnotation({x:100,y:150,width:200,height:100},'http://www.google.com');
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Document Link Annotation

This example demonstrates how to add a document link annotation to a PDF page using the [PdfDocumentLinkAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfdocumentlinkannotation) class. A document link annotation allows creating clickable links that navigate to a specific page or location within the same PDF document.

`PdfDestination` is constructed with a `PdfPage`, a position (`{ x, y }`), and a [PdfDestinationMode](https://ej2.syncfusion.com/documentation/api/pdf/pdfdestinationmode) enum value such as `fitToPage`, `fitToR`, `fitToH`, or `location`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfDocumentLinkAnnotation, PdfDestination, PdfAnnotationBorder, PdfDestinationMode, PdfBorderStyle} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create new document link annotation
let annotation: PdfDocumentLinkAnnotation = new PdfDocumentLinkAnnotation(
      { x: 80, y: 100, width: 120, height: 18 },
      new PdfDestination(page, { x: 0, y: 0 }, {mode: PdfDestinationMode.fitToPage}),
      {
        color: { r: 0, g: 128, b: 0 }, opacity: 1,
        border: new PdfAnnotationBorder({ width: 1, hRadius: 0, vRadius: 0, style: PdfBorderStyle.solid })
      });
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create new document link annotation
var annotation = new ej.pdf.PdfDocumentLinkAnnotation(
  {x:80,y:100,width:120,height:18},
  new ej.pdf.PdfDestination(page, {x:0, y:0}, {mode:ej.pdf.PdfDestinationMode.fitToPage}),
  {color:{r:0,g:128,b:0},opacity:1,border:new ej.pdf.PdfAnnotationBorder({width:1,hRadius:0,vRadius:0,style:ej.pdf.PdfBorderStyle.solid})}
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Redaction Annotation

This example demonstrates how to add a redaction annotation to a PDF page using the [PdfRedactionAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfredactionannotation) class. A redaction annotation allows marking areas of a PDF for permanent removal of sensitive content, ensuring confidentiality and compliance with privacy requirements.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRedactionAnnotation, PdfFontFamily, PdfFontStyle } from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new redaction annotation
let annotation: PdfRedactionAnnotation = new PdfRedactionAnnotation({ x: 100, y: 100, width: 100, height: 100 },
        {
          borderColor: { r: 255, g: 0, b: 0 },
          repeatText: true,
          overlayText: 'Sample Overlay',
          font: document.embedFont(PdfFontFamily.helvetica, 10, PdfFontStyle.regular),
          textColor: { r: 0, g: 0, b: 0 }
        });
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new redaction annotation
var annotation = new ej.pdf.PdfRedactionAnnotation(
  { x: 100, y: 100, width: 100, height: 100 },
  {
    borderColor: { r: 255, g: 0, b: 0 },
    repeatText: true,
    overlayText: 'Sample Overlay',
    font: document.embedFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.regular),
    textColor: { r: 0, g: 0, b: 0 }
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Watermark Annotation

This example demonstrates how to add a watermark annotation to a PDF page using the [PdfWatermarkAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfwatermarkannotation) class. A watermark annotation allows overlaying text or images on a PDF page, typically used for branding, confidentiality notices, or document status indicators.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfWatermarkAnnotation} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new water mark annotation
let annotation: PdfWatermarkAnnotation = new PdfWatermarkAnnotation('Water Mark', { x: 50, y: 100, width: 100, height: 50 });
// Set the color of the annotation
annotation.color = { r: 0, g: 0, b: 0 };
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new watermark annotation
var annotation = new ej.pdf.PdfWatermarkAnnotation('Water Mark', { x: 50, y: 100, width: 100, height: 50 });
// Set the color of the annotation
annotation.color = { r: 0, g: 0, b: 0 };
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Text Markup Annotation

This example demonstrates how to add a text markup annotation to a PDF page using the [PdfTextMarkupAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdftextmarkupannotation) class. A text markup annotation allows highlighting, underlining, or striking out text within a PDF document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfTextMarkupAnnotation, PdfTextMarkupAnnotationType, PdfAnnotationBorder, PdfBorderStyle} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new text markup annotation
let annotation: PdfTextMarkupAnnotation = new PdfTextMarkupAnnotation('Water Mark', {x: 0, y: 0, width: 0, height: 0}, {
       boundsCollection: [{ x: 50, y: 200, width: 120, height: 14}, { x: 50, y: 215, width: 90, height: 14}],
       textMarkupType: PdfTextMarkupAnnotationType.underline, author: 'Syncfusion', subject: 'Annotation',
       textMarkUpColor: { r: 0, g: 128, b: 255}, innerColor: { r: 0, g: 0, b: 255}, opacity: 0.5,
       border: new PdfAnnotationBorder({ width: 1, hRadius: 0, vRadius: 0, style: PdfBorderStyle.solid })
     });
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new text markup annotation
var annotation = new ej.pdf.PdfTextMarkupAnnotation(
  'Water Mark',
  { x: 0, y: 0, width: 0, height: 0 },
  {
    boundsCollection: [
      { x: 50, y: 200, width: 120, height: 14 },
      { x: 50, y: 215, width: 90, height: 14 }
    ],
    textMarkupType: ej.pdf.PdfTextMarkupAnnotationType.underline,
    author: 'Syncfusion',
    subject: 'Annotation',
    textMarkUpColor: { r: 0, g: 128, b: 255 },
    innerColor: { r: 0, g: 0, b: 255 },
    opacity: 0.5,
    border: new ej.pdf.PdfAnnotationBorder({
      width: 1,
      hRadius: 0,
      vRadius: 0,
      style: ej.pdf.PdfBorderStyle.solid
    })
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Rectangle Annotation

This example demonstrates how to add a rectangle annotation to a PDF page using the [PdfRectangleAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfrectangleannotation) class. A rectangle annotation allows drawing rectangular shapes on a PDF document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfAnnotationBorder, PdfBorderStyle} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new rectangle annotation with bounds
let annotation: PdfRectangleAnnotation = new PdfRectangleAnnotation({ x: 50, y: 80, width: 200, height: 100 }, {
       text: 'Rect', author: 'Syncfusion', subject: 'Rectangle Annotation',
       color: { r: 255, g: 0, b: 0 },
       innerColor: { r: 255, g: 240, b: 240 },
       opacity: 0.6,
       border: new PdfAnnotationBorder({ width: 1, hRadius: 0, vRadius: 0, style: PdfBorderStyle.solid })
    });
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new rectangle annotation with bounds
var annotation = new ej.pdf.PdfRectangleAnnotation(
  { x: 50, y: 80, width: 200, height: 100 },
  {
    text: 'Rect',
    author: 'Syncfusion',
    subject: 'Rectangle Annotation',
    color: { r: 255, g: 0, b: 0 },
    innerColor: { r: 255, g: 240, b: 240 },
    opacity: 0.6,
    border: new ej.pdf.PdfAnnotationBorder({
      width: 1,
      hRadius: 0,
      vRadius: 0,
      style: ej.pdf.PdfBorderStyle.solid
    })
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Polygon Annotation

This example demonstrates how to add a polygon annotation to a PDF page using the [PdfPolygonAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfpolygonannotation) class. A polygon annotation allows drawing multi-sided shapes on a PDF document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfPolygonAnnotation, PdfAnnotationBorder, PdfBorderStyle } from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new polygon annotation with bounds
let annotation: PdfPolygonAnnotation = new PdfPolygonAnnotation(
       [{ x: 100, y: 300 }, { x: 150, y: 200 }, { x: 300, y: 200 }, { x: 350, y: 300 }, { x: 300, y: 400 }, { x: 150, y: 400 }],
       {
         text: 'Polygon', author: 'Syncfusion', subject: 'Polygon Annotation',
         color: { r: 0, g: 128, b: 255 },
         innerColor: { r: 220, g: 240, b: 255 },
         opacity: 0.7,
         border: new PdfAnnotationBorder({ width: 2, hRadius: 0, vRadius: 0, style: PdfBorderStyle.solid })
       });
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new polygon annotation with bounds
var annotation = new ej.pdf.PdfPolygonAnnotation(
  [
    { x: 100, y: 300 },
    { x: 150, y: 200 },
    { x: 300, y: 200 },
    { x: 350, y: 300 },
    { x: 300, y: 400 },
    { x: 150, y: 400 }
  ],
  {
    text: 'Polygon',
    author: 'Syncfusion',
    subject: 'Polygon Annotation',
    color: { r: 0, g: 128, b: 255 },
    innerColor: { r: 220, g: 240, b: 255 },
    opacity: 0.7,
    border: new ej.pdf.PdfAnnotationBorder({
      width: 2,
      hRadius: 0,
      vRadius: 0,
      style: ej.pdf.PdfBorderStyle.solid
    })
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Circle Annotation

This example demonstrates how to add a circle annotation to a PDF page using the [PdfCircleAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfcircleannotation) class. A circle annotation allows drawing circular or oval shapes on a PDF document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfCircleAnnotation, PdfAnnotationBorder, PdfBorderStyle, PdfMeasurementUnit, PdfCircleMeasurementType} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new circle annotation with circle bounds
let annotation: PdfCircleAnnotation = new PdfCircleAnnotation({ x: 50, y: 100, width: 120, height: 120 }, {
       text: 'Diameter',
       author: 'Syncfusion',
       color: { r: 255, g: 0, b: 0 },
       innerColor: { r: 255, g: 255, b: 200 },
       opacity: 0.9,
       border: new PdfAnnotationBorder({ width: 2, hRadius: 0, vRadius: 0, style: PdfBorderStyle.dashed, dash: [3, 2] }),
       measure: { unit: PdfMeasurementUnit.centimeter, type: PdfCircleMeasurementType.diameter }
});
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new circle annotation with circle bounds
var annotation = new ej.pdf.PdfCircleAnnotation(
  { x: 50, y: 100, width: 120, height: 120 },
  {
    text: 'Diameter',
    author: 'Syncfusion',
    color: { r: 255, g: 0, b: 0 },
    innerColor: { r: 255, g: 255, b: 200 },
    opacity: 0.9,
    border: new ej.pdf.PdfAnnotationBorder({
      width: 2,
      hRadius: 0,
      vRadius: 0,
      style: ej.pdf.PdfBorderStyle.dashed,
      dash: [3, 2]
    }),
    measure: { unit: ej.pdf.PdfMeasurementUnit.centimeter, type: ej.pdf.PdfCircleMeasurementType.diameter }
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Ellipse Annotation

This example demonstrates how to add an ellipse annotation to a PDF page using the [PdfEllipseAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfellipseannotation) class. An ellipse annotation allows drawing elliptical shapes on a PDF document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfEllipseAnnotation, PdfAnnotationBorder, PdfBorderStyle} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a new ellipse annotation with bounds
let annotation: PdfEllipseAnnotation = new PdfEllipseAnnotation({ x: 80, y: 120, width: 160, height: 100 }, {
       text: 'Ellipse', author: 'Syncfusion', subject: 'Ellipse Annotation',
       color: { r: 0, g: 128, b: 255 },
       innerColor: { r: 220, g: 240, b: 255 },
       opacity: 0.7,
       border: new PdfAnnotationBorder({ width: 1, hRadius: 0, vRadius: 0, style: PdfBorderStyle.solid })
    });
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a new ellipse annotation with bounds
var annotation = new ej.pdf.PdfEllipseAnnotation(
  { x: 80, y: 120, width: 160, height: 100 },
  {
    text: 'Ellipse',
    author: 'Syncfusion',
    subject: 'Ellipse Annotation',
    color: { r: 0, g: 128, b: 255 },
    innerColor: { r: 220, g: 240, b: 255 },
    opacity: 0.7,
    border: new ej.pdf.PdfAnnotationBorder({
      width: 1,
      hRadius: 0,
      vRadius: 0,
      style: ej.pdf.PdfBorderStyle.solid
    })
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### 3D Annotation

This example demonstrates how to add a 3D annotation to a PDF page using the [Pdf3DAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdf3dannotation) class. A 3D annotation embeds U3D or PRC model data in a page and supports named views, activation settings, and animation.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, Pdf3DAnnotation, Pdf3DAnnotationType, Pdf3DActivationMode, Pdf3DProjectionType} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a 3D annotation from U3D model bytes (Uint8Array)
let annotation: Pdf3DAnnotation = new Pdf3DAnnotation(
  {x: 50, y: 50, width: 300, height: 250},
  {
    data: modelBytes,
    type: Pdf3DAnnotationType.U3D,
    views: [{name: 'Front', projection: Pdf3DProjectionType.Perspective}],
    defaultView: 0,
    activation: {mode: Pdf3DActivationMode.PageOpen, showToolbar: true}
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a 3D annotation from U3D model bytes (Uint8Array)
var annotation = new ej.pdf.Pdf3DAnnotation(
  {x: 50, y: 50, width: 300, height: 250},
  {
    data: modelBytes,
    type: ej.pdf.Pdf3DAnnotationType.U3D,
    views: [{name: 'Front', projection: ej.pdf.Pdf3DProjectionType.Perspective}],
    defaultView: 0,
    activation: {mode: ej.pdf.Pdf3DActivationMode.PageOpen, showToolbar: true}
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Sound Annotation

This example demonstrates how to add a sound annotation to a PDF page using the [PdfSoundAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfsoundannotation) class. A sound annotation embeds audio that plays when the user activates the annotation icon.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfSoundAnnotation, PdfSoundIcon} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a sound annotation from WAV bytes (Uint8Array)
let annotation: PdfSoundAnnotation = new PdfSoundAnnotation(
  {x: 50, y: 50, width: 24, height: 24},
  {data: wavBytes, fileName: 'sound.wav', icon: PdfSoundIcon.Speaker}
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a sound annotation from WAV bytes (Uint8Array)
var annotation = new ej.pdf.PdfSoundAnnotation(
  {x: 50, y: 50, width: 24, height: 24},
  {data: wavBytes, fileName: 'sound.wav', icon: ej.pdf.PdfSoundIcon.Speaker}
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Rich Media Annotation

This example demonstrates how to add a rich media annotation to a PDF page using the [PdfRichMediaAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfrichmediaannotation) class. A rich media annotation embeds video or audio content in a page.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRichMediaAnnotation, PdfRichMediaContentType, PdfRichMediaActivationMode, PdfRichMediaPresentationStyle} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a rich media annotation from video bytes (Uint8Array)
let annotation: PdfRichMediaAnnotation = new PdfRichMediaAnnotation(
  {x: 50, y: 50, width: 320, height: 240},
  videoBytes,
  {
    fileName: 'video.mp4',
    mimeType: 'video/mp4',
    contentType: PdfRichMediaContentType.Video,
    activationMode: PdfRichMediaActivationMode.PageVisible,
    presentationStyle: PdfRichMediaPresentationStyle.Embedded
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a rich media annotation from video bytes (Uint8Array)
var annotation = new ej.pdf.PdfRichMediaAnnotation(
  {x: 50, y: 50, width: 320, height: 240},
  videoBytes,
  {
    fileName: 'video.mp4',
    mimeType: 'video/mp4',
    contentType: ej.pdf.PdfRichMediaContentType.Video,
    activationMode: ej.pdf.PdfRichMediaActivationMode.PageVisible,
    presentationStyle: ej.pdf.PdfRichMediaPresentationStyle.Embedded
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Movie Annotation

This example demonstrates how to add a movie annotation to a PDF page using the `PdfMovieAnnotation` class. A movie annotation embeds a movie, or references an external movie file, with playback options.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfMovieAnnotation, PdfMoviePlayMode} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a movie annotation from movie bytes (Uint8Array)
let annotation: PdfMovieAnnotation = new PdfMovieAnnotation(
  {x: 50, y: 50, width: 320, height: 240},
  movieBytes,
  {
    fileName: 'movie.mp4',
    mimeType: 'video/mp4',
    showControls: true,
    playMode: PdfMoviePlayMode.Once,
    volume: 0.5
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a movie annotation from movie bytes (Uint8Array)
var annotation = new ej.pdf.PdfMovieAnnotation(
  {x: 50, y: 50, width: 320, height: 240},
  movieBytes,
  {
    fileName: 'movie.mp4',
    mimeType: 'video/mp4',
    showControls: true,
    playMode: ej.pdf.PdfMoviePlayMode.Once,
    volume: 0.5
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Trap Network Annotation

This example demonstrates how to add a trap network annotation to a PDF page using the `PdfTrapNetAnnotation` class. A trap network annotation preserves pre-press trapping information for a page.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfTrapNetAnnotation} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a trap network annotation covering the page
let annotation: PdfTrapNetAnnotation = new PdfTrapNetAnnotation({
  x: 0,
  y: 0,
  width: page.size.width,
  height: page.size.height
});
// Set when the trap network was last generated (PDF date string)
annotation.lastModified = 'D:20240101120000Z';
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a trap network annotation covering the page
var annotation = new ej.pdf.PdfTrapNetAnnotation({
  x: 0,
  y: 0,
  width: page.size.width,
  height: page.size.height
});
// Set when the trap network was last generated (PDF date string)
annotation.lastModified = 'D:20240101120000Z';
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Projection Annotation

The following example demonstrates how to add a new projection annotation to a PDF document using the `PdfProjectionAnnotation` class.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { PdfDocument, PdfPage, PdfProjectionAnnotation } from '@syncfusion/ej2-pdf';
// Create a new PDF document.
const document: PdfDocument = new PdfDocument();
// Add a new page to the document.
const page: PdfPage = document.addPage();
// Create a new projection annotation.
const annotation: PdfProjectionAnnotation = new PdfProjectionAnnotation({x: 100, y: 100, width: 200, height: 100});
// Set the annotation properties.
annotation.author = 'Reviewer';
annotation.subject = 'Projection';
// Add the annotation to the page.
page.annotations.add(annotation);
// Save the PDF document.
document.save('output.pdf');
// Destroy the PDF document.
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new PDF document.
var document = new ej.pdf.PdfDocument();
// Add a new page to the document.
var page = document.addPage();
// Create a new projection annotation.
var annotation = new ej.pdf.PdfProjectionAnnotation({ x: 100, y: 100, width: 200, height: 100});
// Set the annotation properties.
annotation.author = 'Reviewer';
annotation.subject = 'Projection';
// Add the annotation to the page.
page.annotations.add(annotation);
// Save the PDF document.
document.save('output.pdf');
// Destroy the PDF document.
document.destroy();
{% endhighlight %}
{% endtabs %}

### Screen Annotation

This example demonstrates how to add a screen annotation to a PDF page using the `PdfScreenAnnotation` class. A screen annotation plays embedded media in response to mouse triggers.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfScreenAnnotation, PdfScreenAnnotationHighlightMode, PdfScreenAnnotationTrigger} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a screen annotation from media bytes (Uint8Array)
let annotation: PdfScreenAnnotation = new PdfScreenAnnotation(
  {x: 50, y: 50, width: 320, height: 240},
  mediaBytes,
  {
    fileName: 'video.mp4',
    mimeType: 'video/mp4',
    highlightMode: PdfScreenAnnotationHighlightMode.Invert,
    activationTrigger: PdfScreenAnnotationTrigger.MouseUp,
    deactivationTrigger: PdfScreenAnnotationTrigger.MouseExit
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a screen annotation from media bytes (Uint8Array)
var annotation = new ej.pdf.PdfScreenAnnotation(
  {x: 50, y: 50, width: 320, height: 240},
  mediaBytes,
  {
    fileName: 'video.mp4',
    mimeType: 'video/mp4',
    highlightMode: ej.pdf.PdfScreenAnnotationHighlightMode.Invert,
    activationTrigger: ej.pdf.PdfScreenAnnotationTrigger.MouseUp,
    deactivationTrigger: ej.pdf.PdfScreenAnnotationTrigger.MouseExit
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Printer Mark Annotation

This example demonstrates how to add a printer mark annotation to a PDF page using the `PdfPrinterMarkAnnotation` class. A printer mark annotation adds production marks such as crop, bleed, registration, color bar, fold, and page information marks.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfPrinterMarkAnnotation, PdfPrinterMarkType} from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Create a crop mark annotation
let annotation: PdfPrinterMarkAnnotation = new PdfPrinterMarkAnnotation(
  {x: 0, y: 0, width: page.size.width, height: page.size.height},
  {
    type: PdfPrinterMarkType.Crop,
    color: {r: 0, g: 0, b: 0},
    lineLength: 18,
    lineWidth: 0.5
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Create a crop mark annotation
var annotation = new ej.pdf.PdfPrinterMarkAnnotation(
  {x: 0, y: 0, width: page.size.width, height: page.size.height},
  {
    type: ej.pdf.PdfPrinterMarkType.Crop,
    color: {r: 0, g: 0, b: 0},
    lineLength: 18,
    lineWidth: 0.5
  }
);
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

## Cloud Border Style Annotation

A cloud border style can be applied to rectangle, polygon, circle, ellipse and freeText annotations in an existing PDF document by using the [PdfBorderEffect](https://ej2.syncfusion.com/documentation/api/pdf/pdfbordereffect) class. Set the `intensity` property to control the intensity of the cloud effect and set the `style` property to `PdfBorderEffectStyle.cloudy`.

The following code example demonstrates how to apply a cloud border style to an existing rectangle annotation in a PDF document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import {PdfBorderEffect, PdfBorderEffectStyle, PdfDocument, PdfPage, PdfRectangleAnnotation} from '@syncfusion/ej2-pdf';

// Load an existing PDF document
let document: PdfDocument = new PdfDocument(data, password);
// Get the first page
let page: PdfPage = document.getPage(0) as PdfPage;
// Get the first rectangle annotation of the page
let annotation: PdfRectangleAnnotation = page.annotations.at(0) as PdfRectangleAnnotation;
// Initialize a new instance of the `PdfBorderEffect` class
let borderEffect: PdfBorderEffect = new PdfBorderEffect();
// Set the intensity of the annotation border
borderEffect.intensity = 2;
// Set the cloud style of the annotation border
borderEffect.style = PdfBorderEffectStyle.cloudy;
// Set the border effect to the annotation
annotation.borderEffect = borderEffect;
// Save the document
document.save('Output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Load an existing PDF document
var document = new ej.pdf.PdfDocument(data, password);
// Get the first page
var page = document.getPage(0);
// Get the first rectangle annotation of the page
var annotation = page.annotations.at(0);
// Initialize a new instance of the PdfBorderEffect class
var borderEffect = new ej.pdf.PdfBorderEffect();
// Set the intensity of the annotation border
borderEffect.intensity = 2;
// Set the cloud style of the annotation border
borderEffect.style = ej.pdf.PdfBorderEffectStyle.cloudy;
// Set the border effect to the annotation
annotation.borderEffect = borderEffect;
// Save the document
document.save('Output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

## Custom appearance in stamp annotation

This example demonstrates how to embed a custom image as the appearance of a rubber stamp annotation.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRubberStampAnnotation, PdfImage, PdfBitmap} from '@syncfusion/ej2-pdf';

// Load an existing PDF document
let document: PdfDocument = new PdfDocument(data);
// Get the first page
let page: PdfPage = document.getPage(0) as PdfPage;
// Create an image object from the byte array
let image: PdfImage = new PdfBitmap(imageBytes);
// Create a new rubber stamp annotation
let annotation: PdfRubberStampAnnotation = new PdfRubberStampAnnotation({x: 50, y: 100, width: 100, height: 50});
// Access the normal template of the appearance and draw the image
annotation.appearance.normal.graphics.drawImage(image, {x: 0, y: 0, width: 100, height: 50});
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Load an existing PDF document
var document = new ej.pdf.PdfDocument(data);
// Get the first page
var page = document.getPage(0);
// Create an image object from the byte array
var image = new ej.pdf.PdfBitmap(imageBytes);
// Create a new rubber stamp annotation
var annotation = new ej.pdf.PdfRubberStampAnnotation({x: 50, y: 100, width: 100, height: 50});
// Access the normal template of the appearance and draw the image
annotation.appearance.normal.graphics.drawImage(image, {x: 0, y: 0, width: 100, height: 50});
// Add annotation to the page
page.annotations.add(annotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

## Measurement Annotations

Measurement annotations display dimensions for distances, areas, radii, and angles directly on a PDF page.

Common types of measurement annotations include:

* Line   - Represents a straight distance between two points.(distance)
* Circle - Used to measure circular dimensions.(Radius)
* Square - Defines rectangular or square measurements.(Area)
* Angle  - Displays angular measurements between two intersecting lines.(degrees)

### Adding Measurement Annotations

The example below adds a line measurement annotation using the [PdfLineAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdflineannotation) class.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfLineAnnotation, PdfAnnotationLineEndingStyle, PdfLineEndingStyle, PdfAnnotationCaption, PdfLineCaptionType, PdfMeasurementUnit} from '@syncfusion/ej2-pdf';

// Creates a new PDF document
let document: PdfDocument = new PdfDocument();
// Adds a new page to the PDF
let page: PdfPage = document.addPage();
// Creates a new line annotation.
let lineAnnotation: PdfLineAnnotation = new PdfLineAnnotation({ x: 80, y: 420 }, { x: 150, y: 420 }, {
    text: 'Line Annotation',
    author: 'Syncfusion',
    color: { r: 255, g: 0, b: 0 },
    innerColor: { r: 255, g: 255, b: 0 },
    lineEndingStyle: new PdfAnnotationLineEndingStyle({ begin: PdfLineEndingStyle.circle, end: PdfLineEndingStyle.diamond }),
    opacity: 0.5,
    measurementUnit: PdfMeasurementUnit.centimeter
});
// Assigns the line caption type
lineAnnotation.caption = new PdfAnnotationCaption({ cap: true, type: PdfLineCaptionType.inline });
// Adds annotation to the page
page.annotations.add(lineAnnotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a new PDF document
var document = new ej.pdf.PdfDocument();
// Adds a new page to the PDF
var page = document.addPage();
// Creates a new line annotation.
var lineAnnotation = new ej.pdf.PdfLineAnnotation({x:80,y:420},{x:150,y:420},{
text:'Line Annotation',
author:'Syncfusion',
color:{r:255,g:0,b:0},
innerColor:{r:255,g:255,b:0},
lineEndingStyle:new ej.pdf.PdfAnnotationLineEndingStyle({begin:ej.pdf.PdfLineEndingStyle.circle,end:ej.pdf.PdfLineEndingStyle.diamond}),
opacity:0.5,
measurementUnit: ej.pdf.PdfMeasurementUnit.centimeter
});
// Assigns the line caption type
lineAnnotation.caption = new ej.pdf.PdfAnnotationCaption({cap:true,type:ej.pdf.PdfLineCaptionType.inline});
// Adds annotation to the page
page.annotations.add(lineAnnotation);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Modifying Measurement Annotations

The following code snippet explains how to modify a measurement annotation in an existing PDF document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfLineAnnotation, PdfMeasurementUnit} from '@syncfusion/ej2-pdf';

// Load an existing PDF document
let document: PdfDocument = new PdfDocument(data);
// Access the first page
let page: PdfPage = document.getPage(0);
// Access the annotation at index 0
let annotation: PdfLineAnnotation = page.annotations.at(0) as PdfLineAnnotation;
// Sets the measurement unit of line measurement annotation as centimeter
annotation.unit = PdfMeasurementUnit.centimeter;
// Sets the flag to have measurement dictionary of the line annotation.
annotation.measure = true;
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Load an existing PDF document
var document = new ej.pdf.PdfDocument(data);
// Access the first page
var page = document.getPage(0);
// Access the annotation at index 0
var annotation = page.annotations.at(0);
// Sets the measurement unit of line measurement annotation as centimeter
if (annotation instanceof ej.pdf.PdfLineAnnotation) {
  annotation.unit = ej.pdf.PdfMeasurementUnit.centimeter;
  annotation.measure = true;
}
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

## Modifying Annotations

This example demonstrates how to modify an existing annotation in a PDF page using the [PdfAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfannotation) class. Modifying annotations allows updating properties such as position, color, content, or appearance, enabling customization and refinement of the document's interactive elements.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfPopupAnnotation} from '@syncfusion/ej2-pdf';

// Load an existing PDF document
let document: PdfDocument = new PdfDocument(data);
// Access the first page
let page: PdfPage = document.getPage(0);
// Get the first annotation of the page
let annotation: PdfPopupAnnotation = page.annotations.at(0) as PdfPopupAnnotation;
// Modified its properties
annotation.text = 'Popup annotation';
annotation.color = { r: 0, g: 128, b: 255};
annotation.opacity = 0.5;
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Load an existing PDF document
var document = new ej.pdf.PdfDocument(data);
// Access the first page
var page = document.getPage(0);
// Get the first annotation of the page
var annotation = page.annotations.at(0);
// Modify its properties (only if it's a Popup annotation)
if (annotation instanceof ej.pdf.PdfPopupAnnotation) {
  annotation.text = 'Popup annotation';
  annotation.color = { r: 0, g: 128, b: 255 };
  annotation.opacity = 0.5;
}
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

## Removing Annotations

This example demonstrates how to remove an annotation from a PDF page using the [PdfAnnotationCollection](https://ej2.syncfusion.com/documentation/api/pdf/pdfannotationcollection) class. Removing annotations allows deleting comments, shapes, or other interactive elements from a PDF document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfAnnotation} from '@syncfusion/ej2-pdf';

// Load an existing PDF document
let document: PdfDocument = new PdfDocument(data);
// Access the first page
let page: PdfPage = document.getPage(0);
// Access first annotation from the PDF page
let annotation: PdfAnnotation = page.annotations.at(0);
// Remove an annotation from the collection
page.annotations.remove(annotation);
// Remove an annotation with specific index
page.annotations.removeAt(1);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing PDF document
var document = new ej.pdf.PdfDocument(data);
// Access the first page
var page = document.getPage(0);
// Access first annotation from the PDF page
var annotation = page.annotations.at(0);
// Remove an annotation from the collection
page.annotations.remove(annotation);
// Remove an annotation with specific index
page.annotations.removeAt(1);
// Save the document
document.save('output.pdf');
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

> After `remove(annotation)` runs, the indices of subsequent annotations shift by one. Recompute the index passed to `removeAt()` if the collection was modified.

## Adding Comments and Review Status to the PDF Annotation

Annotation classes derived from `PdfComment` provide the `comments` and `reviewHistory` collections. Use `PdfPopupAnnotation` to add a comment or review entry. A comment can also have nested replies.

### Adding Comments to the PDF Annotation

Create a `PdfPopupAnnotation` and add it to the annotation's `comments` collection. Add replies to a comment through its own `comments` collection.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument();
let page: PdfPage = document.addPage();
let annotation: PdfRectangleAnnotation = new PdfRectangleAnnotation({x: 10, y: 40, width: 120, height: 60});
page.annotations.add(annotation);
let comment: PdfPopupAnnotation = new PdfPopupAnnotation('Please review this section.', {x: 10, y: 40, width: 30, height: 30}, {author: 'Reviewer'});
annotation.comments.add(comment);
let reply: PdfPopupAnnotation = new PdfPopupAnnotation('I will review it.', {x: 10, y: 40, width: 30, height: 30}, {author: 'Author'});
comment.comments.add(reply);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument();
var page = document.addPage();
var annotation = new ej.pdf.PdfRectangleAnnotation({x:10,y:40,width:120,height:60});
page.annotations.add(annotation);
var comment = new ej.pdf.PdfPopupAnnotation('Please review this section.',{x:10,y:40,width:30,height:30},{author:'Reviewer'});
annotation.comments.add(comment);
var reply = new ej.pdf.PdfPopupAnnotation('I will review it.',{x:10,y:40,width:30,height:30},{author:'Author'});
comment.comments.add(reply);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% endtabs %}

### Adding Review Status to the PDF Annotation

Add a `PdfPopupAnnotation` to the annotation's `reviewHistory` collection. Set its `state` and `stateModel` to record the review status.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation, PdfAnnotationState, PdfAnnotationStateModel} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument();
let page: PdfPage = document.addPage();
let annotation: PdfRectangleAnnotation = new PdfRectangleAnnotation({x: 10, y: 40, width: 120, height: 60});
page.annotations.add(annotation);
let review: PdfPopupAnnotation = new PdfPopupAnnotation('Reviewed and accepted.', {x: 10, y: 40, width: 30, height: 30}, {author: 'Reviewer'});
review.state = PdfAnnotationState.accepted;
review.stateModel = PdfAnnotationStateModel.review;
annotation.reviewHistory.add(review);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument();
var page = document.addPage();
var annotation = new ej.pdf.PdfRectangleAnnotation({x:10,y:40,width:120,height:60});
page.annotations.add(annotation);
var review = new ej.pdf.PdfPopupAnnotation('Reviewed and accepted.',{x:10,y:40,width:30,height:30},{author:'Reviewer'});
review.state = ej.pdf.PdfAnnotationState.accepted;
review.stateModel = ej.pdf.PdfAnnotationStateModel.review;
annotation.reviewHistory.add(review);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% endtabs %}

### Adding Comments to an Existing PDF Annotation

Load the PDF, access the annotation from the page's `annotations` collection, and add a comment to its `comments` collection.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfRectangleAnnotation = page.annotations.at(0) as PdfRectangleAnnotation;
let comment: PdfPopupAnnotation = new PdfPopupAnnotation('Please update this section.', {x: 10, y: 40, width: 30, height: 30}, {author: 'Reviewer'});
annotation.comments.add(comment);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument(data);
var page = document.getPage(0);
var annotation = page.annotations.at(0);
var comment = new ej.pdf.PdfPopupAnnotation('Please update this section.',{x:10,y:40,width:30,height:30},{author:'Reviewer'});
annotation.comments.add(comment);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% endtabs %}

### Adding Review Status to an Existing PDF Annotation

Load the PDF, access the annotation, and add a review entry to its `reviewHistory` collection.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation, PdfAnnotationState, PdfAnnotationStateModel} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfRectangleAnnotation = page.annotations.at(0) as PdfRectangleAnnotation;
let review: PdfPopupAnnotation = new PdfPopupAnnotation('Review completed.', {x: 10, y: 40, width: 30, height: 30}, {author: 'Reviewer'});
review.state = PdfAnnotationState.completed;
review.stateModel = PdfAnnotationStateModel.review;
annotation.reviewHistory.add(review);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument(data);
var page = document.getPage(0);
var annotation = page.annotations.at(0);
var review = new ej.pdf.PdfPopupAnnotation('Review completed.',{x:10,y:40,width:30,height:30},{author:'Reviewer'});
review.state = ej.pdf.PdfAnnotationState.completed;
review.stateModel = ej.pdf.PdfAnnotationStateModel.review;
annotation.reviewHistory.add(review);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% endtabs %}

## Removing Comments and Review Status from PDF Annotation

Remove an item from the `comments` or `reviewHistory` collection with `remove()` or `removeAt()`.

### Removing Comments from an Existing PDF Annotation

Access the comment from the annotation's `comments` collection and remove it by object or index.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfRectangleAnnotation = page.annotations.at(0) as PdfRectangleAnnotation;
let comment: PdfPopupAnnotation = annotation.comments.at(0);
annotation.comments.remove(comment);
// You can also remove a comment by index: annotation.comments.removeAt(0);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument(data);
var page = document.getPage(0);
var annotation = page.annotations.at(0);
var comment = annotation.comments.at(0);
annotation.comments.remove(comment);
// You can also remove a comment by index: annotation.comments.removeAt(0);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% endtabs %}

### Removing Review Status from an Existing PDF Annotation

Access the review entry from the annotation's `reviewHistory` collection and remove it by object or index.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfRectangleAnnotation = page.annotations.at(0) as PdfRectangleAnnotation;
let review: PdfPopupAnnotation = annotation.reviewHistory.at(0);
annotation.reviewHistory.remove(review);
// You can also remove a review entry by index: annotation.reviewHistory.removeAt(0);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument(data);
var page = document.getPage(0);
var annotation = page.annotations.at(0);
var review = annotation.reviewHistory.at(0);
annotation.reviewHistory.remove(review);
// You can also remove a review entry by index: annotation.reviewHistory.removeAt(0);
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% endtabs %}

## Modifying Comments and Review Status

Update the public properties of a comment or review item to change its text, author, or status.

### Modifying Comments in an Existing PDF Annotation

Use `at(index)` to retrieve a comment, then update its `text` or `author` property.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfRectangleAnnotation = page.annotations.at(0) as PdfRectangleAnnotation;
let comment: PdfPopupAnnotation = annotation.comments.at(0);
comment.text = 'Updated comment text.';
comment.author = 'Review Editor';
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument(data);
var page = document.getPage(0);
var annotation = page.annotations.at(0);
var comment = annotation.comments.at(0);
comment.text = 'Updated comment text.';
comment.author = 'Review Editor';
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% endtabs %}

### Modifying Review Status in an Existing PDF Annotation

Use `at(index)` to retrieve a review entry, then update its `state` or `stateModel`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation, PdfAnnotationState, PdfAnnotationStateModel} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfRectangleAnnotation = page.annotations.at(0) as PdfRectangleAnnotation;
let review: PdfPopupAnnotation = annotation.reviewHistory.at(0);
review.state = PdfAnnotationState.rejected;
review.stateModel = PdfAnnotationStateModel.review;
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument(data);
var page = document.getPage(0);
var annotation = page.annotations.at(0);
var review = annotation.reviewHistory.at(0);
review.state = ej.pdf.PdfAnnotationState.rejected;
review.stateModel = ej.pdf.PdfAnnotationStateModel.review;
document.save('output.pdf');
document.destroy();

{% endhighlight %}
{% endtabs %}

## Retrieve Review Status and Comments from PDF Annotation

Use the `count` and `at(index)` members to read comment and review collections.

### Retrieving Review History from an Existing PDF Annotation

Iterate through `reviewHistory` to read each entry's author, text, state, and state model.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation, PdfAnnotationState, PdfAnnotationStateModel} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfRectangleAnnotation = page.annotations.at(0) as PdfRectangleAnnotation;
for (let index: number = 0; index < annotation.reviewHistory.count; index++) {
  let review: PdfPopupAnnotation = annotation.reviewHistory.at(index);
  let author: string = review.author;
  let text: string = review.text;
  let state: PdfAnnotationState = review.state;
  let stateModel: PdfAnnotationStateModel = review.stateModel;
}
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument(data);
var page = document.getPage(0);
var annotation = page.annotations.at(0);
for (var index = 0; index < annotation.reviewHistory.count; index++) {
  var review = annotation.reviewHistory.at(index);
  var author = review.author;
  var text = review.text;
  var state = review.state;
  var stateModel = review.stateModel;
}
document.destroy();

{% endhighlight %}
{% endtabs %}

### Retrieving Comments from an Existing PDF Annotation

Iterate through `comments` to read each comment's author and text. The `comments` collection on a comment contains its replies.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfRectangleAnnotation, PdfPopupAnnotation} from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfRectangleAnnotation = page.annotations.at(0) as PdfRectangleAnnotation;
for (let index: number = 0; index < annotation.comments.count; index++) {
  let comment: PdfPopupAnnotation = annotation.comments.at(index);
  let author: string = comment.author;
  let text: string = comment.text;
  for (let replyIndex: number = 0; replyIndex < comment.comments.count; replyIndex++) {
    let reply: PdfPopupAnnotation = comment.comments.at(replyIndex);
    let replyAuthor: string = reply.author;
    let replyText: string = reply.text;
  }
}
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var document = new ej.pdf.PdfDocument(data);
var page = document.getPage(0);
var annotation = page.annotations.at(0);
for (var index = 0; index < annotation.comments.count; index++) {
  var comment = annotation.comments.at(index);
  var author = comment.author;
  var text = comment.text;
  for (var replyIndex = 0; replyIndex < comment.comments.count; replyIndex++) {
    var reply = comment.comments.at(replyIndex);
    var replyAuthor = reply.author;
    var replyText = reply.text;
  }
}
document.destroy();

{% endhighlight %}
{% endtabs %}

N> `PdfPopupAnnotationCollection.at(index)` and `removeAt(index)` throw `Index out of range.` for invalid indices. Adding comments or review entries to an existing review item throws `Could not add comments/reviews to the review`.

## Flattening Annotations

This example demonstrates how to flatten annotations in a PDF document using the [PdfAnnotation](https://ej2.syncfusion.com/documentation/api/pdf/pdfannotation) class. Flattening annotations converts interactive elements such as comments, highlights, and shapes into static content.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfPage, PdfLineAnnotation} from '@syncfusion/ej2-pdf';

// Load an existing PDF document
let document: PdfDocument = new PdfDocument(data);
// Get the first page
let page: PdfPage = document.getPage(0) as PdfPage;
// Get the first annotation of the page
let annotation: PdfLineAnnotation = page.annotations.at(0) as PdfLineAnnotation;
// Sets the boolean flag indicating whether the annotation have been flattened or not.
annotation.flatten = true;
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing PDF document
var document = new ej.pdf.PdfDocument(data);
// Get the first page
var page = document.getPage(0);
// Get the first annotation of the page
var annotation = page.annotations.at(0);
// Sets the boolean flag indicating whether the annotation has been flattened
if (annotation instanceof ej.pdf.PdfLineAnnotation) {
  annotation.flatten = true;
}
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

N> Setting `document.flatten = true;` flattens all interactive elements in the PDF, converting form fields and annotations into static content throughout the entire document and this action is irreversible.

## Importing Annotations

This example demonstrates how to import annotations into a PDF document using the `importAnnotations` method. The DataFormat enum specifies the format of the annotation data being imported, such as FDF, XFDF and JSON.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, DataFormat} from '@syncfusion/ej2-pdf';

// Load the base PDF document from resources
let document: PdfDocument = new PdfDocument(data);
// Imports annotations from to the PDF document.
document.importAnnotations(jsonData, DataFormat.json);
// Save the PDF document
document.save('output.pdf');
// Close the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Load the base PDF document from resources
var document = new ej.pdf.PdfDocument(data);
// Import annotations into the PDF document
document.importAnnotations(jsonData, ej.pdf.DataFormat.json);
// Save the PDF document
document.save('output.pdf');
// Close the document
document.destroy();

{% endhighlight %}
{% endtabs %}

### Supported Data Formats

| Format | File Extension | Strength                          | Use Case                       |
|--------|----------------|-----------------------------------|--------------------------------|
| FDF    | .fdf           | Compact, Adobe-native             | Acrobat interop                |
| XFDF   | .xfdf          | XML-based, portable               | Cross-platform annotation data |
| JSON   | .json          | Human-readable, web-friendly      | Web app storage                |

## Exporting Annotations

This example demonstrates how to export annotations from a PDF document using the `exportAnnotations` method. The DataFormat enum specifies the format of the annotation data being exported, such as FDF, XFDF, JSON.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {PdfDocument, PdfAnnotationExportSettings, DataFormat} from '@syncfusion/ej2-pdf';

// Load an existing PDF document
let document: PdfDocument = new PdfDocument(data);
// Sets export data format as JSON for annotation export settings
let settings: PdfAnnotationExportSettings = new PdfAnnotationExportSettings();
settings.dataFormat = DataFormat.json;
// Export annotations to JSON format
document.exportAnnotations('annotations.json', settings);
// Destroy the document
document.destroy();

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing PDF document
var document = new ej.pdf.PdfDocument(data);
// Sets export data format as JSON for annotation export settings
var settings = new ej.pdf.PdfAnnotationExportSettings();
settings.dataFormat = ej.pdf.DataFormat.json;
// Export annotations to JSON format
document.exportAnnotations('annotations.json', settings);
// Destroy the document
document.destroy();

{% endhighlight %}
{% endtabs %}

## Additional Resources

- [JavaScript PDF Library](https://www.syncfusion.com/document-sdk/javascript-pdf-library)
- [JavaScript PDF Library documentation](https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/overview)
- [JavaScript PDF Library API reference](https://ej2.syncfusion.com/documentation/api/pdf)
- [JavaScript PDF Library examples](https://document.syncfusion.com/demos/document-library/javascript/#/tailwind3/pdf/default)
