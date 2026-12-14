---
title: Paragraphs in JavaScript Word | Syncfusion
description: Learn how to work with paragraphs, paragraph formatting, text runs, styles, and tab stops in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Paragraphs in JavaScript Word Library

Paragraph is the basic element in a Word document that contains textual and graphical content. Each paragraph has its own formatting such as line spacing, alignment, indentation, and more. It can also contain various child elements, including text, images, hyperlinks, shapes, fields, and more.

## Add a new paragraph

The following code example shows how to add a new paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Create a new document
let document = WordDocument.create();
let section = document.sections[0];
// Get paragraph and append text to it
let paragraph = section.body.paragraphs[0];
paragraph.appendText('Adding new paragraph to the document');

// Save the document
await document.save('Sample.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new document
let document = ej.docx.WordDocument.create();
let section = document.sections[0];
// Get paragraph and append text to it
let paragraph = section.body.paragraphs[0];
paragraph.appendText('Adding new paragraph to the document');

// Save the document
await document.save('Sample.docx');
{% endhighlight %}
{% endtabs %}

## Modify an existing paragraph

The following code example shows how to modify an existing paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, TextRange } from '@syncfusion/ej2-docx';

// Load an existing document
let document = WordDocument.open(data);

let section = document.sections[0];
let paragraph = section.body.paragraphs[0];

// Apply bold formatting to the first text range
for (let item of paragraph.items) {
    if (item instanceof TextRange) {
        item.characterFormat.bold = true;
        break;
    }
}

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing document
let document = ej.docx.WordDocument.open(data);

let section = document.sections[0];
let paragraph = section.body.paragraphs[0];

// Apply bold formatting to the first text range
for (let item of paragraph.items) {
    if (item instanceof ej.docx.TextRange) {
        item.characterFormat.bold = true;
        break;
    }
}

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% endtabs %}

## Applying paragraph formatting

As in Microsoft Word, the Word library provides support for paragraph formatting options such as line spacing, indentation, spacing before and after, keep with next, and more.

The following code example shows how to apply formatting to a paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Color, Paragraph, ParagraphAlignment } from '@syncfusion/ej2-docx';

// Load the document
let document = WordDocument.open(data);
let bodyItems = document.sections[0].body.items;

// Apply spacing, indentation, shading, and alignment to paragraph 5 (index 4)
let paragraph5 = bodyItems[4];
if (paragraph5 instanceof Paragraph) {
    paragraph5.paragraphFormat.beforeSpacing = 18;
    paragraph5.paragraphFormat.afterSpacing = 18;
    paragraph5.paragraphFormat.lineSpacing = 10;
    paragraph5.paragraphFormat.firstLineIndent = 10;
    paragraph5.paragraphFormat.backColor = Color.LightGray;
    paragraph5.paragraphFormat.horizontalAlignment = ParagraphAlignment.Right;
}

// Keep paragraph 7 (index 6) with the next paragraph
let paragraph7 = bodyItems[6];
if (paragraph7 instanceof Paragraph) {
    paragraph7.paragraphFormat.keepFollow = true;
}

// Keep paragraph 8 (index 7) lines together
let paragraph8 = bodyItems[7];
if (paragraph8 instanceof Paragraph) {
    paragraph8.paragraphFormat.keepLines = true;
}

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load the document
let document = ej.docx.WordDocument.open(data);
let bodyItems = document.sections[0].body.items;

// Apply spacing, indentation, shading, and alignment to paragraph 5 (index 4)
let paragraph5 = bodyItems[4];
if (paragraph5 instanceof ej.docx.Paragraph) {
    paragraph5.paragraphFormat.beforeSpacing = 18;
    paragraph5.paragraphFormat.afterSpacing = 18;
    paragraph5.paragraphFormat.lineSpacing = 10;
    paragraph5.paragraphFormat.firstLineIndent = 10;
    paragraph5.paragraphFormat.backColor = ej.docx.Color.LightGray;
    paragraph5.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Right;
}

// Keep paragraph 7 (index 6) with the next paragraph
let paragraph7 = bodyItems[6];
if (paragraph7 instanceof ej.docx.Paragraph) {
    paragraph7.paragraphFormat.keepFollow = true;
}

