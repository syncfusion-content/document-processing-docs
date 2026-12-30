---

title: Comments in .NET PowerPoint Presentation | Syncfusion
description: Add, edit, view, and manage classic and modern comments in PowerPoint presentations using the Syncfusion® .NET PowerPoint Presentation library.
platform: document-processing
control: Presentation
documentation: UG
keywords: comments, modern comments, reply, resolve, text selection
---
# Comments in .NET PowerPoint Presentation
A comment is a text note attached to a slide or a slide item such as a shape, table, picture, chart, etc., or to a selected portion of text within a slide item. Each comment contains an unformatted text string, information about its author and the time it was added. In a PowerPoint slide, the comments and the reply comments are sequentially maintained in a single collection. The topmost comment will have the index position 0, and the other comments and replies in that slide will have incremental index positions.

## Adding a comment
The [`Add`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_Add_System_Double_System_Double_System_String_System_String_System_String_System_DateTime_) method appends a new comment to the slide at the specified location. The signature used below is:

{% tabs %}

{% highlight c# tabtitle="C#" %}
IComment Add(double left, double top, string authorName, string authorInitials, string text, DateTime dateTime)
{% endhighlight %}

{% endtabs %}

| Parameter | Description |
|---|---|
| [`left`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_Left), [`top`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_Top) | X and Y position of the comment on the slide (in points). |
| [`authorName`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_AuthorName) | Author display name. In a modern comment, a null or empty value becomes "Unknown Author". |
| [`authorInitials`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_Initials) | Author initials. In a modern comment, a null or empty value becomes "UA". |
| [`text`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_Text) | Comment text. In a modern comment, a null value is stored as an empty string. |
| [`dateTime`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_DateTime) | Date and time of the comment. |

The method returns the added [`IComment`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html). The following code example demonstrates how to add a comment in a slide.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PowerPoint-Examples/master/Comments/Add-comments-in-PowerPoint/.NET/Add-comments-in-PowerPoint/Program.cs" %}
//Create a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Create();
//Add a slide to the Presentation
ISlide slide = pptxDoc.Slides.Add(SlideLayoutType.Blank);
//Add a comment to the slide
slide.Comments.Add(10, 10, "Author1", "A1", "Can we change the font size to 20?", DateTime.Now);
//Save the PowerPoint Presentation
pptxDoc.Save("Comment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Create a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Create();
//Add a slide to the Presentation
ISlide slide = pptxDoc.Slides.Add(SlideLayoutType.Blank);
//Add a comment to the slide
slide.Comments.Add(10, 10, "Author1", "A1", "Can we change the font size to 20?", DateTime.Now);
//Save the Presentation
pptxDoc.Save("Comment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Create a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Create()
'Add a slide to the Presentation
Dim slide As ISlide = pptxDoc.Slides.Add(SlideLayoutType.Blank)
'Add a comment to the slide
slide.Comments.Add(10, 10, "Author1", "A1", "Can we change the font size to 20?", DateTime.Now)
'Save the Presentation
pptxDoc.Save("Comment.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Add-comments-in-PowerPoint).

## Adding a comment to a slide item
A modern comment can be attached to a slide item on the slide. Use the [`Add`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_Add_System_Double_System_Double_System_String_System_String_System_String_System_DateTime_Syncfusion_Presentation_ISlideItem_) overload that takes an [`ISlideItem`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.ISlideItem.html):

{% tabs %}

{% highlight c# tabtitle="C#" %}
IComment Add(double left, double top, string authorName, string authorInitials, string text, DateTime dateTime, ISlideItem slideItem)
{% endhighlight %}

{% endtabs %}

The slide item can be a shape, table, picture, chart, SmartArt, connector, OLE object, or group shape. A shape inside a group shape is also accepted. The [`SlideItem`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_SlideItem) property of the returned comment gives back the slide item.

The following code example demonstrates how to add a comment to a Slide Item.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
//Create a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Create();
//Add a slide to the Presentation
ISlide slide = pptxDoc.Slides.Add(SlideLayoutType.Blank);
//Add a text box to the slide
IShape shape = slide.Shapes.AddTextBox(100, 100, 300, 50);
shape.TextBody.AddParagraph("Review this heading");
//Add a comment to the shape
IComment comment = slide.Comments.Add(100, 100, "Author1", "A1", "Please reword this heading.", DateTime.Now, shape);
//Get the slide item that the comment is attached to
ISlideItem item = comment.SlideItem;
//Save the PowerPoint Presentation
pptxDoc.Save("ShapeComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Create a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Create();
//Add a slide to the Presentation
ISlide slide = pptxDoc.Slides.Add(SlideLayoutType.Blank);
//Add a text box to the slide
IShape shape = slide.Shapes.AddTextBox(100, 100, 300, 50);
shape.TextBody.AddParagraph("Review this heading");
//Add a comment to the shape
IComment comment = slide.Comments.Add(100, 100, "Author1", "A1", "Please reword this heading.", DateTime.Now, shape);
//Get the slide item that the comment is attached to
ISlideItem item = comment.SlideItem;
//Save the Presentation
pptxDoc.Save("ShapeComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Create a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Create()
'Add a slide to the Presentation
Dim slide As ISlide = pptxDoc.Slides.Add(SlideLayoutType.Blank)
'Add a text box to the slide
Dim shape As IShape = slide.Shapes.AddTextBox(100, 100, 300, 50)
shape.TextBody.AddParagraph("Review this heading")
'Add a comment to the shape
Dim comment As IComment = slide.Comments.Add(100, 100, "Author1", "A1", "Please reword this heading.", DateTime.Now, shape)
'Get the slide item that the comment is attached to
Dim item As ISlideItem = comment.SlideItem
'Save the Presentation
pptxDoc.Save("ShapeComment.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Adding-a-comment-to-a-slide-item).

## Adding a comment to selected text
A modern comment on a shape can refer to a part of the text in the shape. Set the [`TextSelectionStart`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_TextSelectionStart) and [`TextSelectionLength`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_TextSelectionLength) properties of the comment.

* [`TextSelectionStart`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_TextSelectionStart) is the 0-based start of the selection. The default is `-1`, which means no selection.
* [`TextSelectionLength`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_TextSelectionLength) is the length of the selection. The default is `0`. A paragraph break counts as one character.
* Setting the length to `0`, or the start to `-1`, removes the selection. The comment stays attached to the Slide Item.
* A reply returns the selection of its parent comment.

The following code example demonstrates how to attach a comment to a text in a Slide Item.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
//Create a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Create();
//Add a slide to the Presentation
ISlide slide = pptxDoc.Slides.Add(SlideLayoutType.Blank);
//Add a text box to the slide
IShape shape = slide.Shapes.AddTextBox(100, 100, 300, 50);
shape.TextBody.AddParagraph("Hello Syncfusion customers");
//Add a comment to the shape
IComment comment = slide.Comments.Add(100, 100, "Author1", "A1", "Check this word.", DateTime.Now, shape);
//Select the characters "Syncfusion" (start 6, length 10)
comment.TextSelectionStart = 6;
comment.TextSelectionLength = 10;
//Save the PowerPoint Presentation
pptxDoc.Save("TextSelectionComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Create a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Create();
//Add a slide to the Presentation
ISlide slide = pptxDoc.Slides.Add(SlideLayoutType.Blank);
//Add a text box to the slide
IShape shape = slide.Shapes.AddTextBox(100, 100, 300, 50);
shape.TextBody.AddParagraph("Hello Syncfusion customers");
//Add a comment to the shape
IComment comment = slide.Comments.Add(100, 100, "Author1", "A1", "Check this word.", DateTime.Now, shape);
//Select the characters "Syncfusion" (start 6, length 10)
comment.TextSelectionStart = 6;
comment.TextSelectionLength = 10;
//Save the Presentation
pptxDoc.Save("TextSelectionComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Create a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Create()
'Add a slide to the Presentation
Dim slide As ISlide = pptxDoc.Slides.Add(SlideLayoutType.Blank)
'Add a text box to the slide
Dim shape As IShape = slide.Shapes.AddTextBox(100, 100, 300, 50)
shape.TextBody.AddParagraph("Hello Syncfusion customers")
'Add a comment to the shape
Dim comment As IComment = slide.Comments.Add(100, 100, "Author1", "A1", "Check this word.", DateTime.Now, shape)
'Select the characters "Syncfusion" (start 6, length 10)
comment.TextSelectionStart = 6
comment.TextSelectionLength = 10
'Save the Presentation
pptxDoc.Save("TextSelectionComment.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Adding-a-comment-to-selected-text).

## Replying to a comment
The reply [`Add`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_Add_System_String_System_String_System_String_System_DateTime_Syncfusion_Presentation_IComment_) overload creates a child comment linked to the parent [`IComment`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html) provided as the last argument. Use it to add threaded replies to an existing comment. The signature is:

{% tabs %}

{% highlight c# tabtitle="C#" %}
IComment Add(string authorName, string authorInitials, string text, DateTime dateTime, IComment parentComment)
{% endhighlight %}

{% endtabs %}

The reply uses the position of its parent comment and the same comment type as its parent. You can reply only to a top-level comment, not to another reply.

The following code example demonstrates how to reply to an existing comment in a slide.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PowerPoint-Examples/master/Comments/Add-reply-comment-in-PowerPoint/.NET/Add-reply-comment-in-PowerPoint/Program.cs" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get the comment in the slide
IComment comment = slide.Comments[0] as IComment;
//Add reply to the comment
slide.Comments.Add("Author2", "A2", "Yes, we can change the font size to 20", DateTime.Now, comment);
//Save the Presentation
pptxDoc.Save("ReplyComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get the comment in the slide
IComment comment = slide.Comments[0] as IComment;
//Add reply to the comment
slide.Comments.Add("Author2", "A2", "Yes, we can change the font size to 20", DateTime.Now, comment);
//Save the Presentation
pptxDoc.Save("ReplyComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Open a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Open("Sample.pptx")
'Get the first slide from the Presentation
Dim slide As ISlide = pptxDoc.Slides(0)
'Get the comment in the slide
Dim comment As IComment = TryCast(slide.Comments(0), IComment)
'Add reply to the comment
slide.Comments.Add("Author2", "A2", "Yes, we can change the font size to 20", DateTime.Now, comment)
'Save the Presentation
pptxDoc.Save("ReplyComment.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Add-reply-comment-in-PowerPoint).

## Reading comments

### Reading the comments of a slide
[`IComments`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html) can be read by index and with `foreach`. The [`Count`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_Count) property gives the number of comments and replies together.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get the number of comments and replies
int total = slide.Comments.Count;
foreach (IComment comment in slide.Comments)
{
    Console.WriteLine(comment.AuthorName + " (" + comment.Initials + ") at " + comment.DateTime + ": " + comment.Text);
    Console.WriteLine("Position: " + comment.Left + ", " + comment.Top);
}
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get the number of comments and replies
int total = slide.Comments.Count;
foreach (IComment comment in slide.Comments)
{
    Console.WriteLine(comment.AuthorName + " (" + comment.Initials + ") at " + comment.DateTime + ": " + comment.Text);
    Console.WriteLine("Position: " + comment.Left + ", " + comment.Top);
}
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Open a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Open("Sample.pptx")
'Get the first slide from the Presentation
Dim slide As ISlide = pptxDoc.Slides(0)
'Get the number of comments and replies
Dim total As Integer = slide.Comments.Count
For Each comment As IComment In slide.Comments
    Console.WriteLine(comment.AuthorName & " (" & comment.Initials & ") at " & comment.DateTime & ": " & comment.Text)
    Console.WriteLine("Position: " & comment.Left & ", " & comment.Top)
Next
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

### Reading replies and parent comments
The following members describe the reply thread of a comment:

| Member | Description |
|---|---|
| [`HasChild`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_HasChild) | Returns `true` when the comment has replies. |
| [`GetChild()`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_GetChild) | Returns the replies of a comment as `List<IComment>`. |
| [`Parent`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_Parent) | Returns the parent comment of a reply. Returns `null` for a top-level comment. |

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first comment from the slide
IComment comment = pptxDoc.Slides[0].Comments[0];
if (comment.HasChild)
{
    //Get the replies of the comment
    foreach (IComment reply in comment.GetChild())
        Console.WriteLine(reply.AuthorName + " replied to " + reply.Parent.AuthorName + ": " + reply.Text);
}
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first comment from the slide
IComment comment = pptxDoc.Slides[0].Comments[0];
if (comment.HasChild)
{
    //Get the replies of the comment
    foreach (IComment reply in comment.GetChild())
        Console.WriteLine(reply.AuthorName + " replied to " + reply.Parent.AuthorName + ": " + reply.Text);
}
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Open a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Open("Sample.pptx")
'Get the first comment from the slide
Dim comment As IComment = pptxDoc.Slides(0).Comments(0)
If comment.HasChild Then
    'Get the replies of the comment
    For Each reply As IComment In comment.GetChild()
        Console.WriteLine(reply.AuthorName & " replied to " & reply.Parent.AuthorName & ": " & reply.Text)
    Next
End If
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

### Finding a comment
The [`IndexOf`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_IndexOf_Syncfusion_Presentation_IComment_) method returns the zero-based index of a comment in the collection. It returns `-1` when the comment is not found.

{% tabs %}

{% highlight c# tabtitle="C#" %}
int index = slide.Comments.IndexOf(comment);
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Dim index As Integer = slide.Comments.IndexOf(comment)
{% endhighlight %}

{% endtabs %}

### Reading the slide item of a comment
The [`SlideItem`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_SlideItem) property returns the slide item that a modern comment is attached to. It returns `null` when the comment is attached to the slide, or when the item is no longer on the slide. A reply returns the slide item of its parent comment.

{% tabs %}

{% highlight c# tabtitle="C#" %}
ISlideItem item = slide.Comments[0].SlideItem;
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Dim item As ISlideItem = slide.Comments(0).SlideItem
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Reading-the-slide-item-of-a-comment).

## Modifying the comment
The [`Text`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_Text), [`AuthorName`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_AuthorName), [`Initials`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_Initials), [`DateTime`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_DateTime), [`Left`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_Left), and [`Top`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_Top) properties of an [`IComment`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html) can be read and changed.

### Modifying the comment text
The following code example demonstrates how to modify the text of a comment.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PowerPoint-Examples/master/Comments/Modify-comment-content/.NET/Modify-comment-content/Program.cs" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get the comment from the slide
IComment comment = slide.Comments[0] as IComment;
//Modify the comment text
comment.Text = "The comment text content is changed";
//Save the Presentation
pptxDoc.Save("ModifyCommentText.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get the comment from the slide
IComment comment = slide.Comments[0] as IComment;
//Modify the comment text
comment.Text = "The comment text content is changed";
//Save the Presentation
pptxDoc.Save("ModifyCommentText.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Open a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Open("Sample.pptx")
'Get the first slide from the Presentation
Dim slide As ISlide = pptxDoc.Slides(0)
'Get the comment from the slide
Dim comment As IComment = TryCast(slide.Comments(0), IComment)
'Modify the comment text
comment.Text = "The comment text content is changed"
'Save the Presentation
pptxDoc.Save("ModifyCommentText.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Modify-comment-content).

### Modifying the comment author
The following code example demonstrates how to modify the author name of a comment.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PowerPoint-Examples/master/Comments/Modify-comment-author/.NET/Modify-comment-author/Program.cs" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get the comment from the slide
IComment comment = slide.Comments[0] as IComment;
//Modify the comment author name
comment.AuthorName = "NewAuthor";
//Save the Presentation
pptxDoc.Save("ModifyCommentAuthor.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get the comment from the slide
IComment comment = slide.Comments[0] as IComment;
//Modify the comment author name
comment.AuthorName = "NewAuthor";
//Save the Presentation
pptxDoc.Save("ModifyCommentAuthor.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Open a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Open("Sample.pptx")
'Get the first slide from the Presentation
Dim slide As ISlide = pptxDoc.Slides(0)
'Get the comment from the slide
Dim comment As IComment = TryCast(slide.Comments(0), IComment)
'Modify the comment author name
comment.AuthorName = "NewAuthor"
'Save the Presentation
pptxDoc.Save("ModifyCommentAuthor.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Modify-comment-author).

## Resolving a comment
The [`ModernCommentStatus`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_ModernCommentStatus) property sets the review state of a modern comment. It uses the [`ModernCommentStatus`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.ModernCommentStatus.html) enumeration:

| Value | Description |
|---|---|
| **Active** | The comment is open. This is the default. |
| **Resolved** | The comment is marked as resolved in PowerPoint. |
| **Closed** | Removes the comment and all of its replies from the slide. |

A comment and its replies share one status. When you read or set the status on a reply, it applies to the parent comment. Setting [`ModernCommentStatus`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html#Syncfusion_Presentation_IComment_ModernCommentStatus) on a classic comment throws `InvalidOperationException`.

The following code example demonstrates how to resolve a comment thread.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open a PowerPoint Presentation that has modern comments
IPresentation pptxDoc = Presentation.Open("ModernSample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Mark the first comment as resolved
slide.Comments[0].ModernCommentStatus = ModernCommentStatus.Resolved;
//Save the Presentation
pptxDoc.Save("ResolveComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Open a PowerPoint Presentation that has modern comments
IPresentation pptxDoc = Presentation.Open("ModernSample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Mark the first comment as resolved
slide.Comments[0].ModernCommentStatus = ModernCommentStatus.Resolved;
//Save the Presentation
pptxDoc.Save("ResolveComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Open a PowerPoint Presentation that has modern comments
Dim pptxDoc As IPresentation = Presentation.Open("ModernSample.pptx")
'Get the first slide from the Presentation
Dim slide As ISlide = pptxDoc.Slides(0)
'Mark the first comment as resolved
slide.Comments(0).ModernCommentStatus = ModernCommentStatus.Resolved
'Save the Presentation
pptxDoc.Save("ResolveComment.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Resolving-a-comment).

## Deleting the comment

Deleting a comment will remove all its replies from the PowerPoint slide. You can also delete a specific reply from a comment thread. You can delete a comment by specifying its reference ([`Remove(IComment)`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_Remove_Syncfusion_Presentation_IComment_)) or by specifying its index ([`RemoveAt(int)`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_RemoveAt_System_Int32_)). To delete every comment of a slide, use [`Clear()`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_Clear).

### Deleting by reference
The following code example demonstrates how to delete a comment from a slide by passing its [`IComment`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComment.html) reference to [`Remove`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_Remove_Syncfusion_Presentation_IComment_).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PowerPoint-Examples/master/Comments/Delete-comment/.NET/Delete-comment/Program.cs" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get a comment from the slide
IComment comment = slide.Comments[0];
//Remove the comment from the slide
slide.Comments.Remove(comment);
//Save the Presentation
pptxDoc.Save("DeleteComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Get a comment from the slide
IComment comment = slide.Comments[0];
//Remove the comment from the slide
slide.Comments.Remove(comment);
//Save the Presentation
pptxDoc.Save("DeleteComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Open a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Open("Sample.pptx")
'Get the first slide from the Presentation
Dim slide As ISlide = pptxDoc.Slides(0)
'Get a comment from the slide
Dim comment As IComment = slide.Comments(0)
'Remove the comment from the slide
slide.Comments.Remove(comment)
'Save the Presentation
pptxDoc.Save("DeleteComment.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Delete-comment).

### Deleting by position
The following code example demonstrates how to delete a comment by specifying its index in the slide's `Comments` collection using [`RemoveAt(int)`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_RemoveAt_System_Int32_).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PowerPoint-Examples/master/Comments/Delete-comment-by-position/.NET/Delete-comment-by-position/Program.cs" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Remove the comment at index 1 from the slide
slide.Comments.RemoveAt(1);
//Save the Presentation
pptxDoc.Save("DeleteReplyComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Remove the comment at index 1 from the slide
slide.Comments.RemoveAt(1);
//Save the Presentation
pptxDoc.Save("DeleteReplyComment.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Open a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Open("Sample.pptx")
'Get the first slide from the Presentation
Dim slide As ISlide = pptxDoc.Slides(0)
'Remove the comment at index 1 from the slide
slide.Comments.RemoveAt(1)
'Save the Presentation
pptxDoc.Save("DeleteReplyComment.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Delete-comment-by-position).

### Deleting all comments
The following code example demonstrates how to remove all comments and replies from a slide using [`Clear()`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_Clear).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Remove all comments and replies from the slide
slide.Comments.Clear();
//Save the Presentation
pptxDoc.Save("ClearComments.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Open a PowerPoint Presentation
IPresentation pptxDoc = Presentation.Open("Sample.pptx");
//Get the first slide from the Presentation
ISlide slide = pptxDoc.Slides[0];
//Remove all comments and replies from the slide
slide.Comments.Clear();
//Save the Presentation
pptxDoc.Save("ClearComments.pptx");
//Close the Presentation
pptxDoc.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Open a PowerPoint Presentation
Dim pptxDoc As IPresentation = Presentation.Open("Sample.pptx")
'Get the first slide from the Presentation
Dim slide As ISlide = pptxDoc.Slides(0)
'Remove all comments and replies from the slide
slide.Comments.Clear()
'Save the Presentation
pptxDoc.Save("ClearComments.pptx")
'Close the Presentation
pptxDoc.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Comments/Deleting-all-comments).

## Comment Types

There are two types of comments:

* Classic comments are only attached to a position on the slide.
* Modern comments are the comments used in current versions of PowerPoint. A modern comment can be attached to a position on the slide, to a slide item such as a shape, table, picture, chart, etc., or to a selected part of the text in a slide item. Modern comment status can also be marked, for example, Resolved or Closed.

N> From [v36.1.28](https://help.syncfusion.com/document-processing/release-notes/v36.1.28#powerpoint-library), our Syncfusion .NET PowerPoint Library supports Modern Comments. Starting with this release, comments added using the Add method are created as modern comments by default. In earlier versions, comments added through the same method were always created as classic comments.

The type of comment that [`Add`](https://help.syncfusion.com/cr/document-processing/Syncfusion.Presentation.IComments.html#Syncfusion_Presentation_IComments_Add_System_Double_System_Double_System_String_System_String_System_String_System_DateTime_) creates depends on the presentation:

| Presentation | Comment created by `Add` |
|---|---|
| New presentation created with `Presentation.Create()` | Modern |
| Opened presentation that has no comments | Modern |
| Opened presentation that already has modern comments | Modern |
| Opened presentation that already has classic comments | Classic |

* To get modern comments in a presentation that has classic comments, remove the classic comments from every slide first. Then add the new comments. You can use `slide.Comments.Clear()` on each slide.
* Attempting to use modern comment specific APIs with classic comments will results in an `InvalidOperationException`.

## Online Demo

* Explore how to add comments to a PowerPoint presentation slide using the [.NET PowerPoint Library](https://www.syncfusion.com/document-sdk/net-powerpoint-library) (Presentation) in a live demo [here](https://document.syncfusion.com/demos/powerpoint/comment#/tailwind).