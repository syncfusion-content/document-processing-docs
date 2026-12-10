---
layout: post
title: Layout Types in .NET MAUI Document Editor | Syncfusion®
description: Learn about the layout types supported in Syncfusion® .NET MAUI Document Editor control and how to switch between Print Layout and Web Layout.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Layout Types in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) supports two layouts for displaying a document: **Print Layout** and **Web Layout**. Use the `LayoutType` property to choose the layout.

| Layout type | Layout name | Description |
|---|---|---|
| `Pages` | Print Layout | Displays the document as pages. This is the default value. |
| `Continuous` | Web Layout | Displays the document as one continuous page. |

## Print Layout

Print Layout displays the document as pages, so it appears the way it will when printed. This is the default layout. Set the `LayoutType` property to `Pages` to apply it.

{% tabs %}
{% highlight XAML hl_lines="3" %}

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

## Web Layout

Web Layout displays the document as one continuous page. Set the `LayoutType` property to `Continuous` to apply it.

{% tabs %}
{% highlight XAML hl_lines="3" %}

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

