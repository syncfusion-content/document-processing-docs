---
title: Track changes in JavaScript Word | Syncfusion
description: Learn how to track changes, accept or reject revisions, and access revision information in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Track Changes in JavaScript Word Library

Track changes is used to keep track of the changes made to a Word document. It helps to maintain the record of the author, date, and time for every insertion, deletion, or modification in a document. This can be enabled by using the `trackChanges` property of the `WordDocument` class.

## Track changes

The following code example illustrates how to enable track changes in the document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Creates a new Word document
let document = WordDocument.create();

// Adds new section to the document
const section = document.sections[0];

// Adds new paragraph to the section
let paragraph = section.body.appendParagraph();

// Appends text to the paragraph
let text = paragraph.appendText('This sample illustrates how to track the changes made to the word document. ');

// Sets font name and size for text
text.characterFormat.fontName = 'Times New Roman';
text.characterFormat.fontSize = 14;
text = paragraph.appendText('This track changes is useful in a shared environment.');
text.characterFormat.fontSize = 12;

// Turns on the track changes option
document.trackChanges = true;

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Creates a new Word document
let document = ej.docx.WordDocument.create();

// Adds new section to the document
const section = document.sections[0];

// Adds new paragraph to the section
let paragraph = section.body.appendParagraph();

// Appends text to the paragraph
let text = paragraph.appendText('This sample illustrates how to track the changes made to the word document. ');

// Sets font name and size for text
text.characterFormat.fontName = 'Times New Roman';
text.characterFormat.fontSize = 14;
text = paragraph.appendText('This track changes is useful in a shared environment.');
text.characterFormat.fontSize = 12;

// Turns on the track changes option
document.trackChanges = true;

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Accept all changes

You can accept all track changes in a Word document using the `acceptAll` method.

The following code example shows how to accept all the tracked changes.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Opens an existing Word document
let document = WordDocument.open(data);

// Accepts all the tracked changes revisions in the Word document
if (document.hasChanges) {
    document.revisions.acceptAll();
}

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens an existing Word document
let document = ej.docx.WordDocument.open(data);

// Accepts all the tracked changes revisions in the Word document
if (document.hasChanges) {
    document.revisions.acceptAll();
}

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Reject all changes

You can reject all track changes in a Word document using the `rejectAll` method.

The following code example shows how to reject all the tracked changes.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Opens an existing Word document
let document = WordDocument.open(data);

// Rejects all the tracked changes revisions in the Word document
if (document.hasChanges) {
    document.revisions.rejectAll();
}

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens an existing Word document
let document = ej.docx.WordDocument.open(data);

// Rejects all the tracked changes revisions in the Word document
if (document.hasChanges) {
    document.revisions.rejectAll();
}

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Accept all changes by a particular reviewer

You can accept all changes made by a specific reviewer in the Word document using the `accept` method.

The following code example shows how to accept the tracked changes made by a specific reviewer. The reviewer is identified by the `author` property of each revision.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Opens an existing Word document
let document = WordDocument.open(data);

for (let i: number = document.revisions.count - 1; i >= 0; i--) {
    const revision = document.revisions[i];

    // Checks the author of the current revision and accepts it.
    if (revision.author === 'Nancy Davolio') {
        revision.accept();
    }

    // Resets the index when accepting the revision also removes
    // or processes related revisions.
    if (i > document.revisions.count - 1) {
        i = document.revisions.count;
    }
}

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens an existing Word document
let document = ej.docx.WordDocument.open(data);

for (let i = document.revisions.count - 1; i >= 0; i--) {
    const revision = document.revisions[i];

    // Checks the author of the current revision and accepts it.
    if (revision.author === 'Nancy Davolio') {
        revision.accept();
    }

    // Resets the index when accepting the revision also removes
    // or processes related revisions.
    if (i > document.revisions.count - 1) {
        i = document.revisions.count;
    }
}

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Reject all changes by a particular reviewer

You can reject all changes made by a specific reviewer in the Word document using the `reject` method.

The following code example shows how to reject the tracked changes made by a specific reviewer. The reviewer is identified by the `author` property of each revision.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Opens an existing Word document
let document = WordDocument.open(data);

for (let i: number = document.revisions.count - 1; i >= 0; i--) {
    const revision = document.revisions[i];

    // Checks the author of the current revision and rejects it.
    if (revision.author === 'Nancy Davolio') {
        revision.reject();
    }

    // Resets the index when accepting the revision also removes
    // or processes related revisions.
    if (i > document.revisions.count - 1) {
        i = document.revisions.count;
    }
}

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens an existing Word document
let document = ej.docx.WordDocument.open(data);

for (let i = document.revisions.count - 1; i >= 0; i--) {
    const revision = document.revisions[i];

    // Checks the author of the current revision and rejects it.
    if (revision.author === 'Nancy Davolio') {
        revision.reject();
    }

    // Resets the index when accepting the revision also removes
    // or processes related revisions.
    if (i > document.revisions.count - 1) {
        i = document.revisions.count;
    }
}

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Revision information

You can get the revision information of track changes in the Word document like author name, date, and type of revision.

The following code example shows how to get the details about the revision information of track changes.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Opens an existing Word document
let document = WordDocument.open(data);

// Accesses the first revision in the Word document
let revision = document.revisions[0];
let author = revision.author;
let date = revision.date;
let revisionType = revision.revisionType;

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens an existing Word document
let document = ej.docx.WordDocument.open(data);

// Accesses the first revision in the Word document
let revision = document.revisions[0];
let author = revision.author;
let date = revision.date;
let revisionType = revision.revisionType;

// Saves the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}
