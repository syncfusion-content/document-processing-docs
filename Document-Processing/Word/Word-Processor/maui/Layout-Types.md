---
layout: post
title: Layout Types in .NET MAUI DOCX Editor | Syncfusion®
description: Learn about the Print Layout and Web Layout types in Syncfusion® .NET MAUI DOCX Editor control and how to switch between them.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Layout Types in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/maui-docx-editor) displays documents in two layouts, Print Layout and Web Layout, so users can view a document as printed pages or as one continuous page.

## Change the layout type

Use the [`LayoutType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html) property to choose how the document is displayed in the DOCX Editor. By default, the `LayoutType` property is set to [`Pages`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html#Syncfusion_Maui_DocumentEditor_LayoutType_Pages).

The [`LayoutType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html) property supports the following values:

 * [`Pages`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html#Syncfusion_Maui_DocumentEditor_LayoutType_Pages) – Displays the document as separate pages, the way it appears when printed (Print Layout).
 * [`Continuous`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html#Syncfusion_Maui_DocumentEditor_LayoutType_Continuous) – Displays the document as one continuous page without page breaks (Web Layout).

### Print Layout

Set the [`LayoutType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html) property to [`Pages`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html#Syncfusion_Maui_DocumentEditor_LayoutType_Pages) to display the document as pages. This is the default layout.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         LayoutType="Pages" />

{% endhighlight %}

{% highlight C#  %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.LayoutType = LayoutType.Pages;

this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Layout Type as Pages](images\layout-pages.png)

### Web Layout

Set the [`LayoutType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html) property to [`Continuous`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.LayoutType.html#Syncfusion_Maui_DocumentEditor_LayoutType_Continuous) to display the document as one continuous page.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         LayoutType="Continuous" />

{% endhighlight %}

{% highlight C#  %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.LayoutType = LayoutType.Continuous;

this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![Layout Type as Continuous](images\layout-continuous.png)

## Switch the layout at runtime

Users can switch between Print Layout and Web Layout from the **View** tab of the ribbon. On Windows and Mac Catalyst, they can also use the layout buttons in the status bar.