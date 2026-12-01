---
title: Bookmarks in JavaScript Word | Syncfusion
description: Learn how to add, obtain, and remove bookmarks in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Bookmarks in JavaScript Word Library

A bookmark identifies a location or a selection of text within a document that you can name and identify for future reference.

In the Syncfusion<sup>&reg;</sup> JavaScript Word library, a bookmark is represented by a `Bookmark` instance that is a pair of `BookmarkStart` and `BookmarkEnd`. `BookmarkStart` represents the start point of a bookmark and `BookmarkEnd` represents the end point of a bookmark. Every Word document contains a collection of bookmarks that are accessible through the `bookmarks` property of the `WordDocument` class.

## Adding a bookmark

The following code example shows how to add a bookmark in a Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarkStart, BookmarkEnd } from '@syncfusion/ej2-docx';

// Create an empty document
let document = WordDocument.create();

// Get the last paragraph
let paragraph = document.lastParagraph;

// Add bookmark start
let bookmarkStart = new BookmarkStart('Northwind');
paragraph.items.add(bookmarkStart);

// Add text inside bookmark
paragraph.appendText(
  'The Northwind sample database (Northwind.mdb) is included with all versions of Access. It provides data you can experiment with and database objects that demonstrate features you might want to implement in your own databases.'
);

// Add bookmark end
let bookmarkEnd = new BookmarkEnd('Northwind');
paragraph.items.add(bookmarkEnd);

// Add text after bookmark
paragraph.appendText(
  ' Using Northwind, you can become familiar with how a relational database is structured and how the database objects work together to help you enter, store, manipulate, and print your data.'
);

// Save
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create an empty document
let document = ej.docx.WordDocument.create();

// Get the last paragraph
let paragraph = document.lastParagraph;

// Add bookmark start
let bookmarkStart = new ej.docx.BookmarkStart('Northwind');
paragraph.items.add(bookmarkStart);

// Add text inside bookmark
paragraph.appendText(
  'The Northwind sample database (Northwind.mdb) is included with all versions of Access. It provides data you can experiment with and database objects that demonstrate features you might want to implement in your own databases.'
);

// Add bookmark end
let bookmarkEnd = new ej.docx.BookmarkEnd('Northwind');
paragraph.items.add(bookmarkEnd);

// Add text after bookmark
paragraph.appendText(
  ' Using Northwind, you can become familiar with how a relational database is structured and how the database objects work together to help you enter, store, manipulate, and print your data.'
);

// Save
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Obtaining a bookmark instance

The following code example shows how to retrieve an instance of a bookmark from a Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Color } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Get bookmark by name
let bookmark = document.bookmarks.findByName('Northwind');

if (bookmark) {
  // Change paragraph background color
  bookmark.bookmarkStart.ownerParagraph.paragraphFormat.backColor = Color.AliceBlue;
}
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Get bookmark by name
let bookmark = document.bookmarks.findByName('Northwind');

if (bookmark) {
  // Change paragraph background color
  bookmark.bookmarkStart.ownerParagraph.paragraphFormat.backColor = ej.docx.Color.AliceBlue;
}
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Removing a bookmark from a Word document

The following code example shows how to remove a bookmark from a Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Get bookmark by name
let bookmark = document.bookmarks.findByName('Northwind');

if (bookmark) {
  // Removes the bookmark named "Northwind" from Word document.
  document.bookmarks.remove(bookmark);
}
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Get bookmark by name
let bookmark = document.bookmarks.findByName('Northwind');

if (bookmark) {
  // Removes the bookmark named "Northwind" from Word document.
  document.bookmarks.remove(bookmark);
}
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Retrieving contents within a bookmark

You can navigate to a bookmark using `BookmarksNavigator` and retrieve its contents as a `TextBodyPart` using `getBookmarkContent()`, or as a `WordDocumentPart` using `getContent()`.

The following code example shows how to retrieve bookmark contents as a `TextBodyPart` and add them to a new section.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Get the bookmark content
const part = bookmarkNavigator.getBookmarkContent();

// Add the retrieved content into a new section
const section = document.addSection();

