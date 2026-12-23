---
title: Detect Document Type in .NET Smart Data Extractor | Syncfusion
description: Detect and classify document types from PDFs and images using Smart Data Extractor. The DetectDocumentType API automatically identifies the document category.
platform: document-processing
control: SmartDataExtractor
documentation: UG
keywords: Detect Document Type, Document Classification, Document Detection

---

# Detect Document Type in .NET Smart Data Extractor

## Detect Document Type from PDF or Image

The Syncfusion<sup>&reg;</sup> Smart Data Extractor library supports document type detection for PDF documents and images. The `DetectDocumentType` API analyzes document content and identifies the document type. Use the basic overload to get the document type as a string, or use the overload with `includeDetectionDetails` set to `true` to retrieve additional information such as confidence score, matched keywords, and candidate document type scores.

This feature is useful for automated document processing workflows where you need to classify incoming documents before extracting specific data or routing them to appropriate processing pipelines.

The `DetectDocumentType` method has two forms:

* `DetectDocumentType(stream)` returns the document type name as a string.
* `DetectDocumentType(stream, true)` returns a `DocumentTypeResult` that also contains the confidence score, the matched keywords, and the score of every document type.

{% tabs %} 

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.Text;
using Syncfusion.SmartDataExtractor;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Detect document type and get its name.
    string documentType = extractor.DetectDocumentType(stream);
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Text;
using Syncfusion.SmartDataExtractor;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Detect document type and get its name.
    string documentType = extractor.DetectDocumentType(stream);
}
			
{% endhighlight %}

{% endtabs %}

### Get Detection Details

The `DetectDocumentType` method returns a `DocumentTypeResult` object with the following properties when `includeDetectionDetails` is set to `true`:

| Property | Type | Description |
|---|---|---|
| `DocumentType` | `string` | The name of the detected document type. Returns "Unknown" when no document type matches the content. |
| `Confidence` | `double` | The confidence of the detected type, from 0 to 1, where 1 is the highest. Returns 0 when the type is "Unknown". |
| `MatchedKeywords` | `IReadOnlyList<string>` | The keywords found in the document that matched the detected type. Empty when `includeDetectionDetails` is `false` or no keywords matched. |
| `Scores` | `IReadOnlyDictionary<string, double>` | The score for every document type that was checked. The key is the type name and the value is its score. Empty when `includeDetectionDetails` is `false`. |

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.Collections.Generic;
using Syncfusion.SmartDataExtractor;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Detect the document type with details.
    DocumentTypeResult result = extractor.DetectDocumentType(stream, true);
    if (result.DocumentType == "Unknown")
    {
        //No document type matched. Handle the file manually.
    }
    else
    {
        string docType = result.DocumentType;
        double confidence = result.Confidence;
        //Keywords that matched the detected type.
        foreach (string keyword in result.MatchedKeywords)
        {
            //Use the keyword for validation or logging.
        }
        //Scores of all checked document types.
        foreach (KeyValuePair<string, double> score in result.Scores)
        {
            string typeName = score.Key;
            double typeScore = score.Value;
        }
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Collections.Generic;
using Syncfusion.SmartDataExtractor;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Detect the document type with details.
    DocumentTypeResult result = extractor.DetectDocumentType(stream, true);
    if (result.DocumentType == "Unknown")
    {
        //No document type matched. Handle the file manually.
    }
    else
    {
        string docType = result.DocumentType;
        double confidence = result.Confidence;
        //Keywords that matched the detected type.
        foreach (string keyword in result.MatchedKeywords)
        {
            //Use the keyword for validation or logging.
        }
        //Scores of all checked document types.
        foreach (KeyValuePair<string, double> score in result.Scores)
        {
            string typeName = score.Key;
            double typeScore = score.Value;
        }
    }
}

{% endhighlight %}

{% endtabs %}

## Customize Document Type Detection

The SmartDataExtractor provides a customizable document type detection system through the `DocumentTypes` property. You can add custom document types, modify keywords for existing types, and control which document types are recognized during detection.

### Built-in Document Types

The following document types are supported by default:

| Document Type | Keywords |
|---|---|
| **Invoice** | invoice no, invoice, invoice number, invoice to, invoice to:, bill to, order id, order id:, invoice date, order date, order date:, date, vendor name, vendor, total amount, amount, invoice total, gross total, net total, subtotal, supplier, product id, quantity, unit price, price |
| **Receipt** | receipt no, receipt, receipt id, receipt number, receipt date, store name, merchant name, amount, total, receipt total, payment method, register, transaction id, clerk |
| **Contract** | contract no, contract, contract number, contract id, effective date, parties, contract value, agreement date, start date, end date, terms, clause, signature, signatory, vendor, vendor address |
| **LeaseAgreement** | lease no, agreement, lease, lease number, lease id, tenant name, tenant, landlord name, landlord, lease start date, start date, lease end date, end date, lease date, rental amount, rent, property address, address |
| **InsuranceClaim** | claim, claim no, claim no:, claim number, claim id, policy no, policy number, policy id, claim date, insured name, insured, insurance, policy, claim amount, coverage amount, deductible, claim status, types of claim:, claim details |
| **IDDocument** | id no, id, id number, document number, first name, last name, full name, date of birth, D.O.B:, birth date, issue date, issued, expiry date, expires, expiration, valid from, sex, Nat.Id:, valid to, gender, nationality |
| **Form** | form, form number, form id, form type, application form, submission date, submitted, applicant name, applicant, application, field name, field, checkbox, signature, date filled, status, instructions, required field, section, reference number, form revision, version, form version, tax, service, services, taxable, tax information, report type, report |

