---
layout: post
title: Edit Text and Images Programmatically in Blazor PDF | Syncfusion
description: Learn how to add, retrieve, reorder, and delete text and images programmatically, and how to load custom fonts, in the Blazor PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
---

# Edit Text and Images Programmatically in Blazor PDF Viewer

The `SfPdfViewer2` component has methods to add, retrieve, reorder, and delete text and images. Call them after the document loads, for example from the `DocumentLoaded` event or a button click.

The examples on this page use this viewer and the `Viewer` reference.

```cshtml
@using Syncfusion.Blazor.SfPdfViewer

<SfPdfViewer2 @ref="Viewer"
              DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%"
              EnableContentEditor="true"
              @bind-IsContentEditorMode="IsContentEditorMode">
</SfPdfViewer2>

@code {
    private SfPdfViewer2 Viewer = default!;
    private bool IsContentEditorMode { get; set; }
    private PdfContentElement? LastElement;
}
```

## Add text

Use `AddTextAsync` with a `PdfTextElement`. The method returns the added element, which has an `Id` you can use later.

```csharp
private async Task AddText()
{
    LastElement = await Viewer.AddTextAsync(new PdfTextElement
    {
        PageNumber = 1,
        Bounds = new Bound { X = 100, Y = 100, Width = 200, Height = 40 },
        Text = "Hello Content Editor",
        Style = new PdfTextStyle
        {
            FontFamily = "Helvetica",
            FontSize = 14,
            FontColor = "#FF0000",
            FontStyle = FontStyle.Bold | FontStyle.Italic,
            TextAlign = TextAlignment.Left
        }
    });
}
```

## Add an image

Use `AddImageAsync` with a `PdfImageElement`. Pass the image as a byte array and set its format.

```csharp
private async Task AddImage()
{
    byte[] imageData = await File.ReadAllBytesAsync("wwwroot/logo.png");

    LastElement = await Viewer.AddImageAsync(new PdfImageElement
    {
        PageNumber = 1,
        Bounds = new Bound { X = 100, Y = 200, Width = 150, Height = 100 },
        Format = "PNG",
        ImageData = imageData
    });
}
```

## Add content at a clicked position

`SetContentInsertionModeAsync` works like the add tools in the toolbar. After you call it, the next click on a page inserts the content at that position.

```csharp
private async Task InsertText()
{
    await Viewer.SetContentInsertionModeAsync(ContentType.Text);
}

private async Task InsertImage()
{
    await Viewer.SetContentInsertionModeAsync(ContentType.Image);
}
```

## Retrieve content

| Method | Returns |
|---|---|
| `GetContentsAsync()` | All text and image content of the document |
| `GetTextContentsAsync()` | All text content |
| `GetImageContentsAsync()` | All image content |
| `GetContentsAsync(QueryPage)` | Text and image content of one page |
| `GetTextContentsAsync(QueryPage)` | Text content of one page |
| `GetImageContentsAsync(QueryPage)` | Image content of one page |

```csharp
private async Task GetContents()
{
    List<PdfContentElement> all = await Viewer.GetContentsAsync();
    List<PdfTextElement> texts = await Viewer.GetTextContentsAsync();
    List<PdfImageElement> images = await Viewer.GetImageContentsAsync();

    int? QueryPage = 1;
    List<PdfContentElement> pageAll = await Viewer.GetContentsAsync(QueryPage);
    List<PdfTextElement> pageTexts = await Viewer.GetTextContentsAsync(QueryPage);
    List<PdfImageElement> pageImages = await Viewer.GetImageContentsAsync(QueryPage);
}
```

## Delete content

`DeleteContentsAsync` accepts a list of element IDs or a list of elements.

```csharp
private async Task DeleteById()
{
    await Viewer.DeleteContentsAsync(new List<string>
    {
        LastElement?.Id ?? ""
    });
}

private async Task DeleteByElement()
{
    await Viewer.DeleteContentsAsync(new List<PdfContentElement>
    {
        LastElement!
    });
}
```

## Change the stacking order

Use `ReorderContentAsync` with a `ContentOrderAction` value to move overlapping content forward or backward.

```csharp
private async Task BringToFront()
{
    if (LastElement != null)
    {
        await Viewer.ReorderContentAsync(LastElement, ContentOrderAction.BringToFront);
    }
}

private async Task SendToBack()
{
    if (LastElement != null)
    {
        await Viewer.ReorderContentAsync(LastElement, ContentOrderAction.SendToBack);
    }
}
```

## Load custom fonts

Use the `CustomFonts` property to make additional fonts available for text editing.

```cshtml
<SfPdfViewer2 DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%"
              CustomFonts="@customFonts">
</SfPdfViewer2>

@code {
    private List<string> customFonts = new List<string> { "wwwroot/SIMSUN.TTC", "wwwroot/SIMSUNB.TTF" };
}
```

For more details, see [How to load custom fonts](../faqs/how-to-load-custom-font-pdfium).

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/blazor-pdf-viewer-examples/tree/master/Edit%20Text%20and%20Images).
