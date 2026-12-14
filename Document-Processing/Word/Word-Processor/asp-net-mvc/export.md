---
layout: post
title: Export in ASP.NET MVC DOCX Editor | Syncfusion
description: The export feature in ASP.NET MVC DOCX Editor enables users to save and download documents in supported formats while preserving content and formatting.
platform: document-processing
control: Export
documentation: ug
---


# Export in ASP.NET MVC DOCX Editor

[ASP.NET MVC DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/asp-net-mvc-docx-editor) (Document Editor) exports the document into various known file formats on the client side such as Microsoft Word document (.docx), text document (.txt), and its own format called **Syncfusion Document Text (.sfdt)**.

We are providing two types of save APIs as mentioned below.

|API name|Purpose|Code Snippet for DOCX Editor|Code Snippet for Document Editor Container|
|--------|---------|----------|----------|
|save(filename,FormatType):void<br>FormatType: Sfdt or Docx or Txt|Creates the document with specified file name and format type. Then, the created file is downloaded in the client browser by default.|documenteditor.save('sample', 'Docx')|container.documentEditor.save('sample', 'Docx')|
|saveAsBlob(FormatType):Blob|Creates the document in specified format type and returns the created document as Blob.<br>This blob can be uploaded to your required server, database, or file path.|documenteditor.saveAsBlob('Docx')|container.documentEditor.saveAsBlob('Docx')|

## Sfdt export

The following example shows how to export documents in the DOCX Editor as Syncfusion document text (.sfdt).



{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/export-sfdt/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Document-editor.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/export-sfdt/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-container-sfdt/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Document-editor.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-container-sfdt/document-editor.cs %}
{% endhighlight %}
{% endtabs %}



