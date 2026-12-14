---
layout: post
title: How to Export Document as PDF in ASP.NET Core DOCX Editor | Syncfusion
description: Export documents as PDF in Syncfusion® ASP.NET Core DOCX Editor using client-side and server-side export options for flexible document sharing.
platform: document-processing
control: Export Document As PDF
documentation: ug
---


# How to Export Document as PDF in ASP.NET Core DOCX Editor

This article explains how to export the document as a PDF. You can export the document as PDF in the following ways:

## Export the document as PDF on the client-side

Use the [`Font Manager component`](https://www.npmjs.com/package/@syncfusion/ej2-file-utils) at the application level to export the document as PDF using the `exportAsPdf` API.

The following example code illustrates how to export the document as PDF on the client side.

{% highlight cshtml tabtitle="CSHTML" %}
{% raw %}
<div style="margin-bottom:10px">
    <button class="e-btn" onclick="exportPdf()">
        PDF Export
    </button>
</div>
<div class="control-section">
    <ejs-documenteditorcontainer id="container" serviceUrl="/api/DocumentEditor/" enableToolbar=true created="onCreated" height="590px"></ejs-documenteditorcontainer>
</div>
<script>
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
        container.toolbarMode = 'Ribbon';
        loadFonts();
    }

    // Exports the document as a PDF file.
    function exportPdf() {
        container.documentEditor.exportAsPdf('Sample');
    }
</script>
{% endraw %}
{% endhighlight %}


## Export document as PDF on the server-side using DocIO

With the help of [`Syncfusion DocIO`](https://help.syncfusion.com/file-formats/docio/word-to-pdf), you can export the document as PDF on the server-side. Here, you can search the text.

The following steps illustrate how to convert the document as PDF:

* Using the `serialize` API, convert the document as SFDT and send it to the server-side.


{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-core/document-editor-container/export-pdf-server/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Export-pdf-server.cs" %}
{% include code-snippet/document-editor/asp-net-core/document-editor-container/export-pdf-server/document-editor.cs %}
{% endhighlight %}
{% endtabs %}



* Using the Save API on the server-side, you can convert the SFDT to a stream.
* Finally, convert the stream to a PDF using the `Syncfusion.DocIORenderer.Net.Core` library.

```csharp
[AcceptVerbs("Post")]
[HttpPost]
[EnableCors("AllowAllOrigins")]
[Route("ExportPdf")]
public void ExportPdf([FromBody]SaveParameter data)
{
    // Converts the sfdt to stream
    Stream document = WordDocument.Save(data.content, FormatType.Docx);
    Syncfusion.DocIO.DLS.WordDocument doc = new Syncfusion.DocIO.DLS.WordDocument(document, Syncfusion.DocIO.FormatType.Docx);
    //Instantiation of DocIORenderer for Word to PDF conversion
    DocIORenderer render = new DocIORenderer();
    //Converts Word document into PDF document
    PdfDocument pdfDocument = render.ConvertToPDF(doc);
    // Saves the document to server machine file system, you can customize here to save into databases or file servers based on requirement.
    FileStream fileStream = new FileStream("sample.pdf", FileMode.OpenOrCreate, FileAccess.ReadWrite);
    //Saves the PDF file
    pdfDocument.Save(fileStream);
    pdfDocument.Close();
    fileStream.Close();
    document.Close();
}

```

Get the complete working sample in this [`link`](https://github.com/SyncfusionExamples/Export-document-as-PDF-in-Document-Editor/).
