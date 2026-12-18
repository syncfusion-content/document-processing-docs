---
title: Working with Embedded Go-To Actions | Syncfusion
description: This section explains how to navigate to destinations in embedded PDF documents using embedded Go-To actions.
platform: document-processing
control: PDF
documentation: UG
---
# Working with Embedded Go-To Actions

An embedded Go-To action (`/GoToE`) navigates from a PDF document to a destination in an embedded document. Use the [PdfEmbeddedGoToAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfEmbeddedGoToAction.html) class to create the action and [PdfEmbeddedGoToTarget](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfEmbeddedGoToTarget.html) to identify the target document. A child document can be identified by its [PdfAttachment](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfAttachment.html) or by its key in the document's `EmbeddedFiles` collection. The attachment's `Key` is the name-tree key used by the target; it may differ from the attachment's file name.

## Navigating to an embedded PDF document

The following example adds a PDF as an attachment and creates a link annotation that opens the first page of the attachment. The [PdfEmbeddedTargetRelationship](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfEmbeddedTargetRelationship.html) enumeration specifies whether the target is a child or parent document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Create a new PDF document
PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

//Add the PDF as an attachment
PdfAttachment attachment = new PdfAttachment("Child.pdf", File.ReadAllBytes(@"Data/Child.pdf"));
document.Attachments.Add(attachment);

//Set the destination in the embedded PDF
PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

//Create an embedded Go-To action for the attachment
PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(PdfEmbeddedTargetRelationship.Child, attachment);
PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

//Add a link annotation that runs the action
PdfActionLinkAnnotation link = new PdfActionLinkAnnotation(new RectangleF(20, 20, 140, 25), action);
page.Annotations.Add(link);

//Save the PDF document to a stream
MemoryStream stream = new MemoryStream();
document.Save(stream);
stream.Position = 0;

//Close the PDF document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Create a new PDF document
PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

//Add the PDF as an attachment
PdfAttachment attachment = new PdfAttachment("Child.pdf", File.ReadAllBytes(@"Data\Child.pdf"));
document.Attachments.Add(attachment);

//Set the destination in the embedded PDF
PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

//Create an embedded Go-To action for the attachment
PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(PdfEmbeddedTargetRelationship.Child, attachment);
PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

//Add a link annotation that runs the action
PdfActionLinkAnnotation link = new PdfActionLinkAnnotation(new RectangleF(20, 20, 140, 25), action);
page.Annotations.Add(link);

//Save and close the PDF document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Create a new PDF document
Dim document As New PdfDocument()
Dim page As PdfPage = document.Pages.Add()

'Add the PDF as an attachment
Dim attachment As New PdfAttachment("Child.pdf", File.ReadAllBytes("Data\Child.pdf"))
document.Attachments.Add(attachment)

'Set the destination in the embedded PDF
Dim destination As New PdfRemoteDestination()
destination.RemotePageNumber = 0
destination.Mode = PdfDestinationMode.FitToPage

'Create an embedded Go-To action for the attachment
Dim target As New PdfEmbeddedGoToTarget(PdfEmbeddedTargetRelationship.Child, attachment)
Dim action As New PdfEmbeddedGoToAction(destination, target)

'Add a link annotation that runs the action
Dim link As New PdfActionLinkAnnotation(New RectangleF(20, 20, 140, 25), action)
page.Annotations.Add(link)

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

`RemotePageNumber` is zero-based. The page and annotation indices used by a target are also zero-based.

## Targeting a file attachment annotation

Instead of identifying a child document by its `/EmbeddedFiles` key, you can identify a [PdfAttachmentAnnotation](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfAttachmentAnnotation.html) by the page and annotation that contain it. Use the annotation's `Name` for `annotationName`, or use its zero-based position in the page's annotation collection for `annotationIndex`.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

