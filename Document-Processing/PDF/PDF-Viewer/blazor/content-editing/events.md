---
layout: post
title: Content Editing Events in Blazor PDF Viewer | Syncfusion
description: Learn about the ContentAdded, ContentDeleted, ContentPropertiesChanged, and TextContentEdited events of the content editing feature in the Blazor PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
---

# Content Editing Events in Blazor PDF Viewer

The content editing feature raises events when content is added, deleted, or changed. The events fire for changes made in the user interface and for changes made through the API.

| Event | Raised when | Argument |
|---|---|---|
| `ContentAdded` | Text or an image is added | `ContentAddedEventArgs` (`Content`, `PageNumber`) |
| `ContentDeleted` | Text or an image is deleted | `ContentDeletedEventArgs` (`Content`, `PageNumber`) |
| `ContentPropertiesChanged` | A property such as position, size, or font style changes | `ContentPropertiesChangedEventArgs` (`ChangedProperties`, `OldValue`, `NewValue`) |
| `TextContentEdited` | The text of a block is edited | `TextContentEditedEventArgs` (`OldText`, `NewText`, `PageNumber`) |

Register the events in `PdfViewerEvents`. To react to entering or leaving the editing mode, handle `IsContentEditorModeChanged`.

```cshtml
@using Syncfusion.Blazor.SfPdfViewer

<SfPdfViewer2 DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%"
              EnableContentEditor="true"
              IsContentEditorMode="@IsContentEditorMode"
              IsContentEditorModeChanged="OnModeChanged">
    <PdfViewerEvents ContentAdded="OnAdded"
                     ContentDeleted="OnDeleted"
                     ContentPropertiesChanged="OnPropertiesChanged"
                     TextContentEdited="OnTextEdited">
    </PdfViewerEvents>
</SfPdfViewer2>

@code {
    private bool IsContentEditorMode { get; set; }

    private void OnModeChanged(bool value)
    {
        IsContentEditorMode = value;
    }

    private void OnAdded(ContentAddedEventArgs args)
    {
        Console.WriteLine($"Content {args.Content?.Id} added on page {args.PageNumber}.");
    }

    private void OnDeleted(ContentDeletedEventArgs args)
    {
        Console.WriteLine($"Content {args.Content?.Id} deleted from page {args.PageNumber}.");
    }

    private void OnPropertiesChanged(ContentPropertiesChangedEventArgs args)
    {
        var changed = args.ChangedProperties == null ? "" : string.Join(", ", args.ChangedProperties);
        Console.WriteLine($"Properties changed: {changed}");
    }

    private void OnTextEdited(TextContentEditedEventArgs args)
    {
        Console.WriteLine($"Text on page {args.PageNumber} changed from '{args.OldText}' to '{args.NewText}'.");
    }
}
```

![Content editing events logged in the sample](../images/content-editing-events.png)

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/blazor-pdf-viewer-examples/tree/master/Edit%20Text%20and%20Images).
