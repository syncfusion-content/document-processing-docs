---
layout: post
title: Export in Angular DOCX Editor | Syncfusion
description: The export feature in Angular DOCX Editor enables users to save and download documents in supported formats while preserving content and formatting.
platform: document-processing
control: Export
documentation: ug
domainurl: ##DomainURL##
---

# Export in Angular DOCX Editor

[Angular DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/angular-docx-editor) (Document Editor) exports the document into various known file formats on the client side, such as Microsoft Word document (.docx), text document (.txt), and its own format called **Syncfusion<sup style="font-size:70%">&reg;</sup> Document Text (.sfdt)**.

Two types of save APIs are provided as mentioned below.

|API name|Purpose|
|--------|---------|
|save(filename,FormatType):void<br>FormatType: Sfdt or Docx or Txt|Creates the document with specified file name and format type. Then, the created file is downloaded in the client browser by default.|
|saveAsBlob(FormatType):Blob|Creates the document in specified format type and returns the created document as Blob.<br>This blob can be uploaded to your required server, database, or file path.|

## SFDT export

The following example shows how to export documents in the DOCX Editor as Syncfusion<sup style="font-size:70%">&reg;</sup> document text (.sfdt).

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/document-editor/angular/export-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/document-editor/angular/export-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "/document-processing/samples/document-editor/angular/export-cs1" %}

## Word export

The following example shows how to export the document as a Word document (.docx).

N> The Syncfusion<sup style="font-size:70%">&reg;</sup> DOCX Editor component's document pagination (page-by-page display) can't be guaranteed for all Word documents to match the pagination of the Microsoft Word application. For more information about [why the document pagination (page-by-page display) differs from Microsoft Word](./import#why-the-document-pagination-differs-from-microsoft-word)

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/document-editor/angular/export-cs2/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/document-editor/angular/export-cs2/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "/document-processing/samples/document-editor/angular/export-cs2" %}

## Template export

The following example shows how to export the document as a Word Template (.dotx).

N> The Syncfusion<sup style="font-size:70%">&reg;</sup> DOCX Editor component's document pagination (page-by-page display) can't be guaranteed for all Word documents to match the pagination of the Microsoft Word application. For more information about [why the document pagination (page-by-page display) differs from Microsoft Word](./import#why-the-document-pagination-differs-from-microsoft-word)

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/document-editor/angular/export-cs4/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/document-editor/angular/export-cs4/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "/document-processing/samples/document-editor/angular/export-cs4" %}

## Text export

The following example shows how to export the document as a text document (.txt).

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/document-editor/angular/export-cs3/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/document-editor/angular/export-cs3/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "/document-processing/samples/document-editor/angular/export-cs3" %}

## PDF export

The following example shows how to export the document as a PDF document (.pdf).

N> The Angular DOCX Editor component's document pagination (page-by-page display) can't be guaranteed for all Word documents to match the pagination of the Microsoft Word application. For more information about [why the document pagination (page-by-page display) differs from Microsoft Word](./import#why-the-document-pagination-differs-from-microsoft-word)

```typescript
import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { 
    DocumentEditorContainerComponent, DocumentEditorContainerModule, 
    ToolbarService, RibbonService 
} from '@syncfusion/ej2-angular-documenteditor';
import { FontManager } from '@syncfusion/ej2-file-utils';

// Base URL where the required font files are available.
const FONTS_BASE_URL: string = 'assets/Fonts/';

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
export async function loadFonts(): Promise<void> {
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

@Component({
    selector: 'app-root',
    //specifies the template string for the Document Editor component
    template: `<div><button ejs-button (click)="exportPdf()">PDF Export</button>
    <ejs-documenteditorcontainer #document_editor id="container" height="590px" 
    style="display:block" [enableToolbar]=true [toolbarMode]="'Ribbon'"></ejs-documenteditorcontainer></div>`,
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService, RibbonService],
    standalone: true,
    imports: [DocumentEditorContainerModule]
})

export class AppComponent implements OnInit {
    @ViewChild('document_editor')
    public container?: DocumentEditorContainerComponent;

    public ngOnInit(): void {
        loadFonts();
    }

    public exportPdf(): void {
        // Exports the document as a PDF file.
        this.container?.documentEditor.exportAsPdf('Sample');
    }
}
```

## Export as blob

DOCX Editor also supports an API to store the document into a blob. Refer to the following sample to export the document into a blob on the client side.

```typescript
import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import {
    DocumentEditorComponent, EditorService, SelectionService, SfdtExportService, WordExportService
} from '@syncfusion/ej2-angular-documenteditor';

@Component({
      selector: 'app-container',
      //specifies the template string for the Document Editor component
      template: `<div><button ejs-button (click)="saveAsBlob()" >Save</button>
      <ejs-documenteditor #document_editor  id="container" height="330px" style="display:block" [isReadOnly]=false [enableEditor]=true [enableWordExport]=true [enableSfdtExport]=true> </ejs-documenteditor></div>`,
      encapsulation: ViewEncapsulation.None,
      providers: [EditorService, SelectionService, SfdtExportService, TextExportService]
})

