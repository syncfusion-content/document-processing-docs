---
title: Footnotes and Endnotes in JavaScript Word | Syncfusion
description: Learn how to add, modify, format, and remove footnotes and endnotes in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Footnotes and Endnotes in JavaScript Word Library

A footnote gives additional information about text at the bottom of the page. An endnote gives the same kind of information at the end of the document or section. The JavaScript Word library represents both with the `Footnote` class. The `FootnoteType` value decides whether the note is a footnote or an endnote.

## Adding footnotes

The following code example shows how to add a footnote to a paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Paragraph, FootnoteType, SubSuperScript } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Get the first section
let section = document.sections[0];

// Add a heading paragraph
let paragraph = section.body.appendParagraph();
paragraph.appendText('Working with footnotes');
paragraph.applyStyle('Heading1');

// Add a content paragraph
paragraph = section.body.appendParagraph();

// Append a footnote
let footnote = paragraph.appendFootnote(FootnoteType.Footnote);

// Set the formatting of the footnote reference mark
footnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;

// Add the paragraph text
let text = paragraph.appendText('Sample content for footnotes');
text.characterFormat.bold = true;

// Add the footnote content
let footnoteParagraph = footnote.body.items[0] as Paragraph;
footnoteParagraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Save the Word document
document.save('Footnote.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Get the first section
let section = document.sections[0];

// Add a heading paragraph
let paragraph = section.body.appendParagraph();
paragraph.appendText('Working with footnotes');
paragraph.applyStyle('Heading1');

// Add a content paragraph
paragraph = section.body.appendParagraph();

// Append a footnote
let footnote = paragraph.appendFootnote(ej.docx.FootnoteType.Footnote);

// Set the formatting of the footnote reference mark
footnote.markerCharacterFormat.subSuperScript = ej.docx.SubSuperScript.SuperScript;

// Add the paragraph text
let text = paragraph.appendText('Sample content for footnotes');
text.characterFormat.bold = true;

// Add the footnote content
let footnoteParagraph = footnote.body.items[0];
footnoteParagraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Save the Word document
document.save('Footnote.docx');
{% endhighlight %}
{% endtabs %}

## Adding endnotes

The following code example shows how to add an endnote to a paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Paragraph, FootnoteType, SubSuperScript } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Get the first section
let section = document.sections[0];

// Add a heading paragraph
let paragraph = section.body.appendParagraph();
paragraph.appendText('Working with endnotes');
paragraph.applyStyle('Heading1');

// Add a content paragraph
paragraph = section.body.appendParagraph();

// Append an endnote
let endnote = paragraph.appendFootnote(FootnoteType.Endnote);

// Set the formatting of the endnote reference mark
endnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;

// Add the paragraph text
let text = paragraph.appendText('Sample content for endnotes');
text.characterFormat.bold = true;

