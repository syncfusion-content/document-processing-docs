---
title: Merge Word documents in JavaScript Word | Syncfusion
description: Learn how to merge multiple Word documents into one using the Syncfusion JavaScript Word library without Microsoft Word or interop dependencies.
platform: document-processing
control: Word Library
documentation: UG
---

# Merge Word documents in JavaScript Word Library

You can merge multiple Word documents into a single Word document by importing contents from a source document into a destination document using `importContent`. The imported contents are appended at the end of the destination document.

By default, the imported contents start on a new page. You can also merge the contents on the same page by adjusting the source document's first section break or merging the first source section into the last destination section.

## Merging documents in a new page

The following code example illustrates how to import the contents from a source document into a destination document where the contents are appended on a new page.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, ImportOptions } from '@syncfusion/ej2-docx';

// Open the destination document
let destDocument = WordDocument.open(data1);
// Opens a source document
let srcDocument = WordDocument.open(data2);
// Imports the contents of source document at the end of destination document
destDocument.importContent(srcDocument, ImportOptions.UseDestinationStyles);
// Save the resulting document
destDocument.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open the destination document
let destDocument = ej.docx.WordDocument.open(data1);
// Opens a source document
let srcDocument = ej.docx.WordDocument.open(data2);
// Imports the contents of source document at the end of destination document
destDocument.importContent(srcDocument, ej.docx.ImportOptions.UseDestinationStyles);
// Save the resulting document
destDocument.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Merging documents on the same page

When your requirement is to append the contents on the same page instead of starting from a new page, set the `breakCode` of the first section of the source document to `SectionBreakCode.Continuous`. The following code example illustrates how to import the contents on the same page.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, ImportOptions, SectionBreakCode } from '@syncfusion/ej2-docx';

// Open the destination document
let destDocument = WordDocument.open(data1);
// Opens a source document
let srcDocument = WordDocument.open(data2);
// Sets the break code of the first section of the source document as Continuous to avoid importing from a new page
srcDocument.sections[0].breakCode = SectionBreakCode.Continuous;
// Imports the contents of source document at the end of destination document
destDocument.importContent(srcDocument, ImportOptions.UseDestinationStyles);
// Save the resulting document
destDocument.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open the destination document
let destDocument = ej.docx.WordDocument.open(data1);
// Opens a source document
let srcDocument = ej.docx.WordDocument.open(data2);
// Sets the break code of the first section of the source document as Continuous to avoid importing from a new page
srcDocument.sections[0].breakCode = ej.docx.SectionBreakCode.Continuous;
// Imports the contents of source document at the end of destination document
destDocument.importContent(srcDocument, ej.docx.ImportOptions.UseDestinationStyles);
// Save the resulting document
destDocument.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Merge First Source Section into Last Section

You can also merge the first section of the source document directly into the last section of the destination document by passing `true` as the third parameter to `importContent`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, ImportOptions } from '@syncfusion/ej2-docx';

// Open the destination document
let destDocument = WordDocument.open(data1);
// Opens a source document
let srcDocument = WordDocument.open(data2);
// Import the contents; the first source section is merged into the last destination section
destDocument.importContent(srcDocument, ImportOptions.UseDestinationStyles, true);
// Save the resulting document
destDocument.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open the destination document
let destDocument = ej.docx.WordDocument.open(data1);
// Opens a source document
let srcDocument = ej.docx.WordDocument.open(data2);
// Import the contents; the first source section is merged into the last destination section
destDocument.importContent(srcDocument, ej.docx.ImportOptions.UseDestinationStyles, true);
// Save the resulting document
destDocument.save('Result.docx');
{% endhighlight %}
{% endtabs %}
