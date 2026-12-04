---
layout: post
title: Localization in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to localize the static text in the Syncfusion<sup>®</sup> .NET MAUI PDF Viewer (SfPdfViewer) control to other languages.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Localization in .NET MAUI PDF Viewer

Localization is the process of translating the application resources into a different language for specific cultures. [SfPdfViewer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.SfPdfViewer.html) is set up by default with the language code `en-US`. However, by including a resource file (.resx) in the application with the language code, the static text used in the [SfPdfViewer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.SfPdfViewer.html) can be localized to a different language. 

Follow the instructions given to apply localization to the [SfPdfViewer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.SfPdfViewer.html).

## Change the current user interface culture

Set the [CurrentUICulture](https://learn.microsoft.com/en-us/dotnet/api/system.globalization.cultureinfo.currentuiculture?view=net-7.0) property in the `App.xaml.cs` file to the desired user interface culture. Refer to the following code sample to change the current culture to `French`.

{% tabs %}
{% highlight C# tabtitle="App.xaml.cs"  hl_lines="10" %}

using System.Globalization;

namespace PdfViewerLocalization;

public partial class App : Application
{
	public App()
	{
		InitializeComponent();
        CultureInfo.CurrentUICulture = new CultureInfo("fr-FR");
        MainPage = new AppShell();
	}
}

{% endhighlight %}
{% endtabs %}

## Create and add the resource file to the application

Follow the given steps to create and add the resource file to the application.

1. Right-click on the `Resources` folder in the application.

    ![Resources folder in the .NET MAUI PDF Viewer application.](Images/Localization/Resources.png)

2. Click the `Add` option and then select `NewItem`.

    ![Add new item in the .NET MAUI PDF Viewer application.](Images/Localization/NewItem.png)

3. In the `Add New Item` wizard, select the `Resource File` option and name the file in the format `<control name>.<culture name>.resx`. For example, name the file as SfPdfViewer.fr.resx for `French` culture.

    ![Adding resource file in the .NET MAUI PDF Viewer application.](Images/Localization/Resx.png)

4. Click the `Add` option to add the resource file in the Resources folder.

5. Change the `Build Action` of the resource file to `Embedded resource`.

    ![Build action of resource file](Images/Localization/BuildAction.png)

6. Double tap on the resource file to add the name and value details to the Resource Designer.
	
7. Set the `ResourceManager` as shown in the following code example, that looks up the resource file with the specified root name.
 
{% tabs %}
{% highlight C# tabtitle="App.xaml.cs"  hl_lines="13 14" %}

using System.Resources;
using System.Globalization;
using Syncfusion.Maui.PdfViewer;

namespace PdfViewerLocalization;

public partial class App : Application
{
	public App()
	{
		InitializeComponent();
        CultureInfo.CurrentUICulture = new CultureInfo("fr-FR");
        SfPdfViewerResources.ResourceManager = new ResourceManager("PdfViewerLocalization.Resources.SfPdfViewer", 
			Application.Current.GetType().Assembly);
        MainPage = new AppShell();
	}
}

{% endhighlight %}
{% endtabs %}

N> When localizing multiple Syncfusion MAUI controls in a .NET MAUI application, it's important to understand that these controls support only a single [ResourceManager](https://learn.microsoft.com/en-us/dotnet/api/system.resources.resourcemanager?view=net-9.0) instance for localization. If you assign different [ResourceManager](https://learn.microsoft.com/en-us/dotnet/api/system.resources.resourcemanager?view=net-9.0) instances for separate resource (.resx) files, the last assigned ResourceManager will override the others. This can result in incomplete or incorrect localization across your controls. To ensure consistent and accurate localization, consolidate all localization keys (name-value pairs) into a single resource (.resx) file and assign the [ResourceManager](https://learn.microsoft.com/en-us/dotnet/api/system.resources.resourcemanager?view=net-9.0) using that unified resource file, as shown below:
N>
N>```csharp
N> using Syncfusion.Maui.Core.Localization;
N>
N> // Assign the ResourceManager using the unified .resx file 
N> LocalizationResourceAccessor.ResourceManager = new ResourceManager("Localization.Resources.SyncfusionControls", Application.Current.GetType().Assembly);
N> // Replace the above string with your resource file's actual namespace and name.
N> ```

## Default names and values

The following table contains the default name and value details used in the SfPdfViewer in the `en-US` 

<table>
<tr>
<th>Name</th>
<th>Value</th>
</tr>
<tr>
<td>AcceptButtonText</td>
<td>Accept</td>
</tr>
<tr>
<td>AddBookmark</td>
<td>Add bookmark</td>
</tr>
<tr>
<td>AddFreeTextCalloutToastMessage</td>
<td>Drag to add a free text callout</td>
</tr>
<tr>
<td>AddFreeTextToastMessage</td>
<td>Tap on the page to add the free text annotation</td>
</tr>
<tr>
<td>AddHighlightToastMessage</td>
<td>Drag over a text to highlight it</td>
</tr>
<tr>
<td>AddReply</td>
<td>Add Reply</td>
</tr>
<tr>
<td>AddSignature</td>
<td>Add signature</td>
</tr>
<tr>
<td>AddSignatureToastMessage</td>
<td>Tap to add the signature</td>
</tr>
<tr>
<td>AddSquigglyToastMessage</td>
<td>Drag over a text to add a squiggly underline</td>
</tr>
<tr>
<td>AddStampToastMessage</td>
<td>Tap to add the stamp</td>
</tr>
<tr>
<td>AddStickyNoteToastMessage</td>
<td>Tap to add a sticky note</td>
</tr>
<tr>
<td>AddStrikeoutToastMessage</td>
<td>Drag over a text to strike it through</td>
</tr>
<tr>
<td>AddUnderlineToastMessage</td>
<td>Drag over a text to underline it</td>
</tr>
<tr>
<td>AddYourComment</td>
<td>Add a comment...</td>
</tr>
<tr>
<td>Annotations</td>
<td>Annotations</td>
</tr>
<tr>
<td>AnnotationSeparator</td>
<td>Annotation Separator</td>
</tr>
<tr>
<td>Apply</td>
<td>Apply</td>
</tr>
<tr>
<td>ApplyRedactionsConfirmation</td>
<td>You are about to permanently remove all content that has been marked for redaction. Once the document is saved, this operation cannot be undone. Are you sure you want to continue?</td>
</tr>
<tr>
<td>Arrow</td>
<td>Arrow</td>
</tr>
<tr>
<td>AtLeastOnePageRequired</td>
<td>At least one page must remain in the document.</td>
</tr>
<tr>
<td>Back</td>
<td>Back</td>
</tr>
<tr>
<td>BackIconSeparator</td>
<td>Back Icon Separator</td>
</tr>
<tr>
<td>Bookmarks</td>
<td>Bookmarks</td>
</tr>
<tr>
<td>Border</td>
<td>Border</td>
</tr>
<tr>
<td>BorderStyle</td>
<td>Border Style</td>
</tr>
<tr>
<td>Cancel</td>
<td>Cancel</td>
</tr>
<tr>
<td>CanOpenWebPage</td>
<td>Do you want to open</td>
</tr>
<tr>
<td>CancelDialogHint</td>
<td>Closes the signature dialog without saving</td>
</tr>
<tr>
<td>CertificateInformation</td>
<td>Certificate Information</td>
</tr>
<tr>
<td>CertificateInformationButton</td>
<td>Certificate Information...</td>
</tr>
<tr>
<td>Circle</td>
<td>Circle</td>
</tr>
<tr>
<td>Clear</td>
<td>Clear</td>
</tr>
<tr>
<td>ClearImageHint</td>
<td>Removes the selected signature image</td>
</tr>
<tr>
<td>ClickHereToBrowse</td>
<td>Click here to Browse</td>
</tr>
<tr>
<td>ClickHereToBrowseHint</td>
<td>Opens a file picker to select a signature image</td>
</tr>
<tr>
<td>ClickHereToDrawSignature</td>
<td>Click here to Draw Signature</td>
</tr>
<tr>
<td>ClickHereToDrawSignatureHint</td>
<td>Opens the signature drawing pad</td>
</tr>
<tr>
<td>Close</td>
<td>CLOSE</td>
</tr>
<tr>
<td>CloseDialog</td>
<td>Close</td>
</tr>
<tr>
<td>CloseDialogHint</td>
<td>Closes the signature dialog without saving</td>
</tr>
<tr>
<td>CloseOutlineHint</td>
<td>Closes Outline</td>
</tr>
<tr>
<td>ClosePageOrganizerHint</td>
<td>Closes Page Organizer</td>
</tr>
<tr>
<td>ClosePageThumbnailHint</td>
<td>Closes Page Thumbnail</td>
</tr>
<tr>
<td>CloseSignaturePanel</td>
<td>Close</td>
</tr>
<tr>
<td>Cloud</td>
<td>Cloud</td>
</tr>
<tr>
<td>Color</td>
<td>Color</td>
</tr>
<tr>
<td>ColorPicker</td>
<td>Color picker</td>
</tr>
<tr>
<td>ColorPickerSeparator</td>
<td>Color Picker Separator</td>
</tr>
<tr>
<td>Comment</td>
<td>Comment</td>
</tr>
<tr>
<td>Comments</td>
<td>Comments</td>
</tr>
<tr>
<td>CommonName</td>
<td>Common Name</td>
</tr>
<tr>
<td>ContactInformation</td>
<td>Contact Information</td>
</tr>
<tr>
<td>ContinuousPage</td>
<td>Continuous page</td>
</tr>
<tr>
<td>Copy</td>
<td>Copy</td>
</tr>
<tr>
<td>Create</td>
<td>Create</td>
</tr>
<tr>
<td>CreateSignature</td>
<td>Create Signature</td>
</tr>
<tr>
<td>CreateStamps</td>
<td>Create Stamps</td>
</tr>
<tr>
<td>CurrentPage</td>
<td>Current page</td>
</tr>
<tr>
<td>CustomStamps</td>
<td>Custom Stamps</td>
</tr>
<tr>
<td>CustomText</td>
<td>Custom text</td>
</tr>
<tr>
<td>Date</td>
<td>Date</td>
</tr>
<tr>
<td>DeclineButtonText</td>
<td>Decline</td>
</tr>
<tr>
<td>Delete</td>
<td>Delete</td>
</tr>
<tr>
<td>DeletePage</td>
<td>Delete page</td>
</tr>
<tr>
<td>DeletePageAfterExtracting</td>
<td>Delete Page After Extracting</td>
</tr>
<tr>
<td>DeleteSeparator</td>
<td>Delete Separator</td>
</tr>
<tr>
<td>DeselectPage</td>
<td>Deselect page</td>
</tr>
<tr>
<td>DeselectPageHint</td>
<td>Deselect this page</td>
</tr>
<tr>
<td>DigestAlgorithm</td>
<td>Digest Algorithm</td>
</tr>
<tr>
<td>Discard</td>
<td>Discard</td>
</tr>
<tr>
<td>DocumentLoadFailed</td>
<td>Failed to load the PDF document.</td>
</tr>
<tr>
<td>DocumentModified</td>
<td>Document has been modified after signing</td>
</tr>
<tr>
<td>DocumentModifiedSince</td>
<td>The document has been altered or corrupted since the Signature was applied.</td>
</tr>
<tr>
<td>DocumentNotModified</td>
<td>Document has not been modified since this signature was applied</td>
</tr>
<tr>
<td>DocumentNotModifiedSince</td>
<td>The document has not been modified since this signature was applied.</td>
</tr>
<tr>
<td>DocumentValidationNotAvailable</td>
<td>Document validation status is not available</td>
</tr>
<tr>
<td>DragAndDropImage</td>
<td>Drag and drop an image here</td>
</tr>
<tr>
<td>DragAndDropImage</td>
<td>Drag and drop an image here.</td>
</tr>
<tr>
<td>Draw</td>
<td>Draw</td>
</tr>
<tr>
<td>Draw your signature</td>
<td>Draw your signature</td>
</tr>
<tr>
<td>DrawArrowToastMessage</td>
<td>Drag to draw an arrow</td>
</tr>
<tr>
<td>DrawCircleToastMessage</td>
<td>Drag to draw a circle</td>
</tr>
<tr>
<td>DrawCloudToastMessage</td>
<td>Tap to begin drawing a cloud</td>
</tr>
<tr>
<td>DrawInkToastMessage</td>
<td>Drag to draw an ink</td>
</tr>
<tr>
<td>DrawLineToastMessage</td>
<td>Drag to draw a line</td>
</tr>
<tr>
<td>DrawPolygonToastMessage</td>
<td>Tap to begin drawing a polygon</td>
</tr>
<tr>
<td>DrawPolylineToastMessage</td>
<td>Tap to begin drawing a polyline</td>
</tr>
<tr>
<td>DrawSignature</td>
<td>Draw Signature</td>
</tr>
<tr>
<td>DrawSquareToastMessage</td>
<td>Drag to draw a square</td>
</tr>
<tr>
<td>Duplicate</td>
<td>Duplicate</td>
</tr>
<tr>
<td>DuplicatePage</td>
<td>Duplicate page</td>
</tr>
<tr>
<td>Edit</td>
<td>Edit</td>
</tr>
<tr>
<td>EditYourComment</td>
<td>Edit a comment...</td>
</tr>
<tr>
<td>Enter</td>
<td>Enter</td>
</tr>
<tr>
<td>EnterPassword</td>
<td>Enter Password</td>
</tr>
<tr>
<td>EraseInkToastMessage</td>
<td>Drag over an ink to erase it</td>
</tr>
<tr>
<td>Error</td>
<td>Error</td>
</tr>
<tr>
<td>EvenPagesOnly</td>
<td>Even pages only</td>
</tr>
<tr>
<td>ExpandOrCollapseSignature</td>
<td>Expand or collapse signature</td>
</tr>
<tr>
<td>Extract</td>
<td>Extract</td>
</tr>
<tr>
<td>ExtractFailed</td>
<td>Unable to extract the selected pages.</td>
</tr>
<tr>
<td>ExtractPagesAsSeparateFiles</td>
<td>Extract Pages As Separate Files</td>
</tr>
<tr>
<td>ExtractWriteFailed</td>
<td>Unable to save the extracted PDF.</td>
</tr>
<tr>
<td>ExtractedPageFileName</td>
<td>Extracted_Page_{0}.pdf</td>
</tr>
<tr>
<td>ExtractedPagesFileName</td>
<td>Extracted_Pages.pdf</td>
</tr>
<tr>
<td>Fill</td>
<td>Fill</td>
</tr>
<tr>
<td>FillColor</td>
<td>Fill color</td>
</tr>
<tr>
<td>FillOpacity</td>
<td>Fill opacity</td>
</tr>
<tr>
<td>FitToPage</td>
<td>Fit to Page</td>
</tr>
<tr>
<td>FitToWidth</td>
<td>Fit to Width</td>
</tr>
<tr>
<td>Font</td>
<td>Font</td>
</tr>
<tr>
<td>FontColor</td>
<td>Font color</td>
</tr>
<tr>
<td>FontSize</td>
<td>Font size</td>
</tr>
<tr>
<td>FreeText</td>
<td>Free text</td>
</tr>
<tr>
<td>FreeTextCallout</td>
<td>Text Callout</td>
</tr>
<tr>
<td>FreeTextEditorPlaceHolder</td>
<td>Text…</td>
</tr>
<tr>
<td>GoToPage</td>
<td>Go to Page</td>
</tr>
<tr>
<td>GuestUser</td>
<td>Guest User</td>
</tr>
<tr>
<td>Help</td>
<td>Help</td>
</tr>
<tr>
<td>Highlight</td>
<td>Highlight</td>
</tr>
<tr>
<td>ImportDocument</td>
<td>Import Document</td>
</tr>
<tr>
<td>ImportFailed</td>
<td>Unable to import the selected PDF.</td>
</tr>
<tr>
<td>ImportPdf</td>
<td>Import PDF</td>
</tr>
<tr>
<td>ImportSourceEmpty</td>
<td>The source PDF does not contain any pages to import.</td>
</tr>
<tr>
<td>ImportSourceOpenFailed</td>
<td>Unable to open the source PDF for import. The file may be corrupt or require a password.</td>
</tr>
<tr>
<td>IncludeText</td>
<td>Include Text</td>
</tr>
<tr>
<td>Ink</td>
<td>Ink</td>
</tr>
<tr>
<td>InkEraser</td>
<td>Ink eraser</td>
</tr>
<tr>
<td>Insert</td>
<td>Insert</td>
</tr>
<tr>
<td>InsertAfter</td>
<td>Insert after</td>
</tr>
<tr>
<td>InsertBefore</td>
<td>Insert before</td>
</tr>
<tr>
<td>InsertBlankPage</td>
<td>Insert Blank Page</td>
</tr>
<tr>
<td>InvalidPageNumber</td>
<td>Invalid page number</td>
</tr>
<tr>
<td>InvalidPageRange</td>
<td>Enter a valid page range.</td>
</tr>
<tr>
<td>InvalidPasswordError</td>
<td>Can't open an encrypted document. The password is invalid.</td>
</tr>
<tr>
<td>IssuerName</td>
<td>Issuer Name</td>
</tr>
<tr>
<td>Key</td>
<td>Key</td>
</tr>
<tr>
<td>Label</td>
<td>Label</td>
</tr>
<tr>
<td>LastChecked</td>
<td>Last Checked</td>
</tr>
<tr>
<td>Line</td>
<td>Line</td>
</tr>
<tr>
<td>Location</td>
<td>Location</td>
</tr>
<tr>
<td>LocationHint</td>
<td>Enter the signing location</td>
</tr>
<tr>
<td>MarkPageRange</td>
<td>Mark page range</td>
</tr>
<tr>
<td>MatchCase</td>
<td>Match Case</td>
</tr>
<tr>
<td>Message</td>
<td>Message</td>
</tr>
<tr>
<td>More</td>
<td>More</td>
</tr>
<tr>
<td>MoreItems</td>
<td>More items</td>
</tr>
<tr>
<td>MoreOptionSeparator</td>
<td>More Option Separator</td>
</tr>
<tr>
<td>MoreOptions</td>
<td>More Options</td>
</tr>
<tr>
<td>Name</td>
<td>Name</td>
</tr>
<tr>
<td>NameHint</td>
<td>Enter the signer name</td>
</tr>
<tr>
<td>NewParagraph</td>
<td>New Paragraph</td>
</tr>
<tr>
<td>NextPage</td>
<td>Next page</td>
</tr>
<tr>
<td>NoBookmarks</td>
<td>No Bookmarks</td>
</tr>
<tr>
<td>NoColor</td>
<td>No Color</td>
</tr>
<tr>
<td>NoComments</td>
<td>No Comments available</td>
</tr>
<tr>
<td>NoDigitalSignaturesFound</td>
<td>No digital signatures found</td>
</tr>
<tr>
<td>NoMatchesWereFoundToastMessage</td>
<td>No matches were found.</td>
</tr>
<tr>
<td>NoMoreMatchesWereFoundToastMessage</td>
<td>No more matches were found</td>
</tr>
<tr>
<td>NoOutline</td>
<td>No outline</td>
</tr>
<tr>
<td>None</td>
<td>None</td>
</tr>
<tr>
<td>NotAvailable</td>
<td>Not available</td>
</tr>
<tr>
<td>Note</td>
<td>Note</td>
</tr>
<tr>
<td>OddPagesOnly</td>
<td>Odd pages only</td>
</tr>
<tr>
<td>OpenOutlineHint</td>
<td>Opens Outline</td>
</tr>
<tr>
<td>OpenPageOrganizerHint</td>
<td>Opens Page Organizer</td>
</tr>
<tr>
<td>OpenPageThumbnailHint</td>
<td>Opens Page Thumbnail</td>
</tr>
<tr>
<td>Organization</td>
<td>Organization</td>
</tr>
<tr>
<td>OrganizationalUnit</td>
<td>Organization Unit</td>
</tr>
<tr>
<td>OrganizePages</td>
<td>Organize Pages</td>
</tr>
<tr>
<td>OrganizedDocumentFileName</td>
<td>Organized_Document.pdf</td>
</tr>
<tr>
<td>PageDeleteDisabled</td>
<td>Page deletion is disabled by PageOrganizerSettings.</td>
</tr>
<tr>
<td>PageDeleteFailed</td>
<td>Unable to delete the specified pages. At least one page must remain.</td>
</tr>
<tr>
<td>PageDuplicateDisabled</td>
<td>Page duplication is disabled by PageOrganizerSettings.</td>
</tr>
<tr>
<td>PageDuplicateFailed</td>
<td>Unable to duplicate the specified pages.</td>
</tr>
<tr>
<td>PageExtractDisabled</td>
<td>Page extraction is disabled by PageOrganizerSettings.</td>
</tr>
<tr>
<td>PageImportDisabled</td>
<td>Page import is disabled.</td>
</tr>
<tr>
<td>PageImportFailed</td>
<td>Unable to import pages from the source PDF.</td>
</tr>
<tr>
<td>PageIndexOutOfRange</td>
<td>Page index is outside the active organize projection.</td>
</tr>
<tr>
<td>PageIndexRequired</td>
<td>At least one page index is required.</td>
</tr>
<tr>
<td>PageIndexesUnique</td>
<td>Duplicate page indexes are not allowed.</td>
</tr>
<tr>
<td>PageIndexesZeroBased</td>
<td>Page indexes must be zero-based non-negative values.</td>
</tr>
<tr>
<td>PageInsertDisabled</td>
<td>Blank-page insertion is disabled by PageOrganizerSettings.</td>
</tr>
<tr>
<td>PageInsertFailed</td>
<td>Unable to insert blank pages.</td>
</tr>
<tr>
<td>PageMoveFailed</td>
<td>Unable to move the specified pages.</td>
</tr>
<tr>
<td>PageN</td>
<td>Page {0}</td>
</tr>
<tr>
<td>PageNSelected</td>
<td>Page {0}, selected</td>
</tr>
<tr>
<td>PageNotSelectedHint</td>
<td>Page not selected</td>
</tr>
<tr>
<td>PageOrganizer</td>
<td>Page Organizer</td>
</tr>
<tr>
<td>PageOrganizerBuildPageRequired</td>
<td>At least one page is required to build a PDF.</td>
</tr>
<tr>
<td>PageOrganizerDisabled</td>
<td>Page Organizer is disabled.</td>
</tr>
<tr>
<td>PageOrganizerDocumentRequired</td>
<td>A document must be loaded before Page Organizer operations can run.</td>
</tr>
<tr>
<td>PageOrganizerExtractDocumentRequired</td>
<td>A document must be loaded before pages can be extracted.</td>
</tr>
<tr>
<td>PageOrganizerExtractPagesTitle</td>
<td>Extract Pages</td>
</tr>
<tr>
<td>PageOrganizerNotInitialized</td>
<td>Page Organizer is not initialized.</td>
</tr>
<tr>
<td>PageOrganizerSaveDocumentRequired</td>
<td>A document must be loaded before organizer changes can be saved.</td>
</tr>
<tr>
<td>PageOrganizerSessionCreationFailed</td>
<td>Unable to create a Page Organizer session.</td>
</tr>
<tr>
<td>PagePreviewDescription</td>
<td>Page {0} preview</td>
</tr>
<tr>
<td>PageRangeExample</td>
<td>Example: 1-3, 5-10</td>
</tr>
<tr>
<td>PageRangeOutOfRange</td>
<td>Page numbers must be between 1 and the document page count.</td>
</tr>
<tr>
<td>PageRearrangeDisabled</td>
<td>Page rearrangement is disabled by PageOrganizerSettings.</td>
</tr>
<tr>
<td>PageRedoFailed</td>
<td>Unable to redo the latest Page Organizer operation.</td>
</tr>
<tr>
<td>PageRedoUnavailable</td>
<td>No Page Organizer operation is available to redo.</td>
</tr>
<tr>
<td>PageRotationDisabled</td>
<td>Page rotation is disabled by PageOrganizerSettings.</td>
</tr>
<tr>
<td>PageRotationFailed</td>
<td>Unable to rotate the specified pages.</td>
</tr>
<tr>
<td>PageRotationInvalid</td>
<td>Page rotation is invalid.</td>
</tr>
<tr>
<td>PageRotationToAngleFailed</td>
<td>Unable to rotate the specified pages to the requested angle.</td>
</tr>
<tr>
<td>PageSelectedHint</td>
<td>Page selected</td>
</tr>
<tr>
<td>PageSourceIndexInvalid</td>
<td>A page source reference is outside its source document.</td>
</tr>
<tr>
<td>PageSourceUnavailable</td>
<td>A page source document is no longer available.</td>
</tr>
<tr>
<td>PageThumbnails</td>
<td>Page Thumbnails</td>
</tr>
<tr>
<td>PageUndoFailed</td>
<td>Unable to undo the latest Page Organizer operation.</td>
</tr>
<tr>
<td>PageUndoUnavailable</td>
<td>No Page Organizer operation is available to undo.</td>
</tr>
<tr>
<td>Reason</td>
<td>Reason</td>
</tr>
<tr>
<td>ReasonHint</td>
<td>Enter the reason for signing</td>
</tr>
<tr>
<td>RotateLeft</td>
<td>Rotate Left</td>
</tr>
<tr>
<td>RotateRight</td>
<td>Rotate Right</td>
</tr>
<tr>
<td>SaveAs</td>
<td>Save As</td>
</tr>
<tr>
<td>SaveAsCancelled</td>
<td>Save As was cancelled or failed while writing the file.</td>
</tr>
<tr>
<td>SaveAsHandlerRequired</td>
<td>Handle the SaveAsRequested event to choose where to save the organized PDF.</td>
</tr>
<tr>
<td>SaveFailed</td>
<td>Unable to save the page organizer changes.</td>
</tr>
<tr>
<td>SelectAll</td>
<td>Select All</td>
</tr>
<tr>
<td>SelectAllCheckedHint</td>
<td>All pages selected</td>
</tr>
<tr>
<td>SelectAllIndeterminateHint</td>
<td>Some pages selected</td>
</tr>
<tr>
<td>SelectAllUncheckedHint</td>
<td>No pages selected</td>
</tr>
<tr>
<td>SelectPage</td>
<td>Select page</td>
</tr>
<tr>
<td>SelectPageHint</td>
<td>Select this page</td>
</tr>
<tr>
<td>SelectedPagesCount</td>
<td>{0} of {1} pages selected</td>
</tr>
<tr>
<td>SelectedPagesFormat</td>
<td>{0} of {1} pages selected</td>
</tr>
<tr>
<td>SerialNumber</td>
<td>Serial Number</td>
</tr>
<tr>
<td>Sign</td>
<td>Sign</td>
</tr>
<tr>
<td>SignHint</td>
<td>Applies the digital signature to the document</td>
</tr>
<tr>
<td>SignatureAlgorithm</td>
<td>Signature Algorithm</td>
</tr>
<tr>
<td>SignatureDetails</td>
<td>Signature Details</td>
</tr>
<tr>
<td>SignatureInvalidHeading</td>
<td>Signature is INVALID.</td>
</tr>
<tr>
<td>SignatureIsInvalid</td>
<td>Signature is invalid</td>
</tr>
<tr>
<td>SignatureIsValid</td>
<td>Signature is valid</td>
</tr>
<tr>
<td>SignatureModeTabsDescription</td>
<td>Signature mode tabs</td>
</tr>
<tr>
<td>SignatureModeTabsHint</td>
<td>Swipe left or right to change the signature mode</td>
</tr>
<tr>
<td>SignatureStatusInvalid</td>
<td>The document has been digitally signed and at least one signature is invalid.</td>
</tr>
<tr>
<td>SignatureStatusInvalidModified</td>
<td>The document has been digitally signed, but it has been modified since it was signed and at least one signature is invalid.</td>
</tr>
<tr>
<td>SignatureStatusUnknown</td>
<td>The document has been digitally signed and at least one signature has problem.</td>
</tr>
<tr>
<td>SignatureStatusValid</td>
<td>The document has been digitally signed and all the signatures are valid.</td>
</tr>
<tr>
<td>SignatureUnknownHeading</td>
<td>Signature validity is UNKNOWN</td>
</tr>
<tr>
<td>SignatureValidHeading</td>
<td>Signature is VALID</td>
</tr>
<tr>
<td>SignatureValidHeadingWithSigner</td>
<td>Signature is VALID, signed by {0}</td>
</tr>
<tr>
<td>SignatureValidationTitle</td>
<td>Signature Validation Status</td>
</tr>
<tr>
<td>SignatureValidityUnknown</td>
<td>Signature validity is unknown</td>
</tr>
<tr>
<td>SignedBy</td>
<td>Signed by</td>
</tr>
<tr>
<td>SignedOn</td>
<td>Signed on: {0}</td>
</tr>
<tr>
<td>SignerIdentityNotAvailable</td>
<td>Signer identity is not available</td>
</tr>
<tr>
<td>SignerIdentityUnknownTrust</td>
<td>The signer's identity is unknown because it has not been included in your list of trusted certificates and none of its parent certificates are trusted certificates.</td>
</tr>
<tr>
<td>SignerIdentityValid</td>
<td>The signer's identity is valid and trusted.</td>
</tr>
<tr>
<td>SigningCertificateRequired</td>
<td>A certificate or signing provider is required.</td>
</tr>
<tr>
<td>SigningFailed</td>
<td>Signing Failed</td>
</tr>
<tr>
<td>SubjectName</td>
<td>Subject Name</td>
</tr>
<tr>
<td>Thumbnail</td>
<td>Page Thumbnail</td>
</tr>
<tr>
<td>Thumbprint</td>
<td>Thumbprint</td>
</tr>
<tr>
<td>Title</td>
<td>Title</td>
</tr>
<tr>
<td>TotalPages</td>
<td>Total {0} pages</td>
</tr>
<tr>
<td>TotalPagesFormat</td>
<td>Total {0} pages</td>
</tr>
<tr>
<td>Unknown</td>
<td>Unknown</td>
</tr>
<tr>
<td>UnsavedChanges</td>
<td>Unsaved changes</td>
</tr>
<tr>
<td>UnsavedChangesMessage</td>
<td>You have unsaved page organizer changes. Discard them and close?</td>
</tr>
<tr>
<td>UnsignedSignatureField</td>
<td>Unsigned signature field</td>
</tr>
<tr>
<td>UnsignedSignatureFields</td>
<td>Unsigned Signature Fields</td>
</tr>
<tr>
<td>ValidFrom</td>
<td>Valid From</td>
</tr>
<tr>
<td>ValidTo</td>
<td>Valid To</td>
</tr>
<tr>
<td>of</td>
<td>of</td>
</tr>
<tr>
<td>Ok</td>
<td>OK</td>
</tr>
<tr>
<td>Opacity</td>
<td>Opacity</td>
</tr>
<tr>
<td>Open</td>
<td>OPEN</td>
</tr>
<tr>
<td>OpenWebPage</td>
<td>Open Web Page</td>
</tr>
<tr>
<td>Outline</td>
<td>Outline</td>
</tr>
<tr>
<td>OutlineColor</td>
<td>Outline color</td>
</tr>
<tr>
<td>Page</td>
<td>Page</td>
</tr>
<tr>
<td>PageByPage</td>
<td>Page by page</td>
</tr>
<tr>
<td>PageCount</td>
<td>Page count</td>
</tr>
<tr>
<td>PageCountSeparator</td>
<td>Page Count Separator</td>
</tr>
<tr>
<td>PageLayoutMode</td>
<td>Page layout mode</td>
</tr>
<tr>
<td>PageNumberEntry</td>
<td>Page number entry</td>
</tr>
<tr>
<td>PageNumberHint</td>
<td>Enter page number here</td>
</tr>
<tr>
<td>PageRange</td>
<td>Page range</td>
</tr>
<tr>
<td>Paragraph</td>
<td>Paragraph</td>
</tr>
<tr>
<td>PasswordErrorHint</td>
<td>Check your password</td>
</tr>
<tr>
<td>Polygon</td>
<td>Polygon</td>
</tr>
<tr>
<td>Polyline</td>
<td>Polyline</td>
</tr>
<tr>
<td>PreviousPage</td>
<td>Previous page</td>
</tr>
<tr>
<td>Print</td>
<td>Print</td>
</tr>
<tr>
<td>PrintSeparator</td>
<td>Print Separator</td>
</tr>
<tr>
<td>Properties</td>
<td>Properties</td>
</tr>
<tr>
<td>RedactArea</td>
<td>Redact area</td>
</tr>
<tr>
<td>RedactedAreaFillColor</td>
<td>Redacted area fill color</td>
</tr>
<tr>
<td>Redaction</td>
<td>Redaction</td>
</tr>
<tr>
<td>RedactionMarkAppearance</td>
<td>Redaction mark appearance</td>
</tr>
<tr>
<td>RedactionProperties</td>
<td>Redaction properties</td>
</tr>
<tr>
<td>RedactionSeparator</td>
<td>Redaction Separator</td>
</tr>
<tr>
<td>RedactPages</td>
<td>Redact pages</td>
</tr>
<tr>
<td>RedactText</td>
<td>Redact text</td>
</tr>
<tr>
<td>Redo</td>
<td>Redo</td>
</tr>
<tr>
<td>Rename</td>
<td>Rename</td>
</tr>
<tr>
<td>RepeatOverlayText</td>
<td>Repeat overlay text</td>
</tr>
<tr>
<td>Replies</td>
<td>Replies</td>
</tr>
<tr>
<td>Reply</td>
<td>Reply</td>
</tr>
<tr>
<td>RequestPassword</td>
<td>This PDF file is protected. Please enter the password to open it.</td>
</tr>
<tr>
<td>Save</td>
<td>Save</td>
</tr>
<tr>
<td>SaveSignature</td>
<td>Save Signature</td>
</tr>
<tr>
<td>Search</td>
<td>Search</td>
</tr>
<tr>
<td>SearchPlaceholder</td>
<td>Find in the document</td>
</tr>
<tr>
<td>Shapes</td>
<td>Shapes</td>
</tr>
<tr>
<td>Signature</td>
<td>Signature</td>
</tr>
<tr>
<td>SpecificPage</td>
<td>Specific page</td>
</tr>
<tr>
<td>Square</td>
<td>Square</td>
</tr>
<tr>
<td>Squiggly</td>
<td>Squiggly</td>
</tr>
<tr>
<td>Stamps</td>
<td>Stamps</td>
</tr>
<tr>
<td>StandardStamps</td>
<td>Standard Stamps</td>
</tr>
<tr>
<td>StickyNote</td>
<td>Sticky note</td>
</tr>
<tr>
<td>StickyNoteEditorPlaceholder</td>
<td>Write Your Note…</td>
</tr>
<tr>
<td>StickyNoteIcons</td>
<td>Sticky note icons</td>
</tr>
<tr>
<td>Strikeout</td>
<td>Strikeout</td>
</tr>
<tr>
<td>Stroke</td>
<td>Stroke</td>
</tr>
<tr>
<td>Text</td>
<td>Text</td>
</tr>
<tr>
<td>TextColor</td>
<td>Text color</td>
</tr>
<tr>
<td>TextFillColor</td>
<td>Text fill color</td>
</tr>
<tr>
<td>TextMarkups</td>
<td>Text markups</td>
</tr>
<tr>
<td>TextPropertySeparator</td>
<td>Text Property Separator</td>
</tr>
<tr>
<td>Thickness</td>
<td>Thickness</td>
</tr>
<tr>
<td>Type</td>
<td>Type</td>
</tr>
<tr>
<td>TypeSignaturePlaceHolder</td>
<td>Type your signature</td>
</tr>
<tr>
<td>Underline</td>
<td>Underline</td>
</tr>
<tr>
<td>Undo</td>
<td>Undo</td>
</tr>
<tr>
<td>Upload</td>
<td>Upload</td>
</tr>
<tr>
<td>UploadImage</td>
<td>Upload an image</td>
</tr>
<tr>
<td>UseOverlayText</td>
<td>Use overlay text</td>
</tr>
<tr>
<td>Warning</td>
<td>Warning</td>
</tr>
<tr>
<td>XFAFormNotSupportedMessage</td>
<td>This PDF cannot be loaded because it contains an XFA form.</td>
</tr>
<tr>
<td>ZoomIconSeparator</td>
<td>Zoom Icon Separator</td>
</tr>
<tr>
<td>ZoomMode</td>
<td>Zoom mode</td>
</tr>
</table>


## See Also
- [Right To Left](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/right-to-left)
- [Getting Started](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/getting-started)