// Add the endnote content
let endnoteParagraph = endnote.body.items[0] as Paragraph;
endnoteParagraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Save the Word document
document.save('Endnote.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Get the first section
let section = document.sections[0];

// Add a heading paragraph
let paragraph = section.body.appendParagraph();
paragraph.appendText('Working with endnotes');
paragraph.applyStyle('Heading1');

// Add a content paragraph
paragraph = section.body.appendParagraph();

// Append an endnote
let endnote = paragraph.appendFootnote(ej.docx.FootnoteType.Endnote);

// Set the formatting of the endnote reference mark
endnote.markerCharacterFormat.subSuperScript = ej.docx.SubSuperScript.SuperScript;

// Add the paragraph text
let text = paragraph.appendText('Sample content for endnotes');
text.characterFormat.bold = true;

// Add the endnote content
let endnoteParagraph = endnote.body.items[0];
endnoteParagraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Save the Word document
document.save('Endnote.docx');
{% endhighlight %}
{% endtabs %}

## Set footnotes and endnotes position

You can set the number format and position of footnotes and endnotes with the `WordDocument` properties. The following code example shows how to set them.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {
    WordDocument, Paragraph, FootnoteType, SubSuperScript, FootEndnoteNumberFormat,
    FootnotePosition, EndnotePosition, SectionBreakCode
} from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// First section
let section = document.sections[0];

// First paragraph
let paragraph = section.body.appendParagraph();
paragraph.appendText('First paragraph in First section');

// Append a footnote
let footnote = paragraph.appendFootnote(FootnoteType.Footnote);
footnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;

// Set the footnote number format
document.footnoteNumberFormat = FootEndnoteNumberFormat.Arabic;

// Add the footnote content
let footnoteParagraph = footnote.body.items[0] as Paragraph;
footnoteParagraph.appendText('Footnote content');

// Set the footnote position
document.footnotePosition = FootnotePosition.PrintImmediatelyBeneathText;

// Second section
section = document.addSection();

// Paragraph in the second section
paragraph = section.body.appendParagraph();
paragraph.appendText('Paragraph in Second section.');

// Append an endnote
let endnote = paragraph.appendFootnote(FootnoteType.Endnote);
endnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;

// Set the endnote number format
document.endnoteNumberFormat = FootEndnoteNumberFormat.LowerCaseRoman;

// Add the endnote content
let endnoteParagraph = endnote.body.items[0] as Paragraph;
endnoteParagraph.appendText('Endnote of second section');

// Set the endnote position
document.endnotePosition = EndnotePosition.DisplayEndOfSection;

// Third section
section = document.addSection();
section.breakCode = SectionBreakCode.NewPage;

// Paragraph in the third section
paragraph = section.body.appendParagraph();
paragraph.appendText('Paragraph in third Section.');

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// First section
let section = document.sections[0];

// First paragraph
let paragraph = section.body.appendParagraph();
paragraph.appendText('First paragraph in First section');

// Append a footnote
let footnote = paragraph.appendFootnote(ej.docx.FootnoteType.Footnote);
footnote.markerCharacterFormat.subSuperScript = ej.docx.SubSuperScript.SuperScript;

// Set the footnote number format
document.footnoteNumberFormat = ej.docx.FootEndnoteNumberFormat.Arabic;

// Add the footnote content
let footnoteParagraph = footnote.body.items[0];
footnoteParagraph.appendText('Footnote content');

// Set the footnote position
document.footnotePosition = ej.docx.FootnotePosition.PrintImmediatelyBeneathText;

// Second section
section = document.addSection();

// Paragraph in the second section
paragraph = section.body.appendParagraph();
paragraph.appendText('Paragraph in Second section.');

// Append an endnote
let endnote = paragraph.appendFootnote(ej.docx.FootnoteType.Endnote);
endnote.markerCharacterFormat.subSuperScript = ej.docx.SubSuperScript.SuperScript;

// Set the endnote number format
document.endnoteNumberFormat = ej.docx.FootEndnoteNumberFormat.LowerCaseRoman;

// Add the endnote content
let endnoteParagraph = endnote.body.items[0];
endnoteParagraph.appendText('Endnote of second section');

// Set the endnote position
document.endnotePosition = ej.docx.EndnotePosition.DisplayEndOfSection;

// Third section
section = document.addSection();
section.breakCode = ej.docx.SectionBreakCode.NewPage;

// Paragraph in the third section
paragraph = section.body.appendParagraph();
paragraph.appendText('Paragraph in third Section.');

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Footnote and endnote separators

A separator is the line that divides the body text from the footnotes. You can replace the content of the default separator. The following code example shows how to change the footnote separator.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Paragraph, FootnoteType, SubSuperScript } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Get the first section
let section = document.sections[0];

// Add a heading paragraph
let paragraph = section.body.appendParagraph();
paragraph.appendText('Working with footnotes');
paragraph.applyStyle('Heading1');

// Add a content paragraph
paragraph = section.body.appendParagraph();

// Append a footnote
let footnote = paragraph.appendFootnote(FootnoteType.Footnote);

// Get the footnote separator and replace its default content
let separator = document.footnotes.separator;
separator.paragraphs[0].text = 'Footnote separator';

// Set the formatting of the footnote reference mark
footnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;

// Add the paragraph content
paragraph.appendText('Sample content for footnotes').characterFormat.bold = true;

// Add the footnote content
let footnoteParagraph = footnote.body.items[0] as Paragraph;
footnoteParagraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Get the first section
let section = document.sections[0];

// Add a heading paragraph
let paragraph = section.body.appendParagraph();
paragraph.appendText('Working with footnotes');
paragraph.applyStyle('Heading1');

// Add a content paragraph
paragraph = section.body.appendParagraph();

// Append a footnote
let footnote = paragraph.appendFootnote(ej.docx.FootnoteType.Footnote);

// Get the footnote separator and replace its default content
let separator = document.footnotes.separator;
separator.paragraphs[0].text = 'Footnote separator';

// Set the formatting of the footnote reference mark
footnote.markerCharacterFormat.subSuperScript = ej.docx.SubSuperScript.SuperScript;

// Add the paragraph content
paragraph.appendText('Sample content for footnotes').characterFormat.bold = true;

// Add the footnote content
let footnoteParagraph = footnote.body.items[0];
footnoteParagraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Modify footnote and endnote content

