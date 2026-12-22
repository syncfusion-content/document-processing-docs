---
title: Building blocks in .NET Word library | Syncfusion
description: Learn how to create, access, modify, and remove building blocks and insert AutoText entries in a Word document using the .NET Word library without Microsoft Word or interop dependencies.
platform: document-processing
control: DocIO
documentation: UG
---
# Building blocks in .NET Word library

A building block is a piece of reusable content, such as a formatted paragraph, a cover page, a header, a table, or a signature, that is stored once and inserted into documents whenever it is needed. Word organizes building blocks into galleries, such as Cover Pages, Headers, Footers, Equations, and AutoText, so they are easy to find and reuse. You can create, access, modify, and remove building blocks in Word documents using the [.NET Word Library](https://www.syncfusion.com/document-sdk/net-word-library) (DocIO).

N> DocIO supports building blocks only in DOCX format documents.

Microsoft Word stores building blocks in a separate part of the DOCX package called the **glossary document**. The glossary document is kept apart from the main document content, so a building block does not appear in the document body until you insert it. In DocIO, the glossary document is the [GlossaryDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.WordDocument.html#Syncfusion_DocIO_DLS_WordDocument_GlossaryDocument) property of [WordDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.WordDocument.html), and each building block is a [BuildingBlock](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlock.html) in its [BuildingBlocks](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.GlossaryDocument.html#Syncfusion_DocIO_DLS_GlossaryDocument_BuildingBlocks) collection.

N> Refer to the appropriate tabs in the code snippets section: ***C# [Cross-platform]*** for ASP.NET Core, Blazor, Xamarin, UWP, .NET MAUI, and WinUI; ***C# [Windows-specific]*** for WinForms and WPF.

## Create Building Blocks

To create a building block, create the glossary document, create a [BuildingBlock](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlock.html), set its properties, add its content in a section, and then add it to the [BuildingBlocks](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.GlossaryDocument.html#Syncfusion_DocIO_DLS_GlossaryDocument_BuildingBlocks) collection of the glossary document.

A building block is identified by three properties:

* [Name](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlock.html#Syncfusion_DocIO_DLS_BuildingBlock_Name) - The name of the building block.
* [Gallery](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlock.html#Syncfusion_DocIO_DLS_BuildingBlock_Gallery) - The gallery that the building block belongs to, such as [BuildingBlockGallery.AutoText](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlockGallery.html#Syncfusion_DocIO_DLS_BuildingBlockGallery_AutoText) or [BuildingBlockGallery.CoverPage](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlockGallery.html#Syncfusion_DocIO_DLS_BuildingBlockGallery_CoverPage).
* [Category](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlock.html#Syncfusion_DocIO_DLS_BuildingBlock_Category) - The category that groups building blocks inside a gallery.

You can also set the [Description](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlock.html#Syncfusion_DocIO_DLS_BuildingBlock_Description) of a building block, and set the [Behavior](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlock.html#Syncfusion_DocIO_DLS_BuildingBlock_Behavior) property to control how Word inserts it: at the cursor ([Content](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlockBehavior.html#Syncfusion_DocIO_DLS_BuildingBlockBehavior_Content)), in its own paragraph ([Paragraph](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlockBehavior.html#Syncfusion_DocIO_DLS_BuildingBlockBehavior_Paragraph)), or on its own page ([Page](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlockBehavior.html#Syncfusion_DocIO_DLS_BuildingBlockBehavior_Page)).

The following code example illustrates how to create a building block with formatted paragraphs.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
//Creates the glossary document that stores the building blocks.
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a new building block.
BuildingBlock buildingBlock = new BuildingBlock(glossary);
//Sets the name, gallery, and category of the building block.
buildingBlock.Name = "CompanyAddress";
buildingBlock.Gallery = BuildingBlockGallery.AutoText;
buildingBlock.Category = "General";
//Sets the description and the insert behavior.
buildingBlock.Description = "Address of the company.";
buildingBlock.Behavior = BuildingBlockBehavior.Paragraph;
//Creates a section that holds the content of the building block.
WSection section = new WSection(document);
//Adds a formatted paragraph.
IWTextRange textRange = section.AddParagraph().AppendText("Adventure Works Cycles");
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
//Creates the glossary document that stores the building blocks.
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a new building block.
BuildingBlock buildingBlock = new BuildingBlock(glossary);
//Sets the name, gallery, and category of the building block.
buildingBlock.Name = "CompanyAddress";
buildingBlock.Gallery = BuildingBlockGallery.AutoText;
buildingBlock.Category = "General";
//Sets the description and the insert behavior.
buildingBlock.Description = "Address of the company.";
buildingBlock.Behavior = BuildingBlockBehavior.Paragraph;
//Creates a section that holds the content of the building block.
WSection section = new WSection(document);
//Adds a formatted paragraph.
IWTextRange textRange = section.AddParagraph().AppendText("Adventure Works Cycles");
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

The saved document has a "CompanyAddress" building block in its glossary document. The main document body stays empty, because the building block is not inserted yet. When the file is opened in Microsoft Word, the building block appears in the AutoText gallery under the "General" category.

T> Give every building block a unique name within its gallery and category. You use these three values later to find the building block.

## Access and modify Existing Building Blocks

When you open a Word document, its building blocks are loaded into the [GlossaryDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.WordDocument.html#Syncfusion_DocIO_DLS_WordDocument_GlossaryDocument) property. The property is `null` when the document has no glossary document, so check it before you use it.

You can access and modify building blocks in the following ways:

* Iterate through the [BuildingBlocks](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.GlossaryDocument.html#Syncfusion_DocIO_DLS_GlossaryDocument_BuildingBlocks) collection, or use its [indexer](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlockCollection.html#Syncfusion_DocIO_DLS_BuildingBlockCollection_Item_System_Int32_) to get a building block by index.
* Use the [FirstBuildingBlock](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.GlossaryDocument.html#Syncfusion_DocIO_DLS_GlossaryDocument_FirstBuildingBlock) and [LastBuildingBlock](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.GlossaryDocument.html#Syncfusion_DocIO_DLS_GlossaryDocument_LastBuildingBlock) properties.
* Use the [GetBuildingBlock](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.GlossaryDocument.html#Syncfusion_DocIO_DLS_GlossaryDocument_GetBuildingBlock_Syncfusion_DocIO_DLS_BuildingBlockGallery_System_String_System_String_) method to get the first building block that matches a gallery, category, and name.
* Use the [GetText](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlock.html#Syncfusion_DocIO_DLS_BuildingBlock_GetText) method to read the plain text of a building block.
* Modify the properties and content of a building block through its [Sections](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlock.html#Syncfusion_DocIO_DLS_BuildingBlock_Sections) collection.

The following code example illustrates how to access and modify a building block in an existing Word document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Opens an existing Word document.
FileStream fileStream = new FileStream("Template.docx", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
WordDocument document = new WordDocument(fileStream, FormatType.Docx);
GlossaryDocument glossary = document.GlossaryDocument;

if (glossary != null)
{
 //Gets the building block that matches the gallery, category, and name.
 BuildingBlock buildingBlock = glossary.GetBuildingBlock(
  BuildingBlockGallery.AutoText, "General", "CompanyAddress");

 if (buildingBlock != null)
 {
  //Changes the description of the building block.
  buildingBlock.Description = "Head office address.";

  //Adds a paragraph to the content of the building block.
  buildingBlock.FirstSection.AddParagraph()
   .AppendText("Phone: (206) 555-0100");
 }
}

//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);

//Closes the document.
document.Close();
fileStream.Dispose();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Opens an existing Word document.
WordDocument document = new WordDocument("Template.docx");
GlossaryDocument glossary = document.GlossaryDocument;

if (glossary != null)
{
 //Gets the building block that matches the gallery, category, and name.
 BuildingBlock buildingBlock = glossary.GetBuildingBlock(
  BuildingBlockGallery.AutoText, "General", "CompanyAddress");

 if (buildingBlock != null)
 {
  //Changes the description of the building block.
  buildingBlock.Description = "Head office address.";

  //Adds a paragraph to the content of the building block.
  buildingBlock.FirstSection.AddParagraph()
   .AppendText("Phone: (206) 555-0100");
 }
}

//Saves the Word document to file system.
document.Save("Result.docx", FormatType.Docx);

//Closes the document.
document.Close();

{% endhighlight %}

{% endtabs %}

The "CompanyAddress" building block now has the new description and ends with the phone number paragraph. Content that was inserted from the building block before this change is not updated.

## Remove Building Blocks

You can remove building blocks from the [BuildingBlocks](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.GlossaryDocument.html#Syncfusion_DocIO_DLS_GlossaryDocument_BuildingBlocks) collection of the glossary document in the following ways:

* [Remove](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlockCollection.html#Syncfusion_DocIO_DLS_BuildingBlockCollection_Remove_Syncfusion_DocIO_DLS_BuildingBlock_) - Removes the specified building block.
* [RemoveAt](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlockCollection.html#Syncfusion_DocIO_DLS_BuildingBlockCollection_RemoveAt_System_Int32_) - Removes the building block at the specified index.
* [Clear](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.BuildingBlockCollection.html#Syncfusion_DocIO_DLS_BuildingBlockCollection_Clear) - Removes all the building blocks.

Removing a building block deletes it only from the glossary document. Content that was already inserted from the building block stays in the document body.

The following code example illustrates how to remove a building block from a Word document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Opens an existing Word document.
FileStream fileStream = new FileStream("Template.docx", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
WordDocument document = new WordDocument(fileStream, FormatType.Docx);
GlossaryDocument glossary = document.GlossaryDocument;
if (glossary != null)
{
    //Gets the building block to remove.
    BuildingBlock buildingBlock = glossary.GetBuildingBlock(BuildingBlockGallery.AutoText, "General", "CompanyAddress");
    //Removes the building block from the glossary document.
    if (buildingBlock != null)
        glossary.BuildingBlocks.Remove(buildingBlock);
}
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();
fileStream.Dispose();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Opens an existing Word document.
WordDocument document = new WordDocument("Template.docx");
GlossaryDocument glossary = document.GlossaryDocument;
if (glossary != null)
{
    //Gets the building block to remove.
    BuildingBlock buildingBlock = glossary.GetBuildingBlock(BuildingBlockGallery.AutoText, "General", "CompanyAddress");
    //Removes the building block from the glossary document.
    if (buildingBlock != null)
        glossary.BuildingBlocks.Remove(buildingBlock);
}
//Saves the Word document to file system.
document.Save("Result.docx", FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% endtabs %}

## Create and Insert AutoText

An AutoText entry is a building block in the AutoText gallery that can be reused throughout a document for commonly used content.

To insert an AutoText entry into the document body, add an AUTOTEXT field with the [AppendField](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.WParagraph.html#Syncfusion_DocIO_DLS_WParagraph_AppendField_System_String_Syncfusion_DocIO_FieldType_) method and [FieldType.FieldAutoText](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.FieldType.html#Syncfusion_DocIO_FieldType_FieldAutoText). The method returns a [WAutoTextField](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.WAutoTextField.html). Set its [EntryName](https://help.syncfusion.com/cr/document-processing/Syncfusion.DocIO.DLS.WAutoTextField.html#Syncfusion_DocIO_DLS_WAutoTextField_EntryName) property to the name of the AutoText entry. When you update the fields, DocIO fills the field result with the content of the entry from the glossary document. The field keeps the entry name, so you can update it again after the entry changes.

The following code example illustrates how to create an AutoText entry and insert it into the document through an AUTOTEXT field.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
IWSection section = document.AddSection();
section.AddParagraph().AppendText("Quarterly Summary");
//Creates the glossary document.
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a building block in the AutoText gallery.
BuildingBlock autoText = new BuildingBlock(glossary);
autoText.Name = "Confidential";
autoText.Gallery = BuildingBlockGallery.AutoText;
autoText.Category = "General";
//Adds the content of the AutoText entry.
WSection blockSection = new WSection(document);
IWTextRange text = blockSection.AddParagraph().AppendText("This document is confidential.");
text.CharacterFormat.Italic = true;
autoText.Sections.Add(blockSection);
glossary.BuildingBlocks.Add(autoText);
//Inserts the AutoText entry through an AUTOTEXT field.
IWParagraph paragraph = section.AddParagraph();
WAutoTextField field = paragraph.AppendField("AutoText", FieldType.FieldAutoText) as WAutoTextField;
//Sets the name of the AutoText entry that the field inserts.
field.EntryName = "Confidential";
//Updates the fields to fill the field result with the AutoText content.
document.UpdateDocumentFields();
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Creates a new Word document.
WordDocument document = new WordDocument();
IWSection section = document.AddSection();
section.AddParagraph().AppendText("Quarterly Summary");
//Creates the glossary document.
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a building block in the AutoText gallery.
BuildingBlock autoText = new BuildingBlock(glossary);
autoText.Name = "Confidential";
autoText.Gallery = BuildingBlockGallery.AutoText;
autoText.Category = "General";
//Adds the content of the AutoText entry.
WSection blockSection = new WSection(document);
IWTextRange text = blockSection.AddParagraph().AppendText("This document is confidential.");
text.CharacterFormat.Italic = true;
autoText.Sections.Add(blockSection);
glossary.BuildingBlocks.Add(autoText);
//Inserts the AutoText entry through an AUTOTEXT field.
IWParagraph paragraph = section.AddParagraph();
WAutoTextField field = paragraph.AppendField("AutoText", FieldType.FieldAutoText) as WAutoTextField;
//Sets the name of the AutoText entry that the field inserts.
field.EntryName = "Confidential";
//Updates the fields to fill the field result with the AutoText content.
document.UpdateDocumentFields();
//Saves the Word document to file system.
document.Save("Result.docx", FormatType.Docx);
//Closes the document.
document.Close();

{% endhighlight %}

{% endtabs %}

The output document shows "Quarterly Summary" followed by "This document is confidential." in italics. When the file is opened in Microsoft Word, the "Confidential" entry also appears in the AutoText gallery.

## See Also

* [Working with Fields](./Working-with-Fields)
* [Working with Sections](./Working-with-Sections)
