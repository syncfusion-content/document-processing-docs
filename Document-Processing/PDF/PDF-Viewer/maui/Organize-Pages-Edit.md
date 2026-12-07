---
layout: post
title: Edit Pages in Organize Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to rearrange, rotate, delete, duplicate, and insert blank pages in the Organize Pages view of the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer).
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Edit Pages in .NET MAUI PDF Viewer

Use the page actions in the Organize Pages view to change the order and content of a document. You can rearrange, rotate, delete, and duplicate selected pages, and insert blank pages before or after any page. Each action is also available in code.

N> On Android and iOS, press and hold a page thumbnail to open its page actions.

## Select pages

Select a page by tapping its thumbnail. Select **Select All** in the toolbar to select every page, so that a bulk action, such as rotation or deletion, applies to the whole document. Rotate, duplicate, and delete act on the selected pages.

To read the current selection in code, call [GetSelectedPageIndexes](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). It returns the zero-based indexes of the selected pages in ascending order, or an empty array when no page is selected.

{% tabs %}
{% highlight C# %}
int[] selectedPages = PdfViewer.PageOrganizer.GetSelectedPageIndexes();
{% endhighlight %}
{% endtabs %}

## Rearrange pages

Drag a page thumbnail to a new position to change the page order. On desktop, drag the thumbnail with the pointer. On Android and iOS, press and hold a thumbnail, then drag it to the new position.

To move pages in code, call [MovePagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The method moves the pages to the zero-based `targetIndex`, and the moved pages keep their relative order.

{% tabs %}
{% highlight C# hl_lines="2 3" %}
// Move pages 2, 3, and 4 so that they start at index 10.
int[] pagesToMove = { 2, 3, 4 };
await PdfViewer.PageOrganizer.MovePagesAsync(pagesToMove, targetIndex: 10);
{% endhighlight %}
{% endtabs %}

N> Rearranging is turned off when [CanRearrange](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`.

## Rotate pages

Select the pages, then choose **Rotate Left** or **Rotate Right** in the toolbar. **Rotate Left** turns the selected pages a quarter turn counterclockwise, and **Rotate Right** turns them a quarter turn clockwise.

To set pages to a specific angle in code, call [RotatePagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) with a [PageRotation](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageRotation.html) value. The angle is absolute. For example, `RotateAngle90` sets the pages to 90 degrees, whatever their current rotation.

{% tabs %}
{% highlight C# hl_lines="2 3" %}
// Set pages 1, 2, and 3 to 180 degrees.
int[] pagesToRotate = { 1, 2, 3 };
await PdfViewer.PageOrganizer.RotatePagesAsync(pagesToRotate, PageRotation.RotateAngle180);
{% endhighlight %}
{% endtabs %}

The `PageRotation` enumeration defines the following values.

<table>
<tr>
<th>Value</th>
<th>Rotation</th>
</tr>
<tr>
<td>RotateAngle0</td>
<td>0 degrees.</td>
</tr>
<tr>
<td>RotateAngle90</td>
<td>90 degrees clockwise.</td>
</tr>
<tr>
<td>RotateAngle180</td>
<td>180 degrees.</td>
</tr>
<tr>
<td>RotateAngle270</td>
<td>270 degrees clockwise.</td>
</tr>
</table>

N> Rotating is turned off when [CanRotate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`.

## Delete pages

Select the pages, then choose **Delete** in the toolbar. To delete a single page, choose **Delete page** in the page's actions.

A document must keep at least one page. If the operation would remove every page, it fails and no pages are deleted. Deleted pages can be restored with undo.

To delete pages in code, call [DeletePagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) with zero-based page indexes.

{% tabs %}
{% highlight C# hl_lines="2 3" %}
// Delete pages 4 and 5.
int[] pagesToDelete = { 4, 5 };
await PdfViewer.PageOrganizer.DeletePagesAsync(pagesToDelete);
{% endhighlight %}
{% endtabs %}

N> Deleting is turned off when [CanDelete](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`.

## Duplicate pages

Select the pages, then choose **Duplicate** in the toolbar. To duplicate a single page, choose **Duplicate page** in the page's actions. Each copy is inserted immediately after its original page and keeps the page content and annotations.

To duplicate pages in code, call [DuplicatePagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html).

{% tabs %}
{% highlight C# hl_lines="2 3" %}
// Duplicate pages 1 and 2.
int[] pagesToDuplicate = { 1, 2 };
await PdfViewer.PageOrganizer.DuplicatePagesAsync(pagesToDuplicate);
{% endhighlight %}
{% endtabs %}

N> Duplicating is turned off when [CanDuplicate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`.

## Insert blank pages

To add an empty page, choose **Insert before** or **Insert after** in a page's actions. The blank page is inserted before or after that page.

To insert blank pages in code, call [InsertBlankPagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The `insertIndex` parameter is the zero-based index before which the blank pages are inserted. The `count` parameter must be greater than zero, and `insertIndex` cannot be greater than the page count.

{% tabs %}
{% highlight C# hl_lines="2" %}
// Insert two blank pages before the page at index 5.
await PdfViewer.PageOrganizer.InsertBlankPagesAsync(insertIndex: 5, count: 2);
{% endhighlight %}
{% endtabs %}

N> Inserting blank pages is turned off when [CanInsert](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`.

## See Also

- Organize Pages in .NET MAUI PDF Viewer
- Import and extract pages
- Undo and redo pages
- Save pages
- [Toolbar](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar)
