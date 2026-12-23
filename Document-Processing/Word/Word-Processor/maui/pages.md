---
layout: post
title: Page Settings in .NET MAUI DOCX Editor | Syncfusion®
description: Learn how to customize page settings, zoom, scrolling, navigation, display options, and accessibility in the Syncfusion® .NET MAUI DOCX Editor.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Page Settings in .NET MAUI DOCX Editor

## Zoom the document

Use the [ZoomFactor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ZoomFactor) property to set the zoom of the document. The value is clamped between 0.1 and 5 (10 to 500 percent), the default value is 1, and the property is also updated when the user zooms the document. Use the [FitPage](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_FitPage_Syncfusion_Maui_DocumentEditor_PageFitType_) method with a [PageFitType](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.PageFitType.html) value (`FitOnePage`, `FitPageWidth`, or `None`) to fit the page or the page width into the viewport. The [ZoomChanged](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ZoomChanged) event is described in [Events](https://help.syncfusion.com/document-processing/word/word-processor/maui/events).

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ZoomFactor="1.5" />

{% endhighlight %}

{% highlight C#  %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor
{
    ZoomFactor = 1.5
};

this.Content = documentEditor ;

{% endhighlight %}
{% endtabs %}

![Zoom Factor](images\zoom-factor.png)

## Page count

The read-only [PageCount](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_PageCount) property returns the number of pages in the document. The default value is `0`. The [PageChanged](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_PageChanged) event is raised when the page count changes .

{% tabs %}
{% highlight XAML  %}

<Grid RowDefinitions="Auto, *">
    <Label Text="{Binding PageCount, Source={x:Reference documentEditor}, StringFormat='Pages: {0}'}" />
    <editor:SfDocumentEditor x:Name="documentEditor" Grid.Row="1" />
</Grid>

{% endhighlight %}

{% highlight C# %}

SfDocumentEditor documentEditor = new SfDocumentEditor();
Grid grid = new Grid
{
    RowDefinitions = new RowDefinitionCollection
    {
        new RowDefinition { Height = GridLength.Auto },
        new RowDefinition { Height = GridLength.Star }
    }
};

Label pageCountLabel = new Label();
pageCountLabel.SetBinding(Label.TextProperty, new Binding(
    nameof(documentEditor.PageCount),
    source: documentEditor,
    stringFormat: "Pages: {0}"));

Grid.SetRow(documentEditor, 1);
grid.Children.Add(pageCountLabel);
grid.Children.Add(documentEditor);

Content = grid;

{% endhighlight %}
{% endtabs %}

![Page Count](images\page-count.png)

## Current page

The read-only [CurrentPage](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CurrentPage) property returns the number of the page that is in view. The [PageChanged](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_PageChanged) event is raised when the current page changes.

{% tabs %}
{% highlight XAML  %}

<Grid RowDefinitions="Auto, *">
    <Label Text="{Binding CurrentPage, Source={x:Reference documentEditor}, StringFormat='Page: {0}'}" />
    <editor:SfDocumentEditor x:Name="documentEditor" Grid.Row="1" />
</Grid>

{% endhighlight %}

{% highlight C#  %}

SfDocumentEditor documentEditor = new SfDocumentEditor();

Grid grid = new Grid
{
    RowDefinitions = new RowDefinitionCollection
    {
        new RowDefinition { Height = GridLength.Auto },
        new RowDefinition { Height = GridLength.Star }
    }
};

Label currentPageLabel = new Label();
currentPageLabel.SetBinding(Label.TextProperty, new Binding(
    nameof(documentEditor.CurrentPage),
    source: documentEditor,
    stringFormat: "Page: {0}"));

Grid.SetRow(documentEditor, 1);
grid.Children.Add(currentPageLabel);
grid.Children.Add(documentEditor);

Content = grid;

{% endhighlight %}
{% endtabs %}

![Current Page](images\current-page.png)

## Scroll to a page

Use the [ScrollToPageAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ScrollToPageAsync_System_Int32_) method to scroll to a one-based page number. The method returns `false` when the page is out of range.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Go to Last Page" Grid.Row="1" Clicked="OnScrollToPageClicked" />
</Grid>

{% endhighlight %}

{% highlight C#  %}

private async void OnScrollToPageClicked(object? sender, EventArgs e)
{
    bool scrolled = await documentEditor.ScrollToPageAsync(documentEditor.PageCount);
}

{% endhighlight %}
{% endtabs %}

## Page gap

Use the [PageGap](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_PageGap) property to set the space between pages. The default value is `20`.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         PageGap="10" />

{% endhighlight %}

{% highlight C#  %}

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.PageGap = 10;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Page Gap](images\page-gap.png)

## Scroll position

Use the [SetScrollPositionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_SetScrollPositionAsync_Syncfusion_Maui_DocumentEditor_DocumentScrollPosition_) method with a [DocumentScrollPosition](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentScrollPosition.html) (`ScrollTop`, `ScrollLeft`) to scroll to a specific offset.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Scroll" Grid.Row="1" Clicked="OnScrollClicked" />
</Grid>

{% endhighlight %}

{% highlight C#  %}

using Syncfusion.Maui.DocumentEditor;

private async void OnScrollClicked(object? sender, EventArgs e)
{
    await documentEditor.SetScrollPositionAsync(new DocumentScrollPosition { ScrollTop = 500, ScrollLeft = 0 });
}

{% endhighlight %}
{% endtabs %}

## Show the ruler

Set the [ShowRuler](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ShowRuler) property to `true` to show the ruler. The default value is `false`.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ShowRuler="True" />

{% endhighlight %}

{% highlight C#  %}

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.ShowRuler = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Page Gap](images\show-ruler.png)

## Show bookmarks

Set the [ShowBookmarks](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ShowBookmarks) property to `true` to show the bookmark markers. The default value is `false`.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ShowBookmarks="True" />

{% endhighlight %}

{% highlight C#  %}

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.ShowBookmarks = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

## Show the navigation pane

Set the [ShowNavigationPane](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ShowNavigationPane) property to `true` to show the navigation pane. The default value is `false`.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ShowNavigationPane="True" />

{% endhighlight %}

{% highlight C#  %}

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.ShowNavigationPane = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Show Navigation Pane](images\show-navigation-pane.png)

## Default section format

Use the [DefaultSectionFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DefaultSectionFormat) property to set the page size, margins, and header and footer distances of new content. Members of [SectionFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SectionFormat.html) that are `null` keep the editor default. Assign a new `SectionFormat` object to apply a change; changing members of an existing object is not sent to the editor.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.DefaultSectionFormat = new SectionFormat
{
    TopMargin = 72,
    BottomMargin = 72
};

{% endhighlight %}
{% endtabs %}

## Insert section and page breaks

Use the [InsertPageBreakAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertPageBreakAsync) method to insert a page break. Use the [InsertSectionBreakAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertSectionBreakAsync_Syncfusion_Maui_DocumentEditor_SectionBreakType_) method with a [SectionBreakType](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SectionBreakType.html) (`NextPage`, `Continuous`, `EvenPage`, or `OddPage`) to insert a section break. The default is `NextPage`.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.InsertPageBreakAsync();
await documentEditor.InsertSectionBreakAsync(SectionBreakType.Continuous);

{% endhighlight %}
{% endtabs %}

## Screen reader

Set the [EnableScreenReader](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EnableScreenReader) property to `true` to provide accessibility information for screen readers. The default value is `false`.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         EnableScreenReader="True" />

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.EnableScreenReader = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}
