---
title: Split Word documents in JavaScript Word | Syncfusion
description: Learn how to split a Word document by section, heading, or bookmark, and how to update alternate chunks, using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Split Word documents in JavaScript Word Library

You can split a Word document into several documents by section, by heading, or by bookmark. Each result is a separate `WordDocument` that you save as its own file.

## Split by section

The following code example shows how to save each section of a Word document as a separate document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Section } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Iterate through all sections
for (let i = 0; i < document.sections.count; i++) {
    // Create a new document
    let newDocument = WordDocument.create();

    // Add a clone of the section to the new document
    newDocument.sections.add(document.sections[i].clone());

    // Save the section as a separate document
    newDocument.save(`Section${i}.docx`);
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Iterate through all sections
for (let i = 0; i < document.sections.count; i++) {
    // Create a new document
    let newDocument = ej.docx.WordDocument.create();

    // Add a clone of the section to the new document
    newDocument.sections.add(document.sections[i].clone());

    // Save the section as a separate document
    newDocument.save(`Section${i}.docx`);
}
{% endhighlight %}
{% endtabs %}

## Split by heading

The following code example shows how to start a new document at each paragraph that uses the `Heading1` style.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Section, Paragraph } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

let newDocument: WordDocument | undefined;
let newSection: Section | undefined;
let headingIndex = 0;

// Iterate through the sections
for (let section of document.sections) {
    // Create the matching section in the current split document
    if (newDocument) {
        newSection = addSection(newDocument, section);
    }

    // Iterate through the body items
    for (let item of section.body.items) {
        if (item instanceof Paragraph) {
            // Split at Heading 1
            if (item.styleId === 'Heading1') {
                if (newDocument) {
                    newDocument.save(`Document${headingIndex + 1}.docx`);
                    headingIndex++;
                }

                // Create a new document
                newDocument = WordDocument.create();
                newSection = addSection(newDocument, section);
                addEntity(newSection, item);
            } else if (newDocument && newSection) {
                addEntity(newSection, item);
            }
        } else if (newDocument && newSection) {
            addEntity(newSection, item);
        }
    }
}

// Save the last document
if (newDocument) {
    newDocument.save(`Document${headingIndex + 1}.docx`);
}

// Adds a cloned section without body content, headers, and footers
function addSection(newDocument: WordDocument, section: Section): Section {
    let newSection = section.clone() as Section;

    // Clear the body content
    newSection.body.items.clear();

    // Clear the headers and footers
    newSection.headersFooters.firstPageHeader.items.clear();
    newSection.headersFooters.firstPageFooter.items.clear();
    newSection.headersFooters.oddHeader.items.clear();
    newSection.headersFooters.oddFooter.items.clear();
    newSection.headersFooters.evenHeader.items.clear();
    newSection.headersFooters.evenFooter.items.clear();

    newDocument.sections.add(newSection);
    return newSection;
}

// Adds a cloned body item to the section
function addEntity(section: Section, entity: any): void {
    section.body.items.add(entity.clone());
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

let newDocument;
let newSection;
let headingIndex = 0;

// Iterate through the sections
for (let section of document.sections) {
    // Create the matching section in the current split document
    if (newDocument) {
        newSection = addSection(newDocument, section);
    }

    // Iterate through the body items
    for (let item of section.body.items) {
        if (item instanceof ej.docx.Paragraph) {
            // Split at Heading 1
            if (item.styleId === 'Heading1') {
                if (newDocument) {
                    newDocument.save(`Document${headingIndex + 1}.docx`);
                    headingIndex++;
                }

                // Create a new document
                newDocument = ej.docx.WordDocument.create();
                newSection = addSection(newDocument, section);
                addEntity(newSection, item);
            } else if (newDocument && newSection) {
                addEntity(newSection, item);
            }
        } else if (newDocument && newSection) {
            addEntity(newSection, item);
        }
    }
}

// Save the last document
if (newDocument) {
    newDocument.save(`Document${headingIndex + 1}.docx`);
}

// Adds a cloned section without body content, headers, and footers
function addSection(newDocument, section) {
    let newSection = section.clone();

    // Clear the body content
    newSection.body.items.clear();

    // Clear the headers and footers
    newSection.headersFooters.firstPageHeader.items.clear();
    newSection.headersFooters.firstPageFooter.items.clear();
    newSection.headersFooters.oddHeader.items.clear();
    newSection.headersFooters.oddFooter.items.clear();
    newSection.headersFooters.evenHeader.items.clear();
    newSection.headersFooters.evenFooter.items.clear();

    newDocument.sections.add(newSection);
    return newSection;
}

// Adds a cloned body item to the section
function addEntity(section, entity) {
    section.body.items.add(entity.clone());
}
{% endhighlight %}
{% endtabs %}

## Split by bookmark

The following code example shows how to save the content of each bookmark as a separate document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator, Bookmark, BookmarkCollection } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Create a bookmark navigator
let bookmarksNavigator = new BookmarksNavigator(document);

// Get all bookmarks
let bookmarkCollection: BookmarkCollection = document.bookmarks;

// Iterate through the bookmarks
for (let i = 0; i < bookmarkCollection.count; i++) {
    let bookmark: Bookmark = bookmarkCollection[i];

    // Move to the bookmark
    bookmarksNavigator.moveToBookmark(bookmark.name);

    // Get the bookmark content
    let documentPart = bookmarksNavigator.getContent();

    // Convert the document part to a Word document
    let newDocument = documentPart.getAsWordDocument();

    // Save the bookmark content
    newDocument.save(`${bookmark.name}.docx`);
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Create a bookmark navigator
let bookmarksNavigator = new ej.docx.BookmarksNavigator(document);

// Get all bookmarks
let bookmarkCollection = document.bookmarks;

// Iterate through the bookmarks
for (let i = 0; i < bookmarkCollection.count; i++) {
    let bookmark = bookmarkCollection[i];

    // Move to the bookmark
    bookmarksNavigator.moveToBookmark(bookmark.name);

    // Get the bookmark content
    let documentPart = bookmarksNavigator.getContent();

    // Convert the document part to a Word document
    let newDocument = documentPart.getAsWordDocument();

    // Save the bookmark content
    newDocument.save(`${bookmark.name}.docx`);
}
{% endhighlight %}
{% endtabs %}

## Update alternate chunks

The following code example shows how to update the alternate chunks of a Word document with the `updateAlternateChunks` method.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Update the alternate chunks
document.updateAlternateChunks();

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Update the alternate chunks
document.updateAlternateChunks();

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}