for (let i = 0; i < part.bodyItems.count; i++) {
    section.body.items.add(part.bodyItems[i]);
}
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Get the bookmark content
const part = bookmarkNavigator.getBookmarkContent();

// Add the retrieved content into a new section
const section = document.addSection();

for (let i = 0; i < part.bodyItems.count; i++) {
    section.body.items.add(part.bodyItems[i]);
}
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

The following code example shows how to retrieve bookmark contents as a `WordDocumentPart` and save it as a separate Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Create the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Gets the bookmark content as WordDocumentPart
const wordDocumentPart = bookmarkNavigator.getContent();

// Saves the WordDocumentPart as a separate Word document
const newDocument = wordDocumentPart.getAsWordDocument();

newDocument.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Create the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Gets the bookmark content as WordDocumentPart
const wordDocumentPart = bookmarkNavigator.getContent();

// Saves the WordDocumentPart as a separate Word document
const newDocument = wordDocumentPart.getAsWordDocument();

newDocument.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Retrieving bookmark contents within a table

You can retrieve bookmark contents spanning specific columns within a table by setting `firstColumn` and `lastColumn` on `currentBookmark`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator, Table } from '@syncfusion/ej2-docx';

let document = WordDocument.create();

// Inserts a new table with bookmark
const table = createTable(document);

// Creates the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new BookmarksNavigator(document);

// Moves the virtual cursor to the location before the end of the bookmark "BkmkInTable"
bookmarkNavigator.moveToBookmark('BkmkInTable');

// Sets the column index where the bookmark starts within the table
bookmarkNavigator.currentBookmark.firstColumn = 1;

// Sets the column index where the bookmark ends within the table
bookmarkNavigator.currentBookmark.lastColumn = 4;

// Get the bookmark content
const part = bookmarkNavigator.getBookmarkContent();
// Add the retrieved content into a new section
const section = document.addSection();

for (let i = 0; i < part.bodyItems.count; i++) {
    section.body.items.add(part.bodyItems[i]);
}
document.save('Result.docx');

