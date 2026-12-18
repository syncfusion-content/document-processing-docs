---
layout: post
title: Events in .NET MAUI DOCX Editor | Syncfusion®
description: Learn about the content, zoom, page, command, keyboard, printing, and track changes events of the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Events in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) raises events when the content, zoom, or page changes, before a ribbon command or print runs, and when a key is pressed. The document open events are described in [Open and Save](Open-and-Save.md).

## ContentChanged

The [`ContentChanged`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ContentChanged) event occurs when the content of the document changes. [`ContentChangedEventArgs`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ContentChangedEventArgs.html) provides [`WordCount`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ContentChangedEventArgs.html#Syncfusion_Maui_DocumentEditor_ContentChangedEventArgs_WordCount) and [`IsDirty`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ContentChangedEventArgs.html#Syncfusion_Maui_DocumentEditor_ContentChangedEventArgs_IsDirty). The values come from the last state reported by the editor, so they can lag behind the change by one poll.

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

The [`DocumentChanged`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DocumentChanged) event occurs when a different document is loaded.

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

The [`ZoomChanged`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ZoomChanged) event occurs when the zoom changes. [`ZoomChangedEventArgs.NewZoomFactor`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ZoomChangedEventArgs.html#Syncfusion_Maui_DocumentEditor_ZoomChangedEventArgs_NewZoomFactor) reports the zoom in percent, while the [`ZoomFactor`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ZoomFactor) property is a factor.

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

The [`PageChanged`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_PageChanged) event occurs when the current page or the page count changes. Use [`PageChangedEventArgs.CurrentPage`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.PageChangedEventArgs.html#Syncfusion_Maui_DocumentEditor_PageChangedEventArgs_CurrentPage) to get the page, or read the [`CurrentPage`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CurrentPage) and [`PageCount`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_PageCount) properties.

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

The [`CommandExecuting`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CommandExecuting) event occurs before a ribbon command runs. Set [`DocumentEditingEventArgs.Cancel`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentEditingEventArgs.html#Syncfusion_Maui_DocumentEditor_DocumentEditingEventArgs_Cancel) to `true` to stop the command. The event covers the ribbon buttons that map to an [`EditorCommand`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.EditorCommand.html). Keyboard shortcuts are not reported.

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

The [`KeyDown`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_KeyDown) event occurs when a key is pressed on a hardware keyboard. [`KeyEventArgs`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.KeyEventArgs.html) provides [`Key`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.KeyEventArgs.html#Syncfusion_Maui_DocumentEditor_KeyEventArgs_Key), [`Ctrl`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.KeyEventArgs.html#Syncfusion_Maui_DocumentEditor_KeyEventArgs_Ctrl), [`Shift`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.KeyEventArgs.html#Syncfusion_Maui_DocumentEditor_KeyEventArgs_Shift), [`Alt`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.KeyEventArgs.html#Syncfusion_Maui_DocumentEditor_KeyEventArgs_Alt), [`Meta`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.KeyEventArgs.html#Syncfusion_Maui_DocumentEditor_KeyEventArgs_Meta), and [`Handled`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.KeyEventArgs.html#Syncfusion_Maui_DocumentEditor_KeyEventArgs_Handled). The event is reported after the editor has handled the key, so it cannot block the key.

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

The [`Printing`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_Printing) event occurs before the document is printed. Set [`PrintingEventArgs.Cancel`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.PrintingEventArgs.html#Syncfusion_Maui_DocumentEditor_PrintingEventArgs_Cancel) to `true` to cancel printing.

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

The [`BeforeAcceptRejectChanges`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_BeforeAcceptRejectChanges) event occurs before tracked changes are accepted or rejected. [`RevisionActionEventArgs`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionActionEventArgs.html) provides [`Action`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionActionEventArgs.html#Syncfusion_Maui_DocumentEditor_RevisionActionEventArgs_Action) (a [`RevisionAction`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionAction.html)) and [`Cancel`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionActionEventArgs.html#Syncfusion_Maui_DocumentEditor_RevisionActionEventArgs_Cancel). Setting `Cancel` cancels changes accepted or rejected with the API. For changes accepted or rejected from the UI, the event is reported after the operation and `Cancel` is ignored.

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