PdfAttachmentAnnotation attachmentAnnotation = new PdfAttachmentAnnotation(
    new RectangleF(20, 50, 30, 30),
    "Child.pdf",
    File.ReadAllBytes(@"Data/Child.pdf"));
attachmentAnnotation.Name = "ChildAttachment";
page.Annotations.Add(attachmentAnnotation);

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    pageIndex: 0,
    annotationName: "ChildAttachment");

PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

MemoryStream stream = new MemoryStream();
document.Save(stream);
stream.Position = 0;
document.Close(true);

{% endhighlight %}

{% endtabs %}

You can also identify the page by its named destination with the overload that accepts `pageDestinationName`. A child target must identify either an embedded-file name by itself, or both a page and an attachment annotation. A parent target must not set `EmbeddedFileName`, a page locater, or an annotation locater.

## Navigating to a parent or sibling document

Use the `Parent` relationship to navigate from an embedded PDF back to its containing document. To continue from that parent to an embedded sibling, chain a `Child` target with `NextTarget`:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Parent);
target.NextTarget = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    "Sibling.pdf");

PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

{% endhighlight %}

{% endtabs %}

The destination on the action applies to the final document in the target chain. Target chains support up to 64 levels and cannot contain cycles.

## Destinations, file references, and window behavior

Use a [PdfRemoteDestination](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfRemoteDestination.html) for an explicit destination or the constructor that accepts a destination name for a named destination. These destination forms are alternatives. `PdfRemoteDestination` supports all `PdfDestinationMode` values: `Location`, `FitToPage`, `FitR`, `FitH`, `FitV`, `FitB`, `FitBH`, and `FitBV`. The action can also specify a file path or a [PdfFileSpecificationBase](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfFileSpecificationBase.html) through its `/F` property; `FilePath` and `FileSpecification` are alternatives. An action must have a destination and at least one of a target or file reference.

`IsNewWindow` controls the optional `/NewWindow` entry: `null` (the default) leaves the choice to the viewer, while `true` or `false` explicitly sets the preference. The library stores the file reference and destination; it does not open or resolve the target file.

For example, create an action with a named destination and set the window preference as follows:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    "Child.pdf");

PdfEmbeddedGoToAction namedAction = new PdfEmbeddedGoToAction("Chapter 1", target);
namedAction.IsNewWindow = true;
namedAction.Validate();

PdfEmbeddedGoToAction fileAction = new PdfEmbeddedGoToAction("Child.pdf", "Chapter 1");
fileAction.IsNewWindow = false;
fileAction.Validate();

{% endhighlight %}

{% endtabs %}

## Validating and loading embedded Go-To actions

Call `Validate()` before saving to check the action and its target. It throws `PdfException` when the action is invalid. `IsValid` and `GetValidationErrors()` let you check validity and retrieve validation messages without throwing; `PdfEmbeddedGoToTarget` provides the same validation members for a target chain. Constructors and setters reject invalid required strings and negative indices, and validation checks the relationship-specific target rules and chain depth.

When loading a PDF, `/GoToE` actions are exposed as `PdfEmbeddedGoToAction` on action hosts, including fields, link annotations, bookmarks, page and document actions. Loaded link annotations are classified as link annotations. The inherited `PdfAction.Next` property also supports chaining this action with other action types. Loading malformed action dictionaries or cyclic and over-depth target chains does not throw; inspect errors through `IsValid` and `GetValidationErrors()`. Saving and reloading preserves the action, and unknown dictionary entries are retained when it is edited and saved again.

## Behavior with document operations

| Operation | Embedded Go-To behavior |
|---|---|
| Merge, split, and page import | The action is copied without rewriting its target. |
| Page deletion | The action is preserved. |
| Form flattening | A widget's action is removed with the widget. |
| Redaction, sanitization, and PDF/A-1 conversion | The action is removed, like a remote Go-To action. |
| AES-256 encryption and digital signing | The action is preserved. |

The PDF viewer must support embedded Go-To actions to perform the navigation.