function createTable(document: WordDocument): Table {
    // Adds a new table into Word document
    const table = document.lastSection.body.appendTable();

    // Specifies the total number of rows & columns
    table.resetCells(5, 5);

    // Accesses the cells and adds content
    table.rows[0].cells[0].appendParagraph().appendText('Supplier ID');
    table.rows[0].cells[1].appendParagraph().appendText('Company Name');

    let paragraph = table.rows[0].cells[2].appendParagraph();

    // Appends a bookmark start in third cell of first row
    paragraph.appendBookmarkStart('BkmkInTable');
    paragraph.appendText('Contact Name');

    table.rows[0].cells[3].appendParagraph().appendText('Address');
    table.rows[0].cells[4].appendParagraph().appendText('City');

    table.rows[1].cells[0].appendParagraph().appendText('1');
    table.rows[1].cells[1].appendParagraph().appendText('Exotic Liquids');
    table.rows[1].cells[2].appendParagraph().appendText('Charlotte Cooper');
    table.rows[1].cells[3].appendParagraph().appendText('49 Gilbert St.');
    table.rows[1].cells[4].appendParagraph().appendText('London');

    table.rows[2].cells[0].appendParagraph().appendText('2');
    table.rows[2].cells[1].appendParagraph().appendText('New Orleans Cajun Delights');
    table.rows[2].cells[2].appendParagraph().appendText('Shelley Burke');
    table.rows[2].cells[3].appendParagraph().appendText('P.O. Box 78934');
    table.rows[2].cells[4].appendParagraph().appendText('New Orleans');

    table.rows[3].cells[0].appendParagraph().appendText('3');
    table.rows[3].cells[1].appendParagraph().appendText("Grandma Kelly's Homestead");
    table.rows[3].cells[2].appendParagraph().appendText('Regina Murphy');
    table.rows[3].cells[3].appendParagraph().appendText('707 Oxford Rd.');
    table.rows[3].cells[4].appendParagraph().appendText('Ann Arbor');

    table.rows[4].cells[0].appendParagraph().appendText('4');
    table.rows[4].cells[1].appendParagraph().appendText('Tokyo Traders');

    paragraph = table.rows[4].cells[2].appendParagraph();

    // Appends a bookmark end in third cell of last row
    paragraph.appendBookmarkEnd('BkmkInTable');
    paragraph.appendText('Yoshi Nagase');

    table.rows[4].cells[3].appendParagraph().appendText('9-8 Sekimai Musashino - shi');
    table.rows[4].cells[4].appendParagraph().appendText('Tokyo');

    return table;
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.create();

// Inserts a new table with bookmark
const table = createTable(document);

// Creates the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Moves the virtual cursor to the location before the end of the bookmark "BkmkInTable"
bookmarkNavigator.moveToBookmark('BkmkInTable');

// Sets the column index where the bookmark starts within the table
bookmarkNavigator.currentBookmark.firstColumn = 1;

// Sets the column index where the bookmark ends within the table
bookmarkNavigator.currentBookmark.lastColumn = 4;

// Get the bookmark content
const part = bookmarkNavigator.getBookmarkContent();
// Add the retrieved content into a new section
const section = document.addSection();

for (let i = 0; i < part.bodyItems.count; i++) {
    section.body.items.add(part.bodyItems[i]);
}
document.save('Result.docx');

function createTable(document) {
    // Adds a new table into Word document
    const table = document.lastSection.body.appendTable();

    // Specifies the total number of rows & columns
    table.resetCells(5, 5);

    // Accesses the cells and adds content
    table.rows[0].cells[0].appendParagraph().appendText('Supplier ID');
    table.rows[0].cells[1].appendParagraph().appendText('Company Name');

    let paragraph = table.rows[0].cells[2].appendParagraph();

    // Appends a bookmark start in third cell of first row
    paragraph.appendBookmarkStart('BkmkInTable');
    paragraph.appendText('Contact Name');

    table.rows[0].cells[3].appendParagraph().appendText('Address');
    table.rows[0].cells[4].appendParagraph().appendText('City');

    table.rows[1].cells[0].appendParagraph().appendText('1');
    table.rows[1].cells[1].appendParagraph().appendText('Exotic Liquids');
    table.rows[1].cells[2].appendParagraph().appendText('Charlotte Cooper');
    table.rows[1].cells[3].appendParagraph().appendText('49 Gilbert St.');
    table.rows[1].cells[4].appendParagraph().appendText('London');

    table.rows[2].cells[0].appendParagraph().appendText('2');
    table.rows[2].cells[1].appendParagraph().appendText('New Orleans Cajun Delights');
    table.rows[2].cells[2].appendParagraph().appendText('Shelley Burke');
    table.rows[2].cells[3].appendParagraph().appendText('P.O. Box 78934');
    table.rows[2].cells[4].appendParagraph().appendText('New Orleans');

    table.rows[3].cells[0].appendParagraph().appendText('3');
    table.rows[3].cells[1].appendParagraph().appendText("Grandma Kelly's Homestead");
    table.rows[3].cells[2].appendParagraph().appendText('Regina Murphy');
    table.rows[3].cells[3].appendParagraph().appendText('707 Oxford Rd.');
    table.rows[3].cells[4].appendParagraph().appendText('Ann Arbor');

    table.rows[4].cells[0].appendParagraph().appendText('4');
    table.rows[4].cells[1].appendParagraph().appendText('Tokyo Traders');

    paragraph = table.rows[4].cells[2].appendParagraph();

    // Appends a bookmark end in third cell of last row
    paragraph.appendBookmarkEnd('BkmkInTable');
    paragraph.appendText('Yoshi Nagase');

    table.rows[4].cells[3].appendParagraph().appendText('9-8 Sekimai Musashino - shi');
    table.rows[4].cells[4].appendParagraph().appendText('Tokyo');

    return table;
}
{% endhighlight %}
{% endtabs %}

## Inserting content into a bookmark

You can insert text, images, paragraphs, tables, or `TextBodyPart` instances into a bookmark using `BookmarksNavigator`.

### Inserting text

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Inserts a new text before the bookmark end of the bookmark
bookmarkNavigator.insertText(' Northwind Database is a set of tables containing data fitted into predefined categories.');

document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Inserts a new text before the bookmark end of the bookmark
bookmarkNavigator.insertText(' Northwind Database is a set of tables containing data fitted into predefined categories.');

document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

### Inserting an image

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator, ParagraphItemType, Picture } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
let bookmarkNavigator = new BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