### Access Document Types

The `DocumentTypes` collection is accessible through the `DataExtractor` instance:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Access the collection (lazily initialized on first access)
DocumentTypeDefinitionCollection definitions = extractor.DocumentTypes;

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Access the collection (lazily initialized on first access)
DocumentTypeDefinitionCollection definitions = extractor.DocumentTypes;

{% endhighlight %}

{% endtabs %}

### Add Custom Document Types

Add a custom document type with its keywords. Choose keywords that are specific to the document type.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.SmartDataExtractor;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Add a custom document type with keywords.
    extractor.DocumentTypes.Add("PurchaseOrder", new[] { "purchase order", "po number", "ship to", "order quantity" });
    //Detection now recognizes PurchaseOrder documents.
    DocumentTypeResult result = extractor.DetectDocumentType(stream, true);
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using Syncfusion.SmartDataExtractor;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Add a custom document type with keywords.
    extractor.DocumentTypes.Add("PurchaseOrder", new[] { "purchase order", "po number", "ship to", "order quantity" });
    //Detection now recognizes PurchaseOrder documents.
    DocumentTypeResult result = extractor.DetectDocumentType(stream, true);
}

{% endhighlight %}

{% endtabs %}

N> Document type names must not be empty or whitespace, must be unique, and cannot be "Unknown", which is reserved. Keywords are not case-sensitive. Keywords shared with another type, such as "total" or "vendor", can lower the confidence of the result.

### Modify Existing Keywords

Access and modify keywords for any document type (built-in or custom):

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Get an existing definition
DocumentTypeDefinition invoice = extractor.DocumentTypes["Invoice"];
// Modify its keywords
invoice.Keywords.Add("bill no");
invoice.Keywords.Add("invoice amount");
// Remove a keyword if needed
invoice.Keywords.Remove("date");

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Get an existing definition
DocumentTypeDefinition invoice = extractor.DocumentTypes["Invoice"];
// Modify its keywords
invoice.Keywords.Add("bill no");
invoice.Keywords.Add("invoice amount");
// Remove a keyword if needed
invoice.Keywords.Remove("date");

{% endhighlight %}

{% endtabs %}

### Remove Document Types

Remove a built-in or custom document type from the collection. The method returns `true` if the type was removed.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Remove a built-in or custom type
bool removed = extractor.DocumentTypes.Remove("LeaseAgreement");

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Remove a built-in or custom type
bool removed = extractor.DocumentTypes.Remove("LeaseAgreement");

{% endhighlight %}

{% endtabs %}

### Check Whether a Document Type Exists

Verify whether a document type is in the collection:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Check if a type exists (case-insensitive)
if (extractor.DocumentTypes.Contains("Invoice"))
{
    // Invoice type is available
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Check if a type exists (case-insensitive)
if (extractor.DocumentTypes.Contains("Invoice"))
{
    // Invoice type is available
}

{% endhighlight %}

{% endtabs %}

### Reset to Built-in Types

Restore all built-in document types and remove custom types:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Make customizations
extractor.DocumentTypes.Add("PurchaseOrder", new[] { "purchase order", "po number", "ship to", "order quantity" });
extractor.DocumentTypes.Remove("Receipt");
// Reset to the built-in types.
extractor.DocumentTypes.Reset();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
// Make customizations
extractor.DocumentTypes.Add("PurchaseOrder", new[] { "purchase order", "po number", "ship to", "order quantity" });
extractor.DocumentTypes.Remove("Receipt");
// Reset to the built-in types.
extractor.DocumentTypes.Reset();

{% endhighlight %}

{% endtabs %}

### Iterate Over All Types

Enumerate all document types in the collection:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
foreach (DocumentTypeDefinition definition in extractor.DocumentTypes)
{
    // Get the document type name
    string typeName = definition.Name;
    int keywordCount = definition.Keywords.Count;
    // Iterate through all keywords for this document type
    foreach (string keyword in definition.Keywords)
    {
        // Use keyword for validation, logging, or other operations
        bool isKeywordPresent = definition.Keywords.Contains(keyword);
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using Syncfusion.SmartDataExtractor;

DataExtractor extractor = new DataExtractor();
foreach (DocumentTypeDefinition definition in extractor.DocumentTypes)
{
    // Get the document type name
    string typeName = definition.Name;
    int keywordCount = definition.Keywords.Count;
    // Iterate through all keywords for this document type
    foreach (string keyword in definition.Keywords)
    {
        // Use keyword for validation, logging, or other operations
        bool isKeywordPresent = definition.Keywords.Contains(keyword);
    }
}

{% endhighlight %}

{% endtabs %}

N> The `DetectDocumentType` method returns the document type as a string by default. Set `includeDetectionDetails` to `true` to get the confidence, matched keywords, and scores for all candidate document types.
