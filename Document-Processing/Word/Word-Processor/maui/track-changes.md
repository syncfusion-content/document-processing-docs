---
layout: post
title: Track Changes in .NET MAUI Document Editor | Syncfusion®
description: Learn how to track, review, accept, and reject changes in the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Track Changes in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) can track edits as revisions and lets you list, accept, or reject them.

## Enable track changes

Set the `EnableTrackChanges` property to `true` to track edits as revisions. The default value is `false`. The value is also updated when the user turns track changes on or off in the UI. Set the `ShowRevisions` property (default `false`) to `true` to show the tracked changes in the review pane.

{% tabs %}
{% highlight XAML hl_lines="2 3" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         EnableTrackChanges="True"
                         ShowRevisions="True" />

{% endhighlight %}

{% highlight C# hl_lines="3 4" %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.EnableTrackChanges = true;
documentEditor.ShowRevisions = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Layout Type as Pages](images\track-changes.png)

## Get the revisions

Use the `GetRevisionsAsync` method to get the tracked changes. Each `RevisionInfo` provides `Index`, `Author`, `Type`, `Text`, and `Date`.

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

Use the `AcceptChangeAsync` method with `RevisionInfo.Index` to accept a specific tracked change. Retrieve the revisions again after modifying the document because revision indices may change.

The `BeforeAcceptRejectChanges` event is raised first and can cancel the operation (see [Events](events.md)).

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

Use the `RejectChangeAsync` method with `RevisionInfo.Index` to reject a specific tracked change.

The `BeforeAcceptRejectChanges` event is raised first and can cancel the operation (see [Events](events.md)).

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