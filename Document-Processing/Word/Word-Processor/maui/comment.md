---
layout: post
title: Comments in .NET MAUI Document Editor | Syncfusion®
description: Learn about adding, replying to, resolving, deleting, and navigating comments, and handling comment events, in the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Comments in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) supports adding comments to the selected content, replying to them, resolving or reopening them, and deleting them. You can also read the comments in a document and handle events raised when a comment changes.

## Set the comment author

Use the `CurrentUser` property to set the name of the author added to new comments and tracked changes. The default value is an empty string.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         CurrentUser="John" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor
{
    CurrentUser = "John"
};

{% endhighlight %}
{% endtabs %}

![Current User](images\current-user.png)

## Add a comment

Use the `InsertCommentAsync` method to add a comment to the current selection. The author of the comment is the `CurrentUser`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Add Comment" Grid.Row="1" Clicked="OnAddCommentClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnAddCommentClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertCommentAsync("Please review this paragraph.");
}

{% endhighlight %}
{% endtabs %}

![Add Comment](images\add-comment.png)

## Show comments

Use the `ShowComments` property to show or hide the comments in the review pane of the editor. The default value is `false`.Before setting the ShowComments property, ensure that at least one comment has been inserted into the document.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ShowComments="True" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor
{
    ShowComments = true
};

{% endhighlight %}
{% endtabs %}

![Add Comment](images\show-comment.png)

## Get comments

Use the `GetCommentsAsync` method to get the comments in the document with their replies. Each `CommentInfo` provides the following properties:

* `Id` – Identifier of the comment.
* `Author` – Author of the comment.
* `Text` – Text of the comment.
* `Date` – Date of the comment, as a nullable `DateTimeOffset`.
* `IsResolved` – Indicates whether the comment is resolved.
* `Replies` – Replies to the comment, as a list of `CommentInfo`.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

IReadOnlyList<CommentInfo> comments = await documentEditor.GetCommentsAsync();
foreach (CommentInfo comment in comments)
{
    System.Diagnostics.Debug.WriteLine($"{comment.Author}: {comment.Text} ({comment.Replies.Count} replies)");
}

{% endhighlight %}
{% endtabs %}

## Reply to a comment

Use the `ReplyToCommentAsync` method to reply to a comment. Pass the `Id` of the comment from `GetCommentsAsync`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Reply To Comment" Grid.Row="1" Clicked="OnReplyToCommentClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnReplyToCommentClicked(object? sender, EventArgs e)
{
    IReadOnlyList<CommentInfo> comments = await documentEditor.GetCommentsAsync();
    if (comments.Count > 0)
    {
        await documentEditor.ReplyToCommentAsync(comments[0].Id, "Done.");
    }
}

{% endhighlight %}
{% endtabs %}

![Reply To Comment](images\reply-to-comment.png)

## Resolve or reopen a comment

Use the `ResolveCommentAsync` method to resolve a comment, or to reopen it by passing `false` for the `resolve` parameter. By default, `resolve` is `true`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Resolve Comment" Grid.Row="1" Clicked="OnResolveCommentClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnResolveCommentClicked(object? sender, EventArgs e)
{
    string commentId = (await documentEditor.GetCommentsAsync())[0].Id;

    await documentEditor.ResolveCommentAsync(commentId);
}

{% endhighlight %}
{% endtabs %}

![ResolveComment](images\resolve-comment.png)

## Delete comments

Use the `DeleteCommentAsync` method to delete a comment by its `Id`, and the `DeleteAllCommentsAsync` method to delete all comments in the document.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Delete Comment" Grid.Row="1" Clicked="OnDeleteCommentClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnDeleteCommentClicked(object? sender, EventArgs e)
{
    string commentId = (await documentEditor.GetCommentsAsync())[0].Id;
    await documentEditor.DeleteCommentAsync(commentId);
}

{% endhighlight %}
{% endtabs %}

## Delete all comments

Use the `DeleteAllCommentsAsync` method to delete all comments in the document.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnDeleteCommentClicked(object? sender, EventArgs e)
{
    await documentEditor.DeleteAllCommentsAsync();
}

{% endhighlight %}
{% endtabs %}

## Navigate between comments

Use the `NavigateCommentAsync` method to move the selection to the next or previous comment. Pass `true` for the next comment, which is the default, or `false` for the previous comment.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.NavigateCommentAsync();
await documentEditor.NavigateCommentAsync(false);

{% endhighlight %}
{% endtabs %}

## Comment events

### CommentChanging

The `CommentChanging` event occurs before a comment is changed. The event provides `CommentChangingEventArgs` with the following properties:

* `Action` – Action about to be performed, as a `CommentActionType` value.
* `CommentId` – Identifier of the comment. It is `null` for a new comment.
* `Text` – Text of the comment or reply. It is `null` for actions without text.
* `Author` – Author of the comment.
* `Cancel` – Set to `true` to leave the comment unchanged. In that case, `CommentChanged` is not raised.

The event is raised for changes started with the API methods, such as `InsertCommentAsync`. For changes made in the comment pane of the editor, only `CommentChanged` is raised.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         CommentChanging="OnCommentChanging" />

{% endhighlight %}

{% highlight C# hl_lines="1 5" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.CommentChanging += OnCommentChanging;

private void OnCommentChanging(object? sender, CommentChangingEventArgs e)
{
    // Prevent comments from being deleted.
    e.Cancel = e.Action == CommentActionType.Delete;
}

{% endhighlight %}
{% endtabs %}

### CommentChanged

The `CommentChanged` event occurs after a comment is posted, edited, replied to, resolved, reopened, or deleted. The event provides `CommentChangedEventArgs` with the `Action`, `CommentId`, `Text`, and `Author` properties. `CommentId`, `Text`, and `Author` can be `null` when the editor does not report them.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         CommentChanged="OnCommentChanged" />

{% endhighlight %}

{% highlight C# hl_lines="1 5" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.CommentChanged += OnCommentChanged;

private void OnCommentChanged(object? sender, CommentChangedEventArgs e)
{
    System.Diagnostics.Debug.WriteLine($"{e.Action} by {e.Author}");
}

{% endhighlight %}
{% endtabs %}

The `CommentActionType` enum supports the values `Post`, `Edit`, `Reply`, `Resolve`, `Reopen`, `Delete`, `Begin`, and `End`.
