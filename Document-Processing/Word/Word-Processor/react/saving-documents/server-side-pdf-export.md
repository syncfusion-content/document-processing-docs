---
layout: post
title: Server-side PDF export in React DOCX Editor | Syncfusion
description: Server-side PDF export in React DOCX Editor allows documents to be processed and exported using web services.
control: Server-side PDF export 
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Server-side PDF export in React DOCX Editor

## Word to PDF export

[React DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/react-docx-editor) (Document Editor) supports server-side export of **DOCX** to PDF format using server-side helper **Syncfusion.EJ2.DocumentEditor** available in ASP.NET Core & ASP.NET MVC platform in the NuGet packages below.

* [Syncfusion.EJ2.WordEditor.AspNet.Core](https://www.nuget.org/packages/Syncfusion.EJ2.WordEditor.AspNet.Core)
* [Syncfusion.EJ2.WordEditor.AspNet.Mvc5](https://www.nuget.org/packages/Syncfusion.EJ2.WordEditor.AspNet.Mvc5)
* [Syncfusion.EJ2.WordEditor.AspNet.Mvc4](https://www.nuget.org/packages/Syncfusion.EJ2.WordEditor.AspNet.Mvc4)

Please refer to the following code example.

```csharp

public class SaveParameter
{
    public string Content { get; set; }
    public string FileName { get; set; }
    public string Format { get; set; }
}


[AcceptVerbs("Post")]
[HttpPost]
[EnableCors("AllowAllOrigins")]
[Route("ExportPdf")]
public void ExportPdf([FromBody] SaveParameter data)
{
    // Converts the sfdt to stream
    Stream document = Syncfusion.EJ2.DocumentEditor.WordDocument.Save(data.Content, FormatType.Docx);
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

Please refer to the following client-side example to serialize the SFDT and send it to the server.

```ts

import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-react-documenteditor';
import { useRef } from 'react';

DocumentEditorContainerComponent.Inject(Toolbar);

function App() {
    const containerRef = useRef<DocumentEditorContainerComponent>(null);
    const exportPDF = () => {
        console.log('Export button clicked');
        if (!containerRef) return;
        const url = 'http://localhost:62870/api/documenteditor/ExportPdf';
        const http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'json';
        const sfdt = {
            content: containerRef.current?.documentEditor.serialize(),
        };
        console.log(sfdt);
        http.send(JSON.stringify(sfdt));
    };

    return (
        <div className='editor'>
        <button onClick={exportPDF}> Export as PDF </button>
        <DocumentEditorContainerComponent id="container" ref={containerRef} height={'590px'} serviceUrl="http://localhost:62870/api/documenteditor/" enableToolbar={true}/>
        </div>
    );
}
export default App;

```

N> The DocumentEditor object is available in the DocumentEditorContainer component (DocumentEditor packaged with toolbar, status bar & properties pane) as [`documentEditor`](https://ej2.syncfusion.com/react/documentation/api/document-editor-container#documenteditor-code-classlanguage-textdocumenteditorcode).