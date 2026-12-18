---
layout: post
title: Track Changes in .NET MAUI DOCX Editor | Syncfusion®
description: Learn how to track, review, accept, and reject changes in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Track Changes in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) can track edits as revisions and lets you list, accept, or reject them.

## Enable track changes

Set the [EnableTrackChanges](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EnableTrackChanges) property to `true` to track edits as revisions. The default value is `false`. The value is also updated when the user turns track changes on or off in the UI. Set the [ShowRevisions](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ShowRevisions) property (default `false`) to `true` to show the tracked changes in the review pane.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         EnableTrackChanges="True"
                         ShowRevisions="True" />

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.EnableTrackChanges = true;
documentEditor.ShowRevisions = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Track changes](images\track-changes.png)

## Get the revisions

Use the [GetRevisionsAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetRevisionsAsync) method to get the tracked changes. Each [RevisionInfo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionInfo.html) provides [Index](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionInfo.html#Syncfusion_Maui_DocumentEditor_RevisionInfo_Index), [Author](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionInfo.html#Syncfusion_Maui_DocumentEditor_RevisionInfo_Author), [Type](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionInfo.html#Syncfusion_Maui_DocumentEditor_RevisionInfo_Type), [Text](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionInfo.html#Syncfusion_Maui_DocumentEditor_RevisionInfo_Text), and [Date](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionInfo.html#Syncfusion_Maui_DocumentEditor_RevisionInfo_Date).

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Get Revisions" Grid.Row="1" Clicked="OnGetRevisionsClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnGetRevisionsClicked(object? sender, EventArgs e)
{
    IReadOnlyList<RevisionInfo> revisions =
        await documentEditor.GetRevisionsAsync();

    foreach (RevisionInfo revision in revisions)
    {
        System.Diagnostics.Debug.WriteLine(
            $"Index: {revision.Index}, " +
            $"Author: {revision.Author}, " +
            $"Type: {revision.Type}, " +
            $"Text: {revision.Text}, " +
            $"Date: {revision.Date}");
    }
}

{% endhighlight %}
{% endtabs %}

## Accept changes

Use the [AcceptChangeAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_AcceptChangeAsync_System_Int32_) method with [RevisionInfo.Index](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionInfo.html#Syncfusion_Maui_DocumentEditor_RevisionInfo_Index) to accept a specific tracked change. Retrieve the revisions again after modifying the document because revision indices may change.

The [BeforeAcceptRejectChanges](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_BeforeAcceptRejectChanges) event is raised first and can cancel the operation .

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Accept Change" Grid.Row="1" Clicked="OnAcceptChangeClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnAcceptChangeClicked(object? sender, EventArgs e)
{
    IReadOnlyList<RevisionInfo> revisions =
        await documentEditor.GetRevisionsAsync();

    if (revisions.Count > 0)
    {
        await documentEditor.AcceptChangeAsync(revisions[0].Index);
    }
}

{% endhighlight %}
{% endtabs %}

## Reject changes

Use the [RejectChangeAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_RejectChangeAsync_System_Int32_) method with [RevisionInfo.Index](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.RevisionInfo.html#Syncfusion_Maui_DocumentEditor_RevisionInfo_Index) to reject a specific tracked change.

The [BeforeAcceptRejectChanges](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_BeforeAcceptRejectChanges) event is raised first and can cancel the operation.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Reject Change" Grid.Row="1" Clicked="OnRejectChangeClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnRejectChangeClicked(object? sender, EventArgs e)
{
    IReadOnlyList<RevisionInfo> revisions =
        await documentEditor.GetRevisionsAsync();

    if (revisions.Count > 0)
    {
        await documentEditor.RejectChangeAsync(revisions[0].Index);
    }
}

{% endhighlight %}
{% endtabs %}