export class AppComponent {
    @ViewChild('document_editor')
    public documentEditor: DocumentEditorComponent;

    public saveAsBlob(): void {
        //Export the document as Blob object.
        this.documentEditor.saveAsBlob('Docx').then((exportedDocument: Blob) => {
            // The blob can be processed further
        });
    }
}
```

For instance, to export the document as a Rich Text Format file, implement an ASP.NET MVC web API controller using the DocIO library by passing the DOCX blob. Refer to the following code example.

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

On the client side, you can consume this web service and save the document as a Rich Text Format (.rtf) file. Refer to the following example.

```typescript
public saveAsBlob() :void {
    this.documentEditor.saveAsBlob('Docx').then((exportedDocument: Blob) => {
          // The blob can be processed further
          let formData: FormData = new FormData();
          formData.append('fileName', 'sample.docx');
          formData.append('data', exportedDocument);
          saveAsRtf(formData);
    });
}

function saveAsRtf(formData: FormData): void {
    let httpRequest: XMLHttpRequest = new XMLHttpRequest();
    httpRequest.open('POST', '/api/DocumentEditor/ExportAsRtf', true);
    httpRequest.onreadystatechange = () => {
        if (httpRequest.readyState === 4) {
            if (httpRequest.status === 200 || httpRequest.status === 304) {
                if (!(!navigator.msSaveBlob)) {
                    navigator.msSaveBlob(httpRequest.response, 'sample.rtf');
                } else {
                    let downloadLink: HTMLAnchorElement = document.createElementNS('http://www.w3.org/1999/xhtml', 'a') as HTMLAnchorElement;
                    download('sample.rtf', 'rtf', httpRequest.response, downloadLink, 'download' in downloadLink);
                }
            } else {
                console.error(httpRequest.response);
            }
        }
    }
    httpRequest.responseType = 'blob';
    httpRequest.send(formData);
}

function download(fileName: string, extension: string, buffer: Blob, downloadLink: HTMLAnchorElement, hasDownloadAttribute: Boolean): void {
    if (hasDownloadAttribute) {
        downloadLink.download = fileName;
        let dataUrl: string = window.URL.createObjectURL(buffer);
        downloadLink.href = dataUrl;
        let event: MouseEvent = document.createEvent('MouseEvent');
        event.initEvent('click', true, true);
        downloadLink.dispatchEvent(event);
        setTimeout((): void => {
            window.URL.revokeObjectURL(dataUrl);
            dataUrl = undefined;
        });
    } else {
        if (extension !== 'docx' && extension !== 'xlsx') {
            let url: string = window.URL.createObjectURL(buffer);
            let isPopupBlocked: Window = window.open(url, '_blank');
            if (!isPopupBlocked) {
                window.location.href = url;
            }
        }
    }
}
```

## Online demo

Explore how to export Word documents in various formats using the Angular DOCX Editor in this [live demo](https://document.syncfusion.com/demos/docx-editor/angular/#/tailwind3/document-editor/advanced-exporting).

## See also

* [Feature modules](./feature-module)
* [Export the document as PDF](./how-to/export-document-as-pdf)
* [Auto save the document in server](./how-to/auto-save-document)
* [Auto save the document in AWS S3](./how-to/auto-save-document-in-document-editor)