The following code example shows how to replace the content of an existing footnote and endnote.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Footnote, SubSuperScript } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Access the paragraph that contains the footnote
let paragraph = document.sections[0].body.paragraphs[6];

// Access the footnote in the paragraph
let footnote = paragraph.items[0] as Footnote;

// Clear the existing footnote content
footnote.body.items.clear();

// Add a new footnote paragraph
let footnoteParagraph = footnote.body.appendParagraph();

// Set the formatting of the footnote reference mark
footnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;

// Append the modified footnote text
footnoteParagraph.appendText(' Footnote is modified.');

// Access the paragraph that contains the endnote
paragraph = document.sections[2].body.paragraphs[1];

// Access the endnote in the paragraph
let endnote = paragraph.items[0] as Footnote;

// Clear the existing endnote content
endnote.body.items.clear();

// Add a new endnote paragraph
let endnoteParagraph = endnote.body.appendParagraph();

// Set the formatting of the endnote reference mark
endnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;

// Append the modified endnote text
endnoteParagraph.appendText(' Endnote is modified.');

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Access the paragraph that contains the footnote
let paragraph = document.sections[0].body.paragraphs[6];

// Access the footnote in the paragraph
let footnote = paragraph.items[0];

// Clear the existing footnote content
footnote.body.items.clear();

// Add a new footnote paragraph
let footnoteParagraph = footnote.body.appendParagraph();

// Set the formatting of the footnote reference mark
footnote.markerCharacterFormat.subSuperScript = ej.docx.SubSuperScript.SuperScript;

// Append the modified footnote text
footnoteParagraph.appendText(' Footnote is modified.');

// Access the paragraph that contains the endnote
paragraph = document.sections[2].body.paragraphs[1];

// Access the endnote in the paragraph
let endnote = paragraph.items[0];

// Clear the existing endnote content
endnote.body.items.clear();

// Add a new endnote paragraph
let endnoteParagraph = endnote.body.appendParagraph();

// Set the formatting of the endnote reference mark
endnote.markerCharacterFormat.subSuperScript = ej.docx.SubSuperScript.SuperScript;

// Append the modified endnote text
endnoteParagraph.appendText(' Endnote is modified.');

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Removing footnotes and endnotes

Footnotes and endnotes are paragraph items. To remove them, iterate through the body items of each section, including the items in tables and block content controls, and remove each `Footnote` item.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {
    WordDocument, Body, Paragraph, Table, BlockContentControl, Footnote, ParagraphItemCollection
} from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Remove all footnotes and endnotes
removeFootnoteEndnote(document);

// Save the Word document
document.save('Result.docx');

function removeFootnoteEndnote(document: WordDocument): void {
    for (let section of document.sections) {
        removeFromBody(section.body);
    }
}

function removeFromBody(body: Body): void {
    for (let i = body.items.count - 1; i >= 0; i--) {
        let item = body.items[i];
        if (item instanceof Paragraph) {
            removeFromParagraph(item.items);
        } else if (item instanceof Table) {
            removeFromTable(item);
        } else if (item instanceof BlockContentControl) {
            removeFromBody(item.body);
        }
    }
}

function removeFromParagraph(paraItems: ParagraphItemCollection): void {
    for (let i = paraItems.count - 1; i >= 0; i--) {
        if (paraItems[i] instanceof Footnote) {
            paraItems.removeAt(i);
        }
    }
}

function removeFromTable(table: Table): void {
    for (let row of table.rows) {
        for (let cell of row.cells) {
            removeFromBody(cell);
        }
    }
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Remove all footnotes and endnotes
removeFootnoteEndnote(document);

// Save the Word document
document.save('Result.docx');

function removeFootnoteEndnote(document) {
    for (let section of document.sections) {
        removeFromBody(section.body);
    }
}

function removeFromBody(body) {
    for (let i = body.items.count - 1; i >= 0; i--) {
        let item = body.items[i];
        if (item instanceof ej.docx.Paragraph) {
            removeFromParagraph(item.items);
        } else if (item instanceof ej.docx.Table) {
            removeFromTable(item);
        } else if (item instanceof ej.docx.BlockContentControl) {
            removeFromBody(item.body);
        }
    }
}

function removeFromParagraph(paraItems) {
    for (let i = paraItems.count - 1; i >= 0; i--) {
        if (paraItems[i] instanceof ej.docx.Footnote) {
            paraItems.removeAt(i);
        }
    }
}

function removeFromTable(table) {
    for (let row of table.rows) {
        for (let cell of row.cells) {
            removeFromBody(cell);
        }
    }
}
{% endhighlight %}
{% endtabs %}
