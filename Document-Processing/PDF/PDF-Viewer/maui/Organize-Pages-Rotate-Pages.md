---
layout: post
title: Rotate Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to rotate pages a quarter turn in the Organize Pages view, or set an exact angle in code, with the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer).
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Rotate Pages in .NET MAUI PDF Viewer

Rotate pages that were scanned sideways or saved in the wrong orientation. In the Organize Pages view, each rotate button turns the selected pages a quarter turn, so you can correct a page with one or more clicks. In code, you can set pages to an exact angle. The rotation is applied to the document when you save.

## Rotate pages in the view

To rotate one or more pages, follow these steps.

1. Select the pages to rotate. Tap or click their checkboxes, or select **Select All**.
2. Choose **Rotate Left** to turn the selected pages a quarter turn counterclockwise, or **Rotate Right** to turn them a quarter turn clockwise. Both buttons are in the toolbar.
3. Check the thumbnails. The rotated pages show their new orientation. Choose the button again to turn the pages further.

![Rotate the selected pages in the Organize Pages view](Images/Organize-Pages/rotate-pages.png)

Each click turns every selected page by 90 degrees from its current rotation. Two clicks turn a page 180 degrees, and four clicks return it to its starting position. Pages that already have different rotations each move by one quarter turn from their own angle.

To rotate a single page, use the **Rotate left** and **Rotate right** controls on its card. On Android and iOS, press and hold the thumbnail to show them.

You can undo a rotation with **Undo** in the toolbar. See Undo and redo pages.

## Set an exact angle in code

To set pages to a specific angle in code, call [RotatePagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) with a [PageRotation](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageRotation.html) value. Unlike the toolbar buttons, the angle is absolute. For example, `RotateAngle90` sets the pages to 90 degrees, whatever their current rotation.

{% tabs %}
{% highlight C# %}
async void RotatePagesButtonClicked(object sender, EventArgs e)
{
    int[] pagesToRotate = { 1, 2, 3 };
    await PdfViewer.PageOrganizer.RotatePagesAsync(pagesToRotate, PageRotation.RotateAngle180);
}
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

N> When [CanRotate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, the rotate buttons are disabled in the Organize Pages view, and calling `RotatePagesAsync` throws an `InvalidOperationException`.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Reorder pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-reorder-pages)
- [Undo and redo pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-undo-redo)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