// Keep paragraph 8 (index 7) lines together
let paragraph8 = bodyItems[7];
if (paragraph8 instanceof ej.docx.Paragraph) {
    paragraph8.paragraphFormat.keepLines = true;
}

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% endtabs %}

### Tab stop

A tab stop is a horizontal position that is set for aligning the text of a paragraph. A tab character causes the carriage to move to the next tab stop.

Each paragraph has its own tab stop collection to which new tab stops can be added and existing tab stops can be removed.

The following code example shows how to add tab stops to a paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, TabJustification, TabLeader } from '@syncfusion/ej2-docx';

// Create a new document and access the paragraph
let document = WordDocument.create();
let paragraph = document.sections[0].body.paragraphs[0];

// Add tab stops to the paragraph
paragraph.paragraphFormat.tabs.addTab(11, TabJustification.Left, TabLeader.Dot);
paragraph.paragraphFormat.tabs.addTab(62, TabJustification.Left, TabLeader.Single);

// Add text that uses the tab stops
paragraph.appendText('This sample\t illustrates the use of tabs in the paragraph. Tabs\t can be inserted or removed from the paragraph.');

// Optionally remove a tab stop by position
paragraph.paragraphFormat.tabs.removeByTabPosition(11);

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new document and access the paragraph
let document = ej.docx.WordDocument.create();
let paragraph = document.sections[0].body.paragraphs[0];

// Add tab stops to the paragraph
paragraph.paragraphFormat.tabs.addTab(11, ej.docx.TabJustification.Left, ej.docx.TabLeader.Dot);
paragraph.paragraphFormat.tabs.addTab(62, ej.docx.TabJustification.Left, ej.docx.TabLeader.Single);

// Add text that uses the tab stops
paragraph.appendText('This sample\t illustrates the use of tabs in the paragraph. Tabs\t can be inserted or removed from the paragraph.');

// Optionally remove a tab stop by position
paragraph.paragraphFormat.tabs.removeByTabPosition(11);

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% endtabs %}

### RTL paragraph

You can set the RTL (right-to-left) direction for a paragraph in a Word document.

The following code example shows how to set the RTL (right-to-left) direction for a paragraph in a Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Paragraph } from '@syncfusion/ej2-docx';

// Load an existing document
let document = WordDocument.open(data);

// Access the second body item (index 1)
let paragraph = document.sections[0].body.items[1];
let isRTL = paragraph.paragraphFormat.bidi; 

if (!isRTL) { 
paragraph.paragraphFormat.bidi = true; 

} 

// Save the document
await document.save('Sample.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing document
let document = ej.docx.WordDocument.open(data);

// Access the second body item (index 1)
let paragraph = document.sections[0].body.items[1];
let isRTL = paragraph.paragraphFormat.bidi; 

if (!isRTL) { 
paragraph.paragraphFormat.bidi = true; 

} 

// Save the document
await document.save('Sample.docx');
{% endhighlight %}
{% endtabs %}

## Working with styles

Styles define reusable character and paragraph formatting. You can access built-in styles, create custom paragraph styles, apply styles to paragraphs, and remove styles from a document.

### Access styles

The following code example shows how to access a style and modify its formatting.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Color, ParagraphStyle } from '@syncfusion/ej2-docx';

// Load an existing Word document
let document = WordDocument.open(data);

let styles = document.styles;
let style = styles.findByName('Heading1');
if (style instanceof ParagraphStyle) {
    style.characterFormat.textColor = Color.DarkBlue;
    style.paragraphFormat.firstLineIndent = 36;
}

// Save the document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing Word document
let document = ej.docx.WordDocument.open(data);

let styles = document.styles;
let style = styles.findByName('Heading1');
if (style instanceof ej.docx.ParagraphStyle) {
    style.characterFormat.textColor = ej.docx.Color.DarkBlue;
    style.paragraphFormat.firstLineIndent = 36;
}

// Save the document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

### Creating a new paragraph style

The following code example shows how to create a custom paragraph style and apply it.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Color, ParagraphAlignment } from '@syncfusion/ej2-docx';

