---
layout: post
title: Layout Types in .NET MAUI Document Editor | Syncfusion®
description: Learn about the Print Layout and Web Layout types in Syncfusion® .NET MAUI Document Editor control and how to switch between them.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Layout Types in .NET MAUI Document Editor

The `.NET MAUI Document Editor` displays documents in two layouts, Print Layout and Web Layout, so users can view a document as printed pages or as one continuous page.

## Change the layout type

Use the `LayoutType` property to choose how the document is displayed in the Document Editor. By default, the `LayoutType` property is set to `Pages`.

The `LayoutType` property supports the following values:

 * `Pages` – Displays the document as separate pages, the way it appears when printed (Print Layout).
 * `Continuous` – Displays the document as one continuous page without page breaks (Web Layout).

### Print Layout

Set the `LayoutType` property to `Pages` to display the document as pages. This is the default layout.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         LayoutType="Pages" />

{% endhighlight %}

{% highlight C# hl_lines="4" %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.LayoutType = LayoutType.Pages;

this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Layout Type as Pages](images\layout-pages.png)

### Web Layout

Set the `LayoutType` property to `Continuous` to display the document as one continuous page.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         LayoutType="Continuous" />

{% endhighlight %}

{% highlight C# hl_lines="4" %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.LayoutType = LayoutType.Continuous;

this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Layout Type as Continuous](images\layout-continuous.png)

## Switch the layout at runtime

Users can switch between Print Layout and Web Layout from the **View** tab of the ribbon. On Windows and Mac Catalyst, they can also use the layout buttons in the status bar.

## Zoom the document

Use the `ZoomFactor` property to set the zoom of the document. The value is clamped between 0.1 and 5 (10 to 500 percent), the default value is 1, and the property is also updated when the user zooms the document. Use the `FitPage` method with a `PageFitType` value (`FitOnePage`, `FitPageWidth`, or `None`) to fit the page or the page width into the viewport. The `ZoomChanged` event is described in [Events](events.md).

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ZoomFactor="1.5" />

{% endhighlight %}

{% highlight C# hl_lines="3 4" %}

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

The read-only `PageCount` property returns the number of pages in the document. The default value is `0`. The `PageChanged` event is raised when the page count changes (see [Events](events.md)).

{% tabs %}
{% highlight XAML hl_lines="3" %}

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

The read-only `CurrentPage` property returns the number of the page that is in view. The `PageChanged` event is raised when the current page changes (see [Events](events.md)).

{% tabs %}
{% highlight XAML hl_lines="3" %}

<Grid RowDefinitions="Auto, *">
    <Label Text="{Binding CurrentPage, Source={x:Reference documentEditor}, StringFormat='Page: {0}'}" />
    <editor:SfDocumentEditor x:Name="documentEditor" Grid.Row="1" />
</Grid>

{% endhighlight %}

{% highlight C# hl_lines="1-2 12-15" %}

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

Use the `ScrollToPageAsync` method to scroll to a one-based page number. The method returns `false` when the page is out of range.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Go to Last Page" Grid.Row="1" Clicked="OnScrollToPageClicked" />
</Grid>

{% endhighlight %}

{% highlight C# hl_lines="3" %}

private async void OnScrollToPageClicked(object? sender, EventArgs e)
{
    bool scrolled = await documentEditor.ScrollToPageAsync(documentEditor.PageCount);
}

{% endhighlight %}
{% endtabs %}

## Page gap

Use the `PageGap` property to set the space between pages. The default value is `20`.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         PageGap="10" />

{% endhighlight %}

{% highlight C# hl_lines="2" %}

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.PageGap = 10;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Page Gap](images\page-gap.png)

## Scroll position

Use the `SetScrollPositionAsync` method with a `DocumentScrollPosition` (`ScrollTop`, `ScrollLeft`) to scroll to a specific offset.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Scroll" Grid.Row="1" Clicked="OnScrollClicked" />
</Grid>

{% endhighlight %}

{% highlight C# hl_lines="5" %}

using Syncfusion.Maui.DocumentEditor;

private async void OnScrollClicked(object? sender, EventArgs e)
{
    await documentEditor.SetScrollPositionAsync(new DocumentScrollPosition { ScrollTop = 500, ScrollLeft = 0 });
}

{% endhighlight %}
{% endtabs %}

## Show the ruler

Set the `ShowRuler` property to `true` to show the ruler. The default value is `false`.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ShowRuler="True" />

{% endhighlight %}

{% highlight C# hl_lines="2" %}

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.ShowRuler = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Page Gap](images\show-ruler.png)

## Show bookmarks

Set the `ShowBookmarks` property to `true` to show the bookmark markers. The default value is `false`.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ShowBookmarks="True" />

{% endhighlight %}

{% highlight C# hl_lines="2" %}

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.ShowBookmarks = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

## Show the navigation pane

Set the `ShowNavigationPane` property to `true` to show the navigation pane. The default value is `false`.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         ShowNavigationPane="True" />

{% endhighlight %}

{% highlight C# hl_lines="2" %}

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.ShowNavigationPane = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Show Navigation Pane](images\show-navigation-pane.png)

## Default section format

Use the `DefaultSectionFormat` property to set the page size, margins, and header and footer distances of new content. Members of `SectionFormat` that are `null` keep the editor default. Assign a new `SectionFormat` object to apply a change; changing members of an existing object is not sent to the editor.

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

Use the `InsertPageBreakAsync` method to insert a page break. Use the `InsertSectionBreakAsync` method with a `SectionBreakType` (`NextPage`, `Continuous`, `EvenPage`, or `OddPage`) to insert a section break. The default is `NextPage`.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.InsertPageBreakAsync();
await documentEditor.InsertSectionBreakAsync(SectionBreakType.Continuous);

{% endhighlight %}
{% endtabs %}

## Screen reader

Set the `EnableScreenReader` property to `true` to provide accessibility information for screen readers. The default value is `false`.

{% tabs %}
{% highlight XAML hl_lines="2" %}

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
