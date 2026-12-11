---
title: Working with Shapes in JavaScript Word | Syncfusion
description: Learn how to add, format, and rotate shapes in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Working with Shapes in JavaScript Word Library

Shapes are drawing objects that can include lines, curves, circles, rectangles, and more. A shape can use preset geometry. You can create and manipulate preset shapes in DOCX documents with the JavaScript Word library.

## Adding shapes

The following code example shows how to add preset shapes to a document and insert text into a shape body.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, BreakType, Color, AutoShapeType } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();
// Access section
let section = document.sections[0];
// Add a rounded rectangle shape
let rectangleParagraph = section.body.paragraphs[0];
let rectangle = rectangleParagraph.appendShape(
    AutoShapeType.RoundedRectangle,
    150,
    100,
);

// Set shape position (points)
rectangle.horizontalPosition = 72;
rectangle.verticalPosition = 72;

// Add text content inside the shape
let rectangleTextParagraph = rectangle.textBody.appendParagraph();
let rectangleText = rectangleTextParagraph.appendText(
    'This text is in rounded rectangle shape',
);
rectangleText.characterFormat.textColor = Color.Green;
rectangleText.characterFormat.bold = true;

// Add a pentagon shape in the first section body
let pentagonParagraph = document.sections[0].body.appendParagraph();
pentagonParagraph.appendBreak(BreakType.LineBreak);

let pentagon = pentagonParagraph.appendShape(AutoShapeType.Pentagon, 100, 100);
pentagon.horizontalPosition = 72;
pentagon.verticalPosition = 200;

let pentagonTextParagraph = pentagon.textBody.appendParagraph();
pentagonTextParagraph.appendText('This text is in pentagon shape');

// Save the Word document
document.save('Output.docx'); 
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();
// Access section
let section = document.sections[0];
// Add a rounded rectangle shape
let rectangleParagraph = section.body.paragraphs[0];
let rectangle = rectangleParagraph.appendShape(
    ej.docx.AutoShapeType.RoundedRectangle,
    150,
    100,
);

// Set shape position (points)
rectangle.horizontalPosition = 72;
rectangle.verticalPosition = 72;

// Add text content inside the shape
let rectangleTextParagraph = rectangle.textBody.appendParagraph();
let rectangleText = rectangleTextParagraph.appendText(
    'This text is in rounded rectangle shape',
);
rectangleText.characterFormat.textColor = ej.docx.Color.Green;
rectangleText.characterFormat.bold = true;

// Add a pentagon shape in the first section body
let pentagonParagraph = document.sections[0].body.appendParagraph();
pentagonParagraph.appendBreak(ej.docx.BreakType.LineBreak);

let pentagon = pentagonParagraph.appendShape(ej.docx.AutoShapeType.Pentagon, 100, 100);
pentagon.horizontalPosition = 72;
pentagon.verticalPosition = 200;

let pentagonTextParagraph = pentagon.textBody.appendParagraph();
pentagonTextParagraph.appendText('This text is in pentagon shape');

// Save the Word document
document.save('Output.docx'); 
{% endhighlight %}
{% endtabs %}

### Format shapes

A shape can have formatting such as fill color, line style, position, and wrap format. You can also set internal text-frame margins.

N> `fillFormat.transparency` accepts a value from 0 to 100 (percentage).

The following code example shows how to apply formatting options to a shape.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { WordDocument, Color, AutoShapeType, HorizontalOrigin, LineDashing, TextWrappingStyle, TextWrappingType, VerticalOrigin } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();
// Access section
let section = document.sections[0];
// Add a rounded rectangle shape
let paragraph = section.body.paragraphs[0];
let rectangle = paragraph.appendShape(
    AutoShapeType.RoundedRectangle,
    150, 100
);

rectangle.horizontalPosition = 72;
rectangle.verticalPosition = 72;

// Add text inside the shape
let textParagraph = rectangle.textBody.appendParagraph();
let text = textParagraph.appendText(
    'This text is in rounded rectangle shape',
);
text.characterFormat.textColor = Color.Green;
text.characterFormat.bold = true;

