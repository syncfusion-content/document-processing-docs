---
title: OLE Objects in JavaScript Word | Syncfusion
description: Learn how to add, extract, and remove OLE objects in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# OLE Objects in JavaScript Word Library

Object Linking and Embedding (OLE) lets you embed content from another application, such as an Excel worksheet, a Word document, or a PDF, in a Word document. The JavaScript Word library represents an embedded object with the `OleObject` class. You can add, extract, and remove OLE objects.

## Add OLE objects in a Word document

You can add an OLE object to a paragraph with the `appendOleObject` method. The method takes the bytes of the embedded file, a picture that represents the object in the document, and the OLE object type.

The following code example shows how to embed an Excel worksheet in a Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Picture, OleObjectType } from '@syncfusion/ej2-docx';

// Create a new Word document
let document = WordDocument.create();
let section = document.lastSection;

// Add a paragraph
let paragraph = section.body.appendParagraph();

// Read the embedded Excel file bytes
let excelResponse = await fetch('Book.xlsx');
let excelBytes = new Uint8Array(await excelResponse.arrayBuffer());

// Read the image bytes
let imageResponse = await fetch('Image.png');
let imageBytes = new Uint8Array(await imageResponse.arrayBuffer());

// Create the picture that represents the OLE object
let picture = new Picture(document);
picture.loadImage(imageBytes);
picture.width = 80;
picture.height = 80;

// Append the OLE object
let oleObject = paragraph.appendOleObject(excelBytes, picture, OleObjectType.ExcelWorksheet);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new Word document
let document = ej.docx.WordDocument.create();
let section = document.lastSection;

// Add a paragraph
let paragraph = section.body.appendParagraph();

// Read the embedded Excel file bytes
let excelResponse = await fetch('Book.xlsx');
let excelBytes = new Uint8Array(await excelResponse.arrayBuffer());

// Read the image bytes
let imageResponse = await fetch('Image.png');
let imageBytes = new Uint8Array(await imageResponse.arrayBuffer());

// Create the picture that represents the OLE object
let picture = new ej.docx.Picture(document);
picture.loadImage(imageBytes);
picture.width = 80;
picture.height = 80;

// Append the OLE object
let oleObject = paragraph.appendOleObject(excelBytes, picture, ej.docx.OleObjectType.ExcelWorksheet);

// Save the Word document
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Extract OLE objects from a Word document

You can read the embedded file data of an OLE object from its `nativeData` property. The `objectType` property identifies the type of the embedded file, so you can choose the correct file extension.

The following code example shows how to extract Excel, Word, and PDF files that are embedded in a Word document and download them.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, OleObject } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Extract the embedded files
extractOleObject(document);

function extractOleObject(document: WordDocument): void {
    for (let section of document.sections) {
        for (let paragraph of section.body.paragraphs) {
            for (let entity of paragraph.items) {
                if (entity instanceof OleObject) {
                    // Get the OLE type, storage name, and embedded data
                    let oleType = entity.objectType;
                    let storageName = entity.oleStorageName;
                    let nativeData = entity.nativeData;

                    // Excel
                    if (oleType.includes('Excel 2003 Worksheet') ||
                        oleType.startsWith('Excel.Sheet.8') ||
                        oleType.includes('Excel Worksheet') ||
                        oleType.startsWith('Excel.Sheet.12')) {
                        let extension = oleType.includes('Excel Worksheet') || oleType.startsWith('Excel.Sheet.12') ? '.xlsx' : '.xls';
                        download(`Workbook${storageName}${extension}`, nativeData);
                        continue;
                    }

                    // Word
                    if (oleType.includes('Word.Document')) {
                        let extension = oleType.includes('Word.Document.12') ? '.docx' : '.doc';
                        download(`Sample${storageName}${extension}`, nativeData);
                        continue;
                    }

                    // PDF
                    if (oleType.includes('Acrobat Document') ||
                        oleType.includes('Acrobat.Document.DC') ||
                        oleType.startsWith('AcroExch.Document.7') ||
                        oleType.includes('AcroExch.Document.11') ||
                        oleType.startsWith('AcroExch.Document.DC')) {
                        download(`Sample${storageName}.pdf`, nativeData);
                    }
                }
            }
        }
    }
}

