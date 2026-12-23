---
title: Comments in JavaScript Word | Syncfusion
description: Learn how to add, modify, insert, remove, and read comments in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Comments in JavaScript Word Library

A comment is a note that a reviewer attaches to a part of a document. The JavaScript Word library lets you add, modify, insert, remove, and read comments. All comments of a document are available in the `comments` collection of the `WordDocument` instance.

## Adding a comment

The following code example shows how to add a comment to a paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Add a comment to the paragraph
let comment = paragraph.appendComment('comment test');

// Specify the author of the comment
comment.format.user = 'Peter';

// Specify the initials of the author
comment.format.userInitials = 'St';

// Set the date and time of the comment
comment.format.dateTime = new Date();

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Add a comment to the paragraph
let comment = paragraph.appendComment('comment test');

// Specify the author of the comment
comment.format.user = 'Peter';

// Specify the initials of the author
comment.format.userInitials = 'St';

// Set the date and time of the comment
comment.format.dateTime = new Date();

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Modifying a comment

The following code example shows how to change the text of the comments that a specific author added.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Iterate through the comments in the Word document
for (let comment of document.comments) {
    // Modify the last paragraph of the comment when the author is "Peter"
    if (comment.format.user === 'Peter') {
        comment.textBody.paragraphs[comment.textBody.paragraphs.count - 1].text = 'Modified Comment Content';
    }
}

// Save the Word document
document.save('ModifyCommentResult.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Iterate through the comments in the Word document
for (let comment of document.comments) {
    // Modify the last paragraph of the comment when the author is "Peter"
    if (comment.format.user === 'Peter') {
        comment.textBody.paragraphs[comment.textBody.paragraphs.count - 1].text = 'Modified Comment Content';
    }
}

// Save the Word document
document.save('ModifyCommentResult.docx');
{% endhighlight %}
{% endtabs %}

## Inserting a comment

You can insert a comment next to a specific paragraph item and attach that item to the comment. The following code example shows how to insert a comment after the first text range of a paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Get the paragraph and the text range to comment on
let paragraph = document.lastSection.paragraphs[3];
let textRange = paragraph.items[0];

// Get the index of the text range
let textIndex = paragraph.items.indexOf(textRange);

// Add a comment to the paragraph
let comment = paragraph.appendComment('comment test_1');

// Specify the author of the comment
comment.format.user = 'Peter';

// Specify the initials of the author
comment.format.userInitials = 'St';

// Set the date and time of the comment
comment.format.dateTime = new Date();

// Insert the comment next to the text range
paragraph.items.insert(textIndex + 1, comment);

// Add the text range to the commented items
comment.addCommentedItem(textRange);

// Save the Word document
document.save('InsertComment.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Get the paragraph and the text range to comment on
let paragraph = document.lastSection.paragraphs[3];
let textRange = paragraph.items[0];

// Get the index of the text range
let textIndex = paragraph.items.indexOf(textRange);

// Add a comment to the paragraph
let comment = paragraph.appendComment('comment test_1');

// Specify the author of the comment
comment.format.user = 'Peter';

// Specify the initials of the author
comment.format.userInitials = 'St';

// Set the date and time of the comment
comment.format.dateTime = new Date();

// Insert the comment next to the text range
paragraph.items.insert(textIndex + 1, comment);

// Add the text range to the commented items
comment.addCommentedItem(textRange);

// Save the Word document
document.save('InsertComment.docx');
{% endhighlight %}
{% endtabs %}

## Removing comments

The following code example shows how to remove all comments from a Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Remove all comments in the Word document
document.comments.clear();

// Save the Word document
document.save('RemoveComments.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Remove all comments in the Word document
document.comments.clear();

// Save the Word document
document.save('RemoveComments.docx');
{% endhighlight %}
{% endtabs %}

The following code example shows how to remove a comment by index.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Remove the second comment from the document
document.comments.removeAt(1);

// Save the Word document
document.save('RemoveComments.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Remove the second comment from the document
document.comments.removeAt(1);

// Save the Word document
document.save('RemoveComments.docx');
{% endhighlight %}
{% endtabs %}

## Accessing the parent comment

A reply to a comment has an ancestor comment. The following code example shows how to get the parent comment of a reply.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Get the ancestor comment of the second comment
let ancestorComment = document.comments[1].ancestor;
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Get the ancestor comment of the second comment
let ancestorComment = document.comments[1].ancestor;
{% endhighlight %}
{% endtabs %}

## Retrieving the commented items

The following code example shows how to get the text or items that each comment refers to.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Iterate through the comments in the Word document
for (let comment of document.comments) {
    // Get the commented text or items of the comment
    let commentedItems = comment.commentedItems;
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Iterate through the comments in the Word document
for (let comment of document.comments) {
    // Get the commented text or items of the comment
    let commentedItems = comment.commentedItems;
}
{% endhighlight %}
{% endtabs %}
