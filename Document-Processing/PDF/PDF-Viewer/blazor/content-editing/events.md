---
layout: post
title: Content Editing Events in Blazor PDF Viewer | Syncfusion
description: Learn how to handle ContentAdded, ContentDeleted, ContentPropertiesChanged, TextContentEdited, and IsContentEditorModeChanged events in the Blazor PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
---

# Content Editing Events in Blazor PDF Viewer

The content editing feature in the Blazor PDF Viewer provides events to track additions, deletions, property changes, and text edits. These events help applications monitor changes made through the user interface or content editing APIs.

## Event list

| Event name | Description |
|---|---|
| **ContentAdded** | Triggered when text or image content is added to a PDF page. |
| **ContentDeleted** | Triggered when text or image content is deleted from a PDF page. |
| **ContentPropertiesChanged** | Triggered when properties of existing content, such as position, size, or font style, change. |
| **TextContentEdited** | Triggered when the text of an existing content block is edited. |
| **IsContentEditorModeChanged** | Triggered when the content editing mode is enabled or disabled. |

### ContentAdded Event

The `ContentAdded` event is triggered after text or image content is added to the PDF document. Use this event to track newly inserted content and update application state.

#### Event Arguments

The event provides `ContentAddedEventArgs`. Its `Content` property identifies the added content, including its `Id`, and `PageNumber` identifies the page where it was added.

{% tabs %}
{% highlight razor %}
@using Syncfusion.Blazor.SfPdfViewer

<SfPdfViewer2 DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%" >
    <PdfViewerEvents ContentAdded="@OnContentAdded"></PdfViewerEvents>
</SfPdfViewer2>

@code {
    private void OnContentAdded(ContentAddedEventArgs args)
    {
        Console.WriteLine($"Content {args.Content?.Id} added on page {args.PageNumber}.");
    }
}
{% endhighlight %}
{% endtabs %}

Add text or an image in content editing mode to trigger this event.

### ContentDeleted Event

The `ContentDeleted` event is triggered when text or image content is removed from the PDF document. Use it to record deletions or synchronize related application data.

#### Event Arguments

The event provides `ContentDeletedEventArgs`. Its `Content` property identifies the deleted content, including its `Id`, and `PageNumber` identifies the page from which it was removed.

{% tabs %}
{% highlight razor %}
@using Syncfusion.Blazor.SfPdfViewer

<SfPdfViewer2 DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%">
    <PdfViewerEvents ContentDeleted="@OnContentDeleted"></PdfViewerEvents>
</SfPdfViewer2>

@code {
    private void OnContentDeleted(ContentDeletedEventArgs args)
    {
        Console.WriteLine($"Content {args.Content?.Id} deleted from page {args.PageNumber}.");
    }
}
{% endhighlight %}
{% endtabs %}

Delete a text or image content block in content editing mode to trigger this event.

### ContentPropertiesChanged Event

The `ContentPropertiesChanged` event is triggered when properties of a content block are changed, such as its position, size, or text formatting. Use it to track content formatting and layout updates.

#### Event Arguments

The event provides `ContentPropertiesChangedEventArgs`. `ChangedProperties` identifies the modified properties, while `OldValue` and `NewValue` provide information about the values before and after the change.

{% tabs %}
{% highlight razor %}
@using Syncfusion.Blazor.SfPdfViewer

<SfPdfViewer2 DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%">
    <PdfViewerEvents ContentPropertiesChanged="@OnContentPropertiesChanged"></PdfViewerEvents>
</SfPdfViewer2>

@code {
    private void OnContentPropertiesChanged(ContentPropertiesChangedEventArgs args)
    {
        var changed = args.ChangedProperties == null ? string.Empty : string.Join(", ", args.ChangedProperties);
        Console.WriteLine($"Content properties changed: {changed}");
        Console.WriteLine($"Old value: {args.OldValue}; New value: {args.NewValue}");
    }
}
{% endhighlight %}
{% endtabs %}

Select a content block and change a supported property in content editing mode to trigger this event.

### TextContentEdited Event

The `TextContentEdited` event is triggered when the text in an existing content block is edited. Use it to compare the previous and updated text or track text revisions.

#### Event Arguments

The event provides `TextContentEditedEventArgs`. `OldText` contains the previous text, `NewText` contains the updated text, and `PageNumber` identifies the affected page.

{% tabs %}
{% highlight razor %}
@using Syncfusion.Blazor.SfPdfViewer

<SfPdfViewer2 DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%">
    <PdfViewerEvents TextContentEdited="@OnTextContentEdited"></PdfViewerEvents>
</SfPdfViewer2>

@code {
    private void OnTextContentEdited(TextContentEditedEventArgs args)
    {
        Console.WriteLine($"Text on page {args.PageNumber} changed from '{args.OldText}' to '{args.NewText}'.");
    }
}
{% endhighlight %}
{% endtabs %}

Edit the text in an existing content block to trigger this event.

### IsContentEditorModeChanged Event

The `IsContentEditorModeChanged` callback is triggered when the content editing mode is enabled or disabled. Use it to keep application controls synchronized with the current editing mode.

#### Event Arguments

The callback receives a `bool` value. `true` indicates that content editing mode is enabled, while `false` indicates that it is disabled. Unlike the four content change events, this callback is configured directly on `SfPdfViewer2`.

{% tabs %}
{% highlight razor %}
@using Syncfusion.Blazor.SfPdfViewer

<p>Content editing mode: @(IsContentEditorMode ? "Enabled" : "Disabled")</p>

<SfPdfViewer2 DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%"
              IsContentEditorMode="@IsContentEditorMode"
              IsContentEditorModeChanged="@OnContentEditorModeChanged">
</SfPdfViewer2>

@code {
    private bool IsContentEditorMode { get; set; }

    private void OnContentEditorModeChanged(bool value)
    {
        IsContentEditorMode = value;
        Console.WriteLine($"Content editing mode is {(value ? "enabled" : "disabled") }.");
    }
}
{% endhighlight %}
{% endtabs %}

Enable or disable content editing mode in the viewer to trigger the callback. The displayed status updates to reflect the current mode.

## See also

- [Blazor PDF Viewer documentation](https://blazor.syncfusion.com/documentation/pdfviewer/getting-started/web-app)
- [PdfViewerEvents API reference](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.SfPdfViewer.PdfViewerEvents.html)