// Downloads the embedded file data in the browser
function download(fileName: string, bytes: Uint8Array): void {
    let link = window.document.createElement('a');
    link.href = URL.createObjectURL(new Blob([bytes]));
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Extract the embedded files
extractOleObject(document);

function extractOleObject(document) {
    for (let section of document.sections) {
        for (let paragraph of section.body.paragraphs) {
            for (let entity of paragraph.items) {
                if (entity instanceof ej.docx.OleObject) {
                    // Get the OLE type, storage name, and embedded data
                    let oleType = entity.objectType;
                    let storageName = entity.oleStorageName;
                    let nativeData = entity.nativeData;

                    // Excel
                    if (oleType.includes('Excel 2003 Worksheet') ||
                        oleType.startsWith('Excel.Sheet.8') ||
                        oleType.includes('Excel Worksheet') ||
                        oleType.startsWith('Excel.Sheet.12')) {
                        let extension = oleType.includes('Excel Worksheet') || oleType.startsWith('Excel.Sheet.12') ? '.xlsx' : '.xls';
                        download(`Workbook${storageName}${extension}`, nativeData);
                        continue;
                    }

                    // Word
                    if (oleType.includes('Word.Document')) {
                        let extension = oleType.includes('Word.Document.12') ? '.docx' : '.doc';
                        download(`Sample${storageName}${extension}`, nativeData);
                        continue;
                    }

                    // PDF
                    if (oleType.includes('Acrobat Document') ||
                        oleType.includes('Acrobat.Document.DC') ||
                        oleType.startsWith('AcroExch.Document.7') ||
                        oleType.includes('AcroExch.Document.11') ||
                        oleType.startsWith('AcroExch.Document.DC')) {
                        download(`Sample${storageName}.pdf`, nativeData);
                    }
                }
            }
        }
    }
}

// Downloads the embedded file data in the browser
function download(fileName, bytes) {
    let link = window.document.createElement('a');
    link.href = URL.createObjectURL(new Blob([bytes]));
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
}
{% endhighlight %}
{% endtabs %}

## Remove OLE objects from a Word document

An OLE object in a paragraph is followed by the items of its field. To remove the object completely, remove the `OleObject` item and the items that follow it up to the end field mark.

The following code example shows how to remove OLE objects from a Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, OleObject, FieldMark, FieldMarkType } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Remove the OLE objects
removeOleObject(document);

// Save the Word document
document.save('RemoveOLEObjects.docx');

function removeOleObject(document: WordDocument): void {
    let isFieldStart: boolean = false;

    // Iterate through the paragraph items of each section
    for (let section of document.sections) {
        for (let paragraph of section.body.paragraphs) {
            for (let i = 0; i < paragraph.items.count; i++) {
                let entity = paragraph.items[i];

                // Check for an OLE object
                if (entity instanceof OleObject) {
                    paragraph.items.remove(entity);
                    isFieldStart = true;
                    i--;
                } else if (isFieldStart &&
                    entity instanceof FieldMark &&
                    entity.fieldMarkType === FieldMarkType.End) {
                    // The end field mark closes the OLE object field
                    paragraph.items.remove(entity);
                    isFieldStart = false;
                    i--;
                } else if (isFieldStart) {
                    paragraph.items.remove(entity);
                    i--;
                }
            }
        }
    }
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Remove the OLE objects
removeOleObject(document);

// Save the Word document
document.save('RemoveOLEObjects.docx');

function removeOleObject(document) {
    let isFieldStart = false;

    // Iterate through the paragraph items of each section
    for (let section of document.sections) {
        for (let paragraph of section.body.paragraphs) {
            for (let i = 0; i < paragraph.items.count; i++) {
                let entity = paragraph.items[i];

                // Check for an OLE object
                if (entity instanceof ej.docx.OleObject) {
                    paragraph.items.remove(entity);
                    isFieldStart = true;
                    i--;
                } else if (isFieldStart &&
                    entity instanceof ej.docx.FieldMark &&
                    entity.fieldMarkType === ej.docx.FieldMarkType.End) {
                    // The end field mark closes the OLE object field
                    paragraph.items.remove(entity);
                    isFieldStart = false;
                    i--;
                } else if (isFieldStart) {
                    paragraph.items.remove(entity);
                    i--;
                }
            }
        }
    }
}
{% endhighlight %}
{% endtabs %}