let picture = bookmarkNavigator.insertParagraphItem(ParagraphItemType.Image) as Picture;
let response = await fetch('Northwind.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
picture.loadImage(imageBytes);
picture.width = 40;
picture.height = 30;

document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
let bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

let picture = bookmarkNavigator.insertParagraphItem(ej.docx.ParagraphItemType.Image);
let response = await fetch('Northwind.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
picture.loadImage(imageBytes);
picture.width = 40;
picture.height = 30;

document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

### Inserting a paragraph

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator, Paragraph } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
let bookmarkNavigator = new BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Inserts a new paragraph before the bookmark start
let paragraph = new Paragraph(document);
paragraph.appendText('Northwind Database is a set of tables containing data fitted into predefined categories.');
bookmarkNavigator.insertParagraph(paragraph);

document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
let bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Inserts a new paragraph before the bookmark start
let paragraph = new ej.docx.Paragraph(document);
paragraph.appendText('Northwind Database is a set of tables containing data fitted into predefined categories.');
bookmarkNavigator.insertParagraph(paragraph);

document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

### Inserting a table

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator, Paragraph, Table } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
let bookmarkNavigator = new BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Inserts a new paragraph before the bookmark start
let paragraph = new Paragraph(document);
paragraph.appendText('Northwind Database Contains the following tables:');
bookmarkNavigator.insertParagraph(paragraph);

// Inserts a new table before the bookmark end
let table = new Table(document);
table.resetCells(3, 2);
table.rows[0].cells[0].appendParagraph().appendText('Suppliers');
table.rows[0].cells[1].appendParagraph().appendText('2');
table.rows[1].cells[0].appendParagraph().appendText('Customers');
table.rows[1].cells[1].appendParagraph().appendText('1');
table.rows[2].cells[0].appendParagraph().appendText('Employees');
table.rows[2].cells[1].appendParagraph().appendText('3');
bookmarkNavigator.insertTable(table);

document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);
// Create the bookmark navigator instance to access the bookmark
let bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Move the virtual cursor to the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Inserts a new paragraph before the bookmark start
let paragraph = new ej.docx.Paragraph(document);
paragraph.appendText('Northwind Database Contains the following tables:');
bookmarkNavigator.insertParagraph(paragraph);

// Inserts a new table before the bookmark end
let table = new ej.docx.Table(document);
table.resetCells(3, 2);
table.rows[0].cells[0].appendParagraph().appendText('Suppliers');
table.rows[0].cells[1].appendParagraph().appendText('2');
table.rows[1].cells[0].appendParagraph().appendText('Customers');
table.rows[1].cells[1].appendParagraph().appendText('1');
table.rows[2].cells[0].appendParagraph().appendText('Employees');
table.rows[2].cells[1].appendParagraph().appendText('3');
bookmarkNavigator.insertTable(table);

document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

### Inserting a TextBodyPart

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Creates the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new BookmarksNavigator(document);

// Moves the virtual cursor to the location before the end of the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Get the bookmark content
const part = bookmarkNavigator.getBookmarkContent();
document.addSection();

let paragraph = document.lastSection.body.appendParagraph();
paragraph.appendText('Northwind Database is a set of tables containing data fitted into predefined categories.');

// Adds the new bookmark into Word document
paragraph.appendBookmarkStart('bookmark_empty');
paragraph.appendBookmarkEnd('bookmark_empty');

// Moves the virtual cursor to the location after the start of the bookmark "bookmark_empty"
bookmarkNavigator.moveToBookmark('bookmark_empty', true, true);

// Inserts the text body part after the bookmark start
bookmarkNavigator.insertTextBodyPart(part);

document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Creates the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Moves the virtual cursor to the location before the end of the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Get the bookmark content
const part = bookmarkNavigator.getBookmarkContent();
document.addSection();

let paragraph = document.lastSection.body.appendParagraph();
paragraph.appendText('Northwind Database is a set of tables containing data fitted into predefined categories.');

