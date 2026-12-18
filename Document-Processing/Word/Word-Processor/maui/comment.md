---
layout: post
title: Comments in .NET MAUI DOCX Editor | Syncfusion®
description: Learn how to add, reply to, resolve, delete, and navigate comments, and handle comment events in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Comments in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) supports adding comments to the selected content, replying to them, resolving or reopening them, and deleting them. You can also read the comments in a document and handle events raised when a comment changes.

## Set the comment author

Use the [`CurrentUser`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CurrentUser) property to set the name of the author added to new comments and tracked changes. The default value is an empty string.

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

Use the [`InsertCommentAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertCommentAsync_System_String_) method to add a comment to the current selection. The author of the comment is the [`CurrentUser`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CurrentUser).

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

Use the [`ShowComments`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ShowComments) property to show or hide the comments in the review pane of the editor. The default value is `false`.Before setting the ShowComments property, ensure that at least one comment has been inserted into the document.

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

Use the [`GetCommentsAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetCommentsAsync) method to get the comments in the document with their replies. Each [`CommentInfo`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentInfo.html) provides the following properties:

* [`Id`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentInfo.html#Syncfusion_Maui_DocumentEditor_CommentInfo_Id) – Identifier of the comment.
* [`Author`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentInfo.html#Syncfusion_Maui_DocumentEditor_CommentInfo_Author) – Author of the comment.
* [`Text`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentInfo.html#Syncfusion_Maui_DocumentEditor_CommentInfo_Text) – Text of the comment.
* [`Date`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentInfo.html#Syncfusion_Maui_DocumentEditor_CommentInfo_Date) – Date of the comment, as a nullable `DateTimeOffset`.
* [`IsResolved`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentInfo.html#Syncfusion_Maui_DocumentEditor_CommentInfo_IsResolved) – Indicates whether the comment is resolved.
* [`Replies`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentInfo.html#Syncfusion_Maui_DocumentEditor_CommentInfo_Replies) – Replies to the comment, as a list of [`CommentInfo`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentInfo.html).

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

Use the [`ReplyToCommentAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ReplyToCommentAsync_System_String_System_String_) method to reply to a comment. Pass the `Id` of the comment from [`GetCommentsAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetCommentsAsync).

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

Use the [`ResolveCommentAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ResolveCommentAsync_System_String_System_Boolean_) method to resolve a comment, or to reopen it by passing `false` for the `resolve` parameter. By default, `resolve` is `true`.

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

Use the [`DeleteCommentAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DeleteCommentAsync_System_String_) method to delete a comment by its `Id`, and the [`DeleteAllCommentsAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DeleteAllCommentsAsync) method to delete all comments in the document.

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

Use the [`DeleteAllCommentsAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DeleteAllCommentsAsync) method to delete all comments in the document.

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

Use the [`NavigateCommentAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_NavigateCommentAsync_System_Boolean_) method to move the selection to the next or previous comment. Pass `true` for the next comment, which is the default, or `false` for the previous comment.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.NavigateCommentAsync();
await documentEditor.NavigateCommentAsync(false);

{% endhighlight %}
{% endtabs %}

## Comment events

### CommentChanging

The [`CommentChanging`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CommentChanging) event occurs before a comment is changed. The event provides [`CommentChangingEventArgs`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangingEventArgs.html) with the following properties:

* [`Action`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangingEventArgs.html#Syncfusion_Maui_DocumentEditor_CommentChangingEventArgs_Action) – Action about to be performed, as a [`CommentActionType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentActionType.html) value.
* [`CommentId`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangingEventArgs.html#Syncfusion_Maui_DocumentEditor_CommentChangingEventArgs_CommentId) – Identifier of the comment. It is `null` for a new comment.
* [`Text`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangingEventArgs.html#Syncfusion_Maui_DocumentEditor_CommentChangingEventArgs_Text) – Text of the comment or reply. It is `null` for actions without text.
* [`Author`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangingEventArgs.html#Syncfusion_Maui_DocumentEditor_CommentChangingEventArgs_Author) – Author of the comment.
* [`Cancel`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangingEventArgs.html#Syncfusion_Maui_DocumentEditor_CommentChangingEventArgs_Cancel) – Set to `true` to leave the comment unchanged. In that case, [`CommentChanged`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CommentChanged) is not raised.

The event is raised for changes started with the API methods, such as [`InsertCommentAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertCommentAsync_System_String_). For changes made in the comment pane of the editor, only [`CommentChanged`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CommentChanged) is raised.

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

The [`CommentChanged`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CommentChanged) event occurs after a comment is posted, edited, replied to, resolved, reopened, or deleted. The event provides [`CommentChangedEventArgs`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangedEventArgs.html) with the [`Action`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangedEventArgs.html#Syncfusion_Maui_DocumentEditor_CommentChangedEventArgs_Action), [`CommentId`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangedEventArgs.html#Syncfusion_Maui_DocumentEditor_CommentChangedEventArgs_CommentId), [`Text`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangedEventArgs.html#Syncfusion_Maui_DocumentEditor_CommentChangedEventArgs_Text), and [`Author`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentChangedEventArgs.html#Syncfusion_Maui_DocumentEditor_CommentChangedEventArgs_Author) properties. `CommentId`, `Text`, and `Author` can be `null` when the editor does not report them.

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

The [`CommentActionType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CommentActionType.html) enum supports the values `Post`, `Edit`, `Reply`, `Resolve`, `Reopen`, `Delete`, `Begin`, and `End`.