// Load an existing Word document
let document = WordDocument.open(data);

// Create a custom paragraph style
let myStyle = document.styles.addParagraphStyle('MyStyle');
myStyle.characterFormat.fontSize = 16;
myStyle.characterFormat.textColor = Color.DarkBlue;
myStyle.paragraphFormat.horizontalAlignment = ParagraphAlignment.Right;

// Append content to the last paragraph
document.lastParagraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Apply the style to the paragraph
document.lastParagraph.applyStyle('MyStyle');

// Save the document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing Word document
let document = ej.docx.WordDocument.open(data);

// Create a custom paragraph style
let myStyle = document.styles.addParagraphStyle('MyStyle');
myStyle.characterFormat.fontSize = 16;
myStyle.characterFormat.textColor = ej.docx.Color.DarkBlue;
myStyle.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Right;

// Append content to the last paragraph
document.lastParagraph.appendText(
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);

// Apply the style to the paragraph
document.lastParagraph.applyStyle('MyStyle');

// Save the document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

### Applying built-in styles

The following code example shows how to apply a built-in style to a paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Load an existing Word document
let document = WordDocument.open(data);

// Apply the built-in Emphasis style
document.lastParagraph.applyStyle(BuiltInStyle.Emphasis);

// Save the document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing Word document
let document = ej.docx.WordDocument.open(data);

// Apply the built-in Emphasis style
document.lastParagraph.applyStyle(ej.docx.BuiltInStyle.Emphasis);

// Save the document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

### Remove styles

The following code example shows how to remove a style from a document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, ParagraphStyle } from '@syncfusion/ej2-docx';

// Load an existing Word document
let document = WordDocument.open(data);

let styles = document.styles;
let style = styles.findByName('Style1');
if (style instanceof ParagraphStyle) {
    style.remove();
}

// Save the document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing Word document
let document = ej.docx.WordDocument.open(data);

let styles = document.styles;
let style = styles.findByName('Style1');
if (style instanceof ej.docx.ParagraphStyle) {
    style.remove();
}

// Save the document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Working with text

Text within a paragraph is represented by one or more text ranges. Each text range can have its own font and text formatting.

The following code example shows how to append text to a paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Color } from '@syncfusion/ej2-docx';

// Create a new document and access the paragraph
let document = WordDocument.create();
let paragraph = document.sections[0].body.paragraphs[0];

// Add text and get the created text range
let text = paragraph.appendText('A new text is added to the paragraph.');

// Apply character formatting to the text range
text.characterFormat.fontSize = 14;
text.characterFormat.bold = true;
text.characterFormat.textColor = Color.Green;

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new document and access the paragraph
let document = ej.docx.WordDocument.create();
let paragraph = document.sections[0].body.paragraphs[0];

// Add text and get the created text range
let text = paragraph.appendText('A new text is added to the paragraph.');

// Apply character formatting to the text range
text.characterFormat.fontSize = 14;
text.characterFormat.bold = true;
text.characterFormat.textColor = ej.docx.Color.Green;

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% endtabs %}

Text in a paragraph can be modified or replaced with new text by iterating through the paragraph items.

The following code example shows how to replace the text of a text range.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Paragraph, TextRange } from '@syncfusion/ej2-docx';

// Load an existing document
let document = WordDocument.open(data));

// Modify the first text range of the paragraph at body index 3
let block = document.sections[0].body.items[3];
if (block instanceof Paragraph) {
    for (let item of block.items) {
        if (item instanceof TextRange) {
            item.text = 'First text range of the last paragraph is replaced';
            item.characterFormat.fontSize = 14;
            break;
        }
    }
}

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing document
let document = ej.docx.WordDocument.open(data));

// Modify the first text range of the paragraph at body index 3
let block = document.sections[0].body.items[3];
if (block instanceof ej.docx.Paragraph) {
    for (let item of block.items) {
        if (item instanceof ej.docx.TextRange) {
            item.text = 'First text range of the last paragraph is replaced';
            item.characterFormat.fontSize = 14;
            break;
        }
    }
}

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% endtabs %}

Text formatting enhances the appearance of text in the document.