// Apply fill color and transparency
rectangle.fillFormat.fill = true;
rectangle.fillFormat.color = Color.LightGray;
rectangle.fillFormat.transparency = 75;

// Apply wrap formats
rectangle.wrapFormat.textWrappingStyle = TextWrappingStyle.Square;
rectangle.wrapFormat.textWrappingType = TextWrappingType.Right;

// Set horizontal and vertical origin
rectangle.horizontalOrigin = HorizontalOrigin.Margin;
rectangle.verticalOrigin = VerticalOrigin.Page;

// Set line format
rectangle.lineFormat.dashStyle = LineDashing.Dot;
rectangle.lineFormat.color = Color.DarkGray;

// Set internal margins for the shape text frame
rectangle.textFrame.internalMargin.left = 30;
rectangle.textFrame.internalMargin.right = 24;
rectangle.textFrame.internalMargin.top = 6;
rectangle.textFrame.internalMargin.bottom = 18;

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();
// Access section
let section = document.sections[0];
// Add a rounded rectangle shape
let paragraph = section.body.paragraphs[0];
let rectangle = paragraph.appendShape(
    ej.docx.AutoShapeType.RoundedRectangle,
    150, 100
);

rectangle.horizontalPosition = 72;
rectangle.verticalPosition = 72;

// Add text inside the shape
let textParagraph = rectangle.textBody.appendParagraph();
let text = textParagraph.appendText(
    'This text is in rounded rectangle shape',
);
text.characterFormat.textColor = ej.docx.Color.Green;
text.characterFormat.bold = true;

// Apply fill color and transparency
rectangle.fillFormat.fill = true;
rectangle.fillFormat.color = ej.docx.Color.LightGray;
rectangle.fillFormat.transparency = 75;

// Apply wrap formats
rectangle.wrapFormat.textWrappingStyle = ej.docx.TextWrappingStyle.Square;
rectangle.wrapFormat.textWrappingType = ej.docx.TextWrappingType.Right;

// Set horizontal and vertical origin
rectangle.horizontalOrigin = ej.docx.HorizontalOrigin.Margin;
rectangle.verticalOrigin = ej.docx.VerticalOrigin.Page;

// Set line format
rectangle.lineFormat.dashStyle = ej.docx.LineDashing.Dot;
rectangle.lineFormat.color = ej.docx.Color.DarkGray;

// Set internal margins for the shape text frame
rectangle.textFrame.internalMargin.left = 30;
rectangle.textFrame.internalMargin.right = 24;
rectangle.textFrame.internalMargin.top = 6;
rectangle.textFrame.internalMargin.bottom = 18;

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

### Rotate shapes

You can rotate a shape and apply horizontal or vertical flipping.

The following code example shows how to rotate and flip a shape.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, AutoShapeType } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();
// Access section
let section = document.sections[0];
// Add a rounded rectangle shape
let paragraph = section.body.paragraphs[0];
let rectangle = paragraph.appendShape(
    AutoShapeType.RoundedRectangle,
    150,
    100,
);

// Set shape position
rectangle.verticalPosition = 72;
rectangle.horizontalPosition = 72;

// Set 90 degree rotation
rectangle.rotation = 90;

// Set horizontal flip
rectangle.flipHorizontal = true;

// Add text to the shape
let textParagraph = rectangle.textBody.appendParagraph();
textParagraph.appendText('This text is in rounded rectangle shape');

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();
// Access section
let section = document.sections[0];
// Add a rounded rectangle shape
let paragraph = section.body.paragraphs[0];
let rectangle = paragraph.appendShape(
    ej.docx.AutoShapeType.RoundedRectangle,
    150,
    100,
);

// Set shape position
rectangle.verticalPosition = 72;
rectangle.horizontalPosition = 72;

// Set 90 degree rotation
rectangle.rotation = 90;

// Set horizontal flip
rectangle.flipHorizontal = true;

// Add text to the shape
let textParagraph = rectangle.textBody.appendParagraph();
textParagraph.appendText('This text is in rounded rectangle shape');

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Grouping shapes

A group shape combines shapes, pictures, text boxes, and charts so that you can position and format them as one object. You create a `GroupShape` instance, add it to a paragraph, and add the child items with the `add` method.

