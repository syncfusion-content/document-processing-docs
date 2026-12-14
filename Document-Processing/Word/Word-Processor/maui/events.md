---
layout: post
title: Events in .NET MAUI Document Editor | Syncfusion®
description: Learn about the content, zoom, page, command, keyboard, printing, and track changes events of the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Events in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) raises events when the content, zoom, or page changes, before a ribbon command or print runs, and when a key is pressed. The document open events are described in [Open and Save](Open-and-Save.md).

## ContentChanged

The `ContentChanged` event occurs when the content of the document changes. `ContentChangedEventArgs` provides `WordCount` and `IsDirty`. The values come from the last state reported by the editor, so they can lag behind the change by one poll.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ContentChanged="OnContentChanged" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.ContentChanged += OnContentChanged;

private void OnContentChanged(object? sender, ContentChangedEventArgs e)
{
    int words = e.WordCount;
}

{% endhighlight %}
{% endtabs %}

## DocumentChanged

The `DocumentChanged` event occurs when a different document is loaded.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         DocumentChanged="OnDocumentChanged" />

{% endhighlight %}

{% highlight C# hl_lines="1" %}

documentEditor.DocumentChanged += OnDocumentChanged;

private void OnDocumentChanged(object? sender, EventArgs e)
{
    // Update the title of the page.
}

{% endhighlight %}
{% endtabs %}

## ZoomChanged

The `ZoomChanged` event occurs when the zoom changes. `ZoomChangedEventArgs.NewZoomLevel` reports the zoom in percent, while the `ZoomFactor` property is a factor.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ZoomChanged="OnZoomChanged" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.ZoomChanged += OnZoomChanged;

private void OnZoomChanged(object? sender, ZoomChangedEventArgs e)
{
    double zoom = e.NewZoomFactor;
}

{% endhighlight %}
{% endtabs %}

## PageChanged

The `PageChanged` event occurs when the current page or the page count changes. Use `PageChangedEventArgs.CurrentPage` to get the page, or read the `CurrentPage` and `PageCount` properties.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         PageChanged="OnPageChanged" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.PageChanged += OnPageChanged;

private void OnPageChanged(object? sender, PageChangedEventArgs e)
{
    int page = e.CurrentPage;
}

{% endhighlight %}
{% endtabs %}

## CommandExecuting

The `CommandExecuting` event occurs before a ribbon command runs. Set `DocumentEditingEventArgs.Cancel` to `true` to stop the command. The event covers the ribbon buttons that map to an `EditorCommand`. Keyboard shortcuts are not reported.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         CommandExecuting="OnCommandExecuting" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.CommandExecuting += OnCommandExecuting;

private void OnCommandExecuting(object? sender, DocumentEditingEventArgs e)
{
    e.Cancel = e.Command == EditorCommand.Cut;
}

{% endhighlight %}
{% endtabs %}

## KeyDown

The `KeyDown` event occurs when a key is pressed on a hardware keyboard. `KeyEventArgs` provides `Key`, `Ctrl`, `Shift`, `Alt`, `Meta`, and `Handled`. The event is reported after the editor has handled the key, so it cannot block the key.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         KeyDown="OnKeyDown" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.KeyDown += OnKeyDown;

private void OnKeyDown(object? sender, KeyEventArgs e)
{
    bool isSave = e.Ctrl && e.Key == "s";
}

{% endhighlight %}
{% endtabs %}

## Printing

The `Printing` event occurs before the document is printed. Set `PrintingEventArgs.Cancel` to `true` to cancel printing.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         Printing="OnPrinting" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.Printing += OnPrinting;

private void OnPrinting(object? sender, PrintingEventArgs e)
{
    e.Cancel = false;
}

{% endhighlight %}
{% endtabs %}

## BeforeAcceptRejectChanges

The `BeforeAcceptRejectChanges` event occurs before tracked changes are accepted or rejected. `RevisionActionEventArgs` provides `Action` (a `RevisionAction`) and `Cancel`. Setting `Cancel` cancels changes accepted or rejected with the API. For changes accepted or rejected from the UI, the event is reported after the operation and `Cancel` is ignored. See [Track changes](track-changes.md).

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         BeforeAcceptRejectChanges="OnBeforeAcceptRejectChanges" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.BeforeAcceptRejectChanges += OnBeforeAcceptRejectChanges;

private void OnBeforeAcceptRejectChanges(object? sender, RevisionActionEventArgs e)
{
    e.Cancel = e.Action == RevisionAction.Accept;
}

{% endhighlight %}
{% endtabs %}