Text formatting includes:

* Font size
* Font color
* Font name
* Bold
* Italic
* Underline
* Highlighting
* Superscript
* Subscript

The following code example shows how to apply formatting to text.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Color, SubSuperScript, UnderlineStyle } from '@syncfusion/ej2-docx';

// Create a new document and get the first paragraph
let document = WordDocument.create();
let firstParagraph = document.sections[0].body.paragraphs[0];

// Add the first text range and apply formatting
let firstText = firstParagraph.appendText('This is the first text range. ');
firstText.characterFormat.bold = true;
firstText.characterFormat.fontSize = 14;
firstText.characterFormat.shadow = true;
firstText.characterFormat.smallCaps = true;

// Add the second text range and apply formatting
let secondText = firstParagraph.appendText('This is the second text range');
secondText.characterFormat.highlightColor = Color.Green;
secondText.characterFormat.underlineStyle = UnderlineStyle.DotDash;
secondText.characterFormat.italic = true;
secondText.characterFormat.fontName = 'Times New Roman';
secondText.characterFormat.textColor = Color.Green;

// Add the second paragraph with RTL text formatting
let secondParagraph = document.sections[0].body.appendParagraph();
let thirdText = secondParagraph.appendText('שלום עולם');
thirdText.characterFormat.bidi = true;

// Add the third paragraph and apply superscript formatting
let thirdParagraph = document.sections[0].body.appendParagraph();
thirdParagraph.appendText('X');
let fifthText = thirdParagraph.appendText('2');
fifthText.characterFormat.subSuperScript = SubSuperScript.SuperScript;

// Add the fourth paragraph and apply subscript formatting
let fourthParagraph = document.sections[0].body.appendParagraph();
fourthParagraph.appendText('m');
let seventhText = fourthParagraph.appendText('3');
seventhText.characterFormat.subSuperScript = SubSuperScript.SubScript;

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new document and get the first paragraph
let document = ej.docx.WordDocument.create();
let firstParagraph = document.sections[0].body.paragraphs[0];

// Add the first text range and apply formatting
let firstText = firstParagraph.appendText('This is the first text range. ');
firstText.characterFormat.bold = true;
firstText.characterFormat.fontSize = 14;
firstText.characterFormat.shadow = true;
firstText.characterFormat.smallCaps = true;

// Add the second text range and apply formatting
let secondText = firstParagraph.appendText('This is the second text range');
secondText.characterFormat.highlightColor = ej.docx.Color.Green;
secondText.characterFormat.underlineStyle = ej.docx.UnderlineStyle.DotDash;
secondText.characterFormat.italic = true;
secondText.characterFormat.fontName = 'Times New Roman';
secondText.characterFormat.textColor = ej.docx.Color.Green;

// Add the second paragraph with RTL text formatting
let secondParagraph = document.sections[0].body.appendParagraph();
let thirdText = secondParagraph.appendText('שלום עולם');
thirdText.characterFormat.bidi = true;

// Add the third paragraph and apply superscript formatting
let thirdParagraph = document.sections[0].body.appendParagraph();
thirdParagraph.appendText('X');
let fifthText = thirdParagraph.appendText('2');
fifthText.characterFormat.subSuperScript = ej.docx.SubSuperScript.SuperScript;

// Add the fourth paragraph and apply subscript formatting
let fourthParagraph = document.sections[0].body.appendParagraph();
fourthParagraph.appendText('m');
let seventhText = fourthParagraph.appendText('3');
seventhText.characterFormat.subSuperScript = ej.docx.SubSuperScript.SubScript;

// Save the document
document.save('Sample.docx');
{% endhighlight %}
{% endtabs %}

## Working with symbols

A symbol is a character that comes from a specific font, such as Wingdings. The following code example shows how to append a symbol to a paragraph with the font name and the character code.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Get the first section and add a paragraph
let section = document.sections[0];
let paragraph = section.body.appendParagraph();

// Append text
paragraph.appendText('Example of adding symbols to the paragraph: ');

// Append a symbol from the Wingdings font
paragraph.appendSymbol('Wingdings', 'F0FC');