// Adds the new bookmark into Word document
paragraph.appendBookmarkStart('bookmark_empty');
paragraph.appendBookmarkEnd('bookmark_empty');

// Moves the virtual cursor to the location after the start of the bookmark "bookmark_empty"
bookmarkNavigator.moveToBookmark('bookmark_empty', true, true);

// Inserts the text body part after the bookmark start
bookmarkNavigator.insertTextBodyPart(part);

document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Deleting content from a bookmark

You can delete the content inside a bookmark using `deleteBookmarkContent()`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Creates the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new BookmarksNavigator(document);

// Moves the virtual cursor to the location before the end of the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Deletes bookmark content without deleting the format in the target document.
bookmarkNavigator.deleteBookmarkContent(true);

document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Creates the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Moves the virtual cursor to the location before the end of the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Deletes bookmark content without deleting the format in the target document.
bookmarkNavigator.deleteBookmarkContent(true);

document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Replacing content in a bookmark

You can replace the content of a bookmark with a `TextBodyPart` using `replaceBookmarkContent()`, or with a `WordDocumentPart` using `replaceContent()`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Creates the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new BookmarksNavigator(document);

// Moves the virtual cursor to the location before the end of the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Get the bookmark content
const part = bookmarkNavigator.getBookmarkContent();
document.addSection();

let paragraph = document.lastSection.body.appendParagraph();
paragraph.appendText('Northwind Database is a set of tables containing data fitted into predefined categories.');

// Adds the new bookmark into Word document
paragraph.appendBookmarkStart('bookmark_empty');
paragraph.appendBookmarkEnd('bookmark_empty');

// Moves the virtual cursor to the location after the start of the bookmark "bookmark_empty"
bookmarkNavigator.moveToBookmark('bookmark_empty', true, true);

// Replaces the bookmark content with text body part
bookmarkNavigator.replaceBookmarkContent(part);

document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Creates the bookmark navigator instance to access the bookmark
const bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Moves the virtual cursor to the location before the end of the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Get the bookmark content
const part = bookmarkNavigator.getBookmarkContent();
document.addSection();

let paragraph = document.lastSection.body.appendParagraph();
paragraph.appendText('Northwind Database is a set of tables containing data fitted into predefined categories.');

// Adds the new bookmark into Word document
paragraph.appendBookmarkStart('bookmark_empty');
paragraph.appendBookmarkEnd('bookmark_empty');

// Moves the virtual cursor to the location after the start of the bookmark "bookmark_empty"
bookmarkNavigator.moveToBookmark('bookmark_empty', true, true);

// Replaces the bookmark content with text body part
bookmarkNavigator.replaceBookmarkContent(part);

document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

The following code example shows how to replace bookmark content with a `WordDocumentPart` from another document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BookmarksNavigator } from '@syncfusion/ej2-docx';

// Load the template document with bookmark "Northwind"
let templateDocument = WordDocument.open(templateData);

// Create the bookmark navigator instance to access the bookmark
let bookmarkNavigator = new BookmarksNavigator(templateDocument);

// Move the virtual cursor to the location before the end of the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Gets the bookmark content as WordDocumentPart
const wordDocumentPart = bookmarkNavigator.getContent();

// Load the document with bookmark "NorthwindDB"
let document = WordDocument.open(data);

// Create the bookmark navigator instance to access the bookmark
bookmarkNavigator = new BookmarksNavigator(document);

// Move the virtual cursor to the location before the end of the bookmark "NorthwindDB"
bookmarkNavigator.moveToBookmark('NorthwindDB');

// Replace the bookmark content with WordDocumentPart
bookmarkNavigator.replaceContent(wordDocumentPart);

document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load the template document with bookmark "Northwind"
let templateDocument = ej.docx.WordDocument.open(templateData);

// Create the bookmark navigator instance to access the bookmark
let bookmarkNavigator = new ej.docx.BookmarksNavigator(templateDocument);

// Move the virtual cursor to the location before the end of the bookmark "Northwind"
bookmarkNavigator.moveToBookmark('Northwind');

// Gets the bookmark content as WordDocumentPart
const wordDocumentPart = bookmarkNavigator.getContent();

// Load the document with bookmark "NorthwindDB"
let document = ej.docx.WordDocument.open(data);

