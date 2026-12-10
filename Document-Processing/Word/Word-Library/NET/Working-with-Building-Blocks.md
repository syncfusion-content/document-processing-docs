---
title: Building blocks in .NET Word library | Syncfusion
description: Learn how to create, access, insert, and remove building blocks, glossary documents, and AutoText entries in a Word document using the .NET Word library without Microsoft Word or interop dependencies.
platform: document-processing
control: DocIO
documentation: UG
---
# Building blocks in .NET Word library

A building block is a piece of reusable content, such as a formatted paragraph, a cover page, a header, a table, or a signature, that is stored once and inserted into documents whenever it is needed. Word organizes building blocks into galleries, such as Cover Pages, Headers, Footers, Equations, and AutoText, so they are easy to find and reuse. You can create, read, insert, and remove building blocks in Word documents using the [.NET Word Library](https://www.syncfusion.com/document-sdk/net-word-library) (DocIO).

N> DocIO supports building blocks only in DOCX format documents.

## Introduction

### Why use building blocks?

Building blocks keep standard content in one place, so every document that uses it stays consistent. Typical scenarios include:

* Standard legal text, disclaimers, and company addresses that appear in many letters and contracts.
* Cover pages and headers and footers shared across report templates.
* Signature blocks and boilerplate paragraphs that users insert often.

### Glossary document and AutoText

Microsoft Word stores building blocks in a separate part of the DOCX package called the **glossary document**. The glossary document holds the reusable content and is kept apart from the main document content, so the building blocks never appear in the document body until you insert them.

**AutoText** is one of the building block galleries. An AutoText entry is a building block that is placed in the AutoText gallery, so Word users can insert it by typing its name or by picking it from the gallery.

### How Word stores building blocks

The following table shows the main Open XML elements involved.

<table>
<thead>
<tr>
<th>Open XML element</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>w:glossaryDocument</td>
<td>The glossary document that contains all building blocks.</td>
</tr>
<tr>
<td>w:docPart</td>
<td>A single building block.</td>
</tr>
<tr>
<td>w:docPartPr</td>
<td>The properties of a building block, such as its name, gallery, and category.</td>
</tr>
<tr>
<td>w:docPartBody</td>
<td>The content of a building block.</td>
</tr>
</tbody>
</table>

DocIO represents these elements with the following types.

<table>
<thead>
<tr>
<th>Open XML element</th>
<th>DocIO API</th>
</tr>
</thead>
<tbody>
<tr>
<td>w:glossaryDocument</td>
<td><code>GlossaryDocument</code></td>
</tr>
<tr>
<td>w:docPart</td>
<td><code>BuildingBlock</code></td>
</tr>
<tr>
<td>w:docPartPr</td>
<td>Properties of <code>BuildingBlock</code>, such as <code>Name</code> and <code>Gallery</code></td>
</tr>
<tr>
<td>w:docPartBody</td>
<td><code>BuildingBlock.Sections</code></td>
</tr>
</tbody>
</table>

N> Refer to the appropriate tabs in the code snippets section: ***C# [Cross-platform]*** for ASP.NET Core, Blazor, Xamarin, UWP, .NET MAUI, and WinUI; ***C# [Windows-specific]*** for WinForms and WPF.

## Create a glossary document

A glossary document is the container for all building blocks of a Word document. When you create a new document, you can create its glossary document and then add building blocks to it.

The following code example illustrates how to create a glossary document in a Word document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
//Adds a section with a paragraph to the document.
document.EnsureMinimal();
document.LastParagraph.AppendText("This document contains a glossary document.");
//Creates the glossary document for the Word document.
document.GlossaryDocument = new GlossaryDocument(document);
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
//Adds a section with a paragraph to the document.
document.EnsureMinimal();
document.LastParagraph.AppendText("This document contains a glossary document.");
//Creates the glossary document for the Word document.
document.GlossaryDocument = new GlossaryDocument(document);
//Saves the Word document to file system.
document.Save("Result.docx", FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% endtabs %}

The saved DOCX file contains a glossary document with no building blocks. The main document content is not changed.

## Create a building block

A building block has a name and belongs to a gallery. You set both before adding the building block to the glossary document.

The following code example illustrates how to create a building block, set its name and gallery, and add it to the glossary document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
//Creates the glossary document.
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a new building block.
BuildingBlock buildingBlock = new BuildingBlock(glossary);
//Sets the name of the building block.
buildingBlock.Name = "CompanyAddress";
//Assigns the building block to the General gallery.
buildingBlock.Gallery = BuildingBlockGallery.General;
//Adds the building block to the glossary document.
glossary.BuildingBlocks.Add(buildingBlock);
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
//Creates the glossary document.
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a new building block.
BuildingBlock buildingBlock = new BuildingBlock(glossary);
//Sets the name of the building block.
buildingBlock.Name = "CompanyAddress";
//Assigns the building block to the General gallery.
buildingBlock.Gallery = BuildingBlockGallery.General;
//Adds the building block to the glossary document.
glossary.BuildingBlocks.Add(buildingBlock);
//Saves the Word document to file system.
document.Save("Result.docx", FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% endtabs %}

T> Use a unique, meaningful name for every building block. The name is what you use later to find the building block.

## Add content to a building block

The content of a building block is stored in its sections, in the same way as the content of a Word document. You can add paragraphs, formatted text, and other body items to it.

The following code example illustrates how to add multiple paragraphs with formatted text to a building block.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
BuildingBlock buildingBlock = new BuildingBlock(glossary);
buildingBlock.Name = "CompanyAddress";
buildingBlock.Gallery = BuildingBlockGallery.General;
//Adds a section to the building block.
WSection section = new WSection(document);
//Adds a formatted paragraph.
IWParagraph paragraph = section.AddParagraph();
IWTextRange textRange = paragraph.AppendText("Adventure Works Cycles");
textRange.CharacterFormat.Bold = true;
textRange.CharacterFormat.FontSize = 14;
//Adds more paragraphs.
section.AddParagraph().AppendText("123 Main Street");
section.AddParagraph().AppendText("Seattle, WA 98101");
//Adds the section to the building block.
buildingBlock.Sections.Add(section);
//Adds the building block to the glossary document.
glossary.BuildingBlocks.Add(buildingBlock);
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
BuildingBlock buildingBlock = new BuildingBlock(glossary);
buildingBlock.Name = "CompanyAddress";
buildingBlock.Gallery = BuildingBlockGallery.General;
//Adds a section to the building block.
WSection section = new WSection(document);
//Adds a formatted paragraph.
IWParagraph paragraph = section.AddParagraph();
IWTextRange textRange = paragraph.AppendText("Adventure Works Cycles");
textRange.CharacterFormat.Bold = true;
textRange.CharacterFormat.FontSize = 14;
//Adds more paragraphs.
section.AddParagraph().AppendText("123 Main Street");
section.AddParagraph().AppendText("Seattle, WA 98101");
//Adds the section to the building block.
buildingBlock.Sections.Add(section);
//Adds the building block to the glossary document.
glossary.BuildingBlocks.Add(buildingBlock);
//Saves the Word document to file system.
document.Save("Result.docx", FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% endtabs %}

The building block now contains three paragraphs. The first paragraph is bold with a font size of 14. The formatting is stored with the building block and is applied again when the building block is inserted.

Building blocks can also hold other body items, such as hyperlinks, tables, text boxes, pictures, and content controls. The following code example illustrates how to add them to a building block.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

WordDocument document = new WordDocument();
document.EnsureMinimal();
document.GlossaryDocument = new GlossaryDocument(document);
BuildingBlock block = new BuildingBlock(document.GlossaryDocument);
block.Name = "RichContent";
block.Gallery = BuildingBlockGallery.AutoText;
WSection blockSection = new WSection(document);
//Paragraph with formatting and a hyperlink.
WParagraph paragraph = blockSection.AddParagraph() as WParagraph;
paragraph.AppendText("Paragraph Content");
WTextRange boldText = paragraph.AppendText(" Bold Text") as WTextRange;
boldText.CharacterFormat.Bold = true;
paragraph.AppendHyperlink("Syncfusion", "https://www.syncfusion.com", HyperlinkType.WebLink);
//Table.
WTable table = blockSection.AddTable() as WTable;
table.ResetCells(2, 2);
table[0, 0].AddParagraph().AppendText("Cell 1");
table[0, 1].AddParagraph().AppendText("Cell 2");
table[1, 0].AddParagraph().AppendText("Cell 3");
table[1, 1].AddParagraph().AppendText("Cell 4");
//Text box.
WParagraph shapePara = blockSection.AddParagraph() as WParagraph;
WTextBox textBox = shapePara.AppendTextBox(120, 50) as WTextBox;
textBox.TextBoxBody.AddParagraph().AppendText("Textbox Content");
//Picture.
WParagraph imagePara = blockSection.AddParagraph() as WParagraph;
FileStream imageStream = new FileStream("Image.png", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
WPicture picture = imagePara.AppendPicture(imageStream) as WPicture;
picture.Width = 100;
picture.Height = 100;
//Inline content control.
WParagraph ccPara = blockSection.AddParagraph() as WParagraph;
InlineContentControl contentControl = ccPara.AppendInlineContentControl(ContentControlType.RichText) as InlineContentControl;
contentControl.ParagraphItems.Add(new WTextRange(document) { Text = "Inline Content Control" });
block.Sections.Add(blockSection);
document.GlossaryDocument.BuildingBlocks.Add(block);
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();
imageStream.Dispose();

{% endhighlight %}

{% endtabs %}

## Create a building block with multiple sections

A building block can contain more than one section. This is useful for reusable layouts, such as a cover page followed by a table of contents page, where each section has its own page setup.

The following code example illustrates how to create a building block with two sections.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
BuildingBlock buildingBlock = new BuildingBlock(glossary);
buildingBlock.Name = "ReportLayout";
buildingBlock.Gallery = BuildingBlockGallery.CoverPage;
//Adds the first section with the title.
WSection coverSection = new WSection(document);
coverSection.AddParagraph().AppendText("Annual Report");
buildingBlock.Sections.Add(coverSection);
//Adds the second section in landscape orientation.
WSection contentSection = new WSection(document);
contentSection.PageSetup.Orientation = PageOrientation.Landscape;
contentSection.AddParagraph().AppendText("Summary");
buildingBlock.Sections.Add(contentSection);
//Adds the building block to the glossary document.
glossary.BuildingBlocks.Add(buildingBlock);
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
BuildingBlock buildingBlock = new BuildingBlock(glossary);
buildingBlock.Name = "ReportLayout";
buildingBlock.Gallery = BuildingBlockGallery.CoverPage;
//Adds the first section with the title.
WSection coverSection = new WSection(document);
coverSection.AddParagraph().AppendText("Annual Report");
buildingBlock.Sections.Add(coverSection);
//Adds the second section in landscape orientation.
WSection contentSection = new WSection(document);
contentSection.PageSetup.Orientation = PageOrientation.Landscape;
contentSection.AddParagraph().AppendText("Summary");
buildingBlock.Sections.Add(contentSection);
//Adds the building block to the glossary document.
glossary.BuildingBlocks.Add(buildingBlock);
//Saves the Word document to file system.
document.Save("Result.docx", FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% endtabs %}

## Access existing building blocks

You can open a Word document that already has building blocks, such as a template created in Microsoft Word, and read them from its glossary document.

The following code example illustrates how to enumerate the building blocks and read their names and galleries.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Loads an existing Word document.
using (FileStream fileStream = new FileStream("Template.docx", FileMode.Open, FileAccess.Read, FileShare.ReadWrite))
{
    using (WordDocument document = new WordDocument(fileStream, FormatType.Automatic))
    {
        //Gets the glossary document. It is null when the document has no building blocks.
        GlossaryDocument glossary = document.GlossaryDocument;
        if (glossary != null)
        {
            //Iterates through the building blocks.
            foreach (BuildingBlock buildingBlock in glossary.BuildingBlocks)
            {
                string name = buildingBlock.Name;
                BuildingBlockGallery gallery = buildingBlock.Gallery;
                Console.WriteLine(name + " - " + gallery);
            }
        }
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Loads an existing Word document.
using (WordDocument document = new WordDocument("Template.docx"))
{
    //Gets the glossary document. It is null when the document has no building blocks.
    GlossaryDocument glossary = document.GlossaryDocument;
    if (glossary != null)
    {
        //Iterates through the building blocks.
        foreach (BuildingBlock buildingBlock in glossary.BuildingBlocks)
        {
            string name = buildingBlock.Name;
            BuildingBlockGallery gallery = buildingBlock.Gallery;
            Console.WriteLine(name + " - " + gallery);
        }
    }
}

{% endhighlight %}

{% endtabs %}

## Find a building block by name

When you know the name of a building block, you can retrieve it directly and check that it exists before you use it.

The following code example illustrates how to find a building block by name.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using (FileStream fileStream = new FileStream("Template.docx", FileMode.Open, FileAccess.Read, FileShare.ReadWrite))
{
    using (WordDocument document = new WordDocument(fileStream, FormatType.Automatic))
    {
        GlossaryDocument glossary = document.GlossaryDocument;
        //Finds the building block by name. Returns null when it is not found.
        BuildingBlock buildingBlock = glossary?.BuildingBlocks.FindByName("CompanyAddress");
        if (buildingBlock != null)
            Console.WriteLine("Found in gallery: " + buildingBlock.Gallery);
        else
            Console.WriteLine("The building block does not exist.");
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using (WordDocument document = new WordDocument("Template.docx"))
{
    GlossaryDocument glossary = document.GlossaryDocument;
    //Finds the building block by name. Returns null when it is not found.
    BuildingBlock buildingBlock = glossary?.BuildingBlocks.FindByName("CompanyAddress");
    if (buildingBlock != null)
        Console.WriteLine("Found in gallery: " + buildingBlock.Gallery);
    else
        Console.WriteLine("The building block does not exist.");
}

{% endhighlight %}

{% endtabs %}

## Insert a building block into a document

To reuse a building block, copy its content into the body of a document. The paragraphs, text, and formatting are copied together, so the inserted content looks the same as the content stored in the building block.

The following code example illustrates how to retrieve a building block and insert its content at the end of a document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Loads the template that contains the building blocks.
using (FileStream templateStream = new FileStream("Template.docx", FileMode.Open, FileAccess.Read, FileShare.ReadWrite))
{
    using (WordDocument template = new WordDocument(templateStream, FormatType.Automatic))
    {
        BuildingBlock buildingBlock = template.GlossaryDocument?.BuildingBlocks.FindByName("CompanyAddress");
        //Creates the destination document.
        using (WordDocument document = new WordDocument())
        {
            IWSection section = document.AddSection();
            section.AddParagraph().AppendText("Dear Customer,");
            if (buildingBlock != null)
            {
                //Inserts the content of each building block section into the document.
                foreach (WSection blockSection in buildingBlock.Sections)
                {
                    foreach (IEntity entity in blockSection.Body.ChildEntities)
                        section.Body.ChildEntities.Add(entity.Clone());
                }
            }
            //Saves the Word document to MemoryStream.
            MemoryStream stream = new MemoryStream();
            document.Save(stream, FormatType.Docx);
        }
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Loads the template that contains the building blocks.
using (WordDocument template = new WordDocument("Template.docx"))
{
    BuildingBlock buildingBlock = template.GlossaryDocument?.BuildingBlocks.FindByName("CompanyAddress");
    //Creates the destination document.
    using (WordDocument document = new WordDocument())
    {
        IWSection section = document.AddSection();
        section.AddParagraph().AppendText("Dear Customer,");
        if (buildingBlock != null)
        {
            //Inserts the content of each building block section into the document.
            foreach (WSection blockSection in buildingBlock.Sections)
            {
                foreach (IEntity entity in blockSection.Body.ChildEntities)
                    section.Body.ChildEntities.Add(entity.Clone());
            }
        }
        //Saves the Word document to file system.
        document.Save("Result.docx", FormatType.Docx);
    }
}

{% endhighlight %}

{% endtabs %}

The output document starts with the "Dear Customer," paragraph, followed by the address paragraphs from the building block, with their original formatting.

## Remove a building block

You can remove a building block from the glossary document when it is no longer needed.

The following code example illustrates how to remove a building block by name.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using (FileStream fileStream = new FileStream("Template.docx", FileMode.Open, FileAccess.ReadWrite))
{
    using (WordDocument document = new WordDocument(fileStream, FormatType.Automatic))
    {
        GlossaryDocument glossary = document.GlossaryDocument;
        BuildingBlock buildingBlock = glossary?.BuildingBlocks.FindByName("CompanyAddress");
        if (buildingBlock != null)
            glossary.BuildingBlocks.Remove(buildingBlock);
        //Saves the Word document to MemoryStream.
        MemoryStream stream = new MemoryStream();
        document.Save(stream, FormatType.Docx);
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using (WordDocument document = new WordDocument("Template.docx"))
{
    GlossaryDocument glossary = document.GlossaryDocument;
    BuildingBlock buildingBlock = glossary?.BuildingBlocks.FindByName("CompanyAddress");
    if (buildingBlock != null)
        glossary.BuildingBlocks.Remove(buildingBlock);
    //Saves the Word document to file system.
    document.Save("Result.docx", FormatType.Docx);
}

{% endhighlight %}

{% endtabs %}

## Manage building block galleries

Every building block belongs to a gallery. You can group building blocks by reading their gallery, or move a building block to another gallery by changing its `Gallery` property.

The following code example illustrates how to list the building blocks of the AutoText gallery and move another building block to the General gallery.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using (FileStream fileStream = new FileStream("Template.docx", FileMode.Open, FileAccess.ReadWrite))
{
    using (WordDocument document = new WordDocument(fileStream, FormatType.Automatic))
    {
        GlossaryDocument glossary = document.GlossaryDocument;
        foreach (BuildingBlock buildingBlock in glossary.BuildingBlocks)
        {
            if (buildingBlock.Gallery == BuildingBlockGallery.AutoText)
                Console.WriteLine("AutoText entry: " + buildingBlock.Name);
            else if (buildingBlock.Name == "ReportLayout")
                //Moves the building block to another gallery.
                buildingBlock.Gallery = BuildingBlockGallery.General;
        }
        //Saves the Word document to MemoryStream.
        MemoryStream stream = new MemoryStream();
        document.Save(stream, FormatType.Docx);
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using (WordDocument document = new WordDocument("Template.docx"))
{
    GlossaryDocument glossary = document.GlossaryDocument;
    foreach (BuildingBlock buildingBlock in glossary.BuildingBlocks)
    {
        if (buildingBlock.Gallery == BuildingBlockGallery.AutoText)
            Console.WriteLine("AutoText entry: " + buildingBlock.Name);
        else if (buildingBlock.Name == "ReportLayout")
            //Moves the building block to another gallery.
            buildingBlock.Gallery = BuildingBlockGallery.General;
    }
    //Saves the Word document to file system.
    document.Save("Result.docx", FormatType.Docx);
}

{% endhighlight %}

{% endtabs %}

## Work with AutoText entries

An AutoText entry is a building block in the AutoText gallery. Word users can insert it from the **Quick Parts** > **AutoText** menu, so it suits text that is typed often, such as a closing line or a confidentiality notice.

The following code example illustrates how to create an AutoText entry.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a building block in the AutoText gallery.
BuildingBlock autoText = new BuildingBlock(glossary);
autoText.Name = "Confidential";
autoText.Gallery = BuildingBlockGallery.AutoText;
WSection section = new WSection(document);
IWTextRange text = section.AddParagraph().AppendText("This document is confidential.");
text.CharacterFormat.Italic = true;
autoText.Sections.Add(section);
glossary.BuildingBlocks.Add(autoText);
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a building block in the AutoText gallery.
BuildingBlock autoText = new BuildingBlock(glossary);
autoText.Name = "Confidential";
autoText.Gallery = BuildingBlockGallery.AutoText;
WSection section = new WSection(document);
IWTextRange text = section.AddParagraph().AppendText("This document is confidential.");
text.CharacterFormat.Italic = true;
autoText.Sections.Add(section);
glossary.BuildingBlocks.Add(autoText);
//Saves the Word document to file system.
document.Save("Result.docx", FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% endtabs %}

When the file is opened in Microsoft Word, the entry appears in the AutoText gallery under the name "Confidential".

## Best practices

* Use meaningful, unique names so building blocks are easy to find.
* Group related content into galleries.
* Store reusable content in the glossary document, and keep it separate from the document content.
* Reuse building blocks across templates instead of copying the same content into each one.
* Use AutoText for content that is used often.

## Complete working example

The following example creates a document and a glossary document, adds an AutoText building block with content, registers it, inserts it into the document, and saves the document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Creates a new Word document.
using (WordDocument document = new WordDocument())
{
    IWSection section = document.AddSection();
    section.AddParagraph().AppendText("Quarterly Summary");
    //Creates the glossary document.
    document.GlossaryDocument = new GlossaryDocument(document);
    GlossaryDocument glossary = document.GlossaryDocument;
    //Creates an AutoText building block.
    BuildingBlock autoText = new BuildingBlock(glossary);
    autoText.Name = "Confidential";
    autoText.Gallery = BuildingBlockGallery.AutoText;
    //Adds content to the building block.
    WSection blockSection = new WSection(document);
    IWTextRange text = blockSection.AddParagraph().AppendText("This document is confidential.");
    text.CharacterFormat.Italic = true;
    autoText.Sections.Add(blockSection);
    //Registers the building block in the glossary document.
    glossary.BuildingBlocks.Add(autoText);
    //Inserts the building block content into the document.
    foreach (WSection source in autoText.Sections)
    {
        foreach (IEntity entity in source.Body.ChildEntities)
            section.Body.ChildEntities.Add(entity.Clone());
    }
    //Saves the Word document to MemoryStream.
    MemoryStream stream = new MemoryStream();
    document.Save(stream, FormatType.Docx);
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Creates a new Word document.
using (WordDocument document = new WordDocument())
{
    IWSection section = document.AddSection();
    section.AddParagraph().AppendText("Quarterly Summary");
    //Creates the glossary document.
    document.GlossaryDocument = new GlossaryDocument(document);
    GlossaryDocument glossary = document.GlossaryDocument;
    //Creates an AutoText building block.
    BuildingBlock autoText = new BuildingBlock(glossary);
    autoText.Name = "Confidential";
    autoText.Gallery = BuildingBlockGallery.AutoText;
    //Adds content to the building block.
    WSection blockSection = new WSection(document);
    IWTextRange text = blockSection.AddParagraph().AppendText("This document is confidential.");
    text.CharacterFormat.Italic = true;
    autoText.Sections.Add(blockSection);
    //Registers the building block in the glossary document.
    glossary.BuildingBlocks.Add(autoText);
    //Inserts the building block content into the document.
    foreach (WSection source in autoText.Sections)
    {
        foreach (IEntity entity in source.Body.ChildEntities)
            section.Body.ChildEntities.Add(entity.Clone());
    }
    //Saves the Word document to file system.
    document.Save("Result.docx", FormatType.Docx);
}

{% endhighlight %}

{% endtabs %}

## See also

* [Working with Fields](./Working-with-Fields)
* [Working with Bookmarks](./Working-with-Bookmarks)
* [Working with Sections](./Working-with-Sections)
* [Working with Content Controls](./Working-With-Content-Controls)