// Save the document
document.save('Symbol.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Get the first section and add a paragraph
let section = document.sections[0];
let paragraph = section.body.appendParagraph();

// Append text
paragraph.appendText('Example of adding symbols to the paragraph: ');

// Append a symbol from the Wingdings font
paragraph.appendSymbol('Wingdings', 'F0FC');

// Save the document
document.save('Symbol.docx');
{% endhighlight %}
{% endtabs %}

The following code example shows how to modify the character code and font of an existing symbol.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Symbol } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Get the paragraphs of the first section
let paragraphs = document.sections[0].body.paragraphs;

// Iterate through the paragraphs and their items
for (let paragraph of paragraphs) {
    for (let item of paragraph.items) {
        if (item instanceof Symbol) {
            // Find the symbol with the character code '0064'
            if (item.char === '0064') {
                // Update the character code and the font
                item.char = '40';
                item.font = 'Wingdings';
            }
        }
    }
}

// Save the document
document.save('ModifiedSymbols.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Get the paragraphs of the first section
let paragraphs = document.sections[0].body.paragraphs;

// Iterate through the paragraphs and their items
for (let paragraph of paragraphs) {
    for (let item of paragraph.items) {
        if (item instanceof ej.docx.Symbol) {
            // Find the symbol with the character code '0064'
            if (item.char === '0064') {
                // Update the character code and the font
                item.char = '40';
                item.font = 'Wingdings';
            }
        }
    }
}

// Save the document
document.save('ModifiedSymbols.docx');
{% endhighlight %}
{% endtabs %}

## Appending breaks

You can add a line break, a page break, or a column break to a paragraph with the `appendBreak` method. A column break needs a section that has columns.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BreakType } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();
let section = document.sections[0];

// Add a line break
let paragraph = section.body.appendParagraph();
paragraph.appendText('Before line break');
paragraph.appendBreak(BreakType.LineBreak);
paragraph.appendText('After line break');

// Add a page break
let pageBreakParagraph = section.body.appendParagraph();
pageBreakParagraph.appendText('Before page break');
pageBreakParagraph.appendBreak(BreakType.PageBreak);
pageBreakParagraph.appendText('After page break');

// Add a second section with two columns
let secondSection = document.addSection();
secondSection.addColumn(100, 2);
secondSection.addColumn(100, 2);

// Add a column break
let columnBreakParagraph = secondSection.body.appendParagraph();
columnBreakParagraph.appendText('Before column break');
columnBreakParagraph.appendBreak(BreakType.ColumnBreak);
columnBreakParagraph.appendText('After column break');

// Save the document
document.save('BreakTypes.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();
let section = document.sections[0];

// Add a line break
let paragraph = section.body.appendParagraph();
paragraph.appendText('Before line break');
paragraph.appendBreak(ej.docx.BreakType.LineBreak);
paragraph.appendText('After line break');

// Add a page break
let pageBreakParagraph = section.body.appendParagraph();
pageBreakParagraph.appendText('Before page break');
pageBreakParagraph.appendBreak(ej.docx.BreakType.PageBreak);
pageBreakParagraph.appendText('After page break');

// Add a second section with two columns
let secondSection = document.addSection();
secondSection.addColumn(100, 2);
secondSection.addColumn(100, 2);

// Add a column break
let columnBreakParagraph = secondSection.body.appendParagraph();
columnBreakParagraph.appendText('Before column break');
columnBreakParagraph.appendBreak(ej.docx.BreakType.ColumnBreak);
columnBreakParagraph.appendText('After column break');

// Save the document
document.save('BreakTypes.docx');
{% endhighlight %}
{% endtabs %}

### Text wrapping break

A text wrapping break moves the text that follows it below a floating object, such as a picture or a text box. The following code example shows how to insert a text wrapping break at a specific position in a paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Paragraph, Break, BreakType } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Get the last section
let section = document.sections[document.sections.count - 1];

// Get the paragraph at index 2
let paragraph = section.body.items[2] as Paragraph;

// Create a text wrapping break
let textWrappingBreak = new Break(BreakType.TextWrappingBreak);

// Insert the break at the specific position
paragraph.items.insert(1, textWrappingBreak);

