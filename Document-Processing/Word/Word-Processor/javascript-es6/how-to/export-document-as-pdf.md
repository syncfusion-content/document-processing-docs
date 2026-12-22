---
layout: post
title: How to Export Document as PDF in TypeScript DOCX Editor | Syncfusion
description: Export documents as PDF in Syncfusion® TypeScript DOCX Editor using client-side and server-side export options for flexible document sharing.
platform: document-processing
control: Export Document as PDF
documentation: ug
domainurl: ##DomainURL##
---

# How to Export Document as PDF in TypeScript DOCX Editor

In this article, we are going to see how to export the document in PDF format. You can export the document as PDF in the following ways:

## Export the document as PDF on the client side

Use the [`Font Manager component`](https://www.npmjs.com/package/@syncfusion/ej2-file-utils) at the application level to export the document as PDF using the `exportAsPdf` API.

The following example code illustrates how to export the document as PDF on the client side.

```ts
import { DocumentEditorContainer, Toolbar, Ribbon } from '@syncfusion/ej2-documenteditor';
import { FontManager } from '@syncfusion/ej2-file-utils';

// Base URL where the required font files are available.
const FONTS_BASE_URL: string = 'Fonts/';

// Register the required fonts for PDF export.
const FONT_FILES: string[] = [
  'calibri.ttf',
  'calibrib.ttf',
  'calibrii.ttf',
  'calibril.ttf',
  'calibrili.ttf',
  'calibriz.ttf'
];

// Loads a font file and converts it to base64 for FontManager registration.
async function fontToBase64(fontPath: string): Promise<string | null> {
    try {
        // Fetch the font file and convert its contents to base64 for registration.
        const response: Response = await fetch(fontPath);
        if (!response.ok) {
            console.warn('Font fetch failed:', fontPath, response.status);
            return null;
        }
        const blob: Blob = await response.blob();
        return await new Promise((resolve: (value: string | null) => void, reject: (reason?: any) => void) => {
            const reader: FileReader = new FileReader();
            reader.onloadend = () => {
                const result: string = reader.result as string;
                if (!result || result.indexOf(',') < 0) {
                    resolve(null);
                    return;
                }
                resolve(result.split(',')[1]);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    } catch (e) {
        console.warn('Font load error:', fontPath, e);
        return null;
    }
}

// Loads the required fonts concurrently before PDF export.
async function loadFonts(): Promise<void> {
    // Limit the number of simultaneous font-loading workers.
    const concurrency: number = 8;
    const base64Fonts: string[] = [];
    let index: number = 0;
    // Each worker loads fonts from the shared list until all files are processed.
    async function worker(): Promise<void> {
        while (index < FONT_FILES.length) {
            const current: number = index++;
            const fileName: string = FONT_FILES[current as number];
            const base64: string | null = await fontToBase64(FONTS_BASE_URL + fileName);
            if (base64) {
                // Keep successfully loaded font data for batch registration.
                base64Fonts.push(base64);
            }
        }
    }
    const workers: Promise<void>[] = [];
    for (let i: number = 0; i < concurrency; i++) {
        workers.push(worker());
    }
    await Promise.all(workers);
    // Register all loaded font data for use by PDF export.
    FontManager.registerFonts(base64Fonts);
    console.log(
        'Registered fonts (' + FontManager.registeredFontNames().length + '):',
        FontManager.registeredFontNames()
    );
}

DocumentEditorContainer.Inject(Toolbar, Ribbon);

let container: DocumentEditorContainer = new DocumentEditorContainer({
    enableToolbar: true,
    height: '590px',
    toolbarMode: 'Ribbon',
    serviceUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/'
});
container.appendTo('#container');

loadFonts();

document.getElementById('export').addEventListener('click', () => {
    // Exports the document as a PDF file.
    container.documentEditor.exportAsPdf('Sample');
});
```


## Export document as PDF on the server side using Syncfusion<sup style="font-size:70%">&reg;</sup> DocIO

With the help of [`Syncfusion DocIO`](https://help.syncfusion.com/file-formats/docio/word-to-pdf), you can export the document as PDF on the server side. Here, you can search the text.

The following way illustrates how to convert the document to PDF:

* Using the [`serialize`](https://ej2.syncfusion.com/documentation/api/document-editor#serialize) API, convert the document to SFDT and send it to the server side.

The following example code illustrates how to convert the document to SFDT and pass it to the server side.

```ts
import { DocumentEditorContainer, Toolbar } from '@syncfusion/ej2-documenteditor';
let container: DocumentEditorContainer = new DocumentEditorContainer({
    enableToolbar: true,
    height: '590px',
});
DocumentEditorContainer.Inject(Toolbar);
container.serviceUrl =
    'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';

container.appendTo('#container');

document.getElementById('export').addEventListener('click', function () {
    let http: XMLHttpRequest = new XMLHttpRequest();
    // Replace your running web service URL here
    http.open('POST', 'http://localhost:62869/api/documenteditor/ExportPdf');
    http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
    http.responseType = 'json';
    //Serialize document content as SFDT.
    let sfdt: any = { content: container.documentEditor.serialize() };
    //Send the sfdt content to server side.
    http.send(JSON.stringify(sfdt));
});
```

N> The Web API hosted link `https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/` utilized in the DOCX Editor's serviceUrl property is intended solely for demonstration and evaluation purposes. For production deployment, please host your own web service with your required server configurations. You can refer and reuse the [GitHub Web Service example](https://github.com/SyncfusionExamples/EJ2-DocumentEditor-WebServices) or [Docker image](https://hub.docker.com/r/syncfusion/word-processor-server) for hosting your own web service and use for the serviceUrl property.

* On the server side, using the Save API, you can convert the SFDT to a stream.
* Finally, convert the stream to PDF using the [`Syncfusion.DocIORenderer.Net.Core`](https://www.nuget.org/packages/Syncfusion.DocIORenderer.Net.Core) library.

The following example code illustrates how to process the SFDT on the server side.

```c#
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

Get the complete working sample [`here`](https://github.com/SyncfusionExamples/Export-document-as-PDF-in-Document-Editor/).
