---
layout: post
title: How to Export Document as PDF in ASP.NET MVC DOCX Editor | Syncfusion
description: Export documents as PDF in Syncfusion® ASP.NET MVC DOCX Editor using client-side and server-side export options for flexible document sharing.
platform: document-processing
control: Export Document As PDF
documentation: ug
---


# How to Export Document as PDF in ASP.NET MVC DOCX Editor

This article explains how to export the document as PDF format. You can export the document as PDF in the following ways:

## Export the document as PDF in client-side

Use the [`Font Manager component`](https://www.npmjs.com/package/@syncfusion/ej2-file-utils) at the application level to export the document as PDF using the `exportAsPdf` API.

The following example code illustrates how to export the document as PDF on the client side.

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



## Export document as PDF in server-side using Syncfusion<sup style="font-size:70%">&reg;</sup> DocIO

With the help of [`Syncfusion DocIO`](https://help.syncfusion.com/file-formats/docio/word-to-pdf), you can export the document as PDF in server-side. Here, you can search the text.

The following way illustrates how to convert the document as PDF:

* Using `serialize` API, convert the document as sfdt and send it to server-side.


{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-pdf-server/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Export-pdf-server.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/export-pdf-server/document-editor.cs %}
{% endhighlight %}
{% endtabs %}


* Using Save API in server-side, you can convert the sfdt to stream.
* Finally, convert the stream to PDF using `Syncfusion.DocToPdfConverter.AspNet.Mvc5` library.

```csharp

using Syncfusion.DocIO;
using Syncfusion.DocIO.DLS;
using Syncfusion.Pdf;
using Syncfusion.DocToPDFConverter;

[HttpPost]
public void ExportPdf([FromBody] SaveParameter data)
{
    // Converts the sfdt to stream
    Stream document = WordDocument.Save(data.Content, Syncfusion.EJ2.DocumentEditor.FormatType.Docx);
    Syncfusion.DocIO.DLS.WordDocument doc = new Syncfusion.DocIO.DLS.WordDocument(document, Syncfusion.DocIO.FormatType.Docx);
    //Instantiation of DocIORenderer for Word to PDF conversion
    DocToPDFConverter render = new DocToPDFConverter();
    //Converts Word document into PDF document
    PdfDocument pdfDocument = render.ConvertToPDF(doc);
    string filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "App_Data", "sample.pdf");
    // Saves the document to server machine file system, you can customize here to save into databases or file servers based on requirement.
    FileStream fileStream = new FileStream(filePath, FileMode.OpenOrCreate, FileAccess.ReadWrite);
    //Saves the PDF file
    pdfDocument.Save(fileStream);
    pdfDocument.Close();
    fileStream.Close();
    document.Close();
}

```


Get the complete working sample in this [`link`](https://github.com/SyncfusionExamples/Export-document-as-PDF-in-Document-Editor/).