// Save the document
document.save('TextWrappingBreak.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Get the last section
let section = document.sections[document.sections.count - 1];

// Get the paragraph at index 2
let paragraph = section.body.items[2];

// Create a text wrapping break
let textWrappingBreak = new ej.docx.Break(ej.docx.BreakType.TextWrappingBreak);

// Insert the break at the specific position
paragraph.items.insert(1, textWrappingBreak);

// Save the document
document.save('TextWrappingBreak.docx');
{% endhighlight %}
{% endtabs %}

## Working with text box

A text box is a container that holds paragraphs, pictures, and other body items. The following code example shows how to add a text box that contains text and a picture.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Get the first section and add a paragraph
let section = document.sections[0];
let paragraph = section.body.appendParagraph();

// Append a text box
let textBox = paragraph.appendTextBox(150, 75);

// Add text to the text box
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');

// Add a picture to the text box
textBoxParagraph = textBox.body.appendParagraph();
let response = await fetch('Image.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
let picture = textBoxParagraph.appendImage(imageBytes);

// Set the picture size
picture.height = 75;
picture.width = 50;

// Save the document
document.save('TextBoxWithImage.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Get the first section and add a paragraph
let section = document.sections[0];
let paragraph = section.body.appendParagraph();

// Append a text box
let textBox = paragraph.appendTextBox(150, 75);

// Add text to the text box
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');

// Add a picture to the text box
textBoxParagraph = textBox.body.appendParagraph();
let response = await fetch('Image.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
let picture = textBoxParagraph.appendImage(imageBytes);

// Set the picture size
picture.height = 75;
picture.width = 50;

// Save the document
document.save('TextBoxWithImage.docx');
{% endhighlight %}
{% endtabs %}

### Format and rotate a text box

The following code example shows how to set the fill color, line width, text direction, position, margins, rotation, and flip of a text box.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {
    WordDocument, TextDirection, TextWrappingStyle, HorizontalOrigin, VerticalOrigin
} from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Get the first section and add a paragraph
let section = document.sections[0];
let paragraph = section.body.appendParagraph();

// Append a text box
let textBox = paragraph.appendTextBox(150, 75);

// Add content to the text box
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');

// Set the fill color and line width
textBox.textBoxFormat.fillColor = '#90EE90';
textBox.textBoxFormat.lineWidth = 2;

// Set the text direction and the wrapping style
textBox.textBoxFormat.textDirection = TextDirection.Vertical270;
textBox.textBoxFormat.textWrappingStyle = TextWrappingStyle.InFrontOfText;

// Set the position and the origins
textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = HorizontalOrigin.Page;
textBox.verticalOrigin = VerticalOrigin.Margin;

// Set the internal margins
textBox.textBoxFormat.internalMargin.top = 5;
textBox.textBoxFormat.internalMargin.bottom = 5;

// Set the rotation and flip the text box horizontally
textBox.textBoxFormat.rotation = 90;
textBox.textBoxFormat.flipHorizontal = true;

// Save the document
document.save('TextBoxFormatting.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Get the first section and add a paragraph
let section = document.sections[0];
let paragraph = section.body.appendParagraph();

// Append a text box
let textBox = paragraph.appendTextBox(150, 75);

// Add content to the text box
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');

// Set the fill color and line width
textBox.textBoxFormat.fillColor = '#90EE90';
textBox.textBoxFormat.lineWidth = 2;

// Set the text direction and the wrapping style
textBox.textBoxFormat.textDirection = ej.docx.TextDirection.Vertical270;
textBox.textBoxFormat.textWrappingStyle = ej.docx.TextWrappingStyle.InFrontOfText;

// Set the position and the origins
textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
textBox.verticalOrigin = ej.docx.VerticalOrigin.Margin;

// Set the internal margins
textBox.textBoxFormat.internalMargin.top = 5;
textBox.textBoxFormat.internalMargin.bottom = 5;

// Set the rotation and flip the text box horizontally
textBox.textBoxFormat.rotation = 90;
textBox.textBoxFormat.flipHorizontal = true;

// Save the document
document.save('TextBoxFormatting.docx');
{% endhighlight %}
{% endtabs %}