The following code example shows how to group a shape, a picture, and a text box.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {
    WordDocument, Section, Paragraph, GroupShape, Shape, Picture, TextBox, AutoShapeType,
    TextWrappingStyle, HorizontalOrigin, VerticalOrigin
} from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Get the first section and add a paragraph
let section: Section = document.sections[0];
let paragraph: Paragraph = section.body.appendParagraph();

// Create a group shape and add it to the paragraph
let groupShape = new GroupShape(document);
paragraph.items.add(groupShape);

// Create a rounded rectangle shape
let shape = new Shape(document);
shape.autoShapeType = AutoShapeType.RoundedRectangle;
shape.width = 150;
shape.height = 100;
shape.horizontalPosition = 72;
shape.verticalPosition = 72;
shape.wrapFormat.textWrappingStyle = TextWrappingStyle.InFrontOfText;
shape.horizontalOrigin = HorizontalOrigin.Page;
shape.verticalOrigin = VerticalOrigin.Page;
groupShape.add(shape);

// Create a picture
let image = new Picture(document);
let response = await fetch('Image.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
image.loadImage(imageBytes);
image.width = 100;
image.height = 100;
image.horizontalPosition = 400;
image.verticalPosition = 150;
image.textWrappingStyle = TextWrappingStyle.InFrontOfText;
image.horizontalOrigin = HorizontalOrigin.Page;
image.verticalOrigin = VerticalOrigin.Page;
groupShape.add(image);

// Create a text box
let textBox: TextBox = new TextBox(document);
textBox.width = 150;
textBox.height = 75;
textBox.textBoxFormat.textWrappingStyle = TextWrappingStyle.BehindText;
textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = HorizontalOrigin.Page;
textBox.verticalOrigin = VerticalOrigin.Page;
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');
groupShape.add(textBox);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Get the first section and add a paragraph
let section = document.sections[0];
let paragraph = section.body.appendParagraph();

// Create a group shape and add it to the paragraph
let groupShape = new ej.docx.GroupShape(document);
paragraph.items.add(groupShape);

// Create a rounded rectangle shape
let shape = new ej.docx.Shape(document);
shape.autoShapeType = ej.docx.AutoShapeType.RoundedRectangle;
shape.width = 150;
shape.height = 100;
shape.horizontalPosition = 72;
shape.verticalPosition = 72;
shape.wrapFormat.textWrappingStyle = ej.docx.TextWrappingStyle.InFrontOfText;
shape.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
shape.verticalOrigin = ej.docx.VerticalOrigin.Page;
groupShape.add(shape);

// Create a picture
let image = new ej.docx.Picture(document);
let response = await fetch('Image.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
image.loadImage(imageBytes);
image.width = 100;
image.height = 100;
image.horizontalPosition = 400;
image.verticalPosition = 150;
image.textWrappingStyle = ej.docx.TextWrappingStyle.InFrontOfText;
image.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
image.verticalOrigin = ej.docx.VerticalOrigin.Page;
groupShape.add(image);

// Create a text box
let textBox = new ej.docx.TextBox(document);
textBox.width = 150;
textBox.height = 75;
textBox.textBoxFormat.textWrappingStyle = ej.docx.TextWrappingStyle.BehindText;
textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
textBox.verticalOrigin = ej.docx.VerticalOrigin.Page;
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');
groupShape.add(textBox);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

The following code example shows how to group a shape, a text box, and a chart.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {
    WordDocument, Section, Paragraph, GroupShape, Shape, TextBox, Chart, ChartType, AutoShapeType,
    TextWrappingStyle, HorizontalOrigin, VerticalOrigin
} from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Get the first section and add a paragraph
let section: Section = document.sections[0];
let paragraph: Paragraph = section.body.appendParagraph();

// Create a rounded rectangle shape
let shape = new Shape(document);
shape.autoShapeType = AutoShapeType.RoundedRectangle;
shape.width = 150;
shape.height = 100;
shape.wrapFormat.textWrappingStyle = TextWrappingStyle.InFrontOfText;
shape.horizontalPosition = 72;
shape.verticalPosition = 72;
shape.horizontalOrigin = HorizontalOrigin.Page;
shape.verticalOrigin = VerticalOrigin.Page;

// Create a text box
let textBox = new TextBox(document);
textBox.width = 150;
textBox.height = 75;
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');
textBox.textBoxFormat.textWrappingStyle = TextWrappingStyle.BehindText;
textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = HorizontalOrigin.Page;
textBox.verticalOrigin = VerticalOrigin.Page;

// Create a pie chart
let chart = new Chart(document);
chart.width = 446;
chart.height = 270;
chart.wrapFormat.textWrappingStyle = TextWrappingStyle.InFrontOfText;
chart.chartType = ChartType.Pie;
chart.verticalPosition = 350;
chart.chartTitle = 'Best Selling Products';
chart.chartTitleArea.fontName = 'Calibri';
chart.chartTitleArea.size = 14;

// Set the chart data
chart.chartData.setValue(1, 1, '');
chart.chartData.setValue(1, 2, 'Sales');
chart.chartData.setValue(2, 1, 'Phyllis Lapin');
chart.chartData.setValue(2, 2, 141.396);
chart.chartData.setValue(3, 1, 'Stanley Hudson');
chart.chartData.setValue(3, 2, 80.368);
chart.chartData.setValue(4, 1, 'Bernard Shah');
chart.chartData.setValue(4, 2, 71.155);
chart.chartData.setValue(5, 1, 'Patricia Lincoln');
chart.chartData.setValue(5, 2, 47.234);
chart.chartData.setValue(6, 1, 'Camembert Pierrot');
chart.chartData.setValue(6, 2, 46.825);
chart.chartData.setValue(7, 1, 'Thomas Hardy');
chart.chartData.setValue(7, 2, 42.593);
chart.chartData.setValue(8, 1, 'Hanna Moos');
chart.chartData.setValue(8, 2, 41.819);
chart.chartData.setValue(9, 1, 'Alice Mutton');
chart.chartData.setValue(9, 2, 32.698);
chart.chartData.setValue(10, 1, 'Christina Berglund');
chart.chartData.setValue(10, 2, 29.171);
chart.chartData.setValue(11, 1, 'Elizabeth Lincoln');
chart.chartData.setValue(11, 2, 25.696);

// Create a chart series named "Sales"
let pieSeries = chart.addSeries('Sales');
pieSeries.categoryLabels = chart.chartData.getRange(2, 1, 11, 1);
pieSeries.values = chart.chartData.getRange(2, 2, 11, 2);

// Set the background color
chart.chartArea.fill.foreColor = '#D3D3D3';
chart.plotArea.fill.foreColor = '#D3D3D3';

// Create a group shape with the items
let groupShape = new GroupShape(document);
groupShape.horizontalPosition = 72;
groupShape.add(shape);
groupShape.add(textBox);
groupShape.add(chart);

// Add the group shape to the paragraph
paragraph.items.add(groupShape);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Get the first section and add a paragraph
let section = document.sections[0];
let paragraph = section.body.appendParagraph();

// Create a rounded rectangle shape
let shape = new ej.docx.Shape(document);
shape.autoShapeType = ej.docx.AutoShapeType.RoundedRectangle;
shape.width = 150;
shape.height = 100;
shape.wrapFormat.textWrappingStyle = ej.docx.TextWrappingStyle.InFrontOfText;
shape.horizontalPosition = 72;
shape.verticalPosition = 72;
shape.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
shape.verticalOrigin = ej.docx.VerticalOrigin.Page;

// Create a text box
let textBox = new ej.docx.TextBox(document);
textBox.width = 150;
textBox.height = 75;
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');
textBox.textBoxFormat.textWrappingStyle = ej.docx.TextWrappingStyle.BehindText;
textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
textBox.verticalOrigin = ej.docx.VerticalOrigin.Page;

// Create a pie chart
let chart = new ej.docx.Chart(document);
chart.width = 446;
chart.height = 270;
chart.wrapFormat.textWrappingStyle = ej.docx.TextWrappingStyle.InFrontOfText;
chart.chartType = ej.docx.ChartType.Pie;
chart.verticalPosition = 350;
chart.chartTitle = 'Best Selling Products';
chart.chartTitleArea.fontName = 'Calibri';
chart.chartTitleArea.size = 14;

// Set the chart data
chart.chartData.setValue(1, 1, '');
chart.chartData.setValue(1, 2, 'Sales');
chart.chartData.setValue(2, 1, 'Phyllis Lapin');
chart.chartData.setValue(2, 2, 141.396);
chart.chartData.setValue(3, 1, 'Stanley Hudson');
chart.chartData.setValue(3, 2, 80.368);
chart.chartData.setValue(4, 1, 'Bernard Shah');
chart.chartData.setValue(4, 2, 71.155);
chart.chartData.setValue(5, 1, 'Patricia Lincoln');
chart.chartData.setValue(5, 2, 47.234);
chart.chartData.setValue(6, 1, 'Camembert Pierrot');
chart.chartData.setValue(6, 2, 46.825);
chart.chartData.setValue(7, 1, 'Thomas Hardy');
chart.chartData.setValue(7, 2, 42.593);
chart.chartData.setValue(8, 1, 'Hanna Moos');
chart.chartData.setValue(8, 2, 41.819);
chart.chartData.setValue(9, 1, 'Alice Mutton');
chart.chartData.setValue(9, 2, 32.698);
chart.chartData.setValue(10, 1, 'Christina Berglund');
chart.chartData.setValue(10, 2, 29.171);
chart.chartData.setValue(11, 1, 'Elizabeth Lincoln');
chart.chartData.setValue(11, 2, 25.696);

// Create a chart series named "Sales"
let pieSeries = chart.addSeries('Sales');
pieSeries.categoryLabels = chart.chartData.getRange(2, 1, 11, 1);
pieSeries.values = chart.chartData.getRange(2, 2, 11, 2);

// Set the background color
chart.chartArea.fill.foreColor = '#D3D3D3';
chart.plotArea.fill.foreColor = '#D3D3D3';

// Create a group shape with the items
let groupShape = new ej.docx.GroupShape(document);
groupShape.horizontalPosition = 72;
groupShape.add(shape);
groupShape.add(textBox);
groupShape.add(chart);

// Add the group shape to the paragraph
paragraph.items.add(groupShape);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

### Nested group shapes

A group shape can contain another group shape. The following code example shows how to add a nested group shape to a group shape.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import {
    WordDocument, Section, Paragraph, GroupShape, Shape, Picture, TextBox, AutoShapeType,
    TextWrappingStyle, HorizontalOrigin, VerticalOrigin
} from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();

// Get the first section and add a paragraph
let section: Section = document.sections[0];
let paragraph: Paragraph = section.body.appendParagraph();

// Create the parent group shape and add it to the paragraph
let groupShape = new GroupShape(document);
paragraph.items.add(groupShape);

// Create a rounded rectangle shape
let shape = new Shape(document);
shape.autoShapeType = AutoShapeType.RoundedRectangle;
shape.width = 150;
shape.height = 100;
shape.wrapFormat.textWrappingStyle = TextWrappingStyle.InFrontOfText;
shape.horizontalPosition = 72;
shape.verticalPosition = 72;
shape.horizontalOrigin = HorizontalOrigin.Page;
shape.verticalOrigin = VerticalOrigin.Page;
groupShape.add(shape);

// Create a picture
let picture = new Picture(document);
let response = await fetch('Image.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
picture.loadImage(imageBytes);
picture.textWrappingStyle = TextWrappingStyle.InFrontOfText;
picture.width = 100;
picture.height = 100;
picture.horizontalPosition = 400;
picture.verticalPosition = 150;
picture.horizontalOrigin = HorizontalOrigin.Page;
picture.verticalOrigin = VerticalOrigin.Page;
groupShape.add(picture);

// Create the nested group shape
let nestedGroupShape = new GroupShape(document);

// Create a text box
let textBox = new TextBox(document);
textBox.width = 150;
textBox.height = 75;
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');
textBox.textBoxFormat.textWrappingStyle = TextWrappingStyle.BehindText;
textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = HorizontalOrigin.Page;
textBox.verticalOrigin = VerticalOrigin.Page;
nestedGroupShape.add(textBox);

// Create an oval shape
let ovalShape = new Shape(document);
ovalShape.autoShapeType = AutoShapeType.Oval;
ovalShape.width = 150;
ovalShape.height = 100;
ovalShape.horizontalPosition = 200;
ovalShape.verticalPosition = 72;
ovalShape.horizontalOrigin = HorizontalOrigin.Page;
ovalShape.verticalOrigin = VerticalOrigin.Page;
nestedGroupShape.add(ovalShape);

// Set the position of the nested group shape
nestedGroupShape.horizontalPosition = 72;
nestedGroupShape.verticalPosition = 72;

// Add the nested group shape to the parent group shape
groupShape.add(nestedGroupShape);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();

// Get the first section and add a paragraph
let section = document.sections[0];
let paragraph = section.body.appendParagraph();

// Create the parent group shape and add it to the paragraph
let groupShape = new ej.docx.GroupShape(document);
paragraph.items.add(groupShape);

// Create a rounded rectangle shape
let shape = new ej.docx.Shape(document);
shape.autoShapeType = ej.docx.AutoShapeType.RoundedRectangle;
shape.width = 150;
shape.height = 100;
shape.wrapFormat.textWrappingStyle = ej.docx.TextWrappingStyle.InFrontOfText;
shape.horizontalPosition = 72;
shape.verticalPosition = 72;
shape.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
shape.verticalOrigin = ej.docx.VerticalOrigin.Page;
groupShape.add(shape);

// Create a picture
let picture = new ej.docx.Picture(document);
let response = await fetch('Image.png');
let imageBytes = new Uint8Array(await response.arrayBuffer());
picture.loadImage(imageBytes);
picture.textWrappingStyle = ej.docx.TextWrappingStyle.InFrontOfText;
picture.width = 100;
picture.height = 100;
picture.horizontalPosition = 400;
picture.verticalPosition = 150;
picture.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
picture.verticalOrigin = ej.docx.VerticalOrigin.Page;
groupShape.add(picture);

// Create the nested group shape
let nestedGroupShape = new ej.docx.GroupShape(document);

// Create a text box
let textBox = new ej.docx.TextBox(document);
textBox.width = 150;
textBox.height = 75;
let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');
textBox.textBoxFormat.textWrappingStyle = ej.docx.TextWrappingStyle.BehindText;
textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
textBox.verticalOrigin = ej.docx.VerticalOrigin.Page;
nestedGroupShape.add(textBox);

// Create an oval shape
let ovalShape = new ej.docx.Shape(document);
ovalShape.autoShapeType = ej.docx.AutoShapeType.Oval;
ovalShape.width = 150;
ovalShape.height = 100;
ovalShape.horizontalPosition = 200;
ovalShape.verticalPosition = 72;
ovalShape.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
ovalShape.verticalOrigin = ej.docx.VerticalOrigin.Page;
nestedGroupShape.add(ovalShape);

// Set the position of the nested group shape
nestedGroupShape.horizontalPosition = 72;
nestedGroupShape.verticalPosition = 72;

// Add the nested group shape to the parent group shape
groupShape.add(nestedGroupShape);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Ungrouping shapes

You can split a group shape back into its child items with the `unGroup` method. The following code example shows how to ungroup the first group shape in the last paragraph.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Paragraph, GroupShape } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Get the last section
let section = document.sections[document.sections.count - 1];

// Get the last paragraph
let lastParagraph = section.body.paragraphs[section.body.paragraphs.count - 1] as Paragraph;

// Iterate through the paragraph items
for (let i = 0; i < lastParagraph.items.count; i++) {
    let item = lastParagraph.items[i];
    if (item instanceof GroupShape) {
        // Ungroup all child shapes
        item.unGroup();
        break;
    }
}

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Get the last section
let section = document.sections[document.sections.count - 1];

// Get the last paragraph
let lastParagraph = section.body.paragraphs[section.body.paragraphs.count - 1];

// Iterate through the paragraph items
for (let i = 0; i < lastParagraph.items.count; i++) {
    let item = lastParagraph.items[i];
    if (item instanceof ej.docx.GroupShape) {
        // Ungroup all child shapes
        item.unGroup();
        break;
    }
}

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}