N>To enable Sfdt export for a DOCX Editor instance, set [`enableSfdtExport`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.DocumentEditor.DocumentEditor.html#Syncfusion_EJ2_DocumentEditor_DocumentEditor_EnableSfdtExport) to true.

## Word export

The following example shows how to export the document as a Word document (.docx).



{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/export-docx/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Document-editor.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/export-docx/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-container-docx/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Document-editor.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-container-docx/document-editor.cs %}
{% endhighlight %}
{% endtabs %}



N>To enable Word export for a DOCX Editor instance, set [`enableWordExport`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.DocumentEditor.DocumentEditor.html#Syncfusion_EJ2_DocumentEditor_DocumentEditor_EnableWordExport) to true.

## Word Template Export 

The following example shows how to export the document as a Word Template (.dotx).

N>The Syncfusion<sup style="font-size:70%">&reg;</sup> DOCX Editor component's document pagination (page-by-page display) can't be guaranteed for all the Word documents to match the pagination of Microsoft Word application. For more information about [why the document pagination (page-by-page display) differs from Microsoft Word](./import#why-the-document-pagination-differs-from-microsoft-word)



{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/export-dotx/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Document-editor.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/export-dotx/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-container-dotx/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Document-editor.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-container-dotx/document-editor.cs %}
{% endhighlight %}
{% endtabs %}


## Text export

The following example shows how to export the document as a text document (.txt).



{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/export-txt/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Document-editor.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/export-txt/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-container-txt/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Document-editor.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-container-txt/document-editor.cs %}
{% endhighlight %}
{% endtabs %}




N>To enable text export for a DOCX Editor instance, set [`enableTextExport`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.DocumentEditor.DocumentEditor.html#Syncfusion_EJ2_DocumentEditor_DocumentEditor_EnableTextExport) to true.

## PDF export

The following example shows how to export the document as a PDF document (.pdf).

N> The ASP.NET MVC DOCX Editor component's document pagination (page-by-page display) can't be guaranteed for all Word documents to match the pagination of the Microsoft Word application. For more information about [why the document pagination (page-by-page display) differs from Microsoft Word](./import#why-the-document-pagination-differs-from-microsoft-word)

{% highlight cshtml tabtitle="CSHTML" %}
{% raw %}
@Html.EJS().Button("element").Content("PDF Export").Click("exportPdf").Render()
@Html.EJS().DocumentEditorContainer("container").ToolbarMode(Syncfusion.EJ2.DocumentEditor.ToolbarMode.Ribbon).Created("onCreated").Height("590px").Render()

<script>
ej.documenteditor.DocumentEditorContainer.Inject(ej.documenteditor.Toolbar, ej.documenteditor.Ribbon);
    // Base URL where the required font files are available.
    var FONTS_BASE_URL = '/Fonts/';

    // Register the required fonts for PDF export.
    var FONT_FILES = [
        'calibri.ttf',
        'calibrib.ttf',
        'calibrii.ttf',
        'calibril.ttf',
        'calibrili.ttf',
        'calibriz.ttf'
    ];

    // Loads a font file and converts it to base64 for FontManager registration.
    function fontToBase64(fontPath) {
        // Fetch the font file and convert its contents to base64 for registration.
        return fetch(fontPath).then(function (response) {
            if (!response.ok) {
                console.warn('Font fetch failed:', fontPath, response.status);
                return null;
            }
            return response.blob().then(function (blob) {
                return new Promise(function (resolve, reject) {
                    var reader = new FileReader();
                    reader.onloadend = function () {
                        var result = reader.result;
                        if (!result || result.indexOf(',') < 0) {
                            resolve(null);
                            return;
                        }
                        resolve(result.split(',')[1]);
                    };
                    reader.onerror = reject;
                    reader.readAsDataURL(blob);
                });
            });
        }).catch(function (e) {
            console.warn('Font load error:', fontPath, e);
            return null;
        });
    }

    // Loads the required fonts concurrently before PDF export.
    function loadFonts() {
        // Limit the number of simultaneous font-loading workers.
        var concurrency = 8;
        var base64Fonts = [];
        var index = 0;
        // Each worker loads fonts from the shared list until all files are processed.
        function worker() {
            if (index >= FONT_FILES.length) {
                return Promise.resolve();
            }
            var fileName = FONT_FILES[index++];
            return fontToBase64(FONTS_BASE_URL + fileName).then(function (base64) {
                if (base64) {
                    // Keep successfully loaded font data for batch registration.
                    base64Fonts.push(base64);
                }
                return worker();
            });
        }
        var workers = [];
        for (var i = 0; i < concurrency; i++) {
            workers.push(worker());
        }
        return Promise.all(workers).then(function () {
            // Register all loaded font data for use by PDF export.
            ej.fileutils.FontManager.registerFonts(base64Fonts);
            console.log(
                'Registered fonts (' + ej.fileutils.FontManager.registeredFontNames().length + '):',
                ej.fileutils.FontManager.registeredFontNames()
            );
        });
    }

    var container;
    function onCreated() {
        var documenteditorElement = document.getElementById("container");
        container = documenteditorElement.ej2_instances[0];
        loadFonts();
    }

    // Exports the document as a PDF file.
    function exportPdf() {
        container.documentEditor.exportAsPdf('Sample');
    }
</script>

{% endraw %}
{% endhighlight %}

## Export as blob

DOCX Editor also supports an API to store the document into a blob.



{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/export-blob/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Export-blob.cs" %}
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-container-blob/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Export-blob.cs" %}
{% endhighlight %}
{% endtabs %}



For instance, to export the document as a Rich Text Format file, implement an ASP.NET MVC web API controller using the DocIO library by passing the DOCX blob.

```csharp
//API controller for the conversion.
[HttpPost]
public HttpResponseMessage ExportAsRtf()
{
    System.Web.HttpPostedFile data = HttpContext.Current.Request.Files[0];
    //Opens document stream
    WordDocument wordDocument = new WordDocument(data.InputStream);
    MemoryStream stream = new MemoryStream();
    //Converts document stream as RTF
    wordDocument.Save(stream, FormatType.Rtf);
    wordDocument.Close();
    stream.Position = 0;
    return new HttpResponseMessage() { Content = new StreamContent(stream) };
}
```

On the client side, you can consume this web service and save the document as a Rich Text Format (.rtf) file.



{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/export-rtf/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Export-rtf.cs" %}
{% endhighlight %}
{% endtabs %}


## Online Demo

Explore how to export Word documents in various formats using the ASP.NET MVC DOCX Editor in this live demo [here](https://document.syncfusion.com/demos/docx-editor/asp-net-mvc/documenteditor/advancedexporting#/tailwind3).

## See Also

* [Feature modules](./feature-module)
* [How to export the document as pdf?](./how-to/export-document-as-pdf)
* [Auto save the document in server](./how-to/auto-save-document)
* [Auto save the document in AWS S3](./how-to/auto-save-document-in-document-editor)
