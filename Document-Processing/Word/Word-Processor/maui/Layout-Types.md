---
layout: post
title: Layout Types in .NET MAUI Document Editor | Syncfusion®
description: Learn about the Print Layout and Web Layout types in Syncfusion® .NET MAUI Document Editor control and how to switch between them.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Layout Types in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls/maui-document-editor) displays documents in two layouts, Print Layout and Web Layout, so users can view a document as printed pages or as one continuous page.

## Change the layout type

Use the [`LayoutType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_LayoutType) property to choose how the document is displayed in the Document Editor. By default, the `LayoutType` property is set to `Pages`.

The `LayoutType` property supports the following values:

 * [`Pages`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html#Syncfusion_Maui_DocumentEditor_LayoutType_Pages) – Displays the document as separate pages, the way it appears when printed (Print Layout).
 * [`Continuous`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html#Syncfusion_Maui_DocumentEditor_LayoutType_Continuous) – Displays the document as one continuous page without page breaks (Web Layout).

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

## Switch the layout at runtime

Users can switch between Print Layout and Web Layout from the **View** tab of the ribbon. On Windows and Mac Catalyst, they can also use the layout buttons in the status bar.