// Create the bookmark navigator instance to access the bookmark
bookmarkNavigator = new ej.docx.BookmarksNavigator(document);

// Move the virtual cursor to the location before the end of the bookmark "NorthwindDB"
bookmarkNavigator.moveToBookmark('NorthwindDB');

// Replace the bookmark content with WordDocumentPart
bookmarkNavigator.replaceContent(wordDocumentPart);

document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Bookmark end positioning options

You can control the position of a bookmark end relative to paragraph, cell, row, or table marks using `isAfterParagraphMark`, `isAfterCellMark`, `isAfterRowMark`, and `isAfterTableMark`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

let document = WordDocument.create();
let section = document.lastSection;
let paragraph = document.lastParagraph;
paragraph.appendBookmarkStart('ParagraphBookmark');
paragraph.appendText('Paragraph content');

let bookmarkEnd = paragraph.appendBookmarkEnd('ParagraphBookmark');
bookmarkEnd.isAfterParagraphMark = true;

// Creates a 2 x 2 table
const table = section.body.appendTable();
table.resetCells(2, 2);

// Adds a bookmark at the final content position of the first cell
let cellParagraph = table.rows[0].cells[0].appendParagraph();
cellParagraph.appendBookmarkStart('CellBookmark');
cellParagraph.appendText('Cell content');

bookmarkEnd = cellParagraph.appendBookmarkEnd('CellBookmark');
bookmarkEnd.isAfterCellMark = true;

table.rows[0].cells[1].appendParagraph().appendText('Row content');

// Adds a bookmark in the final cell of the first row
let rowParagraph = table.rows[0].cells[1].appendParagraph();
rowParagraph.appendBookmarkStart('RowBookmark');
rowParagraph.appendText('End of row');

bookmarkEnd = rowParagraph.appendBookmarkEnd('RowBookmark');
bookmarkEnd.isAfterRowMark = true;

table.rows[1].cells[0].appendParagraph().appendText('Next row');

// Adds a bookmark in the final cell of the final row
let tableParagraph = table.rows[1].cells[1].appendParagraph();
tableParagraph.appendBookmarkStart('TableBookmark');
tableParagraph.appendText('End of table');

bookmarkEnd = tableParagraph.appendBookmarkEnd('TableBookmark');
bookmarkEnd.isAfterTableMark = true;

document.save('BookmarkEndPositions.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.create();
let section = document.lastSection;
let paragraph = document.lastParagraph;
paragraph.appendBookmarkStart('ParagraphBookmark');
paragraph.appendText('Paragraph content');

let bookmarkEnd = paragraph.appendBookmarkEnd('ParagraphBookmark');
bookmarkEnd.isAfterParagraphMark = true;

// Creates a 2 x 2 table
const table = section.body.appendTable();
table.resetCells(2, 2);

// Adds a bookmark at the final content position of the first cell
let cellParagraph = table.rows[0].cells[0].appendParagraph();
cellParagraph.appendBookmarkStart('CellBookmark');
cellParagraph.appendText('Cell content');

bookmarkEnd = cellParagraph.appendBookmarkEnd('CellBookmark');
bookmarkEnd.isAfterCellMark = true;

table.rows[0].cells[1].appendParagraph().appendText('Row content');

// Adds a bookmark in the final cell of the first row
let rowParagraph = table.rows[0].cells[1].appendParagraph();
rowParagraph.appendBookmarkStart('RowBookmark');
rowParagraph.appendText('End of row');

bookmarkEnd = rowParagraph.appendBookmarkEnd('RowBookmark');
bookmarkEnd.isAfterRowMark = true;

table.rows[1].cells[0].appendParagraph().appendText('Next row');

// Adds a bookmark in the final cell of the final row
let tableParagraph = table.rows[1].cells[1].appendParagraph();
tableParagraph.appendBookmarkStart('TableBookmark');
tableParagraph.appendText('End of table');

bookmarkEnd = tableParagraph.appendBookmarkEnd('TableBookmark');
bookmarkEnd.isAfterTableMark = true;

document.save('BookmarkEndPositions.docx');
{% endhighlight %}
{% endtabs %}
