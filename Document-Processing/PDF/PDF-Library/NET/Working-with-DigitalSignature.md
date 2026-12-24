---
title: Digital Signature in .NET PDF Library | Syncfusion
description: Learn how to sign PDFs with PAdES signatures, validate signatures using EU trusted lists (LOTL), and create offline LTV using the Syncfusion .NET PDF Library.
platform: document-processing
control: PDF
documentation: UG
---
# Digital Signature in .NET PDF Library

To quickly get started with digitally signing a PDF document and validating signatures using the .NET PDF Library, check this video:
{% youtube "https://www.youtube.com/watch?v=NNIFh1Ckdzw&t=672s" %}

## Overview

The Syncfusion<sup>&reg;</sup> .NET PDF Library signs PDF documents, adds timestamps, keeps signatures verifiable over time, and validates signed documents.

* **Sign** with PFX files, X509Certificate2, the Windows certificate store, or external signers such as HSMs, smart cards, USB tokens, and cloud key vaults. Signatures support RSA, DSA, and ECDSA keys, CMS and CAdES formats, and SHA-256, SHA-384, and SHA-512.
* **Sign with post-quantum algorithms** (ML-DSA and composite ML-DSA) and validate them. See [Post-Quantum Cryptography (ML-DSA) and Composite ML-DSA Digital Signatures](#post-quantum-cryptography-ml-dsa-and-composite-ml-dsa-digital-signatures).
* **Timestamp** signatures and documents with RFC 3161 timestamp authorities.
* **Keep signatures verifiable** with long-term validation (PAdES B-LT) and archive timestamps (PAdES B-LTA).
* **Validate** document integrity, certificate chains, timestamps, and revocation status, against your own trusted roots or the EU List of Trusted Lists.

Signing and validation run in managed .NET code on Windows, Linux, macOS, and Docker.

## Prerequisites

* Install the [Syncfusion.Pdf.Net.Core](https://www.nuget.org/packages/Syncfusion.Pdf.Net.Core/) NuGet package for .NET (Core) projects, or [Syncfusion.Pdf.WinForms](https://www.nuget.org/packages/Syncfusion.Pdf.WinForms/) / [Syncfusion.Pdf.Wpf](https://www.nuget.org/packages/Syncfusion.Pdf.Wpf/) for Windows-specific projects. See [NuGet packages required](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/nuget-packages-required) for the full list.
* To sign, you need a certificate with a private key, either a PFX file or a key held by an external signer.
* For timestamps, LTV, online revocation checks, and online trusted lists, the application needs network access to the timestamp authority, OCSP responders, CRL distribution points, and trusted-list URLs. For offline environments, see [Load trusted lists offline](#load-trusted-lists-offline), [External OCSP and CRL data](#external-ocsp-and-crl-data-for-pdf-signature-validation), and [Create offline LTV](#create-offline-ltv-using-document-security-store-data).
* Register a valid Syncfusion<sup>&reg;</sup> license key in your application before you use the library. For details, see [Licensing overview](https://help.syncfusion.com/document-processing/licensing/overview).

## Supported signature levels (PAdES)

The following table maps each PAdES baseline level to the API and the section that shows how to create it.

| PAdES level | What it adds | How to create it | Section |
|---|---|---|---|
| B-B | Basic CAdES signature | `CryptographicStandard.CADES` | [Adding a digital signature with CAdES format](#adding-a-digital-signature-with-cades-format) |
| B-T | Signature timestamp from a TSA | `TimeStampServer` | [Adding a timestamp in a digital signature](#adding-a-timestamp-in-a-digital-signature) |
| B-LT | Certificates, OCSP, and CRL embedded in the DSS | `EnableLtv` or `CreateLongTermValidity` | [Enable Long Term Validation (LTV) PDF signature](#enable-long-term-validation-ltv-pdf-signature) |
| B-LTA | Document timestamp over the validation data | LTV plus a document timestamp | [Digitally sign a PDF document using long-term archive timestamps (LTA)](#digitally-sign-a-pdf-document-using-long-term-archive-timestamps-lta) |

CMS (the default) is the PDF 1.7 signature format. Use CAdES for PAdES signatures.

## Supported standards and compliance

The following table lists the digital signature standards and their support status in the Syncfusion<sup>&reg;</sup> .NET PDF Library.

| Standard | Coverage | Typical use | Status |
|---|---|---|---|
| PAdES (ETSI EN 319 142-1) | B-B, B-T, B-LT, B-LTA | Advanced electronic signatures for PDF, from basic signatures to long-term archives | Supported |
| CMS / CAdES | CMS (default), CAdES; SHA-256, SHA-384, SHA-512 | Signature format inside the PDF; CAdES is required for PAdES | Supported |
| RFC 3161 | Signature timestamps, document timestamps | Proving when a document was signed, from a trusted timestamp authority | Supported |
| X.509 / RFC 5280 | RSA, DSA, ECDSA certificates; chain validation | Signing certificates and certificate path validation to a trusted root | Supported |
| OCSP (RFC 6960) / CRL | Online checks, embedded evidence, supplied data | Revocation checking during signing and validation, including offline | Supported |
| EU trusted lists (ETSI TS 119 612) | EU LOTL and national trusted lists, online or offline | Checking whether a certificate comes from a listed, qualified trust service | Supported |
| ETSI EN 319 102-1 | Signature validation procedures (§5.2–§5.5) and long-term validation (§5.6) | Standards-based indication, sub-indication, POE handling, and coded validation log | Supported |
| eIDAS (Regulation (EU) No 910/2014) | Qualified certificate status, QSCD check, and EU qualification levels | Determining e-signature/e-seal qualification using EU trusted lists | Supported |
| ISO 32000 (PDF 1.7 / 2.0) | Signature fields, certification, DSS, incremental updates | Core PDF signature structures | Supported |
| ML-DSA (FIPS 204) and composite ML-DSA | ML-DSA-65, composite ML-DSA-44 with Ed25519; signing and validation | Post-quantum signatures that resist attacks from quantum computers | Supported |
| PDF/A (ISO 19005) | Creation: 1a–4f. Conversion: 1b, 2b, 2u, 3b, 3u, 4, 4e, 4f | Archival document format to sign and preserve | Supported |

## Recommended order of operations

Any change to a signed document after signing, other than an incremental update made by the library (such as another signature, LTV data, or a document timestamp), invalidates the signature. Finish all content changes before you sign:

1. Assemble the document: [merge](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/merge-documents), [split](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/split-documents), add [attachments](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/working-with-attachments) and [watermarks](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/working-with-watermarks).
2. Convert to [PDF/A](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/working-with-pdf-conformance) if you need an archival format.
3. Sign the document.
4. Add LTV data and, for archives, a document timestamp (PAdES B-LTA).
5. Validate the result.

Merging, splitting, or converting an already-signed PDF creates a new document, so the original signatures are not valid in the output.

## Adding a digital signature

The Syncfusion<sup>&reg;</sup> .NET PDF Library enables you to add a [digital signature](https://www.syncfusion.com/document-processing/pdf-framework/net/pdf-library/digital-signature-pdf) to a PDF document. To add a digital signature, you need a certificate with a private key. The library supports digital signatures by using PFX files, Hardware Security Module (HSM), Online Certificate Status Protocol (OCSP), Certificate Revocation List (CRL), the Windows Certificate Store, and the Elliptic Curve Digital Signature Algorithm (ECDSA).

The following code example explains how to add a digital signature to the PDF document by using [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Add-a-digital-signature-to-the-PDF-document/.NET/Add-a-digital-signature-to-the-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document.
PdfDocument document = new PdfDocument();
//Adds a new page.
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key.
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate pdfCert = new PdfCertificate(certificateStream, "password123");
//Creates a digital signature.
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets an image for signature field.
FileStream imageStream = new FileStream("signature.jpg", FileMode.Open, FileAccess.Read);
//Sets an image for signature field.
PdfBitmap signatureImage = new PdfBitmap(imageStream);
//Sets signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image.
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document
PdfDocument document = new PdfDocument();
//Adds a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key
PdfCertificate pdfCert = new PdfCertificate(@"PDF.pfx", "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets an image for signature field
PdfBitmap signatureImage = new PdfBitmap(@"signature.jpg");
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Saves and closes the document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security

'Creates a new PDF document
Dim document As New PdfDocument()
'Adds a new page
Dim page As PdfPageBase = document.Pages.Add()
'Create PDF graphics for the page
Dim graphics As PdfGraphics = page.Graphics

'Creates a certificate instance from PFX file with private key
Dim pdfCert As New PdfCertificate("PDF.pfx", "password123")
'Creates a digital signature
Dim signature As New PdfSignature(document, page, pdfCert, "Signature")
'Sets an image for signature field
Dim signatureImage As New PdfBitmap("signature.jpg")
'Sets signature information
signature.Bounds = New RectangleF(New PointF(0, 0), signatureImage.PhysicalDimension)
signature.SignedName = "Syncfusion"
signature.ContactInfo = "johndoe@owned.us"
signature.LocationInfo = "Honolulu, Hawaii"
signature.Reason = "I am author of this document."
'Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0)

'Saves and closes the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Add-a-digital-signature-to-the-PDF-document/).

<a id="adding-a-digital-signature-using-a-stream" aria-label="Adding a digital signature using a stream"></a>
### Load the signing certificate from a stream

The following code example illustrates how to add a digital signature in a PDF document by loading the certificate as a stream, using the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Add-a-digital-signature-to-the-PDF-document/.NET/Add-a-digital-signature-to-the-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document
PdfDocument document = new PdfDocument();
//Adds a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate pdfCert = new PdfCertificate(certificateStream, "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets an image for signature field
FileStream imageStream = new FileStream("signature.jpg", FileMode.Open, FileAccess.Read);
//Sets an image for signature field
PdfBitmap signatureImage = new PdfBitmap(imageStream);
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document
PdfDocument document = new PdfDocument();
//Adds a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Gets a stream from .pfx file
Stream pfxStream = File.OpenRead("PDF.pfx");
//Creates a certificate instance from PFX file stream with private key
PdfCertificate pdfCert = new PdfCertificate(pfxStream, "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets an image for signature field
PdfBitmap signatureImage = new PdfBitmap(@"signature.jpg");
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Saves and closes the document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
 
Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security

'Creates a new PDF document
Dim document As New PdfDocument()
'Adds a new page
Dim page As PdfPageBase = document.Pages.Add()
'Create PDF graphics for the page
Dim graphics As PdfGraphics = page.Graphics

'Gets stream from .pfx file
Dim pfxStream As Stream = File.OpenRead("PDF.pfx")
'Creates a certificate instance from PFX file stream with private key
Dim pdfCert As New PdfCertificate(pfxStream, "password123")
'Creates a digital signature
Dim signature As New PdfSignature(document, page, pdfCert, "Signature")
'Sets an image for signature field
Dim signatureImage As New PdfBitmap("signature.jpg")
'Sets signature information
signature.Bounds = New RectangleF(New PointF(0, 0), signatureImage.PhysicalDimension)
signature.SignedName = "Syncfusion"
signature.ContactInfo = "johndoe@owned.us"
signature.LocationInfo = "Honolulu, Hawaii"
signature.Reason = "I am author of this document."
'Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0)

'Saves and closes the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

### Add a signature field with a digital signature to an existing document

You can add a digital signature to an existing document by creating a new signature field, as follows.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Add-a-digital-signature-to-an-existing-document/.NET/Add-a-digital-signature-to-an-existing-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Gets the page
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;

//Creates a signature field
PdfSignatureField signatureField = new PdfSignatureField(page, "SignatureField");
signatureField.Bounds = new RectangleF(0, 0, 100, 100);
signatureField.Signature = new PdfSignature();
//Adds certificate to the signature field
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
signatureField.Signature.Certificate = new PdfCertificate(certificateStream, "password123");
signatureField.Signature.Reason = "I am author of this document";
//Adds the field
loadedDocument.Form.Fields.Add(signatureField);

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Loads the PDF document with signature field
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");         
//Gets the page
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;

//Creates a signature field
PdfSignatureField signatureField = new PdfSignatureField(page, "SignatureField");
signatureField.Bounds = new RectangleF(0, 0, 100, 100);
signatureField.Signature = new PdfSignature();
//Adds certificate to the signature field
signatureField.Signature.Certificate = new PdfCertificate(@"PDF.pfx", "password123");
signatureField.Signature.Reason = "I am author of this document";
//Adds the field
loadedDocument.Form.Fields.Add(signatureField);

//Saves the certified PDF document
loadedDocument.Save(@"Output.pdf");
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

'Loads the PDF document with signature field
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")
'Gets the page
Dim page As PdfLoadedPage = TryCast(loadedDocument.Pages(0), PdfLoadedPage)

'Creates a signature field
Dim signatureField As New PdfSignatureField(page, "SignatureField")
signatureField.Bounds = New RectangleF(0, 0, 100, 100)
signatureField.Signature = New PdfSignature()
'Adds certificate to the signature field
signatureField.Signature.Certificate = New PdfCertificate("PDF.pfx", "password123")
signatureField.Signature.Reason = "I am author of this document"
'Adds the field
loadedDocument.Form.Fields.Add(signatureField)

'Saves the certified PDF document
loadedDocument.Save("Output.pdf")
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Add-a-digital-signature-to-an-existing-document/).

## Signing an existing document

You can load the signature field from an existing PDF document using the [PdfLoadedSignatureField](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedSignatureField.html) class and add a certificate to the document using the [PdfCertificate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Signing-an-existing-PDF-document/.NET/Signing-an-existing-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Gets the first page of the document
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;
//Gets the first signature field of the PDF document
PdfLoadedSignatureField field = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;

//Creates a certificate
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate certificate = new PdfCertificate(certificateStream, "password123");
field.Signature = new PdfSignature(loadedDocument, page, certificate, "Signature", field);

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Loads a PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Gets the first page of the document
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;
//Gets the first signature field of the PDF document
PdfLoadedSignatureField field = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;

//Creates a certificate
PdfCertificate certificate = new PdfCertificate(@"PDF.pfx", "password123");
field.Signature = new PdfSignature(loadedDocument,page,certificate,"Signature",field);

//Saves the document
loadedDocument.Save("Output.pdf");
//Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
 
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

'Loads a PDF document
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")
'Gets the first page of the document
Dim page As PdfLoadedPage = TryCast(loadedDocument.Pages(0), PdfLoadedPage)
'Gets the first signature field of the PDF document
Dim field As PdfLoadedSignatureField = TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)

'Creates a certificate
Dim certificate As New PdfCertificate("PDF.pfx", "password123")
field.Signature = New PdfSignature(loadedDocument, page, certificate, "Signature", field)

'Saves the document
loadedDocument.Save("Output.pdf")
'Close the document
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Signing-an-existing-PDF-document/).

<a id="sign-an-existing-document-using-a-stream" aria-label="Sign an existing document using a stream"></a>
### Sign an existing signature field using a certificate stream

The following code example illustrates how to sign an existing signature field by adding the certificate to the document as a stream, using the [PdfCertificate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Gets the first page of the document
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;
//Gets the first signature field of the PDF document
PdfLoadedSignatureField field = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;

//Creates a certificate
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate certificate = new PdfCertificate(certificateStream, "password123");
field.Signature = new PdfSignature(loadedDocument, page, certificate, "Signature", field);

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
 
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Loads a PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Gets the first page of the document
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;
//Gets the first signature field of the PDF document
PdfLoadedSignatureField field = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;

//Gets the stream from .pfx file
Stream pfxStream = File.OpenRead("PDF.pfx");
//Creates a certificate instance from PFX file stream with private key
PdfCertificate certificate = new PdfCertificate(pfxStream, "password123");
field.Signature = new PdfSignature(loadedDocument, page, certificate, "Signature", field);

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

'Loads a PDF document
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")
'Gets the first page of the document
Dim page As PdfLoadedPage = TryCast(loadedDocument.Pages(0), PdfLoadedPage)
'Gets the first signature field of the PDF document
Dim field As PdfLoadedSignatureField = TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)

'Gets the stream from .pfx file
Dim pfxStream As Stream = File.OpenRead("PDF.pfx")
'Creates a certificate instance from PFX file stream with private key
Dim certificate As New PdfCertificate(pfxStream, "password123")
field.Signature = New PdfSignature(loadedDocument, page, certificate, "Signature", field)

'Save the document
loadedDocument.Save("Output.pdf")
'Close the document
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

## Adding a digital signature using X509Certificate2

The following code example illustrates how to add a digital signature to a PDF document using [X509Certificate2](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html#Syncfusion_Pdf_Security_PdfCertificate__ctor_System_Security_Cryptography_X509Certificates_X509Certificate2_).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Add-digital-signature-using-X509Certificate2/.NET/Add-digital-signature-using-X509Certificate2/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Creates a new PDF document
PdfDocument document = new PdfDocument();
//Adds a new page  
PdfPage page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key  
X509Certificate2 certificate = new X509Certificate2("PDF.pfx", "password123");
PdfCertificate pdfCertificate = new PdfCertificate(certificate);
//Creates a digital signature  
PdfSignature signature = new PdfSignature(document, page, pdfCertificate, "Signature");
//Sets an image for signature field
FileStream imageStream = new FileStream("signature.jpg", FileMode.Open, FileAccess.Read);
PdfBitmap signatureImage = new PdfBitmap(imageStream);
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Creates a new PDF document
PdfDocument document = new PdfDocument();
//Adds a new page  
PdfPage page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key  
X509Certificate2 certificate = new X509Certificate2("PDF.pfx", "password123");
PdfCertificate pdfCertificate = new PdfCertificate(certificate);
//Creates a digital signature  
PdfSignature signature = new PdfSignature(document, page, pdfCertificate, "Signature");
//Sets an image for signature field
PdfBitmap signatureImage = new PdfBitmap(@"signature.jpg");
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography.X509Certificates

'Creates a new PDF document
Dim document As New PdfDocument()
'Adds a new page  
Dim page As PdfPage = document.Pages.Add()
'Create PDF graphics for the page
Dim graphics As PdfGraphics = page.Graphics

'Creates a certificate instance from PFX file with private key  
Dim certificate As New X509Certificate2("PDF.pfx", "password123")
Dim pdfCertificate As New PdfCertificate(certificate)
'Creates a digital signature 
Dim signature As New PdfSignature(document, page, pdfCertificate, "Signature")
'Sets an image for signature field
Dim signatureImage As New PdfBitmap("signature.jpg")
'Sets signature information
signature.Bounds = New RectangleF(New PointF(0, 0), signatureImage.PhysicalDimension)
signature.SignedName = "Syncfusion"
signature.ContactInfo = "johndoe@owned.us"
signature.LocationInfo = "Honolulu, Hawaii"
signature.Reason = "I am author of this document."
'Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0)

'Save the document
document.Save("Output.pdf")
'Close the document
document.Close(True)      

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Add-digital-signature-using-X509Certificate2/).

## Digitally sign a PDF document using the Windows certificate store

A Windows certificate store is a secure way to store a digital ID. If a root certificate is added to the Windows certificate store, you do not need to manually add and trust each of the certificates that are already present in the Windows certificate store.

You can retrieve the digital ID [X509Certificate2](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html#Syncfusion_Pdf_Security_PdfCertificate__ctor_System_Security_Cryptography_X509Certificates_X509Certificate2_) from the Windows certificate store `X509Store` and use it to add a digital signature to a PDF document using the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

The following code example shows how to create a PDF digital signature using the Windows certificate store.

N> The Windows certificate store is available only on Windows. On Linux, macOS, and Docker, load certificates from a PFX file or stream, or use [external signing](#externally-sign-a-pdf-document) with an HSM or key vault.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Sign_PDF_Windows_Certificate/.NET/Sign_PDF_Windows_Certificate/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Pdf;
using System.Security.Cryptography.X509Certificates;

//Initialize the Windows store.
X509Store store = new X509Store("MY", StoreLocation.CurrentUser);
store.Open(OpenFlags.ReadOnly | OpenFlags.OpenExistingOnly);
X509Certificate2Collection collection = (X509Certificate2Collection)store.Certificates;
//Find the certificate using thumb print.
X509Certificate2Collection fcollection = (X509Certificate2Collection)collection.Find(X509FindType.FindByThumbprint, "F85E1C5D93115CA3F969DA3ABC8E0E9547FCCF5A", true);
X509Certificate2 digitalID = fcollection[0];

//Load existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("PDF_Succinctly.pdf");
//Load X509Certificate2.
PdfCertificate certificate = new PdfCertificate(digitalID);

//Create a signature with the certificate from the store.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], certificate, "DigitalSignature");
//Changing the digital signature standard and hashing algorithm.
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA512;

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Pdf;
using System.Security.Cryptography.X509Certificates;

//Initialize the Windows store.
X509Store store = new X509Store("MY", StoreLocation.CurrentUser);
store.Open(OpenFlags.ReadOnly | OpenFlags.OpenExistingOnly);
X509Certificate2Collection collection = (X509Certificate2Collection)store.Certificates;
//Find the certificate using thumb print.
X509Certificate2Collection fcollection = (X509Certificate2Collection)collection.Find(X509FindType.FindByThumbprint, "F85E1C5D93115CA3F969DA3ABC8E0E9547FCCF5A", true);
X509Certificate2 digitalID = fcollection[0];

//Load existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("PDF_Succinctly.pdf");
//Load X509Certificate2.
PdfCertificate certificate = new PdfCertificate(digitalID);

//Create a signature with the certificate from the store.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], certificate, "DigitalSignature");
//Changing the digital signature standard and hashing algorithm.
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA512;

//Save the PDF document.
loadedDocument.Save("WindowsStore.pdf");
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports Syncfusion.Pdf
Imports System.Security.Cryptography.X509Certificates

'Initialize the Windows store.
Dim store As X509Store = New X509Store("MY", StoreLocation.CurrentUser)
store.Open(OpenFlags.[ReadOnly] Or OpenFlags.OpenExistingOnly)
'Find the certificate using thumb print.
Dim collection As X509Certificate2Collection = CType(store.Certificates, X509Certificate2Collection)
Dim fcollection As X509Certificate2Collection = CType(collection.Find(X509FindType.FindByThumbprint, "F85E1C5D93115CA3F969DA3ABC8E0E9547FCCF5A", True), X509Certificate2Collection)
Dim digitalID As X509Certificate2 = fcollection(0)

'Load existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("PDF_Succinctly.pdf")
'Load X509Certificate2.
Dim certificate As PdfCertificate = New PdfCertificate(digitalID)
'Create a signature with the certificate from the store.
Dim signature As PdfSignature = New PdfSignature(loadedDocument, loadedDocument.Pages(0), certificate, "DigitalSignature")
'Changing the digital signature standard and hashing algorithm.
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA512

'Save the PDF document.
loadedDocument.Save("WindowsStore.pdf")
'Close the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Sign_PDF_Windows_Certificate/).

## Adding a digital signature with customization

The [PdfSignatureSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureSettings.html) enables you to add customized digital signatures to the PDF document.

### Adding a digital signature with CAdES format

As per PDF specification 2.0, the Syncfusion PDF library now supports digital signatures based on CAdES (CMS Advanced Electronic Signatures). CAdES-based digital signatures can remain valid for long periods, even if the underlying cryptographic algorithms are broken. Using the [CryptographicStandard](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureSettings.html#Syncfusion_Pdf_Security_PdfSignatureSettings_CryptographicStandard) API, you can change the standard between CMS (Cryptographic Message Syntax) and CAdES.

The following code example explains how to add a digital signature with the [cryptographic standard](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureSettings.html#Syncfusion_Pdf_Security_PdfSignatureSettings_CryptographicStandard) set to CAdES through the [CryptographicStandard](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.CryptographicStandard.html) enum when creating the PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Adding-a-digital-signature-with-CAdES-format/.NET/Adding-a-digital-signature-with-CAdES-format/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Create a new PDF document
PdfDocument document = new PdfDocument();
//Add a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate pdfCert = new PdfCertificate(certificateStream, "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets signature settings to customize cryptographic standard specified
PdfSignatureSettings settings = signature.Settings;
settings.CryptographicStandard  = CryptographicStandard.CADES;

//Sets an image for signature field
FileStream imageStream = new FileStream("signature.jpg", FileMode.Open, FileAccess.Read);
//Sets an image for signature field
PdfBitmap signatureImage = new PdfBitmap(imageStream);
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document
PdfDocument document = new PdfDocument();
//Adds a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key
PdfCertificate pdfCert = new PdfCertificate(@"PDF.pfx", "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets signature settings to customize cryptographic standard specified
PdfSignatureSettings settings = signature.Settings;
settings.CryptographicStandard  = CryptographicStandard.CADES;

//Sets an image for signature field
PdfBitmap signatureImage = new PdfBitmap(@"signature.jpg");
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Save and close the document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security

'Creates a new PDF document
Dim document As New PdfDocument()
'Adds a new page
Dim page As PdfPageBase = document.Pages.Add()
'Create PDF graphics for the page
Dim graphics As PdfGraphics = page.Graphics

'Creates a certificate instance from PFX file with private key
Dim pdfCert As New PdfCertificate("PDF.pfx", "password123")
'Creates a digital signature
Dim signature As New PdfSignature(document, page, pdfCert, "Signature")
'Sets signature settings to customize cryptographic standard specified
Dim settings As PdfSignatureSettings = signature.Settings
settings.CryptographicStandard  = CryptographicStandard.CADES

'Sets an image for signature field
Dim signatureImage As New PdfBitmap("signature.jpg")
'Sets signature info
signature.Bounds = New RectangleF(New PointF(0, 0), signatureImage.PhysicalDimension)
signature.SignedName = "Syncfusion"
signature.ContactInfo = "johndoe@owned.us"
signature.LocationInfo = "Honolulu, Hawaii"
signature.Reason = "I am author of this document."
'Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0)

'Save and close the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Adding-a-digital-signature-with-CAdES-format/).

### Customizing the digest algorithm

In addition, you can now set a different message digest algorithm to sign the PDF document using the [DigestAlgorithm](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureSettings.html#Syncfusion_Pdf_Security_PdfSignatureSettings_DigestAlgorithm) enum available in the [PdfSignatureSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureSettings.html) class.

The following message digest algorithms are now supported:
* SHA1
* SHA256
* SHA384
* SHA512
* RIPEMD160

N> Use SHA256 or a stronger algorithm (SHA384 or SHA512) for new signatures. SHA1 and RIPEMD160 are available only for compatibility with older systems; validator such as Adobe Acrobat and EU validation services may flag signatures created with them.

The following code example explains how to add a digital signature with various digest algorithms to the PDF document by specifying the [DigestAlgorithm](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureSettings.html#Syncfusion_Pdf_Security_PdfSignatureSettings_DigestAlgorithm) property as **SHA256** through the [DigestAlgorithm](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.DigestAlgorithm.html) enum in the [PdfSignatureSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureSettings.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Add-digital-signature-with-digest-algorithm/.NET/Add-digital-signature-with-digest-algorithm/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Create a new PDF document
PdfDocument document = new PdfDocument();
//Add a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate pdfCert = new PdfCertificate(certificateStream, "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets signature settings to customize digest algorithm specified
PdfSignatureSettings settings = signature.Settings;
settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Sets an image for signature field
FileStream imageStream = new FileStream("signature.jpg", FileMode.Open, FileAccess.Read);
//Sets an image for signature field
PdfBitmap signatureImage = new PdfBitmap(imageStream);
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Create a new PDF document
PdfDocument document = new PdfDocument();
//Add a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key
PdfCertificate pdfCert = new PdfCertificate(@"PDF.pfx", "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets signature settings to customize digest algorithm specified
PdfSignatureSettings settings = signature.Settings;
settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Sets an image for signature field
PdfBitmap signatureImage = new PdfBitmap(@"signature.jpg");
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Save and close the document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security

'Creates a new PDF document
Dim document As New PdfDocument()
'Adds a new page
Dim page As PdfPageBase = document.Pages.Add()
'Create PDF graphics for the page
Dim graphics As PdfGraphics = page.Graphics

'Creates a certificate instance from PFX file with private key
Dim pdfCert As New PdfCertificate("PDF.pfx", "password123")
'Creates a digital signature
Dim signature As New PdfSignature(document, page, pdfCert, "Signature")
'Sets signature settings to customize digest algorithm specified
Dim settings As PdfSignatureSettings = signature.Settings
settings.DigestAlgorithm = DigestAlgorithm.SHA256

'Sets an image for signature field
Dim signatureImage As New PdfBitmap("signature.jpg")
'Sets signature info
signature.Bounds = New RectangleF(New PointF(0, 0), signatureImage.PhysicalDimension)
signature.SignedName = "Syncfusion"
signature.ContactInfo = "johndoe@owned.us"
signature.LocationInfo = "Honolulu, Hawaii"
signature.Reason = "I am author of this document."
'Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0)

'Save and close the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Add-digital-signature-with-digest-algorithm/).

## Sign with an ECDSA certificate

Signing with an Elliptic Curve Digital Signature Algorithm (ECDSA) certificate uses the same API as an RSA certificate. Load the ECDSA PFX file into a [PdfCertificate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html) and pass it to the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Load the ECDSA certificate from the PFX file.
FileStream certificateStream = new FileStream("ECDSA.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate certificate = new PdfCertificate(certificateStream, "password123");

//Create a digital signature with the ECDSA certificate.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], certificate, "Signature");
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(200, 100));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Save the document.
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Load the ECDSA certificate from the PFX file.
PdfCertificate certificate = new PdfCertificate("ECDSA.pfx", "password123");

//Create a digital signature with the ECDSA certificate.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], certificate, "Signature");
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(200, 100));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Save the document.
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

'Load the PDF document.
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")

'Load the ECDSA certificate from the PFX file.
Dim certificate As New PdfCertificate("ECDSA.pfx", "password123")

'Create a digital signature with the ECDSA certificate.
Dim signature As New PdfSignature(loadedDocument, loadedDocument.Pages(0), certificate, "Signature")
signature.Bounds = New RectangleF(New PointF(0, 0), New SizeF(200, 100))
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256

'Save the document.
loadedDocument.Save("Output.pdf")
'Close the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

## Drawing text/image in the signature appearance

The following code example illustrates how to draw text/images in a digital signature appearance using the [Appearance](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_Appearance) property and the [DrawImage](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html#Syncfusion_Pdf_Graphics_PdfGraphics_DrawImage_Syncfusion_Pdf_Graphics_PdfImage_System_Drawing_PointF_) method.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Draw-text-or-images-in-the-signature-appearance/.NET/Draw-text-or-images-in-the-signature-appearance/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document.
PdfDocument document = new PdfDocument();
//Adds a new page.
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key.
PdfCertificate pdfCert = new PdfCertificate(@"PDF.pfx", "password123");
//Creates a digital signature.
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets an image for signature field.
PdfBitmap signatureImage = new PdfBitmap(@"signature.png");
//Sets signature information.
signature.Bounds = new RectangleF(0,0,200,100);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Create appearance for the digital siganture.
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, signature.Bounds);

//Save the document.
document.Save("DigitalSignature.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document.
PdfDocument document = new PdfDocument();
//Adds a new page.
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key.
PdfCertificate pdfCert = new PdfCertificate(@"PDF.pfx", "password123");
//Creates a digital signature.
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets an image for signature field.
PdfBitmap signatureImage = new PdfBitmap(@"signature.png");
//Sets signature information.
signature.Bounds = new RectangleF(0,0,200,100);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Create appearance for the digital siganture.
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, signature.Bounds);

//Save the document.
document.Save("DigitalSignature.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security

'Create a new PDF document.
Dim document As New PdfDocument()
'Add a new page.
Dim page As PdfPageBase = document.Pages.Add()
'Create PDF graphics for the page.
Dim graphics As PdfGraphics = page.Graphics

'Create a certificate instance from a PFX file with a private key.
Dim pdfCert As New PdfCertificate("PDF.pfx", "password123")
'Create a digital signature.
Dim signature As New PdfSignature(document, page, pdfCert, "Signature")
'Set an image for signature field.
Dim signatureImage As New PdfBitmap("signature.jpg")
'Set the signature information.
signature.Bounds = New RectangleF(New PointF(0, 0), signatureImage.PhysicalDimension)
signature.SignedName = "Syncfusion"
signature.ContactInfo = "johndoe@owned.us"
signature.LocationInfo = "Honolulu, Hawaii"
signature.Reason = "I am author of this document."
'Create appearance for the digital signature.
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, signature.Bounds)

'Save and close the document.
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Draw-text-or-images-in-the-signature-appearance/).

## Adding a signature validation appearance based on the signature

You can add a dynamic signature validation appearance to the signature field by enabling the [EnableValidationAppearance](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_EnableValidationAppearance) property available in the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class. The appearance will change based on the PDF reader validation.

Refer to the following code sample.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Adding-a-signature-validation-appearance-in-a-PDF/.NET/Adding-a-signature-validation-appearance-in-a-PDF/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document
PdfDocument document = new PdfDocument();
//Adds a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from the PFX file with private key
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate pdfCert = new PdfCertificate(certificateStream, "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets an image for the signature field
FileStream imageStream = new FileStream("signature.jpg", FileMode.Open, FileAccess.Read);
//Sets an image for signature field
PdfBitmap signatureImage = new PdfBitmap(imageStream);
//Sets enable signature validation appearance
signature.EnableValidationAppearance = true;
//Sets signature information
signature.Bounds = new RectangleF(new PointF(0, 0), signatureImage.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document
PdfDocument document = new PdfDocument();         
//Add a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics=page.Graphics;

//Creates a certificate instance from the PFX file with private key         
PdfCertificate pdfCert = new PdfCertificate(@"PDF.pfx", "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets an image for the signature field
PdfBitmap signatureImage = new PdfBitmap(@"signature.jpg");
//Sets enable signature validation appearance
signature.EnableValidationAppearance = true;
//Sets signature information
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draw the signature image  
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0);
 
//Save and close document
document.Save("Output.pdf");
document.Close( true );

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security

'Creates a new PDF document
Dim document As New PdfDocument()
'Adds a new page
Dim page As PdfPageBase = document.Pages.Add()
'Create PDF graphics for the page
Dim graphics As PdfGraphics = page.Graphics

'Creates a certificate instance from the PFX file with private key
Dim pdfCert As New PdfCertificate("PDF.pfx", "password123")
'Creates a digital signature
Dim signature As New PdfSignature(document, page, pdfCert, "Signature")
'Sets an image for the signature field
Dim signatureImage As New PdfBitmap("signature.jpg")
'Sets enable signature validation appearance    
signature.EnableValidationAppearance = True
'Sets signature info
signature.Bounds = New RectangleF(New PointF(0, 0), signatureImage.PhysicalDimension)
signature.SignedName = "Syncfusion"
signature.ContactInfo = "johndoe@owned.us"
signature.LocationInfo = "Honolulu, Hawaii"
signature.Reason = "I am author of this document."
'Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0)

'Save and close the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Adding-a-signature-validation-appearance-in-a-PDF/).

## Certified signature

The following code snippet illustrates how to sign a PDF document without showing the digital signature using the [Certificated](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_Certificated) property in the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Sign-PDF-without-showing-digital-signature/.NET/Sign-PDF-without-showing-digital-signature/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Load digital ID with password.
PdfCertificate certificate = new PdfCertificate(@"PDF.pfx", "password123");

//Create a signature with loaded digital ID.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], certificate, "DigitalSignature");
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;
//This property enables the author or certifying signature.
signature.Certificated = true;
//Allow the form fill and and comments.
signature.DocumentPermissions = PdfCertificationFlags.AllowFormFill | PdfCertificationFlags.AllowComments;

//Save and close the PDF document.
loadedDocument.Save("Certifying.pdf");
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Load digital ID with password.
PdfCertificate certificate = new PdfCertificate(@"PDF.pfx", "password123");

//Create a signature with loaded digital ID.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], certificate, "DigitalSignature");
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;
//This property enables the author or certifying signature.
signature.Certificated = true;
//Allow the form fill and and comments.
signature.DocumentPermissions = PdfCertificationFlags.AllowFormFill | PdfCertificationFlags.AllowComments;

//Save and close the PDF document.
loadedDocument.Save("Certifying.pdf");
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

'Load an existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")
'Load digital ID with password. 
Dim certificate As PdfCertificate = New PdfCertificate("PDF.pfx", "password123")

'Create a signature with loaded digital ID. 
Dim signature As PdfSignature = New PdfSignature(loadedDocument, loadedDocument.Pages(0), certificate, "DigitalSignature")
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256
'This property enables the author or certifying signature.
signature.Certificated = True
'Allow the form fill and and comments. 
signature.DocumentPermissions = PdfCertificationFlags.AllowFormFill Or PdfCertificationFlags.AllowComments

'Save and close the PDF document.
loadedDocument.Save("Certifying.pdf")
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Sign-PDF-without-showing-digital-signature/).

## Adding multiple signatures to a PDF document

The following code example illustrates how to add multiple signatures to a PDF document without invalidating the previous signature.

N> It is recommended to use licensed assemblies or registered license keys in your respective applications to add multiple digital signatures to the PDF documents without invalidating the previous signatures.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/refs/heads/master/Digital%20Signature/Multiple-digital-signature/.NET/Multiple-digital-signature/Program.cs" %}

using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Pdf;

//Load an existing PDF document. 
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Get the first page of the document.
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;

//Get the first signature field of the PDF document.
PdfLoadedSignatureField signatureField1 = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
//Create a certificate instance from a PFX file with a private key.
PdfCertificate certificate1 = new PdfCertificate("PDF.pfx", "password123");
//Add a signature to the signature field.
signatureField1.Signature = new PdfSignature(loadedDocument, page, certificate1, "Signature", signatureField1);
//Set an image for the signature field.
PdfBitmap signatureImage = new PdfBitmap(@"Student Signature.jpg");
//Insert an image in the signature appearance. 
signatureField1.Signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0, 90, 20);

//Save the document into the stream.
MemoryStream stream = new MemoryStream();
loadedDocument.Save(stream);

//Load the signed PDF document.
PdfLoadedDocument signedDocument = new PdfLoadedDocument(stream);
//Load the PDF page.
PdfLoadedPage loadedPage = signedDocument.Pages[0] as PdfLoadedPage;

//Get the first signature field of the PDF document.
PdfLoadedSignatureField signatureField2 = signedDocument.Form.Fields[1] as PdfLoadedSignatureField;
//Add a signature to the signature field. 
signatureField2.Signature = new PdfSignature(signedDocument, loadedPage, certificate1, "Signature", signatureField2);
//Set an image for the signature field.
PdfBitmap signatureImage1 = new PdfBitmap(@"Teacher Signature.png");
//Draw an image in the signature appearance. 
signatureField2.Signature.Appearance.Normal.Graphics.DrawImage(signatureImage1, 0, 0, 90, 20);

//Save the PDF document. 
signedDocument.Save("Multiple_signature.pdf");
//Close the PDF documents. 
signedDocument.Close(true);
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Pdf;

//Load an existing PDF document. 
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Get the first page of the document.
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;

//Get the first signature field of the PDF document.
PdfLoadedSignatureField signatureField1 = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
//Create a certificate instance from a PFX file with a private key.
PdfCertificate certificate1 = new PdfCertificate("PDF.pfx", "password123");
//Add a signature to the signature field.
signatureField1.Signature = new PdfSignature(loadedDocument, page, certificate1, "Signature", signatureField1);
//Set an image for the signature field.
PdfBitmap signatureImage = new PdfBitmap(@"Student Signature.jpg");
//Insert an image in the signature appearance. 
signatureField1.Signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0, 90, 20);

//Save the document into the stream.
MemoryStream stream = new MemoryStream();
loadedDocument.Save(stream);

//Load the signed PDF document.
PdfLoadedDocument signedDocument = new PdfLoadedDocument(stream);
//Load the PDF page.
PdfLoadedPage loadedPage = signedDocument.Pages[0] as PdfLoadedPage;

//Get the first signature field of the PDF document.
PdfLoadedSignatureField signatureField2 = signedDocument.Form.Fields[1] as PdfLoadedSignatureField;
//Add a signature to the signature field. 
signatureField2.Signature = new PdfSignature(signedDocument, loadedPage, certificate1, "Signature", signatureField2);
//Set an image for the signature field.
PdfBitmap signatureImage1 = new PdfBitmap(@"Teacher Signature.png");
//Draw an image in the signature appearance. 
signatureField2.Signature.Appearance.Normal.Graphics.DrawImage(signatureImage1, 0, 0, 90, 20);

//Save the PDF document. 
signedDocument.Save("Multiple_signature.pdf");
//Close the PDF documents. 
signedDocument.Close(true);
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports Syncfusion.Pdf

'Load an existing PDF document. 
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")
'Get the first page of the document.
Dim page As PdfLoadedPage = TryCast(loadedDocument.Pages(0), PdfLoadedPage)

'Get the first signature field of the PDF document.
Dim signatureField1 As PdfLoadedSignatureField = TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)
'Create a certificate instance from the PFX file with a private key.
Dim certificate1 As PdfCertificate = New PdfCertificate("PDF.pfx", "password123")
'Add a signature to the signature field. 
signatureField1.Signature = New PdfSignature(loadedDocument, page, certificate1, "Signature", signatureField1)
'Set an image for the signature field.
Dim signatureImage As PdfBitmap = New PdfBitmap("Student Signature.jpg")
'Draw an image in the signature appearance. 
signatureField1.Signature.Appearance.Normal.Graphics.DrawImage(signatureImage, 0, 0, 90, 20)

'Save the document into the stream.
Dim stream As MemoryStream = New MemoryStream()
loadedDocument.Save(stream)

'Load the signed PDF document.
Dim signedDocument As PdfLoadedDocument = New PdfLoadedDocument(stream)
'Load the PDF page.
Dim loadedPage As PdfLoadedPage = TryCast(signedDocument.Pages(0), PdfLoadedPage)

'Get the first signature field of the PDF document.
Dim signatureField2 As PdfLoadedSignatureField = TryCast(signedDocument.Form.Fields(1), PdfLoadedSignatureField)
signatureField2.Signature = New PdfSignature(signedDocument, loadedPage, certificate1, "Signature", signatureField2)
'Set an image for the signature field.
Dim signatureImage1 As PdfBitmap = New PdfBitmap("Teacher Signature.png")
'Draw an image in the signature appearance. 
signatureField2.Signature.Appearance.Normal.Graphics.DrawImage(signatureImage1, 0, 0, 90, 20)

'Save the PDF document. 
signedDocument.Save("Multiple_signature.pdf")
'Close the PDF documents. 
signedDocument.Close(True)
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Multiple-digital-signature/).

## Adding the estimated size of the signature

The following code sample shows how to add the estimated size of the signature in a PDF document using the [EstimatedSignatureSize](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_EstimatedSignatureSize) property.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Adding-the-estimated-size-of-the-signature/.NET/Adding-the-estimated-size-of-the-signature/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Security;

//Creating a new PDF Document. 
PdfDocument document = new PdfDocument();
//Adding a new page to the PDF document.
PdfPageBase page = document.Pages.Add();

//Creates a certificate instance from the PFX file with a private key.
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate pdfCert = new PdfCertificate(certificateStream, "password123"); 
//Add a new signature to the PDF page.
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
signature.Bounds = new Rectangle(10, 20, 400, 200);
//Sets the estimated size of the signature.
signature.EstimatedSignatureSize = 20000;

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Security;

//Creating a new PDF Document. 
PdfDocument document = new PdfDocument();
//Adding a new page to the PDF document. 
PdfPageBase page = document.Pages.Add();

//Create a PDF certificate.
PdfCertificate pdfCert = new PdfCertificate(@"PDF.pfx", "password123");
//Add a new signature to the PDF page.
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
signature.Bounds = new Rectangle(10, 20, 400, 200);
//Sets the estimated size of the signature.
signature.EstimatedSignatureSize = 20000;

//Save the PDF document.
document.Save("Output.pdf");
//Close the PDF document.
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
 
Imports System.Drawing
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

'Creating a new PDF Document. 
Dim document As PdfDocument =  New PdfDocument()  
'Adding a new page to the PDF document. 
Dim page As PdfPageBase =  document.Pages.Add() 
 
'Create a PDF certificate.
Dim pdfCert As PdfCertificate =  New PdfCertificate("PDF.pfx","password123") 
'Add a new signature to the PDF page.
Dim signature As PdfSignature =  New PdfSignature(document,page,pdfCert,"Signature") 
signature.Bounds = New Rectangle(10, 20, 400, 200)
'Sets the estimated size of the signature.
signature.EstimatedSignatureSize = 20000
 
'Save the PDF document.
document.Save("Output.pdf")
'Close the PDF document.
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Adding-the-estimated-size-of-the-signature/).

## Externally sign a PDF document

You can sign a PDF document with an external digital signature created from various sources, such as an HSM, USB token, smart card, or other cloud services such as DigitalSign. The following approaches are available for externally signing PDF documents.

* [ComputeHash](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_ComputeHash) event 
* [IPdfExternalSigner](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.IPdfExternalSigner.html) interface

### Externally sign the PDF document using ComputeHash event 

The following code example shows how to sign the PDF document from an external signature using [ComputeHash](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_ComputeHash) event.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Externally-sign-a-PDF-document/.NET/Externally-sign-a-PDF-document/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography;
using System.Security.Cryptography.Pkcs;
using System.Security.Cryptography.X509Certificates;

//Load the PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

//Creates a digital signature
PdfSignature signature = new PdfSignature(document, document.Pages[0], null, "DigitalSignature");
signature.ComputeHash += Signature_ComputeHash;

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

private static void Signature_ComputeHash(object sender, PdfSignatureEventArgs ars)
{
    //Get the document bytes
    byte[] documentBytes = ars.Data;
    SignedCms signedCms = new SignedCms(new ContentInfo(documentBytes), detached: true);

    //Compute the signature using the specified digital ID file and the password
    FileStream certificateStream = new FileStream("DigitalSignatureTest.pfx", FileMode.Open, FileAccess.Read);
    X509Certificate2 certificate = new X509Certificate2(certificateStream, "DigitalPass123");
    var cmsSigner = new CmsSigner(certificate);

    //Set the digest algorithm SHA256
    cmsSigner.DigestAlgorithm = new Oid("2.16.840.1.101.3.4.2.1");
    signedCms.ComputeSignature(cmsSigner);

    //Embed the encoded digital signature to the PDF document
    ars.SignedData = signedCms.Encode();
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography;
using System.Security.Cryptography.Pkcs;
using System.Security.Cryptography.X509Certificates;
 
//Load existing PDF document
PdfLoadedDocument document = new PdfLoadedDocument("PDF_Succinctly.pdf");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, document.Pages[0], null, "DigitalSignature");
signature.ComputeHash += Signature_ComputeHash;

//Save the PDF document
document.Save("ExternalSignature.pdf");
//Close the document
document.Close(true);

void Signature_ComputeHash(object sender, PdfSignatureEventArgs arguments)
{
    //Get the document bytes
    byte[] documentBytes = arguments.Data;
    SignedCms signedCms = new SignedCms(new ContentInfo(documentBytes), detached: true);

    //Compute the signature using the specified digital ID file and the password
    X509Certificate2 certificate = new X509Certificate2("DigitalSignatureTest.pfx", "DigitalPass123");
    var cmsSigner = new CmsSigner(certificate);
    
    //Set the digest algorithm SHA256
    cmsSigner.DigestAlgorithm = new Oid("2.16.840.1.101.3.4.2.1");
    signedCms.ComputeSignature(cmsSigner);

    //Embed the encoded digital signature to the PDF document
    arguments.SignedData = signedCms.Encode();
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
 
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography
Imports System.Security.Cryptography.Pkcs
Imports System.Security.Cryptography.X509Certificates

'Load existing PDF document
Dim document As PdfLoadedDocument = New PdfLoadedDocument("PDF_Succinctly.pdf")
'Creates a digital signature
Dim signature As PdfSignature = New PdfSignature(document, document.Pages(0), Nothing, "DigitalSignature")
AddHandler signature.ComputeHash, AddressOf Signature_ComputeHash

'Save the PDF document
document.Save("ExternalSignature.pdf")
'Close the document
document.Close(True)

Private Sub Signature_ComputeHash(ByVal sender As Object, ByVal arguments As PdfSignatureEventArgs)
    'Get the document bytes
    Dim documentBytes As Byte() = arguments.Data
    Dim signedCms As SignedCms = New SignedCms(New ContentInfo(documentBytes), detached:=True)

    'Compute the signature using the specified digital ID file and the password
    Dim certificate As X509Certificate2 = New X509Certificate2("DigitalSignatureTest.pfx", "DigitalPass123")
    Dim cmsSigner = New CmsSigner(certificate)

    'Set the digest algorithm SHA256
    cmsSigner.DigestAlgorithm = New Oid("2.16.840.1.101.3.4.2.1")
    signedCms.ComputeSignature(cmsSigner)

    'Embed the encoded digital signature to the PDF document
    arguments.SignedData = signedCms.Encode()
End Sub

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Externally-sign-a-PDF-document/).

### Externally sign the PDF document using IPdfExternalSigner

The following code example shows how to sign the PDF document from external signature using [IPdfExternalSigner](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.IPdfExternalSigner.html).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Externally-sign-the-PDF-document-using-IPdfExternalSigner/.NET/Externally-sign-the-PDF-document/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Drawing;
using System.Security.Cryptography.X509Certificates;
using System.Security.Cryptography;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");
//Sets the signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Create an external signer.
IPdfExternalSigner externalSignature = new ExternalSigner("SHA256");

//Add public certificates.
List<X509Certificate2> certificates = new List<X509Certificate2>();
certificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));
signature.AddExternalSigner(externalSignature, certificates, null);

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

//Create the external signer class and sign the document hash.
class ExternalSigner : IPdfExternalSigner
{
    private string _hashAlgorithm;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public ExternalSigner(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }
    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        timeStampResponse = null;
        FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
        X509Certificate2 digitalID = new X509Certificate2(new X509Certificate2(certificateStream, "password123"));
        if (digitalID.PrivateKey is System.Security.Cryptography.RSACryptoServiceProvider)
        {
            System.Security.Cryptography.RSACryptoServiceProvider rsa = (System.Security.Cryptography.RSACryptoServiceProvider)digitalID.PrivateKey;
            return rsa.SignData(message, HashAlgorithm);
        }
        else if (digitalID.PrivateKey is RSACng)
        {
            RSACng rsa = (RSACng)digitalID.PrivateKey;
            return rsa.SignData(message, System.Security.Cryptography.HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);
        }
        else if (digitalID.PrivateKey is System.Security.Cryptography.RSAOpenSsl)
        {       
            System.Security.Cryptography.RSAOpenSsl rsa = (System.Security.Cryptography.RSAOpenSsl)digitalID.PrivateKey;
            return rsa.SignData(message, System.Security.Cryptography.HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);
        }
        return null;
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Drawing;
using System.Security.Cryptography.X509Certificates;
using System.Security.Cryptography;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");
//Sets the signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Create an external signer.
IPdfExternalSigner externalSignature = new ExternalSigner("SHA256");

//Add public certificates.
List<X509Certificate2> certificates = new List<X509Certificate2>();
certificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));
signature.AddExternalSigner(externalSignature, certificates, null);

//Saves the document.
loadedDocument.Save("Output.pdf");
//Closes the document.
loadedDocument.Close(true);

//Create the external signer class and sign the document hash.
class ExternalSigner : IPdfExternalSigner
{
    private string _hashAlgorithm;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public ExternalSigner(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }
    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        timeStampResponse = null;

        X509Certificate2 digitalID = new X509Certificate2(new X509Certificate2(Path.GetFullPath("PDF.pfx"), "password123"));
        if (digitalID.PrivateKey is System.Security.Cryptography.RSACryptoServiceProvider)
        {
            System.Security.Cryptography.RSACryptoServiceProvider rsa = (System.Security.Cryptography.RSACryptoServiceProvider)digitalID.PrivateKey;
            return rsa.SignData(message, HashAlgorithm);
        }
        else if (digitalID.PrivateKey is RSACng)
        {
            RSACng rsa = (RSACng)digitalID.PrivateKey;
            return rsa.SignData(message, System.Security.Cryptography.HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);
        }
        return null;
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography
Imports System.Drawing
Imports System.Security.Cryptography.X509Certificates

'Load an existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")

'Creates a digital signature. 
Dim signature As PdfSignature = New PdfSignature(loadedDocument, loadedDocument.Pages(0), Nothing, "Signature")
'Sets the signature information.
signature.Bounds = New RectangleF(New PointF(0, 0), New SizeF(100, 30))
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256

'Create an external signer.
Dim externalSignature As IPdfExternalSigner = New ExternalSigner("SHA256")
Dim certificates As List(Of X509Certificate2) = New List(Of X509Certificate2)()
certificates.Add(New X509Certificate2(Convert.FromBase64String(PublicCert)))
signature.AddExternalSigner(externalSignature, certificates, Nothing)

'Saves the document.
loadedDocument.Save("Output.pdf")
'Closes the document.
loadedDocument.Close(True)

Class ExternalSigner
    Implements IPdfExternalSigner

    Private _hashAlgorithm As String

    Public ReadOnly Property HashAlgorithm As String Implements IPdfExternalSigner.HashAlgorithm
        Get
            Return _hashAlgorithm
        End Get
    End Property

    Public Sub New(ByVal hashAlgorithm As String)
        _hashAlgorithm = hashAlgorithm
    End Sub

    Public Function Sign(message() As Byte, ByRef timeStampResponse() As Byte) As Byte() Implements IPdfExternalSigner.Sign
        timeStampResponse = Nothing
        Dim digitalID As X509Certificate2 = New X509Certificate2(New X509Certificate2("PDF.pfx", "password123"))

        If TypeOf digitalID.PrivateKey Is System.Security.Cryptography.RSACryptoServiceProvider Then
            Dim rsa As System.Security.Cryptography.RSACryptoServiceProvider = CType(digitalID.PrivateKey, System.Security.Cryptography.RSACryptoServiceProvider)
            Return rsa.SignData(message, HashAlgorithm)
        ElseIf TypeOf digitalID.PrivateKey Is RSACng Then
            Dim rsa As RSACng = CType(digitalID.PrivateKey, RSACng)
            Return rsa.SignData(message, System.Security.Cryptography.HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1)
        End If

        Return Nothing
    End Function
End Class

{% endhighlight %}

{% endtabs %}

N> When implementing `IPdfExternalSigner`, ensure that the hashing and signing algorithm used in the `Sign` method matches the `DigestAlgorithm` specified in `PdfSignature.Settings`; otherwise, the generated signature may be invalid or fail validation.

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Externally-sign-the-PDF-document-using-IPdfExternalSigner/).

### Externally sign the PDF document using ECDSA with IEEE P1363 format

An ECDSA signature consists of two values, `r` and `s`, and can be represented in two formats:

* **IEEE P1363 fixed-field concatenation** (`r || s`): the two values are padded to a fixed length and concatenated. This format is commonly returned by an HSM, USB token, smart card, cloud key service, and by the .NET [DSASignatureFormat.IeeeP1363FixedFieldConcatenation](https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.dsasignatureformat) option.
* **DER** (`SEQUENCE { INTEGER r, INTEGER s }`): the two values are wrapped in an ASN.1 structure.

PDF signatures are based on the CMS and CAdES standards, which require the ECDSA signature value to be DER-encoded. Essential® PDF embeds the value returned by [IPdfExternalSigner](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.IPdfExternalSigner.html) as it is, so when your signing device returns the signature in the IEEE P1363 format, you must convert it to the DER format in the `Sign` method before returning it. Otherwise, PDF readers such as Adobe Acrobat report the signature as invalid. The conversion changes only how `r` and `s` are packaged. The signature value is not altered.

The following table shows the IEEE P1363 signature length returned by the signing device for each curve.

<table>
<thead>
<tr>
<th>Curve</th>
<th>Digest algorithm</th>
<th>IEEE P1363 signature length</th>
</tr>
</thead>
<tbody>
<tr>
<td>NIST P-256</td>
<td>SHA256</td>
<td>64 bytes</td>
</tr>
<tr>
<td>NIST P-384</td>
<td>SHA384</td>
<td>96 bytes</td>
</tr>
<tr>
<td>NIST P-521</td>
<td>SHA512</td>
<td>132 bytes</td>
</tr>
</tbody>
</table>

The following code example shows how to sign the PDF document with an ECDSA key using [IPdfExternalSigner](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.IPdfExternalSigner.html), where the signature returned in the IEEE P1363 format is converted to the DER format by using the `ECDSAUtil` class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Drawing;
using System.Security.Cryptography.X509Certificates;
using System.Security.Cryptography;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");
//Sets the signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Create an external signer.
IPdfExternalSigner externalSignature = new ExternalSigner("SHA256");

//Add public certificates.
List<X509Certificate2> certificates = new List<X509Certificate2>();
certificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));
signature.AddExternalSigner(externalSignature, certificates, null);

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

//Create the external signer class and sign the document hash.
class ExternalSigner : IPdfExternalSigner
{
    private string _hashAlgorithm;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public ExternalSigner(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }
    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        timeStampResponse = null;
        X509Certificate2 digitalID = new X509Certificate2(File.ReadAllBytes("ECDSA.pfx"), "password123");
        //Gets the ECDSA private key.
        using (ECDsa ecdsa = digitalID.GetECDsaPrivateKey())
        {
            if (ecdsa != null)
            {
                //Signs the data and gets the signature in IEEE P1363 (r || s) format.
                //Replace this call with your HSM, token or cloud service call if applicable.
                byte[] p1363Signature = ecdsa.SignData(message, HashAlgorithmName.SHA256, DSASignatureFormat.IeeeP1363FixedFieldConcatenation);
                //Converts the IEEE P1363 signature to the DER format required by the PDF signature.
                return EcdsaUtil.ToDer(p1363Signature);
            }
        }
        return null;
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Drawing;
using System.Security.Cryptography.X509Certificates;
using System.Security.Cryptography;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");
//Sets the signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Create an external signer.
IPdfExternalSigner externalSignature = new ExternalSigner("SHA256");

//Add public certificates.
List<X509Certificate2> certificates = new List<X509Certificate2>();
certificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));
signature.AddExternalSigner(externalSignature, certificates, null);

//Saves the document.
loadedDocument.Save("Output.pdf");
//Closes the document.
loadedDocument.Close(true);

//Create the external signer class and sign the document hash.
class ExternalSigner : IPdfExternalSigner
{
    private string _hashAlgorithm;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public ExternalSigner(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }
    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        timeStampResponse = null;

        X509Certificate2 digitalID = new X509Certificate2(Path.GetFullPath("ECDSA.pfx"), "password123");
        //Gets the ECDSA private key.
        using (ECDsa ecdsa = digitalID.GetECDsaPrivateKey())
        {
            if (ecdsa != null)
            {
                //Signs the data. The default output format of ECDsa is IEEE P1363 (r || s).
                //Replace this call with your HSM, token or cloud service call if applicable.
                byte[] p1363Signature = ecdsa.SignData(message, HashAlgorithmName.SHA256);
                //Converts the IEEE P1363 signature to the DER format required by the PDF signature.
                return EcdsaUtil.ToDer(p1363Signature);
            }
        }
        return null;
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography
Imports System.Drawing
Imports System.Security.Cryptography.X509Certificates

'Load an existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")

'Creates a digital signature.
Dim signature As PdfSignature = New PdfSignature(loadedDocument, loadedDocument.Pages(0), Nothing, "Signature")
'Sets the signature information.
signature.Bounds = New RectangleF(New PointF(0, 0), New SizeF(100, 30))
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256

'Create an external signer.
Dim externalSignature As IPdfExternalSigner = New ExternalSigner("SHA256")
Dim certificates As List(Of X509Certificate2) = New List(Of X509Certificate2)()
certificates.Add(New X509Certificate2(Convert.FromBase64String(PublicCert)))
signature.AddExternalSigner(externalSignature, certificates, Nothing)

'Saves the document.
loadedDocument.Save("Output.pdf")
'Closes the document.
loadedDocument.Close(True)

Class ExternalSigner
    Implements IPdfExternalSigner

    Private _hashAlgorithm As String

    Public ReadOnly Property HashAlgorithm As String Implements IPdfExternalSigner.HashAlgorithm
        Get
            Return _hashAlgorithm
        End Get
    End Property

    Public Sub New(ByVal hashAlgorithm As String)
        _hashAlgorithm = hashAlgorithm
    End Sub

    Public Function Sign(message() As Byte, ByRef timeStampResponse() As Byte) As Byte() Implements IPdfExternalSigner.Sign
        timeStampResponse = Nothing
        Dim digitalID As X509Certificate2 = New X509Certificate2("ECDSA.pfx", "password123")

        'Gets the ECDSA private key.
        Using ecdsa As ECDsa = digitalID.GetECDsaPrivateKey()
            If ecdsa IsNot Nothing Then
                'Signs the data. The default output format of ECDsa is IEEE P1363 (r || s).
                'Replace this call with your HSM, token or cloud service call if applicable.
                Dim p1363Signature As Byte() = ecdsa.SignData(message, HashAlgorithmName.SHA256)
                'Converts the IEEE P1363 signature to the DER format required by the PDF signature.
                Return EcdsaUtil.ToDer(p1363Signature)
            End If
        End Using

        Return Nothing
    End Function
End Class

{% endhighlight %}

{% endtabs %}

The following code example shows the `ECDSAUtil` class that converts the IEEE P1363 signature to the DER format.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Formats.Asn1;
using System.Numerics;

public static class EcdsaUtil
{
    //Converts an IEEE P1363 (r || s) signature to a DER encoded ECDSA signature.
    public static byte[] ToDer(byte[] raw)
    {
        if (raw == null || raw.Length == 0 || raw.Length % 2 != 0)
            throw new ArgumentException("Invalid IEEE P1363 signature length.");

        //Splits the signature into r and s values.
        int n = raw.Length / 2;
        BigInteger r = new BigInteger(raw.AsSpan(0, n), isUnsigned: true, isBigEndian: true);
        BigInteger s = new BigInteger(raw.AsSpan(n), isUnsigned: true, isBigEndian: true);

        //Writes SEQUENCE { INTEGER r, INTEGER s } in the DER format.
        AsnWriter writer = new AsnWriter(AsnEncodingRules.DER);
        using (writer.PushSequence())
        {
            writer.WriteInteger(r);
            writer.WriteInteger(s);
        }
        return writer.Encode();
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.IO;

public static class EcdsaUtil
{
    //Converts an IEEE P1363 (r || s) signature to a DER encoded ECDSA signature.
    public static byte[] ToDer(byte[] raw)
    {
        if (raw == null || raw.Length == 0 || raw.Length % 2 != 0)
            throw new ArgumentException("Invalid IEEE P1363 signature length.");

        //Splits the signature into r and s values.
        int n = raw.Length / 2;
        byte[] r = EncodeInteger(raw, 0, n);
        byte[] s = EncodeInteger(raw, n, n);

        //Writes SEQUENCE { INTEGER r, INTEGER s } in the DER format.
        using (MemoryStream ms = new MemoryStream())
        {
            ms.WriteByte(0x30);
            WriteLength(ms, r.Length + s.Length);
            ms.Write(r, 0, r.Length);
            ms.Write(s, 0, s.Length);
            return ms.ToArray();
        }
    }

    private static byte[] EncodeInteger(byte[] source, int offset, int count)
    {
        //Removes the leading zeros and keeps at least one byte.
        int start = offset;
        int end = offset + count;
        while (start < end - 1 && source[start] == 0)
            start++;

        int length = end - start;
        //Adds a zero byte if the high bit is set, to keep the value positive.
        bool pad = (source[start] & 0x80) != 0;

        using (MemoryStream ms = new MemoryStream())
        {
            ms.WriteByte(0x02);
            WriteLength(ms, length + (pad ? 1 : 0));
            if (pad)
                ms.WriteByte(0x00);
            ms.Write(source, start, length);
            return ms.ToArray();
        }
    }

    private static void WriteLength(Stream stream, int length)
    {
        if (length < 0x80)
        {
            stream.WriteByte((byte)length);
        }
        else if (length <= 0xFF)
        {
            stream.WriteByte(0x81);
            stream.WriteByte((byte)length);
        }
        else
        {
            stream.WriteByte(0x82);
            stream.WriteByte((byte)(length >> 8));
            stream.WriteByte((byte)(length & 0xFF));
        }
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.IO

Public Class EcdsaUtil
    'Converts an IEEE P1363 (r || s) signature to a DER encoded ECDSA signature.
    Public Shared Function ToDer(raw As Byte()) As Byte()
        If raw Is Nothing OrElse raw.Length = 0 OrElse raw.Length Mod 2 <> 0 Then
            Throw New ArgumentException("Invalid IEEE P1363 signature length.")
        End If

        'Splits the signature into r and s values.
        Dim n As Integer = raw.Length \ 2
        Dim r As Byte() = EncodeInteger(raw, 0, n)
        Dim s As Byte() = EncodeInteger(raw, n, n)

        'Writes SEQUENCE { INTEGER r, INTEGER s } in the DER format.
        Using ms As New MemoryStream()
            ms.WriteByte(&H30)
            WriteLength(ms, r.Length + s.Length)
            ms.Write(r, 0, r.Length)
            ms.Write(s, 0, s.Length)
            Return ms.ToArray()
        End Using
    End Function

    Private Shared Function EncodeInteger(source As Byte(), offset As Integer, count As Integer) As Byte()
        'Removes the leading zeros and keeps at least one byte.
        Dim start As Integer = offset
        Dim [end] As Integer = offset + count
        While start < [end] - 1 AndAlso source(start) = 0
            start += 1
        End While

        Dim length As Integer = [end] - start
        'Adds a zero byte if the high bit is set, to keep the value positive.
        Dim pad As Boolean = (source(start) And &H80) <> 0

        Using ms As New MemoryStream()
            ms.WriteByte(&H2)
            WriteLength(ms, length + If(pad, 1, 0))
            If pad Then
                ms.WriteByte(&H0)
            End If
            ms.Write(source, start, length)
            Return ms.ToArray()
        End Using
    End Function

    Private Shared Sub WriteLength(stream As Stream, length As Integer)
        If length < &H80 Then
            stream.WriteByte(CByte(length))
        ElseIf length <= &HFF Then
            stream.WriteByte(&H81)
            stream.WriteByte(CByte(length))
        Else
            stream.WriteByte(&H82)
            stream.WriteByte(CByte(length >> 8))
            stream.WriteByte(CByte(length And &HFF))
        End If
    End Sub
End Class

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/ExternallySignPdfEcdsa/.NET).

## Adding timestamps to a PDF document using external signing

This section explains how to add a timestamp to a PDF document during the external signing process. The following solution generates a timestamp response from a timestamp server URI using the [BouncyCastle](https://www.nuget.org/packages/Portable.BouncyCastle) library. The accepted timestamp token follows the RFC3161 standard.

N> This example uses the open-source [BouncyCastle](https://www.nuget.org/packages/Portable.BouncyCastle) library. Ensure you review its licensing before including it in your production environment. Alternatively, you can directly use the timestamp token provided by your service provider.

The following example illustrates the process of adding timestamps to a PDF document during the external signing process.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Drawing;
using System.Security.Cryptography.X509Certificates;
using System.Security.Cryptography;
using Org.BouncyCastle.Tsp;
using System.Net.Http;
using System.Text;
using Org.BouncyCastle.Math;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

// Create a digital signature for the first page of the document.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");

// Set the signature bounds and cryptographic settings.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

// Create an external signer using the SHA256 hash algorithm.
IPdfExternalSigner externalSignature = new ExternalSigner("SHA256");

// Add the public certificates for the external signer.
List<X509Certificate2> certificates = new List<X509Certificate2>();
certificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));
signature.AddExternalSigner(externalSignature, certificates, null);

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Drawing;
using System.Security.Cryptography.X509Certificates;
using System.Security.Cryptography;
using Org.BouncyCastle.Tsp;
using System.Net;
using System.Text;
using Org.BouncyCastle.Math;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");
//Sets the signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Create an external signer.
IPdfExternalSigner externalSignature = new ExternalSigner("SHA256");

//Add public certificates.
List<X509Certificate2> certificates = new List<X509Certificate2>();
certificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));
signature.AddExternalSigner(externalSignature, certificates, null);

//Saves the document.
loadedDocument.Save("Output.pdf");
//Closes the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports Syncfusion.Drawing
Imports System.Security.Cryptography.X509Certificates
Imports System.Security.Cryptography
Imports Org.BouncyCastle.Tsp
Imports System.Net
Imports System.Text
Imports Org.BouncyCastle.Math

'Load an existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")

'Creates a digital signature. 
Dim signature As PdfSignature = New PdfSignature(loadedDocument, loadedDocument.Pages(0), Nothing, "Signature")
'Sets the signature information.
signature.Bounds = New RectangleF(New PointF(0, 0), New SizeF(100, 30))
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256

'Create an external signer.
Dim externalSignature As IPdfExternalSigner = New ExternalSigner("SHA256")
Dim certificates As List(Of X509Certificate2) = New List(Of X509Certificate2)()
certificates.Add(New X509Certificate2(Convert.FromBase64String(PublicCert)))
signature.AddExternalSigner(externalSignature, certificates, Nothing)

'Saves the document.
loadedDocument.Save("Output.pdf")
'Closes the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

To sign the document using the **X509Certificate2** API and generate an RFC3161-compliant timestamp token with the BouncyCastle library, add the following code:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

// External signer class that implements IPdfExternalSigner for signing the document hash.
class ExternalSigner : IPdfExternalSigner
{
  private string _hashAlgorithm;

  // Gets the hash algorithm used for signing.
  public string HashAlgorithm
  {
    get { return _hashAlgorithm; }
  }

  // Constructor that sets the hash algorithm for the signer.
  public ExternalSigner(string hashAlgorithm)
  {
    _hashAlgorithm = hashAlgorithm;
  }

  // Sign the document hash and return the timestamp response.
  public byte[] Sign(byte[] message, out byte[] timeStampResponse)
  {
    byte[] signedBytes = null;
    X509Certificate2 digitalID = new X509Certificate2(new X509Certificate2(Path.GetFullPath(@"Data/PDF.pfx"), "password123"));

    // Use the appropriate signing algorithm based on the private key type.
    if (digitalID.PrivateKey is System.Security.Cryptography.RSACryptoServiceProvider)
    {
        System.Security.Cryptography.RSACryptoServiceProvider rsa = (System.Security.Cryptography.RSACryptoServiceProvider)digitalID.PrivateKey;
        signedBytes = rsa.SignData(message, HashAlgorithm);
    }
    else if (digitalID.PrivateKey is RSACng)
    {
        RSACng rsa = (RSACng)digitalID.PrivateKey;
        signedBytes = rsa.SignData(message, System.Security.Cryptography.HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);
    }

    // Generate an RFC3161 timestamp token for the signed data.
    timeStampResponse = GetRFC3161TimeStampToken(signedBytes);
    return signedBytes;
  }

  // Generate the RFC3161 timestamp token using the provided signed data.
  public byte[] GetRFC3161TimeStampToken(byte[] bytes)
  {
    SHA256 sha256 = SHA256.Create();
    byte[] hash = sha256.ComputeHash(bytes);

    // Create a timestamp request using the SHA256 hash.
    TimeStampRequestGenerator reqGen = new TimeStampRequestGenerator();
    reqGen.SetCertReq(true);
    TimeStampRequest tsReq = reqGen.Generate(TspAlgorithms.Sha256, hash, BigInteger.ValueOf(100));
    byte[] tsData = tsReq.GetEncoded();

    // Send the timestamp request to the server.
    using (HttpClient client = new HttpClient())
    {
        client.DefaultRequestHeaders.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Basic", Convert.ToBase64String(Encoding.ASCII.GetBytes("9024:yourPass")));
        ByteArrayContent content = new ByteArrayContent(tsData);
        content.Headers.ContentType = new System.Net.Http.Headers.MediaTypeHeaderValue("application/timestamp-query");

        // Update your timestamp URI here.
        HttpResponseMessage response = client.PostAsync("https://rfc3161.ai.moda", content).GetAwaiter().GetResult();
        if (response.IsSuccessStatusCode)
        {
            // Get the timestamp response from the server.
            byte[] responseBytes = response.Content.ReadAsByteArrayAsync().GetAwaiter().GetResult();
            TimeStampResponse tsRes = new TimeStampResponse(responseBytes);
            return tsRes.TimeStampToken.GetEncoded();
        }
    }

    return null;
  }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

// External signer class that implements IPdfExternalSigner for signing the document hash.
class ExternalSigner : IPdfExternalSigner
{
  private string _hashAlgorithm;

  // Gets the hash algorithm used for signing.
  public string HashAlgorithm
  {
    get { return _hashAlgorithm; }
  }

  // Constructor that sets the hash algorithm for the signer.
  public ExternalSigner(string hashAlgorithm)
  {
    _hashAlgorithm = hashAlgorithm;
  }

  // Sign the document hash and return the timestamp response.
  public byte[] Sign(byte[] message, out byte[] timeStampResponse)
  {
    byte[] signedBytes = null;
    X509Certificate2 digitalID = new X509Certificate2(new X509Certificate2(Path.GetFullPath(@"Data/PDF.pfx"), "password123"));

    // Use the appropriate signing algorithm based on the private key type.
    if (digitalID.PrivateKey is System.Security.Cryptography.RSACryptoServiceProvider)
    {
        System.Security.Cryptography.RSACryptoServiceProvider rsa = (System.Security.Cryptography.RSACryptoServiceProvider)digitalID.PrivateKey;
        signedBytes = rsa.SignData(message, HashAlgorithm);
    }
    else if (digitalID.PrivateKey is RSACng)
    {
        RSACng rsa = (RSACng)digitalID.PrivateKey;
        signedBytes = rsa.SignData(message, System.Security.Cryptography.HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);
    }

    // Generate an RFC3161 timestamp token for the signed data.
    timeStampResponse = GetRFC3161TimeStampToken(signedBytes);
    return signedBytes;
  }

  // Generate the RFC3161 timestamp token using the provided signed data.
  public byte[] GetRFC3161TimeStampToken(byte[] bytes)
  {
    SHA256 sha256 = SHA256.Create();
    byte[] hash = sha256.ComputeHash(bytes);

    // Create a timestamp request using the SHA256 hash.
    TimeStampRequestGenerator reqGen = new TimeStampRequestGenerator();
    reqGen.SetCertReq(true);
    TimeStampRequest tsReq = reqGen.Generate(TspAlgorithms.Sha256, hash, BigInteger.ValueOf(100));
    byte[] tsData = tsReq.GetEncoded();

    // Send the timestamp request to the server.
    HttpWebRequest req = (HttpWebRequest)WebRequest.Create("https://rfc3161.ai.moda"); // Update your timestamp URI here
    req.Method = "POST";
    req.ContentType = "application/timestamp-query";
    req.Headers.Add("Authorization", "Basic " + Convert.ToBase64String(Encoding.ASCII.GetBytes("9024:yourPass")));
    req.ContentLength = tsData.Length;

    // Write the request data to the stream.
    Stream reqStream = req.GetRequestStream();
    reqStream.Write(tsData, 0, tsData.Length);
    reqStream.Close();

    // Get the timestamp response from the server.
    HttpWebResponse res = (HttpWebResponse)req.GetResponse();
    if (res != null)
    {
        Stream resStream = new BufferedStream(res.GetResponseStream());
        TimeStampResponse tsRes = new TimeStampResponse(resStream);
        return tsRes.TimeStampToken.GetEncoded();
    }

    return null;
  }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

' External signer class that implements IPdfExternalSigner for signing the document hash.
Public Class ExternalSigner
    Implements IPdfExternalSigner

    Private _hashAlgorithm As String

    ' Gets the hash algorithm used for signing.
    Public ReadOnly Property HashAlgorithm() As String Implements IPdfExternalSigner.HashAlgorithm
        Get
            Return _hashAlgorithm
        End Get
    End Property

    ' Constructor that sets the hash algorithm for the signer.
    Public Sub New(hashAlgorithm As String)
        _hashAlgorithm = hashAlgorithm
    End Sub

    ' Sign the document hash and return the timestamp response.
    Public Function Sign(message As Byte(), ByRef timeStampResponse As Byte()) As Byte() Implements IPdfExternalSigner.Sign
        Dim signedBytes As Byte() = Nothing

        ' Load the digital ID (certificate) from the file system.
        Dim digitalID As New X509Certificate2(Path.GetFullPath("Data/PDF.pfx"), "password123")

        ' Use the appropriate signing algorithm based on the private key type.
        If TypeOf digitalID.PrivateKey Is RSACryptoServiceProvider Then
            ' Use RSACryptoServiceProvider to sign the data.
            Dim rsa As RSACryptoServiceProvider = CType(digitalID.PrivateKey, RSACryptoServiceProvider)
            signedBytes = rsa.SignData(message, HashAlgorithm)
        ElseIf TypeOf digitalID.PrivateKey Is RSACng Then
            ' Use RSACng to sign the data with SHA256 and PKCS1 padding.
            Dim rsa As RSACng = CType(digitalID.PrivateKey, RSACng)
            signedBytes = rsa.SignData(message, HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1)
        End If

        ' Generate an RFC3161 timestamp token for the signed data.
        timeStampResponse = GetRFC3161TimeStampToken(signedBytes)

        ' Return the signed bytes.
        Return signedBytes
    End Function

    ' Generate the RFC3161 timestamp token using the provided signed data.
    Public Function GetRFC3161TimeStampToken(bytes As Byte()) As Byte()
        ' Create a SHA256 hash of the provided signed data.
        Dim sha256 As SHA256 = SHA256.Create()
        Dim hash As Byte() = sha256.ComputeHash(bytes)

        ' Create a timestamp request using the SHA256 hash.
        Dim reqGen As New TimeStampRequestGenerator()
        reqGen.SetCertReq(True)
        Dim tsReq As TimeStampRequest = reqGen.Generate(TspAlgorithms.Sha256, hash, BigInteger.ValueOf(100))
        Dim tsData As Byte() = tsReq.GetEncoded()

        ' Send the timestamp request to the server.
        Dim req As HttpWebRequest = CType(WebRequest.Create("https://rfc3161.ai.moda"), HttpWebRequest) ' Update your timestamp URI here
        req.Method = "POST"
        req.ContentType = "application/timestamp-query"
        req.Headers.Add("Authorization", "Basic " & Convert.ToBase64String(Encoding.ASCII.GetBytes("9024:yourPass")))
        req.ContentLength = tsData.Length

        ' Write the request data to the request stream.
        Using reqStream As Stream = req.GetRequestStream()
            reqStream.Write(tsData, 0, tsData.Length)
        End Using

        ' Get the response from the timestamp server.
        Dim res As HttpWebResponse = CType(req.GetResponse(), HttpWebResponse)

        ' If a response is received, read and return the timestamp token.
        If res IsNot Nothing Then
            Using resStream As Stream = New BufferedStream(res.GetResponseStream())
                Dim tsRes As New TimeStampResponse(resStream)
                Return tsRes.TimeStampToken.GetEncoded()
            End Using
        End If

        ' Return null if no valid response is received.
        Return Nothing
    End Function
End Class

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/TimestampingPDFwithExternalSigning/).

## Deferred signing in a PDF document

The following code sample shows how to perform deferred signing in a PDF document from an external signature using the [IPdfExternalSigner](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.IPdfExternalSigner.html) class and the [AddExternalSigner](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_AddExternalSigner_Syncfusion_Pdf_Security_IPdfExternalSigner_System_Collections_Generic_List_System_Security_Cryptography_X509Certificates_X509Certificate2__System_Byte___) method in the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

Steps for deferred signing: 
1.	Create a PDF document with an empty signature.
2.	Users will sign the document hash using the external services.
3.	Replace the empty signature with a signed hash from the external services using [ReplaceEmptySignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_ReplaceEmptySignature_System_IO_Stream_System_String_System_IO_Stream_System_String_Syncfusion_Pdf_Security_IPdfExternalSigner_System_Collections_Generic_List_System_Security_Cryptography_X509Certificates_X509Certificate2__) method. 

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/refs/heads/master/Digital%20Signature/Deferred-signing-in-PDF-document/.NET/Deferred-signing-in-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");
//Sets the signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Create an external signer.
IPdfExternalSigner externalSignature = new SignEmpty("SHA256");
//Add public certificates.
System.Collections.Generic.List<X509Certificate2> certificates = new System.Collections.Generic.List<X509Certificate2>();
certificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));
signature.AddExternalSigner(externalSignature, certificates, null);

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

void DeferredSign()
{
    //Create an external signer with a signed hash message.
    IPdfExternalSigner externalSigner = new ExternalSigner("SHA256", signedHash);
    //Add public certificates.
    System.Collections.Generic.List<X509Certificate2> publicCertificates = new System.Collections.Generic.List<X509Certificate2>();
    publicCertificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));

    //Create an output file stream.
    MemoryStream outputFileStream = new MemoryStream();
    //Get the stream from the document.
    FileStream inputFileStream = new FileStream("EmptySignature.pdf", FileMode.Open, FileAccess.Read);
    string pdfPassword = string.Empty;
    //Replace an empty signature.
    PdfSignature.ReplaceEmptySignature(inputFileStream, pdfPassword, outputFileStream, signatureName, externalSigner, publicCertificates);
}

/// <summary>
/// Represents to sign an empty signature from the external signer.
/// </summary>
class SignEmpty : IPdfExternalSigner
{
    private string _hashAlgorithm;

    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public SignEmpty(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }

    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        //Send document hash for signing using the external services.
        SignDocumentHash(message);
        //Set a null value to create an empty signed document.
        byte[] signedBytes = null;
        timeStampResponse = null;
        return signedBytes;
    }

    private void SignDocumentHash(byte[] documentHash)
    {
      X509Certificate2 digitalID = new X509Certificate2(new X509Certificate2(Path.GetFullPath("../../../PDF.pfx"), "password123"));
      if (digitalID.PrivateKey is System.Security.Cryptography.RSACryptoServiceProvider)
      {
        System.Security.Cryptography.RSACryptoServiceProvider rsa = (System.Security.Cryptography.RSACryptoServiceProvider)digitalID.PrivateKey;
        Program.SignedHash = rsa.SignData(documentHash, HashAlgorithm);
      }
      else if (digitalID.PrivateKey is RSACng)
      {
        RSACng rsa = (RSACng)digitalID.PrivateKey;
        Program.SignedHash = rsa.SignData(documentHash, System.Security.Cryptography.HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);
      }
    }
}

/// <summary>
/// Represents to replace an empty signature from an external signer.
/// </summary>
class ExternalSigner : IPdfExternalSigner
{
    private string _hashAlgorithm;
    private byte[] _signedHash;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public ExternalSigner(string hashAlgorithm, byte[] hash)
    {
        _hashAlgorithm = hashAlgorithm;
        _signedHash = hash;
    }

    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        //Set the signed hash message to replace an empty signature.
        byte[] signedBytes = _signedHash;
        timeStampResponse = null;
        return signedBytes;
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("PDF_Succinctly.pdf");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");
//Sets the signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Create an external signer.
IPdfExternalSigner externalSignature = new SignEmpty("SHA256");
//Add public certificates.
System.Collections.Generic.List<X509Certificate2> certificates = new System.Collections.Generic.List<X509Certificate2>();
certificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));
signature.AddExternalSigner(externalSignature, certificates, null);

//Saves the document.
loadedDocument.Save("EmptySignature.pdf");
//Closes the document.
loadedDocument.Close(true);

void DeferredSign()
{
    //Create an external signer with a signed hash message.
    IPdfExternalSigner externalSigner = new ExternalSigner("SHA256", signedHash);
    //Add public certificates.
    System.Collections.Generic.List<X509Certificate2> publicCertificates = new System.Collections.Generic.List<X509Certificate2>();
    publicCertificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));

    //Create an output file stream.
    MemoryStream outputFileStream = new MemoryStream();
    //Get the stream from the document.
    FileStream inputFileStream = new FileStream("EmptySignature.pdf", FileMode.Open, FileAccess.Read);
    string pdfPassword = string.Empty;
    //Replace an empty signature.
    PdfSignature.ReplaceEmptySignature(inputFileStream, pdfPassword, outputFileStream, signatureName, externalSigner, publicCertificates);
}

/// <summary>
/// Represents to sign an empty signature from an external signer.
/// </summary>
class SignEmpty : IPdfExternalSigner
{
    private string _hashAlgorithm;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public SignEmpty(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }

    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        //Send the document hash for signing using the external services.
        SignDocumentHash(message);
        //Set a null value to create an empty signed document.
        byte[] signedBytes = null;
        timeStampResponse = null;
        return signedBytes;
    }

    private void SignDocumentHash(byte[] documentHash)
    {
      X509Certificate2 digitalID = new X509Certificate2(new X509Certificate2(Path.GetFullPath("../../../PDF.pfx"), "password123"));
      if (digitalID.PrivateKey is System.Security.Cryptography.RSACryptoServiceProvider)
      {
        System.Security.Cryptography.RSACryptoServiceProvider rsa = (System.Security.Cryptography.RSACryptoServiceProvider)digitalID.PrivateKey;
        Program.SignedHash = rsa.SignData(documentHash, HashAlgorithm);
      }
      else if (digitalID.PrivateKey is RSACng)
      {
        RSACng rsa = (RSACng)digitalID.PrivateKey;
        Program.SignedHash = rsa.SignData(documentHash, System.Security.Cryptography.HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);
      }
    }
}


/// <summary>
/// Represents to replace an empty signature from an external signer.
/// </summary>
class ExternalSigner : IPdfExternalSigner
{
    private string _hashAlgorithm;
    private byte[] _signedHash;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public ExternalSigner(string hashAlgorithm, byte[] hash)
    {
        _hashAlgorithm = hashAlgorithm;
        _signedHash = hash;
    }

    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        //Set the signed hash message to replace an empty signature.
        byte[] signedBytes = _signedHash;
        timeStampResponse = null;
        return signedBytes;
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography

'Load an existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("PDF_Succinctly.pdf")

'Creates a digital signature.
Dim signature As PdfSignature = New PdfSignature(loadedDocument, loadedDocument.Pages(0), Nothing, "Signature")
'Sets the signature information.
signature.Bounds = New RectangleF(New PointF(0, 0), New SizeF(100, 30))
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256

'Create an external signer.
Dim externalSignature As IPdfExternalSigner = New SignEmpty("SHA256")
'Add public certificates.
Dim certificates As System.Collections.Generic.List(Of X509Certificate2) = New System.Collections.Generic.List(Of X509Certificate2)
certificates.Add(New X509Certificate2(Convert.FromBase64String(PublicCert)))
signature.AddExternalSigner(externalSignature, certificates, Nothing)

'Save the document.
loadedDocument.Save("EmptySignature.pdf")
'Close the document.
loadedDocument.Close(True)

Private Sub DeferredSign()
    Dim externalSigner As IPdfExternalSigner = New ExternalSigner("SHA256", signedHash)
    Dim publicCertificates As System.Collections.Generic.List(Of X509Certificate2) = New System.Collections.Generic.List(Of X509Certificate2)()
    publicCertificates.Add(New X509Certificate2(Convert.FromBase64String(PublicCert)))
    Dim outputFileStream As FileStream = New FileStream("DeferredSign.pdf", FileMode.Create, FileAccess.ReadWrite)
    Dim inputFileStream As FileStream = New FileStream("EmptySignature.pdf", FileMode.Open, FileAccess.Read)
    Dim pdfPassword As String = String.Empty
    PdfSignature.ReplaceEmptySignature(inputFileStream, pdfPassword, outputFileStream, "Signature", externalSigner, publicCertificates)
End Sub

''' <summary>
''' Represents to sign an empty signature. 
''' </summary>
Class SignEmpty
    Implements IPdfExternalSigner

    Private _hashAlgorithm As String

    Public ReadOnly Property HashAlgorithm As String Implements IPdfExternalSigner.HashAlgorithm
        Get
            Return Me._hashAlgorithm
        End Get
    End Property

    Public Sub New(ByVal hashAlgorithm As String)
        MyBase.New
        Me._hashAlgorithm = hashAlgorithm
    End Sub

    Private Function IPdfExternalSigner_Sign(message() As Byte, ByRef timeStampResponse() As Byte) As Byte() Implements IPdfExternalSigner.Sign
        'Send document hash for signing using the external services.
        Me.SignDocumentHash(message)
        'Set a null value to create an empty signed document.
        Dim signedBytes() As Byte = Nothing
        timeStampResponse = Nothing
        Return signedBytes
    End Function

    Private Sub SignDocumentHash(ByVal documentHash As Byte())
    Dim digitalID As X509Certificate2 = New X509Certificate2(New X509Certificate2("PDF.pfx", "password123"))

    If TypeOf digitalID.PrivateKey Is System.Security.Cryptography.RSACryptoServiceProvider Then
        Dim rsa As System.Security.Cryptography.RSACryptoServiceProvider = CType(digitalID.PrivateKey, System.Security.Cryptography.RSACryptoServiceProvider)
        SignedHash = rsa.SignData(documentHash, HashAlgorithm)
    ElseIf TypeOf digitalID.PrivateKey Is RSACng Then
        Dim rsa As RSACng = CType(digitalID.PrivateKey, RSACng)
        SignedHash = rsa.SignData(documentHash, System.Security.Cryptography.HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1)
    End If
    End Sub
End Class

''' <summary>
''' Represents to replace the empty signature.
''' </summary>
Class ExternalSigner
    Implements IPdfExternalSigner
    Private _hashAlgorithm As String
    Private _signedHash() As Byte

    Public ReadOnly Property HashAlgorithm As String Implements IPdfExternalSigner.HashAlgorithm
        Get
            Return Me._hashAlgorithm
        End Get
    End Property

    Public Sub New(ByVal hashAlgorithm As String, ByVal hash() As Byte)
        MyBase.New
        Me._hashAlgorithm = hashAlgorithm
        Me._signedHash = hash
    End Sub

    Private Function IPdfExternalSigner_Sign(message() As Byte, ByRef timeStampResponse() As Byte) As Byte() Implements IPdfExternalSigner.Sign
        'Set the signed hash message to replace an empty signature.
        Dim signedBytes() As Byte = Me._signedHash
        timeStampResponse = Nothing
        Return signedBytes
    End Function
End Class

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Deferred-signing-in-PDF-document/).

## Deferred signing without PKCS7 encoding

The following code sample shows deferred signing in a PDF document without PKCS7 encoding from an external signature using the [IPdfExternalSigner](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.IPdfExternalSigner.html) class and the [AddExternalSigner](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_AddExternalSigner_Syncfusion_Pdf_Security_IPdfExternalSigner_System_Collections_Generic_List_System_Security_Cryptography_X509Certificates_X509Certificate2__System_Byte___) method.

Steps for deferred signing: 
1.	Create a PDF document with an empty signature.
2.	Users will sign the document hash using the external services.
3.	Replace the empty signature with a PKCS7 encoded signed hash from the external services using [ReplaceEmptySignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_ReplaceEmptySignature_System_IO_Stream_System_String_System_IO_Stream_System_String_Syncfusion_Pdf_Security_IPdfExternalSigner_System_Collections_Generic_List_System_Security_Cryptography_X509Certificates_X509Certificate2__System_Boolean_s) method. 

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("PDF_Succinctly.pdf");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");
//Sets the signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Create an external signer.
IPdfExternalSigner externalSignature = new SignEmpty("SHA256");
//Add public certificates.
System.Collections.Generic.List<X509Certificate2> certificates = new System.Collections.Generic.List<X509Certificate2>();
signature.AddExternalSigner(externalSignature, certificates, null);

//Save a document.
loadedDocument.Save("EmptySignature.pdf");
//Close a document.
loadedDocument.Close(true);

//Create an external signer with a signed hash message.
IPdfExternalSigner externalSigner = new ExternalSigner("SHA256");
//Add public certificates.
System.Collections.Generic.List<X509Certificate2> publicCertificates = new System.Collections.Generic.List<X509Certificate2>();
publicCertificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));

//Create an output file stream.
MemoryStream outputFileStream = new MemoryStream();
//Get the stream from a document.
FileStream inputFileStream = new FileStream("EmptySignature.pdf", FileMode.Open, FileAccess.Read);
string pdfPassword = string.Empty;
//Deferred signing without PKCS7 encoding.
PdfSignature.ReplaceEmptySignature(inputFileStream, pdfPassword, outputFileStream, signatureName, externalSigner, publicCertificates, false);

/// <summary>
/// Represents to create an empty signature.
/// </summary>
class SignEmpty : IPdfExternalSigner
{
    private string _hashAlgorithm;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public SignEmpty(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }

    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        //Set a null value to create an empty signed document.
        byte[] signedBytes = null;
        timeStampResponse = null;
        return signedBytes;
    }
}

/// <summary>
/// Represents to replace an empty signature from an external signer.
/// </summary>
class ExternalSigner : IPdfExternalSigner
{
    private string _hashAlgorithm;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public ExternalSigner(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }

    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        //Set the signed encoded PKCS7 hash message to replace an empty signature.
        byte[] signedBytes = EncodedPKCS7Hash;
        timeStampResponse = null;
        return signedBytes;
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("PDF_Succinctly.pdf");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], null, "Signature");
//Sets the signature information.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 30));
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Create an external signer.
IPdfExternalSigner externalSignature = new SignEmpty("SHA256");
//Add public certificates.
System.Collections.Generic.List<X509Certificate2> certificates = new System.Collections.Generic.List<X509Certificate2>();
signature.AddExternalSigner(externalSignature, certificates, null);

//Save a document.
loadedDocument.Save("EmptySignature.pdf");
//Close a document.
loadedDocument.Close(true);

//Create an external signer with a signed hash message.
IPdfExternalSigner externalSigner = new ExternalSigner("SHA256");
//Add public certificates.
System.Collections.Generic.List<X509Certificate2> publicCertificates = new System.Collections.Generic.List<X509Certificate2>();
publicCertificates.Add(new X509Certificate2(Convert.FromBase64String(PublicCert)));

//Create an output file stream.
MemoryStream outputFileStream = new MemoryStream();
//Get the stream from a document.
FileStream inputFileStream = new FileStream("EmptySignature.pdf", FileMode.Open, FileAccess.Read);
string pdfPassword = string.Empty;
//Deferred signing without PKCS7 encoding.
PdfSignature.ReplaceEmptySignature(inputFileStream, pdfPassword, outputFileStream, signatureName, externalSigner, publicCertificates, false);

/// <summary>
/// Represents to create an empty signature.
/// </summary>
class SignEmpty : IPdfExternalSigner
{
    private string _hashAlgorithm;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public SignEmpty(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }

    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        //Set a null value to create an empty signed document.
        byte[] signedBytes = null;
        timeStampResponse = null;
        return signedBytes;
    }
}

/// <summary>
/// Represents to replace an empty signature from an external signer.
/// </summary>
class ExternalSigner : IPdfExternalSigner
{
    private string _hashAlgorithm;
    public string HashAlgorithm
    {
        get { return _hashAlgorithm; }
    }

    public ExternalSigner(string hashAlgorithm)
    {
        _hashAlgorithm = hashAlgorithm;
    }

    public byte[] Sign(byte[] message, out byte[] timeStampResponse)
    {
        //Set the signed encoded PKCS7 hash message to replace an empty signature.
        byte[] signedBytes = EncodedPKCS7Hash;
        timeStampResponse = null;
        return signedBytes;
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography.X509Certificates

'Load an existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("PDF_Succinctly.pdf")

'Creates a digital signature.
Dim signature As PdfSignature = New PdfSignature(loadedDocument, loadedDocument.Pages(0), Nothing, "Signature")
'Sets the signature information.
signature.Bounds = New RectangleF(New PointF(0, 0), New SizeF(100, 30))
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256

'Create an external signer.
Dim externalSignature As IPdfExternalSigner = New SignEmpty("SHA256")
'Add public certificates.
Dim certificates As System.Collections.Generic.List(Of X509Certificate2) = New System.Collections.Generic.List(Of X509Certificate2)
signature.AddExternalSigner(externalSignature, certificates, Nothing)

'Save the document.
loadedDocument.Save("EmptySignature.pdf")
'Close the document.
loadedDocument.Close(True)

'Create an external signer with a signed hash message.
Dim externalSigner As IPdfExternalSigner = New ExternalSigner("SHA256")
'Add public certificates.
Dim publicCertificates As System.Collections.Generic.List(Of X509Certificate2) = New System.Collections.Generic.List(Of X509Certificate2)
publicCertificates.Add(New X509Certificate2(Convert.FromBase64String(PublicCert)))

'Create an output file stream.
Dim outputFileStream As MemoryStream = New MemoryStream
'Get the stream from the document.
Dim documentStream As FileStream = New FileStream("EmptySignature.pdf ", FileMode.Open, FileAccess.Read)
Dim pdfPassword As String = String.Empty
'Deferred signing without PKCS7 encoding 
PdfSignature.ReplaceEmptySignature(documentStream, pdfPassword, outputFileStream, "Signature", externalSigner, publicCertificates, False)

''' <summary>
''' Represents to create an empty signature.
''' </summary>
Class SignEmpty
    Implements IPdfExternalSigner
    Private _hashAlgorithm As String

    Public ReadOnly Property HashAlgorithm As String Implements IPdfExternalSigner.HashAlgorithm
        Get
            Return Me._hashAlgorithm
        End Get
    End Property

    Public Sub New(ByVal hashAlgorithm As String)
        MyBase.New
        Me._hashAlgorithm = hashAlgorithm
    End Sub

    Private Function IPdfExternalSigner_Sign(message() As Byte, ByRef timeStampResponse() As Byte) As Byte() Implements IPdfExternalSigner.Sign
        'Set a null value to create an empty signed document.
        Dim signedBytes() As Byte = Nothing
        timeStampResponse = Nothing
        Return signedBytes
    End Function
End Class

''' <summary>
''' Represents to replace the empty signature.
''' </summary>
Class ExternalSigner
    Implements IPdfExternalSigner
    Private _hashAlgorithm As String
    Public ReadOnly Property HashAlgorithm As String Implements IPdfExternalSigner.HashAlgorithm
        Get
            Return Me._hashAlgorithm
        End Get
    End Property

    Public Sub New(ByVal hashAlgorithm As String)
        MyBase.New
        Me._hashAlgorithm = hashAlgorithm
    End Sub

    Private Function IPdfExternalSigner_Sign(message() As Byte, ByRef timeStampResponse() As Byte) As Byte() Implements IPdfExternalSigner.Sign
        'Set the signed encoded PKCS7 hash message to replace an empty signature.
        Dim signedBytes() As Byte = EncodedPKCS7Hash
        timeStampResponse = Nothing
        Return signedBytes
    End Function
End Class

{% endhighlight %}

{% endtabs %}

## Adding a timestamp in a digital signature

The Syncfusion<sup>&reg;</sup> .NET PDF Library enables you to add a timestamp to the digital signature of a PDF document using the [TimeStampServer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_TimeStampServer) property in the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class. The following code example demonstrates the same.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Adding-a-timestamp-in-digital-signature-of-PDF/.NET/Adding-a-timestamp-in-digital-signature-of-PDF/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document
PdfDocument document = new PdfDocument();
//Adds a new page
PdfPageBase page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate pdfCert = new PdfCertificate(certificateStream, "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
//Sets an image for signature field
FileStream imageStream = new FileStream("syncfusion_logo.jpeg", FileMode.Open, FileAccess.Read);
//Sets an image for signature field
PdfBitmap image = new PdfBitmap(imageStream);
//Adds time stamp by using the server URI and credentials
signature.TimeStampServer = new TimeStampServer(new Uri("http://syncfusion.digistamp.com"), "user", "123456");
//Sets signature info
signature.Bounds = new RectangleF(new PointF(0, 0), image.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(image, 0, 0);

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Creates a new PDF document
PdfDocument document = new PdfDocument();
//Adds a new page
PdfPage page = document.Pages.Add();
//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key
PdfCertificate pdfCert = new PdfCertificate(@"PDF.pfx", "password123");
//Creates a digital signature
PdfSignature signature = new PdfSignature(page, pdfCert, "Signature");
//Change the digital signature standard and hashing algorithm
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA512;
//Sets an image for signature field
PdfBitmap image = new PdfBitmap(@"syncfusion_logo.jpeg");
//Adds time stamp by using the server URI and credentials
signature.TimeStampServer = new TimeStampServer(new Uri("http://syncfusion.digistamp.com"), "user", "123456");
//Sets signature info
signature.Bounds = new RectangleF(new PointF(0, 0), image.PhysicalDimension);
signature.SignedName = "Syncfusion";
signature.ContactInfo = "johndoe@owned.us";
signature.LocationInfo = "Honolulu, Hawaii";
signature.Reason = "I am author of this document.";
//Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(image, 0, 0);

//Save and close the document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security

'Creates a new PDF document
Dim document As New PdfDocument()
'Adds a new page
Dim page As PdfPage = document.Pages.Add()
'Create PDF graphics for the page
Dim graphics As PdfGraphics = page.Graphics

'Creates a certificate instance from PFX file with private key
Dim pdfCert As New PdfCertificate("PDF.pfx", "password123")
'Creates a digital signature
Dim signature As New PdfSignature(page, pdfCert, "Signature")
'Sets an image for signature field
Dim image As New PdfBitmap("syncfusion_logo.jpeg")
'Adds time stamp by using the server URI and credentials
signature.TimeStampServer = New TimeStampServer(New Uri("http://syncfusion.digistamp.com"), "user", "123456")
'Sets signature info
signature.Bounds = New RectangleF(New PointF(0, 0), image.PhysicalDimension)
signature.SignedName = "Syncfusion"
signature.ContactInfo = "johndoe@owned.us"
signature.LocationInfo = "Honolulu, Hawaii"
signature.Reason = "I am author of this document."
'Draws the signature image
signature.Appearance.Normal.Graphics.DrawImage(image, 0, 0)

'Save and close the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Adding-a-timestamp-in-digital-signature-of-PDF/).

## Adding a timestamp to a PDF document

A document timestamp (RFC 3161) proves that the document existed in its current form at a specific time. It does not need a signing certificate.

You can add a timestamp to a new or an existing PDF document using the [TimeStampServer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_TimeStampServer) property in the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

### Add a timestamp to a new PDF document

The following code example adds a timestamp to a new PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Adding-a-timestamp-to-PDF-document/.NET/Adding-a-timestamp-to-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Security;

//Create a new pdf document
PdfDocument document = new PdfDocument();
//Adds a new page
PdfPage page = document.Pages.Add();

//Creates a digital signature
PdfSignature signature = new PdfSignature(page, "Signature");
//Add the time stamp by using the server URI
signature.TimeStampServer = new TimeStampServer(new Uri("http://syncfusion.digistamp.com"), "user", "123456");

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Security;

//Create a new PDF document
PdfDocument document = new PdfDocument();
//Add a new page
PdfPage page = document.Pages.Add();

//Creates a digital signature
PdfSignature signature = new PdfSignature(page, "Signature");
//Add the time stamp by using the server URI
signature.TimeStampServer = new TimeStampServer(new Uri("http://syncfusion.digistamp.com"), "user", "123456");

//Save and close the document
document.Save("Output.pdf");
document.Close(true);  

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Security

'Creates a new PDF document
Dim document As New PdfDocument()
'Adds a new page
Dim page As PdfPage = document.Pages.Add()

'Creates a digital signature
Dim signature As New PdfSignature(page, "Signature")
'Adds time stamp by using the server URI
signature.TimeStampServer = New TimeStampServer(New Uri("http://syncfusion.digistamp.com"), "user", "123456")

'Save and close the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Adding-a-timestamp-to-PDF-document/).

### Adding a timestamp to an existing PDF document

The following code example adds a timestamp to an existing PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Adding-a-timestamp-to-an-existing-PDF/.NET/Adding-a-timestamp-to-an-existing-PDF/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Gets the page
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;

//Creates a digital signature
PdfSignature signature = new PdfSignature(page, "Signature");
//Add the time stamp by using the server URI
signature.TimeStampServer = new TimeStampServer(new Uri("http://syncfusion.digistamp.com"), "user", "123456");

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the existing PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Add a new page
PdfLoadedPage page = loadedDocument.Pages[0] as PdfLoadedPage;

//Creates a digital signature
PdfSignature signature = new PdfSignature(page, "Signature");
//Add the time stamp by using the server URI
signature.TimeStampServer = new TimeStampServer(new Uri("http://syncfusion.digistamp.com"), "user", "123456");

//Save the PDF document
loadedDocument.Save("Output.pdf");
//Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Security

'Load the PDF document
Dim document As New PdfLoadedDocument("Input.pdf")
'Gets the first page of the document
Dim page As PdfLoadedPage = TryCast(document.Pages(0), PdfLoadedPage)

'Creates a digital signature
Dim signature As New PdfSignature(page, "Signature")
'Adds time stamp by using the server URI
signature.TimeStampServer = New TimeStampServer(New Uri("http://syncfusion.digistamp.com"), "user", "123456")

'Save and close the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Adding-a-timestamp-to-an-existing-PDF/).

## Enable Long Term Validation (LTV) PDF signature

The Syncfusion<sup>&reg;</sup> .NET PDF Library supports creating long-term signature validation when signing a PDF document. This creates a PAdES B-LT signature. The LTV signature allows you to check the validity of a signature long after the document was signed. To achieve long-term validation, all the required elements for signature validation must be embedded in the signed PDF.

N> The resulting PDF document size will be large since all the necessary signature information, Certificate Revocation List (CRL), and Online Certificate Status Protocol (OCSP) are embedded.

The following code example explains how to create an LTV PDF using the [EnableLtv](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_EnableLtv) property in the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class when signing the PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Enable-LTV-PDF-signature/.NET/Enable-LTV-PDF-signature/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Creates a new PDF document.
PdfDocument document = new PdfDocument();

//Adds a new page.
PdfPageBase page = document.Pages.Add();

//Create graphics for the page. 
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key.
FileStream certificateStream = new FileStream(Path.GetFullPath(@"Data/PDF.pfx"), FileMode.Open, FileAccess.Read);
PdfCertificate pdfCert = new PdfCertificate(certificateStream, "DigitalPass123");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

document.Save("SignedDocument.pdf");
//Close the document
document.Close(true);

//Load an existing PDF stream.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("SignedDocument.pdf");

//Gets the first signature field of the PDF document
PdfLoadedSignatureField signatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
PdfSignature pdfSignature = signatureField.Signature;

//Enable LTV on Signature.
pdfSignature.EnableLtv = true;

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);


{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Creates a new PDF document.
PdfDocument document = new PdfDocument();

//Adds a new page.
PdfPageBase page = document.Pages.Add();

//Create graphics for the page. 
PdfGraphics graphics = page.Graphics;

//Creates a certificate instance from PFX file with private key.
PdfCertificate pdfCert = new PdfCertificate(Path.GetFullPath(@"Data/PDF.pfx"), "DigitalPass123");

//Creates a digital signature.
PdfSignature signature = new PdfSignature(document, page, pdfCert, "Signature");
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;

//Save the document.

document.Save("SignedDocument.pdf");
//Close the document
document.Close(true);

//Load an existing PDF stream.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("SignedDocument.pdf");

//Gets the first signature field of the PDF document
PdfLoadedSignatureField signatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
PdfSignature pdfSignature = signatureField.Signature;

//Enable LTV on Signature.
pdfSignature.EnableLtv = true;

//Save and close the document
loadedDocument.Save("Output.pdf");
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

' Creates a new PDF document.
Dim document As New PdfDocument()

' Adds a new page.
Dim page As PdfPageBase = document.Pages.Add()

' Create graphics for the page.
Dim graphics As PdfGraphics = page.Graphics

' Creates a certificate instance from PFX file with private key.
Dim pdfCert As New PdfCertificate(Path.GetFullPath("Data/PDF.pfx"), "DigitalPass123")

' Creates a digital signature.
Dim signature As New PdfSignature(document, page, pdfCert, "Signature")
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256

' Save the document.
document.Save("SignedDocument.pdf")

' Close the document.
document.Close(True)

' Load an existing PDF stream.
Dim loadedDocument As New PdfLoadedDocument("SignedDocument.pdf")

' Gets the first signature field of the PDF document.
Dim signatureField As PdfLoadedSignatureField = TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)
Dim pdfSignature As PdfSignature = signatureField.Signature

' Enable LTV on Signature.
pdfSignature.EnableLtv = True

' Save and close the document.
loadedDocument.Save("Output.pdf")
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Enable-LTV-PDF-signature/).

## Create Long Term Validation (LTV) when signing PDF documents externally

You can create Long Term Validation (LTV) when signing PDF documents externally using your private/public certificates. The following code example shows how to create LTV when signing a PDF document from an external signature using the [CreateLongTermValidity](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_CreateLongTermValidity_System_Collections_Generic_List_System_Security_Cryptography_X509Certificates_X509Certificate2__) method in the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Create-LTV-when-signing-PDF-documents-externally/.NET/Create-LTV-when-signing-PDF-documents-externally/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography;
using System.Security.Cryptography.Pkcs;
using System.Security.Cryptography.X509Certificates;

//Load the PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

//Get the page of the existing PDF document.
PdfLoadedPage loadedPage = document.Pages[0] as PdfLoadedPage;

//Create a new PDF signature without PdfCertificate instance.
PdfSignature signature = new PdfSignature(document, loadedPage, null, "Signature1");

//Hook up the ComputeHash event.
signature.ComputeHash += Signature_ComputeHash;

//Save the document.
document.Save("SignedDocument.pdf");
//Close the document
document.Close(true);

//Load an existing PDF stream.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("SignedDocument.pdf");

//Gets the first signature field of the PDF document
PdfLoadedSignatureField signatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
PdfSignature pdfSignature = signatureField.Signature;

//Create X509Certificate2 from your certificate to create a long-term validity.
X509Certificate2 x509 = new X509Certificate2(Path.GetFullPath(@"Data/PDF.pfx"), "syncfusion");

//Create LTV with your public certificates.
pdfSignature.CreateLongTermValidity(new List<X509Certificate2> { x509 });

//Save the document
loadedDocument.Save("Output.pdf");
//Close the document.
loadedDocument.Close(true);

void Signature_ComputeHash(object sender, PdfSignatureEventArgs ars)
{
    //Get the document bytes
    byte[] documentBytes = ars.Data;

    SignedCms signedCms = new SignedCms(new ContentInfo(documentBytes), detached: true);

    //Compute the signature using the specified digital ID file and the password
    X509Certificate2 certificate = new X509Certificate2(Path.GetFullPath(@"Data/PDF.pfx"), "syncfusion");
    CmsSigner cmsSigner = new CmsSigner(certificate);

    //Set the digest algorithm SHA256
    cmsSigner.DigestAlgorithm = new Oid("2.16.840.1.101.3.4.2.1");

    signedCms.ComputeSignature(cmsSigner);

    //Embed the encoded digital signature to the PDF document
    ars.SignedData = signedCms.Encode();
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography;
using System.Security.Cryptography.Pkcs;
using System.Security.Cryptography.X509Certificates;

//Load an existing PDF document.
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

//Get the page of the existing PDF document.
PdfLoadedPage loadedPage = document.Pages[0] as PdfLoadedPage;

//Create a new PDF signature without PdfCertificate instance.
PdfSignature signature = new PdfSignature(document, loadedPage, null, "Signature1");

//Hook up the ComputeHash event.
signature.ComputeHash += Signature_ComputeHash;

//Save the document.
document.Save("SignedDocument.pdf");
//Close the document
document.Close(true);

//Load an existing PDF stream..
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("SignedDocument.pdf");

//Gets the first signature field of the PDF document
PdfLoadedSignatureField signatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
PdfSignature pdfSignature = signatureField.Signature;

//Create X509Certificate2 from your certificate to create a long-term validity.
X509Certificate2 x509 = new X509Certificate2(Path.GetFullPath(@"Data/PDF.pfx"), "syncfusion");

//Create LTV with your public certificates.
pdfSignature.CreateLongTermValidity(new List<X509Certificate2> { x509 });

//Save and close the PDF document
loadedDocument.Save("Output.pdf");
loadedDocument.Close(true);

void Signature_ComputeHash(object sender, PdfSignatureEventArgs ars)
{
    //Get the document bytes
    byte[] documentBytes = ars.Data;

    SignedCms signedCms = new SignedCms(new ContentInfo(documentBytes), detached: true);

    //Compute the signature using the specified digital ID file and the password
    X509Certificate2 certificate = new X509Certificate2(Path.GetFullPath(@"Data/PDF.pfx"), "syncfusion");
    CmsSigner cmsSigner = new CmsSigner(certificate);

    //Set the digest algorithm SHA256
    cmsSigner.DigestAlgorithm = new Oid("2.16.840.1.101.3.4.2.1");

    signedCms.ComputeSignature(cmsSigner);

    //Embed the encoded digital signature to the PDF document
    ars.SignedData = signedCms.Encode();
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography
Imports System.Security.Cryptography.Pkcs
Imports System.Security.Cryptography.X509Certificates

' Load an existing PDF document.
Dim document As New PdfLoadedDocument("Input.pdf")

' Get the page of the existing PDF document.
Dim loadedPage As PdfLoadedPage = TryCast(document.Pages(0), PdfLoadedPage)

' Create a new PDF signature without PdfCertificate instance.
Dim signature As New PdfSignature(document, loadedPage, Nothing, "Signature1")

' Hook up the ComputeHash event.
AddHandler signature.ComputeHash, AddressOf Signature_ComputeHash

' Save the document.
document.Save("SignedDocument.pdf")
' Close the document
document.Close(True)

' Load an existing PDF stream.
Dim loadedDocument As New PdfLoadedDocument("SignedDocument.pdf")

' Gets the first signature field of the PDF document
Dim signatureField As PdfLoadedSignatureField = TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)
Dim pdfSignature As PdfSignature = signatureField.Signature

' Create X509Certificate2 from your certificate to create a long-term validity.
Dim x509 As New X509Certificate2(Path.GetFullPath("Data/PDF.pfx"), "syncfusion")

' Create LTV with your public certificates.
pdfSignature.CreateLongTermValidity(New List(Of X509Certificate2) From {x509})

' Save and close the PDF document
loadedDocument.Save("Output.pdf")
loadedDocument.Close(True)

Private Sub Signature_ComputeHash(sender As Object, ars As PdfSignatureEventArgs)
    ' Get the document bytes
    Dim documentBytes As Byte() = ars.Data

    Dim signedCms As New SignedCms(New ContentInfo(documentBytes), True)

    ' Compute the signature using the specified digital ID file and the password
    Dim certificate As New X509Certificate2(Path.GetFullPath("Data/PDF.pfx"), "syncfusion")
    Dim cmsSigner As New CmsSigner(certificate)

    ' Set the digest algorithm SHA256
    cmsSigner.DigestAlgorithm = New Oid("2.16.840.1.101.3.4.2.1")

    signedCms.ComputeSignature(cmsSigner)

    ' Embed the encoded digital signature to the PDF document
    ars.SignedData = signedCms.Encode()
End Sub

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Create-LTV-when-signing-PDF-documents-externally/).

## Integrating signature and timestamp certificates into the Document Security Store (DSS)

Effortlessly integrate **signature and timestamp** certificates into the Document Security Store (DSS) with the Syncfusion<sup>&reg;</sup> .NET PDF Library. This streamlined process enhances certificate management, ensuring robust validation for your PDF documents. Below is a code example demonstrating how to include certificates when creating Long-Term Validity (LTV) from an external signature, utilizing the [CreateLongTermValidity](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_CreateLongTermValidity_System_Collections_Generic_List_System_Security_Cryptography_X509Certificates_X509Certificate2__System_Boolean_) method in the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Loads an existing document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");
//Gets the signature field
PdfLoadedSignatureField signatureField = document.Form.Fields[0] as PdfLoadedSignatureField;
//Add public Certificates
List<X509Certificate2> x509Certificate2s = new List<X509Certificate2>();
//Create long term validation of the signature.
signatureField.Signature.CreateLongTermValidity(x509Certificate2s , true);
//Save the document into stream
MemoryStream stream = new MemoryStream();
document.Save(stream);
//Close the document
document.Close(true);
//Loads the stream from the document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(stream);
// Access the Document Security Store details
PdfDocumentSecureStore pdfDocumentSecureStore = loadedDocument.DocumentSecureStore;
// Store the DSS certificates on X509Certificate2 certificates.
X509Certificate2[] cert2 = pdfDocumentSecureStore.Certificates;
foreach(X509Certificate2 cert in cert2)
{
    PdfCertificate certificate = new PdfCertificate(cert);
}
// Close the document
loadedDocument.Close(true); 

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Gets the stream from the document
FileStream documentStream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read);
//Loads an existing signed PDF document
PdfLoadedDocument document = new PdfLoadedDocument(documentStream);
//Gets the signature field
PdfLoadedSignatureField signatureField = document.Form.Fields[0] as PdfLoadedSignatureField;
//Add public Certificates
List<X509Certificate2> x509Certificate2s = new List<X509Certificate2>();
//Create long term validation of the signature.
signatureField.Signature.CreateLongTermValidity(x509Certificate2s, true);
//Save the document into stream
MemoryStream stream = new MemoryStream();
document.Save(stream);
//Close the document
document.Close(true);
//Loads an existing steam
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(stream);
//Access the Document Security Store details
PdfDocumentSecureStore pdfDocumentSecureStore = loadedDocument.DocumentSecureStore;
//Store the DSS certificates on X509Certificate2 certificates.
X509Certificate2[] cert2 = pdfDocumentSecureStore.Certificates;
foreach(X509Certificate2 cert in cert2)
{
    PdfCertificate certificate = new PdfCertificate(cert);
}
// Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography.X509Certificates

'Loads an existing signed PDF document
Dim document As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")
'Gets the signature field
Dim signatureField As PdfLoadedSignatureField = CType(document.Form.Fields(0),PdfLoadedSignatureField)
'Add public Certificates
Dim x509Certificate2s As List(Of X509Certificate2) = New List(Of X509Certificate2)
'Create long term validation of the signature.
signatureField.Signature.CreateLongTermValidity(x509Certificate2s, true)
Dim stream As MemoryStream = New MemoryStream
document.Save(stream)
'Close the document
document.Close(true)
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument(stream)
'Access the Document Security Store details
Dim pdfDocumentSecureStore As PdfDocumentSecureStore = loadedDocument.DocumentSecureStore
'Store the DSS certificates on X509Certificate2 certificates.
Dim cert2() As X509Certificate2 = pdfDocumentSecureStore.Certificates
For Each cert As X509Certificate2 In cert2
    Dim certificate As PdfCertificate = New PdfCertificate(cert)
Next
' Close the document
loadedDocument.Close(true)

{% endhighlight %}

{% endtabs %}

## Create offline LTV using document security store data

Use `PdfDocumentSecureStore` to extract existing revocation records and pass them to `CreateLongTermValidity` through `PdfLongTermValidityOptions`. Set `OfflineOnly` to `true` to suppress online revocation discovery.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using System.Collections.Generic;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Security;
using Syncfusion.Pdf.Parsing;

List<byte[]> extractedOcsps = new List<byte[]>();
List<byte[]> extractedCrls = new List<byte[]>();
using (PdfLoadedDocument ltvDoc = new PdfLoadedDocument("existing_ltv.pdf"))
{
    PdfDocumentSecureStore dss = ltvDoc.DocumentSecureStore;
    foreach (byte[] ocsp in dss.OcspResponses)
    {
        extractedOcsps.Add(ocsp);
    }
    foreach (byte[] crl in dss.Crls)
    {
        extractedCrls.Add(crl);
    }
}

using (PdfLoadedDocument loadedDocument = new PdfLoadedDocument("existing_ltv.pdf"))
using (X509Certificate2 signer = new X509Certificate2(Path.GetFullPath("Data/signer.cer")))
using (X509Certificate2 intermediate = new X509Certificate2(Path.GetFullPath("Data/intermediate.cer")))
using (X509Certificate2 root = new X509Certificate2(Path.GetFullPath("Data/root.cer")))
{
    PdfLoadedSignatureField signatureField =
        loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
    PdfSignature pdfSignature = signatureField.Signature;

    PdfLongTermValidityOptions options = new PdfLongTermValidityOptions();
    options.OcspResponses = extractedOcsps;
    options.Crls = extractedCrls;
    options.IncludePublicCertificates = true;
    options.OfflineOnly = true;

    pdfSignature.CreateLongTermValidity(
        new List<X509Certificate2> { signer, intermediate, root }, options);

    loadedDocument.Save("OfflineLTVDocument.pdf");
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using System.Collections.Generic;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Security;
using Syncfusion.Pdf.Parsing;

List<byte[]> extractedOcsps = new List<byte[]>();
List<byte[]> extractedCrls = new List<byte[]>();
using (PdfLoadedDocument ltvDoc = new PdfLoadedDocument("existing_ltv.pdf"))
{
    PdfDocumentSecureStore dss = ltvDoc.DocumentSecureStore;
    foreach (byte[] ocsp in dss.OcspResponses)
    {
        extractedOcsps.Add(ocsp);
    }
    foreach (byte[] crl in dss.Crls)
    {
        extractedCrls.Add(crl);
    }
}

using (PdfLoadedDocument loadedDocument = new PdfLoadedDocument("existing_ltv.pdf"))
using (X509Certificate2 signer = new X509Certificate2(Path.GetFullPath("Data/signer.cer")))
using (X509Certificate2 intermediate = new X509Certificate2(Path.GetFullPath("Data/intermediate.cer")))
using (X509Certificate2 root = new X509Certificate2(Path.GetFullPath("Data/root.cer")))
{
    PdfLoadedSignatureField signatureField =
        loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
    PdfSignature pdfSignature = signatureField.Signature;

    PdfLongTermValidityOptions options = new PdfLongTermValidityOptions();
    options.OcspResponses = extractedOcsps;
    options.Crls = extractedCrls;
    options.IncludePublicCertificates = true;
    options.OfflineOnly = true;

    pdfSignature.CreateLongTermValidity(
        new List<X509Certificate2> { signer, intermediate, root }, options);

    loadedDocument.Save("OfflineLTVDocument.pdf");
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.IO
Imports System.Collections.Generic
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Security
Imports Syncfusion.Pdf.Parsing

Dim extractedOcsps As New List(Of Byte())()
Dim extractedCrls As New List(Of Byte())()
Using ltvDoc As New PdfLoadedDocument("existing_ltv.pdf")
    Dim dss As PdfDocumentSecureStore = ltvDoc.DocumentSecureStore
    For Each ocsp As Byte() In dss.OcspResponses
        extractedOcsps.Add(ocsp)
    Next
    For Each crl As Byte() In dss.Crls
        extractedCrls.Add(crl)
    Next
End Using

Using loadedDocument As New PdfLoadedDocument("existing_ltv.pdf"),
      signer As New X509Certificate2(Path.GetFullPath("Data/signer.cer")),
      intermediate As New X509Certificate2(Path.GetFullPath("Data/intermediate.cer")),
      root As New X509Certificate2(Path.GetFullPath("Data/root.cer"))
    Dim signatureField As PdfLoadedSignatureField =
        TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)
    Dim pdfSignature As PdfSignature = signatureField.Signature

    Dim options As New PdfLongTermValidityOptions()
    options.OcspResponses = extractedOcsps
    options.Crls = extractedCrls
    options.IncludePublicCertificates = True
    options.OfflineOnly = True

    pdfSignature.CreateLongTermValidity(
        New List(Of X509Certificate2) From {signer, intermediate, root}, options)

    loadedDocument.Save("OfflineLTVDocument.pdf")
End Using

{% endhighlight %}

{% endtabs %}

N> Extracted records must apply to the target signature's certificate chain and validation time. Reusing DSS data does not by itself establish complete LTV evidence or a valid signature. This example updates an existing signature's LTV information; it does not create a new signature.


## Digitally sign a PDF document using long-term archive timestamps (LTA)

This creates a PAdES B-LTA signature: a long-term validation (LTV) signature protected by a document timestamp.

The PDF LTA signature is the next level of the LTV signature. It follows the standard PAdES B-LTA. According to the standard, the validation-related information of the timestamp is added to the DSS along with other signature information mentioned in the LTV signature.

A document timestamp is also applied to the PDF document, which provides additional validity to the signature. This level is recommended for qualified electronic signatures.

The following code example shows how to sign a PDF document with LTA using the [TimeStampServer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_TimeStampServer) property and the [EnableLtv](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_EnableLtv) property in the [PdfSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Sign_PDF_with_LTA/.NET/Sign_PDF_with_LTA/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Pdf;

//Load existing PDF document.
FileStream documentStream1 = new FileStream("PDF_Succinctly.pdf", FileMode.Open, FileAccess.Read);
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(documentStream1);
//Load digital ID with password.
FileStream documentStream2 = new FileStream("DigitalSignatureTest.pfx", FileMode.Open, FileAccess.Read);
PdfCertificate certificate = new PdfCertificate(documentStream2, "DigitalPass123");

//Create a signature with loaded digital ID.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], certificate, "DigitalSignature");
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;
signature.TimeStampServer = new TimeStampServer(new Uri("http://timestamping.ensuredca.com"));
//Enable LTV document.
signature.EnableLtv = true;

//Save the PDF document.
loadedDocument.Save("LTV_document.pdf");
//Close the document.
loadedDocument.Close(true);

//Load existing PDF document.
PdfLoadedDocument ltDocument = new PdfLoadedDocument("LTV_document.pdf");
//Load the existing PDF page.
PdfLoadedPage lpage = ltDocument.Pages[0] as PdfLoadedPage;

//Create PDF signature with empty certificate.
PdfSignature timeStamp = new PdfSignature(lpage, "timestamp");
timeStamp.TimeStampServer = new TimeStampServer(new Uri("http://timestamping.ensuredca.com"));

//Save the document
ltDocument.Save("Output.pdf");
//Close the document.
ltDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using Syncfusion.Pdf;

//Load existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("PDF_Succinctly.pdf");
//Load digital ID with password.
PdfCertificate certificate = new PdfCertificate("DigitalSignatureTest.pfx", "DigitalPass123");

//Create a signature with loaded digital ID.
PdfSignature signature = new PdfSignature(loadedDocument, loadedDocument.Pages[0], certificate, "DigitalSignature");
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256;
signature.TimeStampServer = new TimeStampServer(new Uri("http://timestamping.ensuredca.com"));
//Enable LTV document.
signature.EnableLtv = true;

//Save the PDF document.
loadedDocument.Save("LTV_document.pdf");
//Close the document.
loadedDocument.Close(true);

//Load existing PDF document.
PdfLoadedDocument ltDocument = new PdfLoadedDocument("LTV_document.pdf");
//Load the existing PDF page.
PdfLoadedPage lpage = ltDocument.Pages[0] as PdfLoadedPage;

//Create PDF signature with empty certificate.
PdfSignature timeStamp = new PdfSignature(lpage, "timestamp");
timeStamp.TimeStampServer = new TimeStampServer(new Uri("http://timestamping.ensuredca.com"));

//Save and close the PDF document.
ltDocument.Save("PAdES B-LTA.pdf");
ltDocument.Close(true);
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports Syncfusion.Pdf

'Loads a PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("PDF_Succinctly.pdf")
'Load digital ID with password.
Dim certificate As PdfCertificate = New PdfCertificate("DigitalSignatureTest.pfx", "DigitalPass123")

'Create a signature with loaded digital ID.
Dim signature As PdfSignature = New PdfSignature(loadedDocument, loadedDocument.Pages(0), certificate, "DigitalSignature")
signature.Settings.CryptographicStandard = CryptographicStandard.CADES
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHA256
signature.TimeStampServer = New TimeStampServer(New Uri("http://timestamping.ensuredca.com"))
'Enable LTV document.
signature.EnableLtv = True

'Save the document.
loadedDocument.Save("LTV_document.pdf")
'Close the document.
loadedDocument.Close(True)

'Loads a PDF document.
Dim ltDocument As PdfLoadedDocument = New PdfLoadedDocument("LTV_document.pdf")
'Load the existing PDF page.
Dim lpage As PdfLoadedPage = TryCast(ltDocument.Pages(0), PdfLoadedPage)

'Create PDF signature with empty certificate.
Dim timeStamp As PdfSignature = New PdfSignature(lpage, "timestamp")
timeStamp.TimeStampServer = New TimeStampServer(New Uri("http://timestamping.ensuredca.com"))

'Save the document.
ltDocument.Save("PAdES B-LTA.pdf")
'Close the document.
ltDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Sign_PDF_with_LTA/).

N> When using a custom timestamp server for digital signatures with LTA, you may encounter  `OverflowException`  if the estimated signature size is too small.
N> To avoid this, increase the [EstimatedSignatureSize](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_EstimatedSignatureSize) property to allocate enough space for the timestamp and LTV data returned by the server.

## Digital signature validation

Validate the digital signatures in an existing PDF document. Validation checks:

* whether the document was modified after signing
* the certificate chain up to a trusted root
* the signature timestamp
* certificate revocation status, through OCSP and CRL
* each signature in a document with multiple signatures

You can use the [ValidateSignature](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedSignatureField.html#Syncfusion_Pdf_Parsing_PdfLoadedSignatureField_ValidateSignature) method available in the [PdfLoadedSignatureField](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedSignatureField.html) class to validate the digital signature.

You can get the overall status from the [IsSignatureValid](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html#Syncfusion_Pdf_Security_PdfSignatureValidationResult_IsSignatureValid) property available in the [PdfSignatureValidationResult](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html) class.

The following code example explains how to validate a digitally signed PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Validate-the-digitally-signed-PDF-signature/.NET/Validate-the-digitally-signed-PDF-signature/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

// Load the signed PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

// Retrieve the first signature field from the PDF form
PdfLoadedSignatureField signatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;

// Create a certificate collection to hold trusted root certificates for validation
X509CertificateCollection collection = new X509CertificateCollection();

// Load the root certificate from a PFX file (includes private key)
FileStream certificateStream = new FileStream(Path.GetFullPath(@"Data/PDF.pfx"), FileMode.Open, FileAccess.Read);
byte[] data = new byte[certificateStream.Length];
certificateStream.Read(data, 0, data.Length);

// Create an X509Certificate2 instance using the loaded certificate data and password
X509Certificate2 certificate = new X509Certificate2(data, "syncfusion");

// Add the certificate to the validation collection
collection.Add(certificate);

// Validate the signature using the provided certificate collection
PdfSignatureValidationResult result = signatureField.ValidateSignature(collection);

// Initialize flag to detect timestamp signatures
bool isTimeStampSignature = false;

// Check if the TimeStampInformation object is not null
if (result.TimeStampInformation != null)
{
    // Check if the signature is a document timestamp
    if (result.TimeStampInformation.IsDocumentTimeStamp)
    {
        isTimeStampSignature = true;
        Console.WriteLine("Signature is a document timestamp signature.");
    }

    // Retrieve signer certificates if available
    PdfSignerCertificate[] certificates = result.TimeStampInformation.SignerCertificates;
    if (certificates != null && certificates.Length > 0)
    {
        Console.WriteLine($"Retrieved {certificates.Length} signer certificate(s).");
    }
    else
    {
        Console.WriteLine("No signer certificates found.");
    }

    // Retrieve the main certificate
    X509Certificate2 certificate2 = result.TimeStampInformation.Certificate;
    if (certificate2 != null)
    {
        Console.WriteLine($"Certificate Subject: {certificate2.Subject}");
    }
    else
    {
        Console.WriteLine("No certificate found.");
    }

    // Retrieve timestamp date
    DateTime dateTime = result.TimeStampInformation.Time;
    Console.WriteLine($"Timestamp Date: {dateTime}");

    // Retrieve timestamp policy ID
    string policyID = result.TimeStampInformation.TimeStampPolicyId;
    if (!string.IsNullOrEmpty(policyID))
    {
        Console.WriteLine($"Timestamp Policy ID: {policyID}");
    }
    else
    {
        Console.WriteLine("No Timestamp Policy ID found.");
    }

    // Check if the timestamp is valid
    bool valid = result.TimeStampInformation.IsValid;
    Console.WriteLine($"Timestamp Validity: {(valid ? "Valid" : "Invalid")}");
}
else
{
    Console.WriteLine("TimeStampInformation is null. Cannot retrieve timestamp details.");
}

// Check if the signature is valid
SignatureStatus status = result.SignatureStatus;

// Check if the document has been modified after signing
bool isModified = result.IsDocumentModified;

// Check if Long-Term Validation (LTV) is enabled in the signature
bool isLtvEnabled = result.LtvVerificationInfo.IsLtvEnabled;

// Check if Certificate Revocation List (CRL) data is embedded in the PDF
bool isCrlEmbedded = result.LtvVerificationInfo.IsCrlEmbedded;

// Check if Online Certificate Status Protocol (OCSP) data is embedded in the PDF
bool isOcspEmbedded = result.LtvVerificationInfo.IsOcspEmbedded;

// Output the validation results to the console
Console.WriteLine("Document modified: " + isModified);
Console.WriteLine("LTV enabled: " + isLtvEnabled);
Console.WriteLine("CRL embedded: " + isCrlEmbedded);
Console.WriteLine("OCSP embedded: " + isOcspEmbedded);

// Extract and display signature certificate details
string issuerName = signatureField.Signature.Certificate.IssuerName;
DateTime validFrom = signatureField.Signature.Certificate.ValidFrom;
DateTime validTo = signatureField.Signature.Certificate.ValidTo;
string signatureAlgorithm = result.SignatureAlgorithm;
DigestAlgorithm digestAlgorithm = result.DigestAlgorithm;

Console.WriteLine("Issuer Name: " + issuerName);
Console.WriteLine("Valid From: " + validFrom);
Console.WriteLine("Valid To: " + validTo);
Console.WriteLine("Signature Algorithm: " + signatureAlgorithm);
Console.WriteLine("Digest Algorithm: " + digestAlgorithm);

// Extract and display revocation validation details
RevocationResult revocationDetails = result.RevocationResult;
RevocationStatus revocationStatus = revocationDetails.OcspRevocationStatus;
bool isRevokedCRL = revocationDetails.IsRevokedCRL;

Console.WriteLine("Revocation Status: " + revocationStatus);
Console.WriteLine("Is Revoked CRL: " + isRevokedCRL);

// Close the loaded PDF document and release resources
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

// Load the signed PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

// Retrieve the first signature field from the PDF form
PdfLoadedSignatureField signatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;

// Create a certificate collection to hold trusted root certificates for validation
X509CertificateCollection collection = new X509CertificateCollection();

// Load the root certificate from a PFX file (includes private key)
FileStream certificateStream = new FileStream(Path.GetFullPath(@"Data/PDF.pfx"), FileMode.Open, FileAccess.Read);
byte[] data = new byte[certificateStream.Length];
certificateStream.Read(data, 0, data.Length);

// Create an X509Certificate2 instance using the loaded certificate data and password
X509Certificate2 certificate = new X509Certificate2(data, "syncfusion");

// Add the certificate to the validation collection
collection.Add(certificate);

// Validate the signature using the provided certificate collection
PdfSignatureValidationResult result = signatureField.ValidateSignature(collection);

// Initialize flag to detect timestamp signatures
bool isTimeStampSignature = false;

// Check if the TimeStampInformation object is not null
if (result.TimeStampInformation != null)
{
    // Check if the signature is a document timestamp
    if (result.TimeStampInformation.IsDocumentTimeStamp)
    {
        isTimeStampSignature = true;
        Console.WriteLine("Signature is a document timestamp signature.");
    }

    // Retrieve signer certificates if available
    PdfSignerCertificate[] certificates = result.TimeStampInformation.SignerCertificates;
    if (certificates != null && certificates.Length > 0)
    {
        Console.WriteLine($"Retrieved {certificates.Length} signer certificate(s).");
    }
    else
    {
        Console.WriteLine("No signer certificates found.");
    }

    // Retrieve the main certificate
    X509Certificate2 certificate2 = result.TimeStampInformation.Certificate;
    if (certificate2 != null)
    {
        Console.WriteLine($"Certificate Subject: {certificate2.Subject}");
    }
    else
    {
        Console.WriteLine("No certificate found.");
    }

    // Retrieve timestamp date
    DateTime dateTime = result.TimeStampInformation.Time;
    Console.WriteLine($"Timestamp Date: {dateTime}");

    // Retrieve timestamp policy ID
    string policyID = result.TimeStampInformation.TimeStampPolicyId;
    if (!string.IsNullOrEmpty(policyID))
    {
        Console.WriteLine($"Timestamp Policy ID: {policyID}");
    }
    else
    {
        Console.WriteLine("No Timestamp Policy ID found.");
    }

    // Check if the timestamp is valid
    bool valid = result.TimeStampInformation.IsValid;
    Console.WriteLine($"Timestamp Validity: {(valid ? "Valid" : "Invalid")}");
}
else
{
    Console.WriteLine("TimeStampInformation is null. Cannot retrieve timestamp details.");
}

// Check if the signature is valid
SignatureStatus status = result.SignatureStatus;

// Check if the document has been modified after signing
bool isModified = result.IsDocumentModified;

// Check if Long-Term Validation (LTV) is enabled in the signature
bool isLtvEnabled = result.LtvVerificationInfo.IsLtvEnabled;

// Check if Certificate Revocation List (CRL) data is embedded in the PDF
bool isCrlEmbedded = result.LtvVerificationInfo.IsCrlEmbedded;

// Check if Online Certificate Status Protocol (OCSP) data is embedded in the PDF
bool isOcspEmbedded = result.LtvVerificationInfo.IsOcspEmbedded;

// Output the validation results to the console
Console.WriteLine("Document modified: " + isModified);
Console.WriteLine("LTV enabled: " + isLtvEnabled);
Console.WriteLine("CRL embedded: " + isCrlEmbedded);
Console.WriteLine("OCSP embedded: " + isOcspEmbedded);

// Extract and display signature certificate details
string issuerName = signatureField.Signature.Certificate.IssuerName;
DateTime validFrom = signatureField.Signature.Certificate.ValidFrom;
DateTime validTo = signatureField.Signature.Certificate.ValidTo;
string signatureAlgorithm = result.SignatureAlgorithm;
DigestAlgorithm digestAlgorithm = result.DigestAlgorithm;

Console.WriteLine("Issuer Name: " + issuerName);
Console.WriteLine("Valid From: " + validFrom);
Console.WriteLine("Valid To: " + validTo);
Console.WriteLine("Signature Algorithm: " + signatureAlgorithm);
Console.WriteLine("Digest Algorithm: " + digestAlgorithm);

// Extract and display revocation validation details
RevocationResult revocationDetails = result.RevocationResult;
RevocationStatus revocationStatus = revocationDetails.OcspRevocationStatus;
bool isRevokedCRL = revocationDetails.IsRevokedCRL;

Console.WriteLine("Revocation Status: " + revocationStatus);
Console.WriteLine("Is Revoked CRL: " + isRevokedCRL);

// Close the loaded PDF document and release resources
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography.X509Certificates

' Load the signed PDF document using the stream
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")

' Retrieve the first signature field from the PDF form
Dim signatureField As PdfLoadedSignatureField = TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)

' Create a certificate collection to hold trusted root certificates for validation
Dim collection As New X509CertificateCollection()

' Load the root certificate from a PFX file (includes private key)
Dim certificateStream As New FileStream(Path.GetFullPath("Data/PDF.pfx"), FileMode.Open, FileAccess.Read)
Dim data(CInt(certificateStream.Length) - 1) As Byte
certificateStream.Read(data, 0, data.Length)

' Create an X509Certificate2 instance using the loaded certificate data and password
Dim certificate As New X509Certificate2(data, "syncfusion")

' Add the certificate to the validation collection
collection.Add(certificate)

' Validate the signature using the provided certificate collection
Dim result As PdfSignatureValidationResult = signatureField.ValidateSignature(collection)

' Initialize flag to detect timestamp signatures
Dim isTimeStampSignature As Boolean = False

' Check if the TimeStampInformation object is not null
If result.TimeStampInformation IsNot Nothing Then

    ' Check if the signature is a document timestamp
    If result.TimeStampInformation.IsDocumentTimeStamp Then
        isTimeStampSignature = True
        Console.WriteLine("Signature is a document timestamp signature.")
    End If

    ' Retrieve signer certificates if available
    Dim certificates As PdfSignerCertificate() = result.TimeStampInformation.SignerCertificates
    If certificates IsNot Nothing AndAlso certificates.Length > 0 Then
        Console.WriteLine($"Retrieved {certificates.Length} signer certificate(s).")
    Else
        Console.WriteLine("No signer certificates found.")
    End If

    ' Retrieve the main certificate
    Dim certificate2 As X509Certificate2 = result.TimeStampInformation.Certificate
    If certificate2 IsNot Nothing Then
        Console.WriteLine($"Certificate Subject: {certificate2.Subject}")
    Else
        Console.WriteLine("No certificate found.")
    End If

    ' Retrieve timestamp date
    Dim dateTime As DateTime = result.TimeStampInformation.Time
    Console.WriteLine($"Timestamp Date: {dateTime}")

    ' Retrieve timestamp policy ID
    Dim policyID As String = result.TimeStampInformation.TimeStampPolicyId
    If Not String.IsNullOrEmpty(policyID) Then
        Console.WriteLine($"Timestamp Policy ID: {policyID}")
    Else
        Console.WriteLine("No Timestamp Policy ID found.")
    End If

    ' Check if the timestamp is valid
    Dim valid As Boolean = result.TimeStampInformation.IsValid
    Console.WriteLine($"Timestamp Validity: {(If(valid, "Valid", "Invalid"))}")

Else
    Console.WriteLine("TimeStampInformation is null. Cannot retrieve timestamp details.")
End If

' Check if the signature is valid
Dim status As SignatureStatus = result.SignatureStatus

' Check if the document has been modified after signing
Dim isModified As Boolean = result.IsDocumentModified

' Check if Long-Term Validation (LTV) is enabled in the signature
Dim isLtvEnabled As Boolean = result.LtvVerificationInfo.IsLtvEnabled

' Check if Certificate Revocation List (CRL) data is embedded in the PDF
Dim isCrlEmbedded As Boolean = result.LtvVerificationInfo.IsCrlEmbedded

' Check if Online Certificate Status Protocol (OCSP) data is embedded in the PDF
Dim isOcspEmbedded As Boolean = result.LtvVerificationInfo.IsOcspEmbedded

' Output the validation results to the console
Console.WriteLine("Document modified: " & isModified)
Console.WriteLine("LTV enabled: " & isLtvEnabled)
Console.WriteLine("CRL embedded: " & isCrlEmbedded)
Console.WriteLine("OCSP embedded: " & isOcspEmbedded)

' Extract and display signature certificate details
Dim issuerName As String = signatureField.Signature.Certificate.IssuerName
Dim validFrom As DateTime = signatureField.Signature.Certificate.ValidFrom
Dim validTo As DateTime = signatureField.Signature.Certificate.ValidTo
Dim signatureAlgorithm As String = result.SignatureAlgorithm
Dim digestAlgorithm As DigestAlgorithm = result.DigestAlgorithm

Console.WriteLine("Issuer Name: " & issuerName)
Console.WriteLine("Valid From: " & validFrom)
Console.WriteLine("Valid To: " & validTo)
Console.WriteLine("Signature Algorithm: " & signatureAlgorithm)
Console.WriteLine("Digest Algorithm: " & digestAlgorithm)

' Extract and display revocation validation details
Dim revocationDetails As RevocationResult = result.RevocationResult
Dim revocationStatus As RevocationStatus = revocationDetails.OcspRevocationStatus
Dim isRevokedCRL As Boolean = revocationDetails.IsRevokedCRL

Console.WriteLine("Revocation Status: " & revocationStatus)
Console.WriteLine("Is Revoked CRL: " & isRevokedCRL)

' Close the loaded PDF document and release resources
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Validate-the-digitally-signed-PDF-signature/).

### Validate all signatures in a PDF document

Validate all the digital signatures in an existing PDF document in a single call.

You can use the [ValidateSignatures](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedFormFieldCollection.html#Syncfusion_Pdf_Parsing_PdfLoadedFormFieldCollection_ValidateSignatures_Syncfusion_Pdf_Parsing_PdfSignatureValidationOptions_System_Collections_Generic_List_Syncfusion_Pdf_Security_PdfSignatureValidationResult___) method available in the [PdfLoadedFormFieldCollection](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedFormFieldCollection.html) class to validate all the digital signatures. You can get the list of [PdfSignatureValidationResult](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html) from the [ValidateSignatures](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedFormFieldCollection.html#Syncfusion_Pdf_Parsing_PdfLoadedFormFieldCollection_ValidateSignatures_Syncfusion_Pdf_Parsing_PdfSignatureValidationOptions_System_Collections_Generic_List_Syncfusion_Pdf_Security_PdfSignatureValidationResult___) method.

The following code example explains how to validate all the signatures in a digitally signed PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Validate-all-signatures-in-digitally-signed-PDF/.NET/Validate-all-signatures-in-digitally-signed-PDF/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//X509Certificate2Collection to check the signer's identity using root certificates
X509Certificate2Collection collection = new X509Certificate2Collection();
//Creates a certificate instance from PFX file with private key
FileStream certificateStream = new FileStream("PDF.pfx", FileMode.Open, FileAccess.Read);
byte[] data = new byte[certificateStream.Length];
certificateStream.Read(data, 0, data.Length);
//Create new X509Certificate2 with the root certificate
X509Certificate2 certificate = new X509Certificate2(data, "password123");
//Add the certificate to the collection
collection.Add(certificate);
//Validate all signatures in loaded PDF document and get the list of validation result
List<PdfSignatureValidationResult> results;
bool isValid = loadedDocument.Form.Fields.ValidateSignatures(collection, out results);
Console.WriteLine("All signatures in the document are valid: " + isValid);
//Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Load an existing signed PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//X509Certificate2Collection to check the signer's identity using root certificates
X509Certificate2Collection collection = new X509Certificate2Collection();
//Create new X509Certificate2 with the root certificate
X509Certificate2 certificate = new X509Certificate2("PDF.pfx", "password123");
//Add the certificate to the collection
collection.Add(certificate);
//Validate all signatures in loaded PDF document and get the list of validation result
List<PdfSignatureValidationResult> results;
bool isValid = loadedDocument.Form.Fields.ValidateSignatures(collection, out results);
Console.WriteLine("All signatures in the document are valid: " + isValid);
//Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography.X509Certificates

'Load an existing signed PDF document
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")

'X509Certificate2Collection to check the signer's identity using root certificates
Dim collection As X509Certificate2Collection = New X509Certificate2Collection()
'Create new X509Certificate2 with the root certificate
Dim certificate As X509Certificate2 = New X509Certificate2("PDF.pfx", "password123")
'Add the certificate to the collection
collection.Add(certificate)
'Validate all signatures in loaded PDF document and get the list of validation result
Dim results As List(Of PdfSignatureValidationResult)
Dim isValid As Boolean = loadedDocument.Form.Fields.ValidateSignatures(collection, results)
Console.WriteLine("All signatures in the document are valid: " + isValid);
'Close the document
loadedDocument.Close(true)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Validate-all-signatures-in-digitally-signed-PDF/).

### Validate and classify digital signatures in a PDF document

It checks each signature field in the PDF to determine if it is a timestamp, LTV (Long-Term Validation), or LTA (Long-Term Archival) signature. It also identifies the cryptographic standard used, such as CAdES, and prints the results to the console.

This example shows how to validate and identify different types of digital signatures in a PDF using C# and VB.NET.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Validate-the-digitally-signed-PDF-signature/.NET/Validate-the-digitally-signed-PDF-signature/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Get the stream from the document
FileStream documentStream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read);
// Load the signed PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(documentStream);

// Get the PDF form
PdfLoadedForm form = loadedDocument.Form;

// Initialize flag to detect timestamp signatures
bool isTimeStampSignature = false;

// Loop through all form fields in reverse
for (int i = form.Fields.Count - 1; i >= 0; i--)
{
    PdfLoadedField field = form.Fields[i] as PdfLoadedField;

    // Check if the field is a signature field
    if (field is PdfLoadedSignatureField)
    {
        PdfLoadedSignatureField signatureField = field as PdfLoadedSignatureField;
        Console.WriteLine("Signature field name: " + signatureField.Name);

        // Validate the signature
        PdfSignatureValidationResult result = signatureField.ValidateSignature();

        if (result != null)
        {
            // Check if it's a timestamp signature
            if (result.TimeStampInformation != null && result.TimeStampInformation.IsDocumentTimeStamp)
            {
                isTimeStampSignature = true;
                Console.WriteLine("Signature is a time stamp signature.");
            }
            else
            {
                bool isCAdES = false;

                // Check if the cryptographic standard is CAdES
                if (result.CryptographicStandard == CryptographicStandard.CADES)
                {
                    isCAdES = true;
                }

                // Check if LTV (Long-Term Validation) is enabled
                if (result.LtvVerificationInfo.IsLtvEnabled)
                {
                    // Identify the type of long-term signature
                    if (isCAdES && isTimeStampSignature)
                    {
                        Console.WriteLine("LTA signature.");
                    }
                    else
                    {
                        Console.WriteLine("LTV signature.");
                    }
                }
                else
                {
                    Console.WriteLine("No LTV signature.");
                }
            }
        }
        else
        {
            Console.WriteLine("Signature is not valid.");
        }
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

// Load the signed PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Signed PDF.pdf");

// Get the PDF form
PdfLoadedForm form = loadedDocument.Form;

// Initialize flag to detect timestamp signatures
bool isTimeStampSignature = false;

// Loop through all form fields in reverse
for (int i = form.Fields.Count - 1; i >= 0; i--)
{
    PdfLoadedField field = form.Fields[i] as PdfLoadedField;

    // Check if the field is a signature field
    if (field is PdfLoadedSignatureField)
    {
        PdfLoadedSignatureField signatureField = field as PdfLoadedSignatureField;
        Console.WriteLine("Signature field name: " + signatureField.Name);

        // Validate the signature
        PdfSignatureValidationResult result = signatureField.ValidateSignature();

        if (result != null)
        {
            // Check if it's a timestamp signature
            if (result.TimeStampInformation != null && result.TimeStampInformation.IsDocumentTimeStamp)
            {
                isTimeStampSignature = true;
                Console.WriteLine("Signature is a time stamp signature.");
            }
            else
            {
                bool isCAdES = false;

                // Check if the cryptographic standard is CAdES
                if (result.CryptographicStandard == CryptographicStandard.CADES)
                {
                    isCAdES = true;
                }

                // Check if LTV (Long-Term Validation) is enabled
                if (result.LtvVerificationInfo.IsLtvEnabled)
                {
                    // Identify the type of long-term signature
                    if (isCAdES && isTimeStampSignature)
                    {
                        Console.WriteLine("LTA signature.");
                    }
                    else
                    {
                        Console.WriteLine("LTV signature.");
                    }
                }
                else
                {
                    Console.WriteLine("No LTV signature.");
                }
            }
        }
        else
        {
            Console.WriteLine("Signature is not valid.");
        }
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

' Load the signed PDF document
Dim loadedDocument As New PdfLoadedDocument("Signed PDF.pdf")

' Get the PDF form
Dim form As PdfLoadedForm = loadedDocument.Form

' Initialize flag to detect timestamp signatures
Dim isTimeStampSignature As Boolean = False

' Loop through all form fields in reverse
For i As Integer = form.Fields.Count - 1 To 0 Step -1
    Dim field As PdfLoadedField = TryCast(form.Fields(i), PdfLoadedField)

    ' Check if the field is a signature field
    If TypeOf field Is PdfLoadedSignatureField Then
        Dim signatureField As PdfLoadedSignatureField = CType(field, PdfLoadedSignatureField)
        Console.WriteLine("Signature field name: " & signatureField.Name)

        ' Validate the signature
        Dim result As PdfSignatureValidationResult = signatureField.ValidateSignature()

        If result IsNot Nothing Then
            ' Check if it's a timestamp signature
            If result.TimeStampInformation IsNot Nothing AndAlso result.TimeStampInformation.IsDocumentTimeStamp Then
                isTimeStampSignature = True
                Console.WriteLine("Signature is a time stamp signature.")
            Else
                Dim isCAdES As Boolean = False

                ' Check if the cryptographic standard is CAdES
                If result.CryptographicStandard = CryptographicStandard.CADES Then
                    isCAdES = True
                End If

                ' Check if LTV (Long-Term Validation) is enabled
                If result.LtvVerificationInfo.IsLtvEnabled Then
                    ' Identify the type of long-term signature
                    If isCAdES AndAlso isTimeStampSignature Then
                        Console.WriteLine("LTA signature.")
                    Else
                        Console.WriteLine("LTV signature.")
                    End If
                Else
                    Console.WriteLine("No LTV signature.")
                End If
            End If
        Else
            Console.WriteLine("Signature is not valid.")
        End If
    End If
Next

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Validate-the-digitally-signed-PDF-signature/.NET).

## Understand signature validation results

The [PdfSignatureValidationResult](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html) class returned by `ValidateSignature` and `ValidateSignatures` exposes the following properties.

| Property | Meaning |
|---|---|
| [IsSignatureValid](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html#Syncfusion_Pdf_Security_PdfSignatureValidationResult_IsSignatureValid) | Overall result: integrity, chain, and revocation checks all passed. |
| [SignatureStatus](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html#Syncfusion_Pdf_Security_PdfSignatureValidationResult_SignatureStatus) | Status of the signature. |
| [IsDocumentModified](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html#Syncfusion_Pdf_Security_PdfSignatureValidationResult_IsDocumentModified) | The document changed after this signature was applied. |
| [TimeStampInformation](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html#Syncfusion_Pdf_Security_PdfSignatureValidationResult_TimeStampInformation) | Timestamp time, policy ID, signer certificate, and validity. `null` when the signature has no timestamp. |
| [LtvVerificationInfo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html#Syncfusion_Pdf_Security_PdfSignatureValidationResult_LtvVerificationInfo) | Whether LTV is enabled and whether OCSP and CRL data are embedded. |
| `TrustedListResult` | EU trusted-list result. `null` when no trusted-list provider was used. See [Use trusted lists during PDF signature validation](#use-trusted-lists-during-pdf-signature-validation). |
| `EtsiValidationResult` | ETSI EN 319 102-1 indication, sub-indication, best signature time, certificate chain, time-stamps, validation process, and coded validation log. `null` unless `EtsiValidationPolicy` is set and the field is signed. |

Accept a signature only when `IsSignatureValid` is `true` and `IsDocumentModified` is `false`. When you use trusted lists, also check `TrustedListResult`.

## Customized revocation validation

Customize revocation validation using the [PdfSignatureValidationOptions](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfSignatureValidationOptions.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Customized-revocation-validation/.NET/Customized-revocation-validation/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

// Gets the signature field
PdfLoadedSignatureField signatureField = document.Form.Fields[0] as PdfLoadedSignatureField;

// Signature validation options
PdfSignatureValidationOptions options = new PdfSignatureValidationOptions();

// Sets the revocation type
options.RevocationValidationType = RevocationValidationType.Crl;

// Validate signature and get validation result
PdfSignatureValidationResult result = signatureField.ValidateSignature(options);

//Check whether the CRL is revoked
if (result.RevocationResult.IsRevokedCRL)
{
    Console.WriteLine("CRL is revoked");
}
else
{
    Console.WriteLine("CRL is not revoked");
}

// Closes the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

// Gets the signature field
PdfLoadedSignatureField signatureField = document.Form.Fields[0] as PdfLoadedSignatureField;

// Signature validation options
PdfSignatureValidationOptions options = new PdfSignatureValidationOptions();

// Sets the revocation type
options.RevocationValidationType = RevocationValidationType.Crl;

// Validate signature and get validation result
PdfSignatureValidationResult result = signatureField.ValidateSignature(options);

//Check whether the CRL is revoked
if (result.RevocationResult.IsRevokedCRL)
{
    Console.WriteLine("CRL is revoked");
}
else
{
    Console.WriteLine("CRL is not revoked");
}

// Closes the document
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

' Gets the stream from the document
Dim documentStream As New FileStream(Path.GetFullPath("Data/Input.pdf"), FileMode.Open, FileAccess.Read)

' Loads an existing signed PDF document
Dim document As New PdfLoadedDocument(documentStream)

' Gets the signature field
Dim signatureField As PdfLoadedSignatureField = TryCast(document.Form.Fields(0), PdfLoadedSignatureField)

' Signature validation options
Dim options As New PdfSignatureValidationOptions()

' Sets the revocation type
options.RevocationValidationType = RevocationValidationType.Crl

' Validate signature and get validation result
Dim result As PdfSignatureValidationResult = signatureField.ValidateSignature(options)

' Check whether the CRL is revoked
If result.RevocationResult.IsRevokedCRL Then
    Console.WriteLine("CRL is revoked")
Else
    Console.WriteLine("CRL is not revoked")
End If

' Closes the document
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Customized-revocation-validation/).

## External OCSP and CRL data for PDF signature validation

Set `PdfSignatureValidationOptions.OCSPResponseData` and `CRLResponseData` in `Syncfusion.Pdf.Parsing` to supply external revocation evidence. It supplements evidence in the signature and DSS. Both default to null; unusable items are ignored. Supplied data alone does not prove signature validity or complete revocation coverage.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Collections.Generic;
using System.IO;
using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions();
options.OCSPResponseData = new List<byte[]>
{
    File.ReadAllBytes("signer_ocsp.der")
};
options.CRLResponseData = new List<byte[]>
{
    File.ReadAllBytes("issuer_crl.der")
};

using (PdfLoadedDocument document = new PdfLoadedDocument("signed_document.pdf"))
{
    PdfLoadedSignatureField signatureField =
        document.Form.Fields["Signature1"] as PdfLoadedSignatureField;
    if (signatureField != null)
    {
        PdfSignatureValidationResult result = signatureField.ValidateSignature(options);
        Console.WriteLine("Signature valid: " + result.IsSignatureValid);
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Collections.Generic;
using System.IO;
using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions();
options.OCSPResponseData = new List<byte[]>
{
    File.ReadAllBytes("signer_ocsp.der")
};
options.CRLResponseData = new List<byte[]>
{
    File.ReadAllBytes("issuer_crl.der")
};

using (PdfLoadedDocument document = new PdfLoadedDocument("signed_document.pdf"))
{
    PdfLoadedSignatureField signatureField =
        document.Form.Fields["Signature1"] as PdfLoadedSignatureField;
    if (signatureField != null)
    {
        PdfSignatureValidationResult result = signatureField.ValidateSignature(options);
        Console.WriteLine("Signature valid: " + result.IsSignatureValid);
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Collections.Generic
Imports System.IO
Imports Syncfusion.Pdf.Interactive
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

Dim options As New PdfSignatureValidationOptions()
options.OCSPResponseData = New List(Of Byte()) From {
    File.ReadAllBytes("signer_ocsp.der")
}
options.CRLResponseData = New List(Of Byte()) From {
    File.ReadAllBytes("issuer_crl.der")
}

Using document As New PdfLoadedDocument("signed_document.pdf")
    Dim signatureField As PdfLoadedSignatureField =
        TryCast(document.Form.Fields("Signature1"), PdfLoadedSignatureField)
    If signatureField IsNot Nothing Then
        Dim result As PdfSignatureValidationResult = signatureField.ValidateSignature(options)
        Console.WriteLine("Signature valid: " & result.IsSignatureValid.ToString())
    End If
End Using

{% endhighlight %}

{% endtabs %}


## Long Term Validation (LTV) information

Check LTV status and retrieve the embedded CRL and OCSP details of a digital signature using the [LtvVerificationInfo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignatureValidationResult.html#Syncfusion_Pdf_Security_PdfSignatureValidationResult_LtvVerificationInfo) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Get-LTV-information/.NET/Get-LTV-information/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

// Gets the signature field
PdfLoadedSignatureField signatureField = document.Form.Fields[0] as PdfLoadedSignatureField;

// Validates signature and get validation result
PdfSignatureValidationResult result = signatureField.ValidateSignature();

// Gets the LTV verification Information.
LtvVerificationInfo ltvVerificationInfo = result.LtvVerificationInfo;

// Checks whether the signature document LTV is enabled.
bool isLtvEnabled = ltvVerificationInfo.IsLtvEnabled;

// Checks whether the signature document has CRL embedded.
bool isCrlEmbedded = ltvVerificationInfo.IsCrlEmbedded;

// Checks whether the signature document has OCSP embedded.
bool isOcspEmbedded = ltvVerificationInfo.IsOcspEmbedded;

Console.WriteLine("LTV enabled: " + isLtvEnabled);
Console.WriteLine("CRL embedded: " + isCrlEmbedded);
Console.WriteLine("OCSP embedded: " + isOcspEmbedded);

// Closes the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

// Gets the signature field
PdfLoadedSignatureField signatureField = document.Form.Fields[0] as PdfLoadedSignatureField;

// Validates signature and get validation result
PdfSignatureValidationResult result = signatureField.ValidateSignature();

// Gets the LTV verification Information.
LtvVerificationInfo ltvVerificationInfo = result.LtvVerificationInfo;

// Checks whether the signature document LTV is enabled.
bool isLtvEnabled = ltvVerificationInfo.IsLtvEnabled;

// Checks whether the signature document has CRL embedded.
bool isCrlEmbedded = ltvVerificationInfo.IsCrlEmbedded;

// Checks whether the signature document has OCSP embedded.
bool isOcspEmbedded = ltvVerificationInfo.IsOcspEmbedded;

Console.WriteLine("LTV enabled: " + isLtvEnabled);
Console.WriteLine("CRL embedded: " + isCrlEmbedded);
Console.WriteLine("OCSP embedded: " + isOcspEmbedded);

// Closes the document
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

' Loads an existing signed PDF document
Dim document As New PdfLoadedDocument("Input.pdf")

' Gets the signature field
Dim signatureField As PdfLoadedSignatureField = TryCast(document.Form.Fields(0), PdfLoadedSignatureField)

' Validates signature and get validation result
Dim result As PdfSignatureValidationResult = signatureField.ValidateSignature()

' Gets the LTV verification Information.
Dim ltvVerificationInfo As LtvVerificationInfo = result.LtvVerificationInfo

' Checks whether the signature document LTV is enabled.
Dim isLtvEnabled As Boolean = ltvVerificationInfo.IsLtvEnabled

' Checks whether the signature document has CRL embedded.
Dim isCrlEmbedded As Boolean = ltvVerificationInfo.IsCrlEmbedded

' Checks whether the signature document has OCSP embedded.
Dim isOcspEmbedded As Boolean = ltvVerificationInfo.IsOcspEmbedded

Console.WriteLine("LTV enabled: " & isLtvEnabled)
Console.WriteLine("CRL embedded: " & isCrlEmbedded)
Console.WriteLine("OCSP embedded: " & isOcspEmbedded)

' Closes the document
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Get-LTV-information/).

## ETSI EN 319 102-1 signature validation

The ETSI EN 319 102-1 validation model returns a standards-based indication separately from legacy validation properties. Enable it by assigning a `PdfEtsiValidationPolicy` to `PdfSignatureValidationOptions.EtsiValidationPolicy`, then inspect `PdfSignatureValidationResult.EtsiValidationResult` (which is `null` unless a policy is set and the field is signed).

| `PdfEtsiValidationPolicy` member | Default | Notes |
|---|---|---|
| `AcceptedDigestAlgorithms` | `SHA256`, `SHA384`, `SHA512`, `SHAKE128`, `SHAKE256` | An empty list accepts no digest algorithms. |
| `MinimumRsaKeySizeInBits` | `2048` | Negative values throw `ArgumentOutOfRangeException`. |
| `MinimumEcKeySizeInBits` | `256` | Negative values throw `ArgumentOutOfRangeException`. |
| `MaximumRevocationDataAge` | `null` | No age limit by default; negative values throw `ArgumentOutOfRangeException`. |
| `AllowClaimedSigningTime` | `false` | Uses trusted time-stamps or current time instead of claimed signing time. |
| `ClockSkewTolerance` | `5 minutes` | Negative values throw `ArgumentOutOfRangeException`. |
| `DigestAlgorithmExpiryDates` | Empty | Get-only UTC expiry map for retired digest algorithms. |
| `RsaKeySizeExpiryDates` | Empty | Get-only UTC expiry map for RSA key sizes (bits). |
| `EcKeySizeExpiryDates` | Empty | Get-only UTC expiry map for EC key sizes (bits). |

The following example validates a signed PDF using `PdfEtsiValidationPolicy` with an intermediate certificate supplied through `AdditionalCertificates`, offline revocation data, and network access disabled.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

X509Certificate2Collection roots = new X509Certificate2Collection
{
    X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer")
};

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    ValidateRevocationStatus = true,
    RevocationValidationType = RevocationValidationType.Both,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false },
    EtsiValidationPolicy = new PdfEtsiValidationPolicy
    {
        MinimumRsaKeySizeInBits = 2048,
        MinimumEcKeySizeInBits = 256,
        ClockSkewTolerance = TimeSpan.FromMinutes(5)
    }
};
options.AdditionalCertificates.Add(X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer"));

PdfSignatureValidationResult result = field.ValidateSignature(roots, options);
PdfEtsiValidationResult etsi = result.EtsiValidationResult;

Console.WriteLine("SignatureStatus: " + result.SignatureStatus);
Console.WriteLine("Indication: " + etsi.Indication + ", SubIndication: " + etsi.SubIndication);
Console.WriteLine("ValidationProcess: " + etsi.ValidationProcess + ", ChainCount: " + etsi.CertificateChain.Count);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

X509Certificate2Collection roots = new X509Certificate2Collection
{
    X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer")
};

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    ValidateRevocationStatus = true,
    RevocationValidationType = RevocationValidationType.Both,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false },
    EtsiValidationPolicy = new PdfEtsiValidationPolicy
    {
        MinimumRsaKeySizeInBits = 2048,
        MinimumEcKeySizeInBits = 256,
        ClockSkewTolerance = TimeSpan.FromMinutes(5)
    }
};
options.AdditionalCertificates.Add(X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer"));

PdfSignatureValidationResult result = field.ValidateSignature(roots, options);
PdfEtsiValidationResult etsi = result.EtsiValidationResult;

Console.WriteLine("SignatureStatus: " + result.SignatureStatus);
Console.WriteLine("Indication: " + etsi.Indication + ", SubIndication: " + etsi.SubIndication);
Console.WriteLine("ValidationProcess: " + etsi.ValidationProcess + ", ChainCount: " + etsi.CertificateChain.Count);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Collections.Generic
Imports System.IO
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

Using stream As FileStream = File.OpenRead("Data/SignedWithLtv.pdf")
    Using document As New PdfLoadedDocument(stream)
        Dim field As PdfLoadedSignatureField = DirectCast(document.Form.Fields(0), PdfLoadedSignatureField)

        Dim roots As New X509Certificate2Collection() From {
            X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer")
        }

        Dim options As New PdfSignatureValidationOptions() With {
            .ValidateRevocationStatus = True,
            .RevocationValidationType = RevocationValidationType.Both,
            .OCSPResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_ocsp.der"),
                File.ReadAllBytes("Data/intermediate_ocsp.der")
            },
            .CRLResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_crl.der"),
                File.ReadAllBytes("Data/intermediate_ca_crl.der")
            },
            .NetworkSettings = New PdfValidationNetworkSettings() With {.AllowNetworkAccess = False},
            .EtsiValidationPolicy = New PdfEtsiValidationPolicy() With {
                .MinimumRsaKeySizeInBits = 2048,
                .MinimumEcKeySizeInBits = 256,
                .ClockSkewTolerance = TimeSpan.FromMinutes(5)
            }
        }
        options.AdditionalCertificates.Add(X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer"))

        Dim result As PdfSignatureValidationResult = field.ValidateSignature(roots, options)
        Dim etsi As PdfEtsiValidationResult = result.EtsiValidationResult

        Console.WriteLine("SignatureStatus: " & result.SignatureStatus.ToString())
        Console.WriteLine("Indication: " & etsi.Indication.ToString() & ", SubIndication: " & etsi.SubIndication.ToString())
        Console.WriteLine("ValidationProcess: " & etsi.ValidationProcess.ToString() & ", ChainCount: " & etsi.CertificateChain.Count)
    End Using
End Using

{% endhighlight %}

{% endtabs %}

N> This and the following new samples use `X509CertificateLoader.LoadCertificateFromFile`, which requires .NET 9 or later. On .NET 8 and .NET Framework, replace it with `new X509Certificate2(path)`. The new C# samples (including the Windows-specific tabs) also use modern C# syntax such as `using` declarations, nullable annotations, switch expressions, and top-level statements with trailing helper classes.

Expected output:

{% highlight text %}
SignatureStatus: Valid
Indication: TotalPassed, SubIndication: None
ValidationProcess: Basic, ChainCount: 3
{% endhighlight %}

Interpret `Indication` and `SubIndication` together: `TotalPassed` means checks passed, `TotalFailed` means a conclusive check failed, and `Indeterminate` means the outcome could not be established. `BestSignatureTimeSource` reports whether time came from a trusted timestamp (`TimeStamp`), claimed signing time (`SigningTime`), or current UTC time (`CurrentTime`). `CertificateChain` is ordered leaf first and trust anchor last; `TimeStamps` contains `Signature`, `Content`, and `Document` entries (`PdfEtsiTimeStampKind`).

## ETSI long-term validation (EN 319 102-1 §5.6)

After basic, timestamp, and validation-with-time (§5.2–§5.5), ETSI validation runs the long-term validation process in EN 319 102-1 §5.6 for signature fields. For a standalone document time-stamp field whose time-stamp `SubIndication` (§5.4) is resolvable and which is covered by later document time-stamps, the library runs past-signature validation and logs `ETSI-I-LTA-PERFORMED` while keeping `ValidationProcess` set to `TimeStamp`; covering document time-stamps are also resolved during a signature's LTA run.

`ValidationProcess` becomes `LongTermValidation` only when both conditions hold:

* Validation with time (§5.5) returned one of the resolvable `Indeterminate` sub-indications: `RevokedNoPoe`, `RevokedCaNoPoe`, `OutOfBoundsNoPoe`, `OutOfBoundsNotRevoked`, `RevocationOutOfBoundsNoPoe`, or `CryptoConstraintsFailureNoPoe`.
* At least one document time-stamp from a later revision covers the signature.

If §5.5 returned one of those six sub-indications and no covering document time-stamp exists, the result remains `Indeterminate` and `ValidationLog` includes `ETSI-I-LTA-NOT-PERFORMED`. Proofs of existence (POE) are read from signature time-stamps, later document time-stamps, the DSS, and supplied `OCSPResponseData` / `CRLResponseData`.

| Code | Meaning |
|---|---|
| `ETSI-I-LTA-PERFORMED` | §5.6 executed for the signature field. |
| `ETSI-I-LTA-NOT-PERFORMED` | §5.5 returned a resolvable `Indeterminate` sub-indication, but no later covering document time-stamp exists. |
| `ETSI-I-LTA-POE` | A proof of existence was found with its time. |
| `ETSI-I-BST` | Best-signature-time and its proof-of-existence source. |
| `ETSI-I-RESOLVED` | §5.6 resolved the failing check. |
| `ETSI-I-LTA-TST` / `ETSI-I-LTA-TST-IGNORED` | A time-stamp token was used or ignored as a proof of existence. |
| `ETSI-I-LTA-VRI-TS-IGNORED` | A VRI `/TS` entry was ignored as a proof of existence. |
| `ETSI-I-LTA-SLIDE` | Control time moved forward (for example, due to freshness). |

When §5.6 cannot resolve the failure, `ValidationLog` records `ETSI-E-LTA-*` error codes (such as `ETSI-E-LTA-NO-POE`, `ETSI-E-LTA-NOT-RESOLVED`, `ETSI-E-LTA-ALGORITHM`, `ETSI-E-LTA-CONSTRAINTS`, `ETSI-E-LTA-NO-CHAIN`, `ETSI-E-LTA-NO-COMMON-VALIDITY`, `ETSI-E-LTA-PAST-CERT`, `ETSI-E-LTA-PATH`, or `ETSI-E-LTA-REVOCATION-POE`) or `ETSI-W-LTA-HASH-UNRELIABLE`.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

X509Certificate2Collection roots = new X509Certificate2Collection
{
    X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer"),
    X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer")
};

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    ValidateRevocationStatus = true,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false },
    EtsiValidationPolicy = new PdfEtsiValidationPolicy()
};

PdfSignatureValidationResult result = field.ValidateSignature(roots, options);
PdfEtsiValidationResult etsi = result.EtsiValidationResult;

int ltaEntryCount = 0;
foreach (string entry in etsi.ValidationLog)
{
    if (entry.StartsWith("ETSI-I-LTA", StringComparison.Ordinal) ||
        entry.StartsWith("ETSI-E-LTA", StringComparison.Ordinal) ||
        entry.StartsWith("ETSI-W-LTA", StringComparison.Ordinal))
    {
        ltaEntryCount++;
        Console.WriteLine(entry);
    }
}
Console.WriteLine("Indication: " + etsi.Indication + ", ValidationProcess: " + etsi.ValidationProcess + ", LtaLogEntries: " + ltaEntryCount);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

X509Certificate2Collection roots = new X509Certificate2Collection
{
    X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer"),
    X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer")
};

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    ValidateRevocationStatus = true,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false },
    EtsiValidationPolicy = new PdfEtsiValidationPolicy()
};

PdfSignatureValidationResult result = field.ValidateSignature(roots, options);
PdfEtsiValidationResult etsi = result.EtsiValidationResult;

int ltaEntryCount = 0;
foreach (string entry in etsi.ValidationLog)
{
    if (entry.StartsWith("ETSI-I-LTA", StringComparison.Ordinal) ||
        entry.StartsWith("ETSI-E-LTA", StringComparison.Ordinal) ||
        entry.StartsWith("ETSI-W-LTA", StringComparison.Ordinal))
    {
        ltaEntryCount++;
        Console.WriteLine(entry);
    }
}
Console.WriteLine("Indication: " + etsi.Indication + ", ValidationProcess: " + etsi.ValidationProcess + ", LtaLogEntries: " + ltaEntryCount);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Collections.Generic
Imports System.IO
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

Using stream As FileStream = File.OpenRead("Data/SignedWithLtv.pdf")
    Using document As New PdfLoadedDocument(stream)
        Dim field As PdfLoadedSignatureField = DirectCast(document.Form.Fields(0), PdfLoadedSignatureField)

        Dim roots As New X509Certificate2Collection() From {
            X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer"),
            X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer")
        }

        Dim options As New PdfSignatureValidationOptions() With {
            .ValidateRevocationStatus = True,
            .OCSPResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_ocsp.der"),
                File.ReadAllBytes("Data/intermediate_ocsp.der")
            },
            .CRLResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_crl.der"),
                File.ReadAllBytes("Data/intermediate_ca_crl.der")
            },
            .NetworkSettings = New PdfValidationNetworkSettings() With {.AllowNetworkAccess = False},
            .EtsiValidationPolicy = New PdfEtsiValidationPolicy()
        }

        Dim result As PdfSignatureValidationResult = field.ValidateSignature(roots, options)
        Dim etsi As PdfEtsiValidationResult = result.EtsiValidationResult

        Dim ltaEntryCount As Integer = 0
        For Each entry As String In etsi.ValidationLog
            If entry.StartsWith("ETSI-I-LTA", StringComparison.Ordinal) OrElse
               entry.StartsWith("ETSI-E-LTA", StringComparison.Ordinal) OrElse
               entry.StartsWith("ETSI-W-LTA", StringComparison.Ordinal) Then
                ltaEntryCount += 1
                Console.WriteLine(entry)
            End If
        Next
        Console.WriteLine("Indication: " & etsi.Indication.ToString() & ", ValidationProcess: " & etsi.ValidationProcess.ToString() & ", LtaLogEntries: " & ltaEntryCount)
    End Using
End Using

{% endhighlight %}

{% endtabs %}

Expected output (the sample PDF passes §5.5 directly and has no covering document time-stamp):

{% highlight text %}
Indication: TotalPassed, ValidationProcess: Basic, LtaLogEntries: 0
{% endhighlight %}

To preserve an expired or retired-algorithm signature for §5.6, add a document time-stamp as described in [Digitally sign a PDF document using long-term archive timestamps (LTA)](#digitally-sign-a-pdf-document-using-long-term-archive-timestamps-lta).

### Configure algorithm expiry dates

Configure expiry dates on `DigestAlgorithmExpiryDates`, `RsaKeySizeExpiryDates`, and `EcKeySizeExpiryDates` so §5.6 treats retired algorithms or key sizes as reliable when a proof of existence is on or before the configured date.

* All three dictionaries are get-only and empty by default.
* Dates are UTC and inclusive (`DateTimeKind.Local` is converted to UTC; `Unspecified` is treated as UTC).
* `DigestAlgorithmExpiryDates` entries for algorithms still in `AcceptedDigestAlgorithms` are ignored.
* For RSA and EC keys, the largest configured size less than or equal to the actual key size applies.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

PdfEtsiValidationPolicy policy = new PdfEtsiValidationPolicy();
policy.DigestAlgorithmExpiryDates[DigestAlgorithm.SHA1] = new DateTime(2017, 1, 1, 0, 0, 0, DateTimeKind.Utc);
policy.RsaKeySizeExpiryDates[1024] = new DateTime(2014, 1, 1, 0, 0, 0, DateTimeKind.Utc);
policy.EcKeySizeExpiryDates[192] = new DateTime(2020, 1, 1, 0, 0, 0, DateTimeKind.Utc);

X509Certificate2Collection roots = new X509Certificate2Collection
{
    X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer"),
    X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer")
};

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    ValidateRevocationStatus = true,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false },
    EtsiValidationPolicy = policy
};

PdfSignatureValidationResult result = field.ValidateSignature(roots, options);
PdfEtsiValidationResult etsi = result.EtsiValidationResult;
Console.WriteLine("Indication: " + etsi.Indication + ", SubIndication: " + etsi.SubIndication + ", Process: " + etsi.ValidationProcess);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

PdfEtsiValidationPolicy policy = new PdfEtsiValidationPolicy();
policy.DigestAlgorithmExpiryDates[DigestAlgorithm.SHA1] = new DateTime(2017, 1, 1, 0, 0, 0, DateTimeKind.Utc);
policy.RsaKeySizeExpiryDates[1024] = new DateTime(2014, 1, 1, 0, 0, 0, DateTimeKind.Utc);
policy.EcKeySizeExpiryDates[192] = new DateTime(2020, 1, 1, 0, 0, 0, DateTimeKind.Utc);

X509Certificate2Collection roots = new X509Certificate2Collection
{
    X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer"),
    X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer")
};

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    ValidateRevocationStatus = true,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false },
    EtsiValidationPolicy = policy
};

PdfSignatureValidationResult result = field.ValidateSignature(roots, options);
PdfEtsiValidationResult etsi = result.EtsiValidationResult;
Console.WriteLine("Indication: " + etsi.Indication + ", SubIndication: " + etsi.SubIndication + ", Process: " + etsi.ValidationProcess);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Collections.Generic
Imports System.IO
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

Using stream As FileStream = File.OpenRead("Data/SignedWithLtv.pdf")
    Using document As New PdfLoadedDocument(stream)
        Dim field As PdfLoadedSignatureField = DirectCast(document.Form.Fields(0), PdfLoadedSignatureField)

        Dim policy As New PdfEtsiValidationPolicy()
        policy.DigestAlgorithmExpiryDates(DigestAlgorithm.SHA1) = New DateTime(2017, 1, 1, 0, 0, 0, DateTimeKind.Utc)
        policy.RsaKeySizeExpiryDates(1024) = New DateTime(2014, 1, 1, 0, 0, 0, DateTimeKind.Utc)
        policy.EcKeySizeExpiryDates(192) = New DateTime(2020, 1, 1, 0, 0, 0, DateTimeKind.Utc)

        Dim roots As New X509Certificate2Collection() From {
            X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer"),
            X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer")
        }

        Dim options As New PdfSignatureValidationOptions() With {
            .ValidateRevocationStatus = True,
            .OCSPResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_ocsp.der"),
                File.ReadAllBytes("Data/intermediate_ocsp.der")
            },
            .CRLResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_crl.der"),
                File.ReadAllBytes("Data/intermediate_ca_crl.der")
            },
            .NetworkSettings = New PdfValidationNetworkSettings() With {.AllowNetworkAccess = False},
            .EtsiValidationPolicy = policy
        }

        Dim result As PdfSignatureValidationResult = field.ValidateSignature(roots, options)
        Dim etsi As PdfEtsiValidationResult = result.EtsiValidationResult
        Console.WriteLine("Indication: " & etsi.Indication.ToString() & ", SubIndication: " & etsi.SubIndication.ToString() & ", Process: " & etsi.ValidationProcess.ToString())
    End Using
End Using

{% endhighlight %}

{% endtabs %}

Expected output:

{% highlight text %}
Indication: TotalPassed, SubIndication: None, Process: Basic
{% endhighlight %}

## Validate certificates using the EU List of Trusted Lists (LOTL)

`PdfTrustedListProvider` in `Syncfusion.Pdf.Security` authenticates the EU LOTL and referenced national lists (ETSI TS 119 612) to evaluate certificate trust and eIDAS qualification. Accepting a PDF signature also requires revocation and signature integrity checks.

### Load trusted lists and validate a certificate

Configure a writable cache in `PdfTrustedListSettings`, create the provider, and call `Load()`. Check the load result, then call `ValidateCertificate` with the certificate and validation options.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

// 1. Initialize and load EU List of Trusted Lists
PdfTrustedListSettings settings = new PdfTrustedListSettings();
settings.CacheDirectory = @"C:\AppData\LOTLCache";
settings.CacheValidity = TimeSpan.FromDays(7);
settings.IncludedCountries.Add("DE"); // Germany
settings.IncludedCountries.Add("FR"); // France

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load();
PdfTrustedListLoadResult loadResult = provider.LoadResult;

if (loadResult.Status == PdfTrustedListStatus.Valid || loadResult.Status == PdfTrustedListStatus.PartiallyValid)
{
    // 2. Validate signer certificate against qualified trust services
    X509Certificate2 cert = new X509Certificate2("eidas_signer.cer");
    PdfTrustedCertificateValidationOptions valOptions = new PdfTrustedCertificateValidationOptions();
    valOptions.Usage = PdfTrustedCertificateUsage.Signature;

    PdfTrustedListValidationResult valResult = provider.ValidateCertificate(cert, valOptions);

    Console.WriteLine($"EU Trust Status: {valResult.IsTrusted}, Qualified: {valResult.IsQualified}");
    if (valResult.TrustedService != null)
    {
        Console.WriteLine($"TSP Name: {valResult.TrustedService.ServiceProviderName}");
        Console.WriteLine($"Service Name: {valResult.TrustedService.ServiceName}");
        Console.WriteLine($"Service Type: {valResult.TrustedService.ServiceType}");
        Console.WriteLine($"Status: {valResult.TrustedService.ServiceStatus}");
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

// 1. Initialize and load EU List of Trusted Lists
PdfTrustedListSettings settings = new PdfTrustedListSettings();
settings.CacheDirectory = @"C:\AppData\LOTLCache";
settings.CacheValidity = TimeSpan.FromDays(7);
settings.IncludedCountries.Add("DE"); // Germany
settings.IncludedCountries.Add("FR"); // France

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load();
PdfTrustedListLoadResult loadResult = provider.LoadResult;

if (loadResult.Status == PdfTrustedListStatus.Valid || loadResult.Status == PdfTrustedListStatus.PartiallyValid)
{
    // 2. Validate signer certificate against qualified trust services
    X509Certificate2 cert = new X509Certificate2("eidas_signer.cer");
    PdfTrustedCertificateValidationOptions valOptions = new PdfTrustedCertificateValidationOptions();
    valOptions.Usage = PdfTrustedCertificateUsage.Signature;

    PdfTrustedListValidationResult valResult = provider.ValidateCertificate(cert, valOptions);

    Console.WriteLine($"EU Trust Status: {valResult.IsTrusted}, Qualified: {valResult.IsQualified}");
    if (valResult.TrustedService != null)
    {
        Console.WriteLine($"TSP Name: {valResult.TrustedService.ServiceProviderName}");
        Console.WriteLine($"Service Name: {valResult.TrustedService.ServiceName}");
        Console.WriteLine($"Service Type: {valResult.TrustedService.ServiceType}");
        Console.WriteLine($"Status: {valResult.TrustedService.ServiceStatus}");
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Security

Dim settings As New PdfTrustedListSettings()
settings.CacheDirectory = "C:\AppData\LOTLCache"
settings.CacheValidity = TimeSpan.FromDays(7)

settings.IncludedCountries.Add("DE") ' Germany
settings.IncludedCountries.Add("FR") ' France

Dim provider As New PdfTrustedListProvider(settings)
provider.Load()

Dim loadResult As PdfTrustedListLoadResult = provider.LoadResult

If loadResult.Status = PdfTrustedListStatus.Valid OrElse
   loadResult.Status = PdfTrustedListStatus.PartiallyValid Then

    ' 2. Validate signer certificate against qualified trust services
    Dim cert As New X509Certificate2("eidas_signer.cer")

    Dim valOptions As New PdfTrustedCertificateValidationOptions()
    valOptions.Usage = PdfTrustedCertificateUsage.Signature

    Dim valResult As PdfTrustedListValidationResult =
        provider.ValidateCertificate(cert, valOptions)

    Console.WriteLine($"EU Trust Status: {valResult.IsTrusted}, Qualified: {valResult.IsQualified}")

    If valResult.TrustedService IsNot Nothing Then
        Console.WriteLine($"TSP Name: {valResult.TrustedService.ServiceProviderName}")
        Console.WriteLine($"Service Name: {valResult.TrustedService.ServiceName}")
        Console.WriteLine($"Service Type: {valResult.TrustedService.ServiceType}")
        Console.WriteLine($"Status: {valResult.TrustedService.ServiceStatus}")
    End If
End If

{% endhighlight %}

{% endtabs %}

N> Successful loading does not mean a certificate is trusted. Inspect `PdfTrustedListValidationResult.IsTrusted`, `IsQualified`, `TrustedService`, `CertificatePath`, `Errors`, and `Warnings`. Certificate trust alone proves neither PDF signature validity nor qualified electronic signature status.


### Load trusted lists offline

Set `AllowOnlineFetch` and `AutoRefresh` to `false`, then call `provider.Load(directoryPath)` with local LOTL and national list XML files. These files are still authenticated; provision and update them through a trusted process.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings();
settings.AllowOnlineFetch = false;
settings.AutoRefresh = false;
settings.CountryFailureAction = PdfTrustedListCountryFailureAction.Throw;

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load(Path.Combine(Environment.CurrentDirectory, "TrustedLists"));
PdfTrustedListLoadResult loadResult = provider.LoadResult;
Console.WriteLine("Load status: " + loadResult.Status);

if (loadResult.Status == PdfTrustedListStatus.Valid)
{
    using (X509Certificate2 certificate = new X509Certificate2("signer.cer"))
    {
        PdfTrustedCertificateValidationOptions options =
            new PdfTrustedCertificateValidationOptions();
        options.Usage = PdfTrustedCertificateUsage.Signature;
        options.ValidationTime = DateTime.UtcNow;
        // Trusted-list options do not expose revocation controls; use PdfCertificateValidator for offline revocation validation.

        PdfTrustedListValidationResult result =
            provider.ValidateCertificate(certificate, options);
        Console.WriteLine($"Certificate trusted: {result.IsTrusted}, Qualified: {result.IsQualified}");
        foreach (PdfTrustedCertificatePathElement entry in result.CertificatePath)
        {
            Console.WriteLine($"{entry.Certificate.Subject}: source={entry.Source}, trust anchor={entry.IsTrustAnchor}");
        }
        foreach (PdfSignatureValidationException error in result.Errors)
        {
            Console.WriteLine(error.Message);
        }
        foreach (string warning in result.Warnings)
        {
            Console.WriteLine(warning);
        }
    }
}
else
{
    foreach (string error in loadResult.Errors)
    {
        Console.WriteLine(error);
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings();
settings.AllowOnlineFetch = false;
settings.AutoRefresh = false;
settings.CountryFailureAction = PdfTrustedListCountryFailureAction.Throw;

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load(Path.Combine(Environment.CurrentDirectory, "TrustedLists"));
PdfTrustedListLoadResult loadResult = provider.LoadResult;
Console.WriteLine("Load status: " + loadResult.Status);

if (loadResult.Status == PdfTrustedListStatus.Valid)
{
    using (X509Certificate2 certificate = new X509Certificate2("signer.cer"))
    {
        PdfTrustedCertificateValidationOptions options =
            new PdfTrustedCertificateValidationOptions();
        options.Usage = PdfTrustedCertificateUsage.Signature;
        options.ValidationTime = DateTime.UtcNow;
        // Trusted-list options do not expose revocation controls; use PdfCertificateValidator for offline revocation validation.

        PdfTrustedListValidationResult result =
            provider.ValidateCertificate(certificate, options);
        Console.WriteLine($"Certificate trusted: {result.IsTrusted}, Qualified: {result.IsQualified}");
        foreach (PdfTrustedCertificatePathElement entry in result.CertificatePath)
        {
            Console.WriteLine($"{entry.Certificate.Subject}: source={entry.Source}, trust anchor={entry.IsTrustAnchor}");
        }
        foreach (PdfSignatureValidationException error in result.Errors)
        {
            Console.WriteLine(error.Message);
        }
        foreach (string warning in result.Warnings)
        {
            Console.WriteLine(warning);
        }
    }
}
else
{
    foreach (string error in loadResult.Errors)
    {
        Console.WriteLine(error);
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.IO
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Security

Dim settings As New PdfTrustedListSettings()
settings.AllowOnlineFetch = False
settings.AutoRefresh = False
settings.CountryFailureAction = PdfTrustedListCountryFailureAction.Throw

Dim provider As New PdfTrustedListProvider(settings)
provider.Load(Path.Combine(Environment.CurrentDirectory, "TrustedLists"))

Dim loadResult As PdfTrustedListLoadResult = provider.LoadResult

Console.WriteLine("Load status: " & loadResult.Status)

If loadResult.Status = PdfTrustedListStatus.Valid Then

    Using certificate As New X509Certificate2("signer.cer")

        Dim options As New PdfTrustedCertificateValidationOptions()
        options.Usage = PdfTrustedCertificateUsage.Signature
        options.ValidationTime = DateTime.UtcNow

        ' Trusted-list options do not expose revocation controls;
        ' use PdfCertificateValidator for offline revocation validation.

        Dim result As PdfTrustedListValidationResult =
            provider.ValidateCertificate(certificate, options)

        Console.WriteLine($"Certificate trusted: {result.IsTrusted}, Qualified: {result.IsQualified}")

        For Each entry As PdfTrustedCertificatePathElement In result.CertificatePath
            Console.WriteLine($"{entry.Certificate.Subject}: source={entry.Source}, trust anchor={entry.IsTrustAnchor}")
        Next

        For Each [error] As PdfSignatureValidationException In result.Errors
            Console.WriteLine([error].Message)
        Next

        For Each warning As String In result.Warnings
            Console.WriteLine(warning)
        Next

    End Using

Else

    For Each [error] As String In loadResult.Errors
        Console.WriteLine([error])
    Next

End If

{% endhighlight %}

{% endtabs %}

N> This example disables only online list fetching. Trusted-list validation checks certificate revocation when `PdfTrustedCertificateValidationOptions.CheckRevocation` is set to `true` (see [Check revocation for a certificate on a trusted list](#check-revocation-for-a-certificate-on-a-trusted-list)). To check revocation offline, use [Validate using caller-supplied certificates and revocation data](#validate-using-caller-supplied-certificates-and-revocation-data). Inspect `CertificatePath`, `Errors`, and `Warnings` before accepting the result.


### Use trusted lists during PDF signature validation

Assign the loaded provider to `PdfSignatureValidationOptions.TrustedListProvider`. Inspect `PdfSignatureValidationResult.TrustedListResult` alongside the overall result; it is `null` when trusted lists were not used.

The following example validates a PDF signature using EU trusted lists and a caller-supplied OCSP response. Replace the PDF path, signature field name, and OCSP response file with your inputs.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.IO;
using System.Collections.Generic;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

PdfTrustedListProvider trustedLists = new PdfTrustedListProvider();
trustedLists.Load();

// 2. Configure signature validation options
PdfSignatureValidationOptions valOptions = new PdfSignatureValidationOptions();
valOptions.TrustedListProvider = trustedLists;
// Inject pre-fetched OCSP response for offline or restricted proxy validation
valOptions.OCSPResponseData = new List<byte[]> { File.ReadAllBytes("signer_ocsp.der") };

using (PdfLoadedDocument doc = new PdfLoadedDocument("signed_document.pdf"))
{
    PdfLoadedSignatureField sigField = doc.Form.Fields["Signature1"] as PdfLoadedSignatureField;
    if (sigField != null)
    {
        PdfSignatureValidationResult result = sigField.ValidateSignature(valOptions);

        Console.WriteLine($"Signature Valid: {result.IsSignatureValid}");
        if (result.TrustedListResult != null)
        {
            Console.WriteLine($"eIDAS Qualified Trust Status: {result.TrustedListResult.IsTrusted}, Qualified: {result.TrustedListResult.IsQualified}");
            if (result.TrustedListResult.TrustedService != null)
            {
                Console.WriteLine($"Service: {result.TrustedListResult.TrustedService.ServiceName}");
            }
        }
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.IO;
using System.Collections.Generic;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

PdfTrustedListProvider trustedLists = new PdfTrustedListProvider();
trustedLists.Load();

// 2. Configure signature validation options
PdfSignatureValidationOptions valOptions = new PdfSignatureValidationOptions();
valOptions.TrustedListProvider = trustedLists;
// Inject pre-fetched OCSP response for offline or restricted proxy validation
valOptions.OCSPResponseData = new List<byte[]> { File.ReadAllBytes("signer_ocsp.der") };

using (PdfLoadedDocument doc = new PdfLoadedDocument("signed_document.pdf"))
{
    PdfLoadedSignatureField sigField = doc.Form.Fields["Signature1"] as PdfLoadedSignatureField;
    if (sigField != null)
    {
        PdfSignatureValidationResult result = sigField.ValidateSignature(valOptions);

        Console.WriteLine($"Signature Valid: {result.IsSignatureValid}");
        if (result.TrustedListResult != null)
        {
            Console.WriteLine($"eIDAS Qualified Trust Status: {result.TrustedListResult.IsTrusted}, Qualified: {result.TrustedListResult.IsQualified}");
            if (result.TrustedListResult.TrustedService != null)
            {
                Console.WriteLine($"Service: {result.TrustedListResult.TrustedService.ServiceName}");
            }
        }
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.IO
Imports System.Collections.Generic
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

' 1. Load trusted lists
Dim trustedLists As New PdfTrustedListProvider()
trustedLists.Load()

' 2. Configure signature validation options
Dim valOptions As New PdfSignatureValidationOptions()
valOptions.TrustedListProvider = trustedLists

' Inject pre-fetched OCSP response for offline or restricted proxy validation
valOptions.OCSPResponseData = New List(Of Byte()) From {
    File.ReadAllBytes("signer_ocsp.der")
}

Using doc As New PdfLoadedDocument("signed_document.pdf")

    Dim sigField As PdfLoadedSignatureField =
        TryCast(doc.Form.Fields("Signature1"), PdfLoadedSignatureField)

    If sigField IsNot Nothing Then

        Dim result As PdfSignatureValidationResult =
            sigField.ValidateSignature(valOptions)

        Console.WriteLine($"Signature Valid: {result.IsSignatureValid}")

        If result.TrustedListResult IsNot Nothing Then

            Console.WriteLine(
                $"eIDAS Qualified Trust Status: {result.TrustedListResult.IsTrusted}, Qualified: {result.TrustedListResult.IsQualified}")

            If result.TrustedListResult.TrustedService IsNot Nothing Then
                Console.WriteLine(
                    $"Service: {result.TrustedListResult.TrustedService.ServiceName}")
            End If

        End If

    End If

End Using

{% endhighlight %}

{% endtabs %}

N> Supplying an OCSP response does not disable network access. This example loads trusted lists using the default online settings. Check the trusted list load result before relying on its trust information.

N> When both `EtsiValidationPolicy` and `TrustedListProvider` are set, qualification uses the ETSI indication (`TotalPassed` → `Valid`, `TotalFailed` → `Invalid`, `Indeterminate` → `Unknown`) without modifying `SignatureStatus`.

## Validate certificate qualification under eIDAS

Call `PdfTrustedListProvider.ValidateCertificate` with a `ValidationTime` to evaluate whether a certificate is qualified under Regulation (EU) No 910/2014 (eIDAS). Results are returned in `PdfTrustedListValidationResult.CertificateQualification` (`PdfQualifiedCertificateResult`), which is `null` when no trusted-list data is loaded or `Usage` is not `Signature`.

The offline examples in this and the following sections use `https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026` as a placeholder matching the sample fixtures; when validating against real offline snapshots, substitute the actual EUR-Lex Official Journal URL (or omit `OfficialJournalUrl` and `OfficialJournalCertificates` when using the default live EU LOTL).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using X509Certificate2 certificate = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer");
PdfTrustedCertificateValidationOptions options = new PdfTrustedCertificateValidationOptions
{
    ValidationTime = new DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false }
};

PdfTrustedListValidationResult trust = provider.ValidateCertificate(certificate, options);
Console.WriteLine("Trusted: " + trust.IsTrusted + ", Qualified: " + trust.IsQualified);
if (trust.CertificateQualification != null)
{
    PdfQualifiedCertificateResult q = trust.CertificateQualification;
    Console.WriteLine("Status: " + q.Status + " (Issuance: " + q.StatusAtIssuanceTime + ", Validation: " + q.StatusAtValidationTime + ")");
    Console.WriteLine("CertificateType: " + q.CertificateType + ", IsQscdProtected: " + q.IsQscdProtected);
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using X509Certificate2 certificate = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer");
PdfTrustedCertificateValidationOptions options = new PdfTrustedCertificateValidationOptions
{
    ValidationTime = new DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false }
};

PdfTrustedListValidationResult trust = provider.ValidateCertificate(certificate, options);
Console.WriteLine("Trusted: " + trust.IsTrusted + ", Qualified: " + trust.IsQualified);
if (trust.CertificateQualification != null)
{
    PdfQualifiedCertificateResult q = trust.CertificateQualification;
    Console.WriteLine("Status: " + q.Status + " (Issuance: " + q.StatusAtIssuanceTime + ", Validation: " + q.StatusAtValidationTime + ")");
    Console.WriteLine("CertificateType: " + q.CertificateType + ", IsQscdProtected: " + q.IsQscdProtected);
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Security

Dim settings As New PdfTrustedListSettings() With {
    .OfficialJournalUrl = New Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    .OfficialJournalCertificates = New X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    .AllowOnlineFetch = False
}

Dim provider As New PdfTrustedListProvider(settings)
provider.Load("Data/trusted-lists")

Using certificate As X509Certificate2 = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer")
    Dim options As New PdfTrustedCertificateValidationOptions() With {
        .ValidationTime = New DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
        .NetworkSettings = New PdfValidationNetworkSettings() With {.AllowNetworkAccess = False}
    }

    Dim trust As PdfTrustedListValidationResult = provider.ValidateCertificate(certificate, options)
    Console.WriteLine("Trusted: " & trust.IsTrusted.ToString() & ", Qualified: " & trust.IsQualified.ToString())
    If trust.CertificateQualification IsNot Nothing Then
        Dim q As PdfQualifiedCertificateResult = trust.CertificateQualification
        Console.WriteLine("Status: " & q.Status.ToString() & " (Issuance: " & q.StatusAtIssuanceTime.ToString() & ", Validation: " & q.StatusAtValidationTime.ToString() & ")")
        Console.WriteLine("CertificateType: " & q.CertificateType.ToString() & ", IsQscdProtected: " & q.IsQscdProtected.ToString())
    End If
End Using

{% endhighlight %}

{% endtabs %}

Expected output:

{% highlight text %}
Trusted: True, Qualified: True
Status: Qualified (Issuance: Qualified, Validation: Qualified)
CertificateType: ElectronicSignature, IsQscdProtected: True
{% endhighlight %}

Use the same call to evaluate electronic seals (`PdfQualifiedCertificateType.ElectronicSeal`) and other certificate types (`ElectronicSignature`, `WebsiteAuthentication`, `Unknown`). When a qualified certificate is not QSCD-protected, `IsQscdProtected` is `false` (or `null` when unknown).

Key qualification rules:

* Compare `Status`, `StatusAtIssuanceTime`, and `StatusAtValidationTime`; a certificate can be qualified at issuance and differ at validation time.
* `ValidationTimeSource` on `PdfQualifiedCertificateResult` is never `SigningTime`.
* `PdfTrustedServiceInfo` exposes service-level `IsQualified`, `AdditionalServiceInformation`, `StatusStartingTime`, and `StatusHistory` (newest first, with `PdfTrustedServiceStatusEntry.StatusStartTime`).
* `PdfTrustedListValidationResult.QualificationLevel` (`PdfEuQualificationLevel`) is populated only by `ValidateSignature` (default `NotApplicable` for certificate-only calls). When `SignatureStatus` is `Valid`, every advanced or qualified level (including `Advanced`, `AdvancedElectronicSignature`, and `AdvancedElectronicSeal`) requires the signer certificate to be within its validity period at qualification time, while the four qualified-certificate levels—`QualifiedElectronicSignature`, `QualifiedElectronicSeal`, `AdvancedElectronicSignatureWithQualifiedCertificate`, and `AdvancedElectronicSealWithQualifiedCertificate`—also require the signer certificate to be known non-revoked at qualification time; otherwise `QualificationLevel` is `Indeterminate`.

### Check EU qualification level during PDF signature validation

Assign a loaded `PdfTrustedListProvider` to `PdfSignatureValidationOptions.TrustedListProvider`, then inspect `PdfSignatureValidationResult.TrustedListResult` (which is `null` when no provider is configured). Always guard `CertificateQualification` for `null` before reading its properties.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    TrustedListProvider = provider,
    ValidateRevocationStatus = true,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false }
};

PdfSignatureValidationResult result = field.ValidateSignature(options);
PdfTrustedListValidationResult? trust = result.TrustedListResult;
Console.WriteLine("SignatureStatus: " + result.SignatureStatus);
if (trust != null)
{
    Console.WriteLine("Trusted: " + trust.IsTrusted + ", QualificationLevel: " + trust.QualificationLevel);
    if (trust.CertificateQualification != null)
    {
        Console.WriteLine("CertificateQualification: " + trust.CertificateQualification.Status);
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    TrustedListProvider = provider,
    ValidateRevocationStatus = true,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false }
};

PdfSignatureValidationResult result = field.ValidateSignature(options);
PdfTrustedListValidationResult? trust = result.TrustedListResult;
Console.WriteLine("SignatureStatus: " + result.SignatureStatus);
if (trust != null)
{
    Console.WriteLine("Trusted: " + trust.IsTrusted + ", QualificationLevel: " + trust.QualificationLevel);
    if (trust.CertificateQualification != null)
    {
        Console.WriteLine("CertificateQualification: " + trust.CertificateQualification.Status);
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Collections.Generic
Imports System.IO
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

Dim settings As New PdfTrustedListSettings() With {
    .OfficialJournalUrl = New Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    .OfficialJournalCertificates = New X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    .AllowOnlineFetch = False
}

Dim provider As New PdfTrustedListProvider(settings)
provider.Load("Data/trusted-lists")

Using stream As FileStream = File.OpenRead("Data/SignedWithLtv.pdf")
    Using document As New PdfLoadedDocument(stream)
        Dim field As PdfLoadedSignatureField = DirectCast(document.Form.Fields(0), PdfLoadedSignatureField)

        Dim options As New PdfSignatureValidationOptions() With {
            .TrustedListProvider = provider,
            .ValidateRevocationStatus = True,
            .OCSPResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_ocsp.der"),
                File.ReadAllBytes("Data/intermediate_ocsp.der")
            },
            .CRLResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_crl.der"),
                File.ReadAllBytes("Data/intermediate_ca_crl.der")
            },
            .NetworkSettings = New PdfValidationNetworkSettings() With {.AllowNetworkAccess = False}
        }

        Dim result As PdfSignatureValidationResult = field.ValidateSignature(options)
        Dim trust As PdfTrustedListValidationResult = result.TrustedListResult
        Console.WriteLine("SignatureStatus: " & result.SignatureStatus.ToString())
        If trust IsNot Nothing Then
            Console.WriteLine("Trusted: " & trust.IsTrusted.ToString() & ", QualificationLevel: " & trust.QualificationLevel.ToString())
            If trust.CertificateQualification IsNot Nothing Then
                Console.WriteLine("CertificateQualification: " & trust.CertificateQualification.Status.ToString())
            End If
        End If
    End Using
End Using

{% endhighlight %}

{% endtabs %}

Expected output (the sample PDF is signed by a test CA not listed in `Data/trusted-lists`):

{% highlight text %}
SignatureStatus: Unknown
Trusted: False, QualificationLevel: Indeterminate
CertificateQualification: NotQualified
{% endhighlight %}

## Configure network retrieval for signature validation

Signature validation downloads three resource types (`PdfValidationResourceType`): issuer certificates from AIA `caIssuers` URLs (`CaIssuersCertificate`), OCSP responses (`OcspResponse`), and CRLs (`Crl`). Assign a `PdfValidationNetworkSettings` instance to `NetworkSettings` on `PdfSignatureValidationOptions`, `PdfCertificateValidationOptions`, or `PdfTrustedCertificateValidationOptions` to control those downloads.

| Member | Default | Purpose |
|---|---|---|
| `AllowNetworkAccess` | `true` | Set to `false` to block all validation-time downloads. |
| `CacheLifetime` | `TimeSpan.Zero` | How long downloaded resources are reused (`< 0` throws). |
| `RequestTimeout` | `30 seconds` | Timeout per built-in HTTP request (`<= 0` throws). |
| `MaximumResponseSizeInBytes` | `33_554_432` (32 MB) | Maximum accepted response size (`<= 0` throws). Larger responses are discarded and reported as an error. |
| `HttpClient` | `null` | Caller-supplied `HttpClient` used by the built-in retriever; never disposed or reconfigured. |
| `ResourceRetriever` | `null` | Custom `IPdfValidationResourceRetriever`; ignores `HttpClient` when set. |
| `ResourceRequestCompleted` | None | Event raised once per resource request before validation returns. |

N> Embedded revocation data on a `PdfLoadedSignatureField` is evaluated on the first `ValidateSignature` call, so pass `NetworkSettings` on that first call. The library does not filter certificate URLs by host or address; restrict destinations using `ResourceRetriever`, a configured `HttpClient`, or `AllowNetworkAccess = false`.

### Turn off network access

Set `AllowNetworkAccess` to `false` when validation must not open network connections. On `PdfCertificateValidationOptions`, `AllowNetworkAccess = false` takes precedence over `AllowOnlineRevocationCheck = true`. It does not control `PdfTrustedListProvider.Load()`; use `PdfTrustedListSettings.AllowOnlineFetch = false` for offline trusted lists.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using X509Certificate2 certificate = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer");

PdfValidationNetworkSettings networkSettings = new PdfValidationNetworkSettings
{
    AllowNetworkAccess = false
};
networkSettings.ResourceRequestCompleted += (sender, e) =>
{
    Console.WriteLine(e.ResourceType + " skipped: " + e.IsSkipped);
};

PdfTrustedListValidationResult result = provider.ValidateCertificate(certificate, new PdfTrustedCertificateValidationOptions
{
    ValidationTime = new DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
    CheckRevocation = true,
    NetworkSettings = networkSettings
});
Console.WriteLine("Trusted: " + result.IsTrusted);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using X509Certificate2 certificate = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer");

PdfValidationNetworkSettings networkSettings = new PdfValidationNetworkSettings
{
    AllowNetworkAccess = false
};
networkSettings.ResourceRequestCompleted += (sender, e) =>
{
    Console.WriteLine(e.ResourceType + " skipped: " + e.IsSkipped);
};

PdfTrustedListValidationResult result = provider.ValidateCertificate(certificate, new PdfTrustedCertificateValidationOptions
{
    ValidationTime = new DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
    CheckRevocation = true,
    NetworkSettings = networkSettings
});
Console.WriteLine("Trusted: " + result.IsTrusted);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Security

Dim settings As New PdfTrustedListSettings() With {
    .OfficialJournalUrl = New Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    .OfficialJournalCertificates = New X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    .AllowOnlineFetch = False
}

Dim provider As New PdfTrustedListProvider(settings)
provider.Load("Data/trusted-lists")

Using certificate As X509Certificate2 = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer")
    Dim networkSettings As New PdfValidationNetworkSettings() With {
        .AllowNetworkAccess = False
    }
    AddHandler networkSettings.ResourceRequestCompleted,
        Sub(sender, e)
            Console.WriteLine(e.ResourceType.ToString() & " skipped: " & e.IsSkipped.ToString())
        End Sub

    Dim result As PdfTrustedListValidationResult = provider.ValidateCertificate(
        certificate,
        New PdfTrustedCertificateValidationOptions() With {
            .ValidationTime = New DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
            .CheckRevocation = True,
            .NetworkSettings = networkSettings
        })
    Console.WriteLine("Trusted: " & result.IsTrusted.ToString())
End Using

{% endhighlight %}

{% endtabs %}

Expected output:

{% highlight text %}
Crl skipped: True
Trusted: True
{% endhighlight %}

### Cache resources and log each request

Reuse one `PdfValidationNetworkSettings` instance across validations to share its cache. Cached OCSP/CRL entries are never reused past their `nextUpdate` even within `CacheLifetime`. Call `ClearCache()` to empty the cache. Exceptions thrown by `ResourceRequestCompleted` handlers propagate to the caller.

| Property of `PdfValidationResourceEventArgs` | Meaning |
|---|---|
| `Url` | URL from the certificate. |
| `ResourceType` | `CaIssuersCertificate`, `OcspResponse`, or `Crl`. |
| `IsFromCache` | `true` when returned from the cache. |
| `IsSkipped` | `true` when blocked by `AllowNetworkAccess = false` or unsupported scheme. |
| `ElapsedTime` | Duration of the request (`TimeSpan.Zero` for cache hits and skipped requests). |
| `HttpStatusCode` | HTTP status from the built-in retriever, or `null`. |
| `Error` | Failure exception, or `null` on success. |

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using X509Certificate2 certificate = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer");

PdfValidationNetworkSettings networkSettings = new PdfValidationNetworkSettings
{
    CacheLifetime = TimeSpan.FromMinutes(10),
    RequestTimeout = TimeSpan.FromSeconds(10),
    MaximumResponseSizeInBytes = 1024 * 1024,
    // Local retriever keeps this sample deterministic without live HTTP calls.
    ResourceRetriever = new LocalSampleRetriever(
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/signer_ocsp.der"))
};
networkSettings.ResourceRequestCompleted += (sender, e) =>
{
    Console.WriteLine(e.ResourceType + " | FromCache=" + e.IsFromCache + ", Error=" + (e.Error != null ? e.Error.Message : "none"));
};

PdfTrustedCertificateValidationOptions options = new PdfTrustedCertificateValidationOptions
{
    ValidationTime = new DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
    CheckRevocation = true,
    NetworkSettings = networkSettings
};

provider.ValidateCertificate(certificate, options);
provider.ValidateCertificate(certificate, options);

networkSettings.ClearCache();
networkSettings.MaximumResponseSizeInBytes = 100;
provider.ValidateCertificate(certificate, options);

sealed class LocalSampleRetriever : IPdfValidationResourceRetriever
{
    private readonly byte[] _crlBytes;
    private readonly byte[] _ocspBytes;

    public LocalSampleRetriever(byte[] crlBytes, byte[] ocspBytes)
    {
        _crlBytes = crlBytes;
        _ocspBytes = ocspBytes;
    }

    public byte[]? GetResource(Uri url, PdfValidationResourceType type) => type switch
    {
        PdfValidationResourceType.Crl => _crlBytes,
        PdfValidationResourceType.OcspResponse => _ocspBytes,
        _ => null
    };

    public byte[]? GetOcspResponse(Uri url, byte[] ocspRequest) => _ocspBytes;
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using X509Certificate2 certificate = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer");

PdfValidationNetworkSettings networkSettings = new PdfValidationNetworkSettings
{
    CacheLifetime = TimeSpan.FromMinutes(10),
    RequestTimeout = TimeSpan.FromSeconds(10),
    MaximumResponseSizeInBytes = 1024 * 1024,
    // Local retriever keeps this sample deterministic without live HTTP calls.
    ResourceRetriever = new LocalSampleRetriever(
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/signer_ocsp.der"))
};
networkSettings.ResourceRequestCompleted += (sender, e) =>
{
    Console.WriteLine(e.ResourceType + " | FromCache=" + e.IsFromCache + ", Error=" + (e.Error != null ? e.Error.Message : "none"));
};

PdfTrustedCertificateValidationOptions options = new PdfTrustedCertificateValidationOptions
{
    ValidationTime = new DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
    CheckRevocation = true,
    NetworkSettings = networkSettings
};

provider.ValidateCertificate(certificate, options);
provider.ValidateCertificate(certificate, options);

networkSettings.ClearCache();
networkSettings.MaximumResponseSizeInBytes = 100;
provider.ValidateCertificate(certificate, options);

sealed class LocalSampleRetriever : IPdfValidationResourceRetriever
{
    private readonly byte[] _crlBytes;
    private readonly byte[] _ocspBytes;

    public LocalSampleRetriever(byte[] crlBytes, byte[] ocspBytes)
    {
        _crlBytes = crlBytes;
        _ocspBytes = ocspBytes;
    }

    public byte[]? GetResource(Uri url, PdfValidationResourceType type) => type switch
    {
        PdfValidationResourceType.Crl => _crlBytes,
        PdfValidationResourceType.OcspResponse => _ocspBytes,
        _ => null
    };

    public byte[]? GetOcspResponse(Uri url, byte[] ocspRequest) => _ocspBytes;
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.IO
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Security

Private NotInheritable Class LocalSampleRetriever
    Implements IPdfValidationResourceRetriever

    Private ReadOnly _crlBytes As Byte()
    Private ReadOnly _ocspBytes As Byte()

    Public Sub New(crlBytes As Byte(), ocspBytes As Byte())
        _crlBytes = crlBytes
        _ocspBytes = ocspBytes
    End Sub

    Public Function GetResource(url As Uri, type As PdfValidationResourceType) As Byte() Implements IPdfValidationResourceRetriever.GetResource
        Select Case type
            Case PdfValidationResourceType.Crl
                Return _crlBytes
            Case PdfValidationResourceType.OcspResponse
                Return _ocspBytes
            Case Else
                Return Nothing
        End Select
    End Function

    Public Function GetOcspResponse(url As Uri, ocspRequest As Byte()) As Byte() Implements IPdfValidationResourceRetriever.GetOcspResponse
        Return _ocspBytes
    End Function
End Class

Dim settings As New PdfTrustedListSettings() With {
    .OfficialJournalUrl = New Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    .OfficialJournalCertificates = New X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    .AllowOnlineFetch = False
}

Dim provider As New PdfTrustedListProvider(settings)
provider.Load("Data/trusted-lists")

Using certificate As X509Certificate2 = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer")
    Dim networkSettings As New PdfValidationNetworkSettings() With {
        .CacheLifetime = TimeSpan.FromMinutes(10),
        .RequestTimeout = TimeSpan.FromSeconds(10),
        .MaximumResponseSizeInBytes = 1024 * 1024,
        .ResourceRetriever = New LocalSampleRetriever(
            File.ReadAllBytes("Data/signer_crl.der"),
            File.ReadAllBytes("Data/signer_ocsp.der"))
    }
    AddHandler networkSettings.ResourceRequestCompleted,
        Sub(sender, e)
            Dim errText As String = If(e.Error Is Nothing, "none", e.Error.Message)
            Console.WriteLine(e.ResourceType.ToString() & " | FromCache=" & e.IsFromCache.ToString() & ", Error=" & errText)
        End Sub

    Dim options As New PdfTrustedCertificateValidationOptions() With {
        .ValidationTime = New DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
        .CheckRevocation = True,
        .NetworkSettings = networkSettings
    }

    provider.ValidateCertificate(certificate, options)
    provider.ValidateCertificate(certificate, options)

    networkSettings.ClearCache()
    networkSettings.MaximumResponseSizeInBytes = 100
    provider.ValidateCertificate(certificate, options)
End Using

{% endhighlight %}

{% endtabs %}

Expected output:

{% highlight text %}
Crl | FromCache=False, Error=none
Crl | FromCache=True, Error=none
Crl | FromCache=False, Error=response larger than 100 bytes
{% endhighlight %}

### Use a custom HTTP client or resource retriever

Set `HttpClient` to route built-in requests through your configured client (for example, with a proxy or custom handler). The library never disposes or reconfigures it, and `RequestTimeout` applies to the built-in retriever (including when using a caller-supplied `HttpClient`), not to a custom `ResourceRetriever`.

Set `ResourceRetriever` to replace the built-in HTTP retriever entirely (`HttpClient` is ignored when set). Implementations must be thread-safe and return `null` when a resource is unavailable; exceptions are caught and reported via `ResourceRequestCompleted`, except `PdfDecompressionLimitException`.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography.X509Certificates;
using System.Threading;
using System.Threading.Tasks;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using X509Certificate2 certificate = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer");
using HttpClient httpClient = new HttpClient(new StubHttpMessageHandler(HttpStatusCode.NotFound));

PdfValidationNetworkSettings networkSettings = new PdfValidationNetworkSettings
{
    RequestTimeout = TimeSpan.FromSeconds(10),
    HttpClient = httpClient
};
networkSettings.ResourceRequestCompleted += (sender, e) =>
{
    string statusText = e.HttpStatusCode.HasValue ? e.HttpStatusCode.Value.ToString() : "none";
    string errorText = e.Error != null ? e.Error.Message : "none";
    Console.WriteLine(e.ResourceType + " | HttpStatus=" + statusText + ", Error=" + errorText);
};

provider.ValidateCertificate(certificate, new PdfTrustedCertificateValidationOptions
{
    ValidationTime = new DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
    CheckRevocation = true,
    NetworkSettings = networkSettings
});

sealed class StubHttpMessageHandler : HttpMessageHandler
{
    private readonly HttpStatusCode _statusCode;

    public StubHttpMessageHandler(HttpStatusCode statusCode)
    {
        _statusCode = statusCode;
    }

    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
        Task.FromResult(new HttpResponseMessage(_statusCode)
        {
            RequestMessage = request,
            Content = new ByteArrayContent(Array.Empty<byte>())
        });
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography.X509Certificates;
using System.Threading;
using System.Threading.Tasks;
using Syncfusion.Pdf.Security;

PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load("Data/trusted-lists");

using X509Certificate2 certificate = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer");
using HttpClient httpClient = new HttpClient(new StubHttpMessageHandler(HttpStatusCode.NotFound));

PdfValidationNetworkSettings networkSettings = new PdfValidationNetworkSettings
{
    RequestTimeout = TimeSpan.FromSeconds(10),
    HttpClient = httpClient
};
networkSettings.ResourceRequestCompleted += (sender, e) =>
{
    string statusText = e.HttpStatusCode.HasValue ? e.HttpStatusCode.Value.ToString() : "none";
    string errorText = e.Error != null ? e.Error.Message : "none";
    Console.WriteLine(e.ResourceType + " | HttpStatus=" + statusText + ", Error=" + errorText);
};

provider.ValidateCertificate(certificate, new PdfTrustedCertificateValidationOptions
{
    ValidationTime = new DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
    CheckRevocation = true,
    NetworkSettings = networkSettings
});

sealed class StubHttpMessageHandler : HttpMessageHandler
{
    private readonly HttpStatusCode _statusCode;

    public StubHttpMessageHandler(HttpStatusCode statusCode)
    {
        _statusCode = statusCode;
    }

    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
        Task.FromResult(new HttpResponseMessage(_statusCode)
        {
            RequestMessage = request,
            Content = new ByteArrayContent(Array.Empty<byte>())
        });
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Net
Imports System.Net.Http
Imports System.Security.Cryptography.X509Certificates
Imports System.Threading
Imports System.Threading.Tasks
Imports Syncfusion.Pdf.Security

Private NotInheritable Class StubHttpMessageHandler
    Inherits HttpMessageHandler

    Private ReadOnly _statusCode As HttpStatusCode

    Public Sub New(statusCode As HttpStatusCode)
        _statusCode = statusCode
    End Sub

    Protected Overrides Function SendAsync(request As HttpRequestMessage, cancellationToken As CancellationToken) As Task(Of HttpResponseMessage)
        Dim response As New HttpResponseMessage(_statusCode) With {
            .RequestMessage = request,
            .Content = New ByteArrayContent(Array.Empty(Of Byte)())
        }
        Return Task.FromResult(response)
    End Function
End Class

Dim settings As New PdfTrustedListSettings() With {
    .OfficialJournalUrl = New Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    .OfficialJournalCertificates = New X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile("Data/OjSigner.cer")),
    .AllowOnlineFetch = False
}

Dim provider As New PdfTrustedListProvider(settings)
provider.Load("Data/trusted-lists")

Using certificate As X509Certificate2 = X509CertificateLoader.LoadCertificateFromFile("Data/EsigSscd.cer")
    Using httpClient As New HttpClient(New StubHttpMessageHandler(HttpStatusCode.NotFound))
        Dim networkSettings As New PdfValidationNetworkSettings() With {
            .RequestTimeout = TimeSpan.FromSeconds(10),
            .HttpClient = httpClient
        }
        AddHandler networkSettings.ResourceRequestCompleted,
            Sub(sender, e)
                Dim statusText As String = If(e.HttpStatusCode.HasValue, e.HttpStatusCode.Value.ToString(), "none")
                Dim errText As String = If(e.Error Is Nothing, "none", e.Error.Message)
                Console.WriteLine(e.ResourceType.ToString() & " | HttpStatus=" & statusText & ", Error=" & errText)
            End Sub

        provider.ValidateCertificate(
            certificate,
            New PdfTrustedCertificateValidationOptions() With {
                .ValidationTime = New DateTime(2025, 6, 1, 0, 0, 0, DateTimeKind.Utc),
                .CheckRevocation = True,
                .NetworkSettings = networkSettings
            })
    End Using
End Using

{% endhighlight %}

{% endtabs %}

Expected output:

{% highlight text %}
Crl | HttpStatus=404, Error=HTTP 404
{% endhighlight %}

### Add missing intermediate certificates and check revocation

Add missing intermediate certificates to `PdfSignatureValidationOptions.AdditionalCertificates` so validation can complete the chain. These certificates are never treated as trust anchors. Always guard `result.RevocationResult` for `null` before reading it.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

X509Certificate2Collection rootOnly = new X509Certificate2Collection
{
    X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer")
};

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    ValidateRevocationStatus = true,
    RevocationValidationType = RevocationValidationType.Both,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false }
};
options.AdditionalCertificates.Add(X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer"));

PdfSignatureValidationResult result = field.ValidateSignature(rootOnly, options);
Console.WriteLine("IsSignatureValid: " + result.IsSignatureValid + ", SignatureStatus: " + result.SignatureStatus);
if (result.RevocationResult != null)
{
    Console.WriteLine("OCSP: " + result.RevocationResult.OcspRevocationStatus + ", IsRevokedCRL: " + result.RevocationResult.IsRevokedCRL);
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

using FileStream stream = File.OpenRead("Data/SignedWithLtv.pdf");
using PdfLoadedDocument document = new PdfLoadedDocument(stream);
PdfLoadedSignatureField field = (PdfLoadedSignatureField)document.Form.Fields[0];

X509Certificate2Collection rootOnly = new X509Certificate2Collection
{
    X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer")
};

PdfSignatureValidationOptions options = new PdfSignatureValidationOptions
{
    ValidateRevocationStatus = true,
    RevocationValidationType = RevocationValidationType.Both,
    OCSPResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_ocsp.der"),
        File.ReadAllBytes("Data/intermediate_ocsp.der")
    },
    CRLResponseData = new List<byte[]>
    {
        File.ReadAllBytes("Data/signer_crl.der"),
        File.ReadAllBytes("Data/intermediate_ca_crl.der")
    },
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false }
};
options.AdditionalCertificates.Add(X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer"));

PdfSignatureValidationResult result = field.ValidateSignature(rootOnly, options);
Console.WriteLine("IsSignatureValid: " + result.IsSignatureValid + ", SignatureStatus: " + result.SignatureStatus);
if (result.RevocationResult != null)
{
    Console.WriteLine("OCSP: " + result.RevocationResult.OcspRevocationStatus + ", IsRevokedCRL: " + result.RevocationResult.IsRevokedCRL);
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Collections.Generic
Imports System.IO
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

Using stream As FileStream = File.OpenRead("Data/SignedWithLtv.pdf")
    Using document As New PdfLoadedDocument(stream)
        Dim field As PdfLoadedSignatureField = DirectCast(document.Form.Fields(0), PdfLoadedSignatureField)

        Dim rootOnly As New X509Certificate2Collection() From {
            X509CertificateLoader.LoadCertificateFromFile("Data/root_ca.cer")
        }

        Dim options As New PdfSignatureValidationOptions() With {
            .ValidateRevocationStatus = True,
            .RevocationValidationType = RevocationValidationType.Both,
            .OCSPResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_ocsp.der"),
                File.ReadAllBytes("Data/intermediate_ocsp.der")
            },
            .CRLResponseData = New List(Of Byte()) From {
                File.ReadAllBytes("Data/signer_crl.der"),
                File.ReadAllBytes("Data/intermediate_ca_crl.der")
            },
            .NetworkSettings = New PdfValidationNetworkSettings() With {.AllowNetworkAccess = False}
        }
        options.AdditionalCertificates.Add(X509CertificateLoader.LoadCertificateFromFile("Data/intermediate_ca.cer"))

        Dim result As PdfSignatureValidationResult = field.ValidateSignature(rootOnly, options)
        Console.WriteLine("IsSignatureValid: " & result.IsSignatureValid.ToString() & ", SignatureStatus: " & result.SignatureStatus.ToString())
        If result.RevocationResult IsNot Nothing Then
            Console.WriteLine("OCSP: " & result.RevocationResult.OcspRevocationStatus.ToString() & ", IsRevokedCRL: " & result.RevocationResult.IsRevokedCRL.ToString())
        End If
    End Using
End Using

{% endhighlight %}

{% endtabs %}

Expected output:

{% highlight text %}
IsSignatureValid: True, SignatureStatus: Valid
{% endhighlight %}

N> When `TrustedListProvider` is also set on `PdfSignatureValidationOptions`, a certificate revoked at or before validation time makes the trusted-list path untrusted; revocation after validation time adds a warning, and an unknown status adds a `TL-W-REVOCATION-UNKNOWN` warning.

### Check revocation for a certificate on a trusted list

Enable `CheckRevocation` on `PdfTrustedCertificateValidationOptions` to check revocation for every certificate on the trusted path below the trust anchor without a PDF.

| Member of `PdfTrustedCertificateValidationOptions` | Default | Purpose |
|---|---|---|
| `CheckRevocation` | `false` | Enables revocation checks when the path is trusted. |
| `RevocationCheckMode` | `RevocationValidationType.Both` | Checks OCSP, CRL, or both. |
| `OcspResponses` | Empty | Get-only list of supplied DER `OCSPResponse` or `BasicOCSPResponse` data. |
| `Crls` | Empty | Get-only list of supplied DER CRL data. |
| `NetworkSettings` | `null` | Network control for this call. |

On `PdfTrustedListValidationResult`, inspect `RevocationResult` (set only by `ValidateCertificate` when `CheckRevocation` is `true`; during `ValidateSignature`, `TrustedListResult.RevocationResult` is `null` and signature validation reports the aggregate outcome on `PdfSignatureValidationResult.RevocationResult`), `TimeStampRevocationResult` (`null` outside signature validation), and `CertificateRevocationResults` (leaf first). For each `PdfTrustedCertificateRevocationResult`, always check `IsStatusKnown` before reading `IsRevokedByCrl` or `OcspStatus`. When a non-revoked certificate is verified solely via CRL, `IsStatusKnown` is `true`, `IsRevokedByCrl` is `false`, and `OcspStatus` is `None`.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

string demoFolder = "Data/revocation-demo";
PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile(Path.Combine(demoFolder, "DemoOjSigner.cer"))),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load(Path.Combine(demoFolder, "trusted-lists"));

PdfTrustedCertificateValidationOptions options = new PdfTrustedCertificateValidationOptions
{
    CheckRevocation = true,
    RevocationCheckMode = RevocationValidationType.Both,
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false }
};
options.AdditionalCertificates.Add(X509CertificateLoader.LoadCertificateFromFile(Path.Combine(demoFolder, "DemoTestCA.cer")));
options.Crls.Add(File.ReadAllBytes(Path.Combine(demoFolder, "DemoTestCA.crl")));

foreach (string fileName in new[] { "DemoGoodSigner.cer", "DemoRevokedSigner.cer" })
{
    using X509Certificate2 signer = X509CertificateLoader.LoadCertificateFromFile(Path.Combine(demoFolder, fileName));
    PdfTrustedListValidationResult result = provider.ValidateCertificate(signer, options);
    Console.WriteLine(fileName + ": Trusted=" + result.IsTrusted);
    foreach (PdfTrustedCertificateRevocationResult entry in result.CertificateRevocationResults)
    {
        if (entry.IsStatusKnown)
        {
            string status = entry.IsRevokedByCrl ? "RevokedByCrl" : entry.OcspStatus.ToString();
            string reason = entry.RevocationReason != null ? " (" + entry.RevocationReason + ")" : string.Empty;
            Console.WriteLine("  " + status + reason);
        }
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

string demoFolder = "Data/revocation-demo";
PdfTrustedListSettings settings = new PdfTrustedListSettings
{
    OfficialJournalUrl = new Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    OfficialJournalCertificates = new X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile(Path.Combine(demoFolder, "DemoOjSigner.cer"))),
    AllowOnlineFetch = false
};

PdfTrustedListProvider provider = new PdfTrustedListProvider(settings);
provider.Load(Path.Combine(demoFolder, "trusted-lists"));

PdfTrustedCertificateValidationOptions options = new PdfTrustedCertificateValidationOptions
{
    CheckRevocation = true,
    RevocationCheckMode = RevocationValidationType.Both,
    NetworkSettings = new PdfValidationNetworkSettings { AllowNetworkAccess = false }
};
options.AdditionalCertificates.Add(X509CertificateLoader.LoadCertificateFromFile(Path.Combine(demoFolder, "DemoTestCA.cer")));
options.Crls.Add(File.ReadAllBytes(Path.Combine(demoFolder, "DemoTestCA.crl")));

foreach (string fileName in new[] { "DemoGoodSigner.cer", "DemoRevokedSigner.cer" })
{
    using X509Certificate2 signer = X509CertificateLoader.LoadCertificateFromFile(Path.Combine(demoFolder, fileName));
    PdfTrustedListValidationResult result = provider.ValidateCertificate(signer, options);
    Console.WriteLine(fileName + ": Trusted=" + result.IsTrusted);
    foreach (PdfTrustedCertificateRevocationResult entry in result.CertificateRevocationResults)
    {
        if (entry.IsStatusKnown)
        {
            string status = entry.IsRevokedByCrl ? "RevokedByCrl" : entry.OcspStatus.ToString();
            string reason = entry.RevocationReason != null ? " (" + entry.RevocationReason + ")" : string.Empty;
            Console.WriteLine("  " + status + reason);
        }
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.IO
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Security

Dim demoFolder As String = "Data/revocation-demo"
Dim settings As New PdfTrustedListSettings() With {
    .OfficialJournalUrl = New Uri("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_SAMPLE_2026"),
    .OfficialJournalCertificates = New X509Certificate2Collection(
        X509CertificateLoader.LoadCertificateFromFile(Path.Combine(demoFolder, "DemoOjSigner.cer"))),
    .AllowOnlineFetch = False
}

Dim provider As New PdfTrustedListProvider(settings)
provider.Load(Path.Combine(demoFolder, "trusted-lists"))

Dim options As New PdfTrustedCertificateValidationOptions() With {
    .CheckRevocation = True,
    .RevocationCheckMode = RevocationValidationType.Both,
    .NetworkSettings = New PdfValidationNetworkSettings() With {.AllowNetworkAccess = False}
}
options.AdditionalCertificates.Add(X509CertificateLoader.LoadCertificateFromFile(Path.Combine(demoFolder, "DemoTestCA.cer")))
options.Crls.Add(File.ReadAllBytes(Path.Combine(demoFolder, "DemoTestCA.crl")))

For Each fileName As String In New String() {"DemoGoodSigner.cer", "DemoRevokedSigner.cer"}
    Using signer As X509Certificate2 = X509CertificateLoader.LoadCertificateFromFile(Path.Combine(demoFolder, fileName))
        Dim result As PdfTrustedListValidationResult = provider.ValidateCertificate(signer, options)
        Console.WriteLine(fileName & ": Trusted=" & result.IsTrusted.ToString())
        For Each entry As PdfTrustedCertificateRevocationResult In result.CertificateRevocationResults
            If entry.IsStatusKnown Then
                Dim status As String = If(entry.IsRevokedByCrl, "RevokedByCrl", entry.OcspStatus.ToString())
                Dim reason As String = If(entry.RevocationReason IsNot Nothing, " (" & entry.RevocationReason & ")", String.Empty)
                Console.WriteLine("  " & status & reason)
            End If
        Next
    End Using
Next

{% endhighlight %}

{% endtabs %}

Expected output:

{% highlight text %}
DemoGoodSigner.cer: Trusted=True
  None
DemoRevokedSigner.cer: Trusted=False
  RevokedByCrl (keyCompromise)
{% endhighlight %}

## Validate a certificate chain

`PdfCertificateValidator` in `Syncfusion.Pdf.Security` validates X.509 chains and revocation without a PDF, following RFC 5280 and RFC 6960.

Configure trusted anchors, intermediates, revocation evidence, and validation policy in `PdfCertificateValidationOptions`. Call `PdfCertificateValidator.Validate`, then inspect the status, chain entries.

### Validate using caller-supplied certificates and revocation data

Replace the sample certificate and revocation files with yours. Revocation files must be binary DER, not PEM or Base64 text.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

using (X509Certificate2 certificate = new X509Certificate2("signer.cer"))
using (X509Certificate2 intermediate = new X509Certificate2("intermediate.cer"))
using (X509Certificate2 root = new X509Certificate2("trusted-root.cer"))
{
    PdfCertificateValidationOptions options = new PdfCertificateValidationOptions();
    options.TrustedCertificates = new X509Certificate2Collection { root };
    options.IntermediateCertificates = new X509Certificate2Collection { intermediate };
    options.OcspResponses = new List<byte[]>
{
    File.ReadAllBytes("signer_ocsp.der")
};
    options.Crls = new List<byte[]>
{
    File.ReadAllBytes("issuer_crl.der")
};
    options.ValidationTime = DateTime.UtcNow;
    options.AllowOnlineRevocationCheck = false;

    PdfCertificateValidationResult result =
        new PdfCertificateValidator().Validate(certificate, options);
    Console.WriteLine("Certificate chain status: " + result.Status);

    foreach (PdfCertificateValidationEntry entry in result.Certificates)
    {
        Console.WriteLine(entry.Certificate.Subject + ": " + entry.Status);
        foreach (PdfCertificateStatusReason reason in entry.Reasons)
        {
            Console.WriteLine("Reason: " + reason);
        }
        if (entry.RevocationTime.HasValue)
        {
            Console.WriteLine("Revoked at (UTC): " + entry.RevocationTime.Value);
        }
    }

    foreach (string message in result.Log)
    {
        Console.WriteLine(message);
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography.X509Certificates;
using Syncfusion.Pdf.Security;

using (X509Certificate2 certificate = new X509Certificate2("signer.cer"))
using (X509Certificate2 intermediate = new X509Certificate2("intermediate.cer"))
using (X509Certificate2 root = new X509Certificate2("trusted-root.cer"))
{
    PdfCertificateValidationOptions options = new PdfCertificateValidationOptions();
    options.TrustedCertificates = new X509Certificate2Collection { root };
    options.IntermediateCertificates = new X509Certificate2Collection { intermediate };
    options.OcspResponses = new List<byte[]>
{
    File.ReadAllBytes("signer_ocsp.der")
};
    options.Crls = new List<byte[]>
{
    File.ReadAllBytes("issuer_crl.der")
};
    options.ValidationTime = DateTime.UtcNow;
    options.AllowOnlineRevocationCheck = false;

    PdfCertificateValidationResult result =
        new PdfCertificateValidator().Validate(certificate, options);
    Console.WriteLine("Certificate chain status: " + result.Status);

    foreach (PdfCertificateValidationEntry entry in result.Certificates)
    {
        Console.WriteLine(entry.Certificate.Subject + ": " + entry.Status);
        foreach (PdfCertificateStatusReason reason in entry.Reasons)
        {
            Console.WriteLine("Reason: " + reason);
        }
        if (entry.RevocationTime.HasValue)
        {
            Console.WriteLine("Revoked at (UTC): " + entry.RevocationTime.Value);
        }
    }

    foreach (string message in result.Log)
    {
        Console.WriteLine(message);
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Collections.Generic
Imports System.IO
Imports System.Security.Cryptography.X509Certificates
Imports Syncfusion.Pdf.Security

Using certificate As New X509Certificate2("signer.cer"),
      intermediate As New X509Certificate2("intermediate.cer"),
      root As New X509Certificate2("trusted-root.cer")

    Dim options As New PdfCertificateValidationOptions()

    options.TrustedCertificates = New X509Certificate2Collection From {
        root
    }

    options.IntermediateCertificates = New X509Certificate2Collection From {
        intermediate
    }

    options.OcspResponses = New List(Of Byte()) From {
        File.ReadAllBytes("signer_ocsp.der")
    }

    options.Crls = New List(Of Byte()) From {
        File.ReadAllBytes("issuer_crl.der")
    }

    options.ValidationTime = DateTime.UtcNow
    options.AllowOnlineRevocationCheck = False

    Dim result As PdfCertificateValidationResult =
        New PdfCertificateValidator().Validate(certificate, options)

    Console.WriteLine("Certificate chain status: " & result.Status)

    For Each entry As PdfCertificateValidationEntry In result.Certificates

        Console.WriteLine(entry.Certificate.Subject & ": " & entry.Status)

        For Each reason As PdfCertificateStatusReason In entry.Reasons
            Console.WriteLine("Reason: " & reason)
        Next

        If entry.RevocationTime.HasValue Then
            Console.WriteLine("Revoked at (UTC): " & entry.RevocationTime.Value)
        End If

    Next

    For Each message As String In result.Log
        Console.WriteLine(message)
    Next

End Using
{% endhighlight %}

{% endtabs %}

N> Add only explicitly trusted anchors to `TrustedCertificates`, never unverified input certificates. `IntermediateCertificates` helps build a path but grants no trust.

## Verify if a signature field is signed

The [IsSigned](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedSignatureField.html#Syncfusion_Pdf_Parsing_PdfLoadedSignatureField_IsSigned) property in the [PdfLoadedSignatureField](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedSignatureField.html) class allows you to determine whether a signature field in a PDF document has been signed.

The following code example demonstrates how to check whether a signature field is signed.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Check-If-PDF-Is-Signed/.NET/Check-If-PDF-Is-Signed/Program.cs" %}

using Syncfusion.Pdf.Parsing;

// Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

// Check if the document contains a form with fields
if (loadedDocument.Form == null || loadedDocument.Form.Fields.Count == 0)
{
    Console.WriteLine("No signature fields found in the document.");
}
else
{
    // Iterate through all fields in the form
    foreach (PdfLoadedField field in loadedDocument.Form.Fields)
    {
        // Check if the field is a signature field
        PdfLoadedSignatureField signatureField = field as PdfLoadedSignatureField;
        if (signatureField != null)
        {
            // Determine whether the signature field is signed or not
            string status = signatureField.IsSigned ? "Signed" : "UnSigned";

            // Output the result for each signature field
            Console.WriteLine("Signature Field " + signatureField.Name + " is: " + status);
        }
    }
}

// Close the document
loadedDocument.Close(true);


{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;

// Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

// Check if the document contains a form with fields
if (loadedDocument.Form == null || loadedDocument.Form.Fields.Count == 0)
{
    Console.WriteLine("No signature fields found in the document.");
}
else
{
    // Iterate through all fields in the form
    foreach (PdfLoadedField field in loadedDocument.Form.Fields)
    {
        // Check if the field is a signature field
        PdfLoadedSignatureField signatureField = field as PdfLoadedSignatureField;
        if (signatureField != null)
        {
            // Determine whether the signature field is signed or not
            string status = signatureField.IsSigned ? "Signed" : "UnSigned";

            // Output the result for each signature field
            Console.WriteLine("Signature Field " + signatureField.Name + " is: " + status);
        }
    }
}

// Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing

' Load the PDF document
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")

' Check if the document contains a form with fields
If loadedDocument.Form Is Nothing OrElse loadedDocument.Form.Fields.Count = 0 Then
    Console.WriteLine("No signature fields found in the document.")
Else
    ' Iterate through all fields in the form
    For Each field As PdfLoadedField In loadedDocument.Form.Fields
        ' Check if the field is a signature field
        Dim signatureField As PdfLoadedSignatureField = TryCast(field, PdfLoadedSignatureField)
        If signatureField IsNot Nothing Then
            ' Determine whether the signature field is signed or not
            Dim status As String = If(signatureField.IsSigned, "Signed", "UnSigned")

            ' Output the result for each signature field
            Console.WriteLine("Signature Field " & signatureField.Name & " is: " & status)
        End If
    Next
End If

' Close the document
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Check-If-PDF-Is-Signed/.NET).

## Retrieve certificate details from an existing signed PDF document

The Syncfusion<sup>&reg;</sup> .NET PDF Library supports retrieving the following certificate details from an existing signed PDF document:

* [Signed date](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_SignedDate)
* Expiry date
* [Signed name](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_SignedName)
* [Subject name](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html#Syncfusion_Pdf_Security_PdfCertificate_SubjectName)
* [Issuer name](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html#Syncfusion_Pdf_Security_PdfCertificate_IssuerName)
* Certificate distinguished names (country, state, street, email, organization, organization unit, locality, and more).
* Hash algorithm and cryptographic standard of the signature (see [Retrieve digital signature information](#retrieve-digital-signature-information-from-an-existing-pdf-document)).

You can retrieve the certificate details from an existing signed PDF document using the [ValidFrom](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html#Syncfusion_Pdf_Security_PdfCertificate_ValidFrom) and [ValidTo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html#Syncfusion_Pdf_Security_PdfCertificate_ValidTo) properties. The following code example demonstrates the same.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Retrieve-certificate-details-from-an-existing-PDF/.NET/Retrieve-certificate-details-from-an-existing-PDF/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Get the signature field
PdfLoadedSignatureField signatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;

//Get the certificate
PdfCertificate certificate = signatureField.Signature.Certificate;
//Get the signed date
DateTime date = signatureField.Signature.SignedDate;
//Get the signed name
string name = signatureField.Signature.SignedName;
//Gets the certificate subject's name
string subjectName = certificate.SubjectName;
//Gets the certificate issuer's name
string issuerName = certificate.IssuerName;
//Get certificate validation date information
DateTime validFrom = certificate.ValidFrom;
DateTime validTo = certificate.ValidTo;

//Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the existing signed PDF
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("SignedDocument.pdf");
//Load the PDF form
PdfLoadedForm loadedForm = loadedDocument.Form as PdfLoadedForm;
//Get the signature field
PdfLoadedSignatureField signatureField = loadedForm.Fields[0] as PdfLoadedSignatureField;

//Get the certificate
PdfCertificate certificate = signatureField.Signature.Certificate;
//Get the signed date
DateTime date = signatureField.Signature.SignedDate;
//Get the signed name
string name = signatureField.Signature.SignedName;
//Get the certificate names based on their distinguished name.
string subjectName = certificate.SubjectName;
string subjectCountry = certificate.GetValue(PdfCertificateDistinguishedName.Country, PdfCertificateField.Subject);
string subjectOrganization = certificate.GetValue(PdfCertificateDistinguishedName.Organization, PdfCertificateField.Subject);
//Issuer details
string issuerName = certificate.IssuerName;
string issuerOrganization = certificate.GetValue(PdfCertificateDistinguishedName.Organization, PdfCertificateField.Issuer);
string issuerCountry = certificate.GetValue(PdfCertificateDistinguishedName.Country, PdfCertificateField.Issuer);
//Get certificate validation date information
DateTime validFrom = certificate.ValidFrom;
DateTime validTo = certificate.ValidTo;

//Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

'Load the existing signed PDF
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("../../Signed.pdf")
'Load the PDF form
Dim loadedForm As PdfLoadedForm = TryCast(loadedDocument.Form, PdfLoadedForm)
'Get the signature field
Dim signatureField As PdfLoadedSignatureField = TryCast(loadedForm.Fields(0), PdfLoadedSignatureField)

'Get the certificate
Dim certificate As PdfCertificate = signatureField.Signature.Certificate
'Get the signed date
Dim signedDate As DateTime = signatureField.Signature.SignedDate
'Get the signed name
Dim name As String = signatureField.Signature.SignedName
'Get the certificate names based on their distinguished name
Dim subjectName As String = certificate.SubjectName
Dim subjectCountry As String = certificate.GetValue(PdfCertificateDistinguishedName.Country, PdfCertificateField.Subject)
Dim subjectOrganization As String = certificate.GetValue(PdfCertificateDistinguishedName.Organization, PdfCertificateField.Subject)
'Issuer details
Dim issuerName As String = certificate.IssuerName
Dim issuerOrganization As String = certificate.GetValue(PdfCertificateDistinguishedName.Organization, PdfCertificateField.Issuer)
Dim issuerCountry As String = certificate.GetValue(PdfCertificateDistinguishedName.Country, PdfCertificateField.Issuer)
'Get certificate validation date information
Dim validFrom As DateTime = certificate.ValidFrom
Dim validTo As DateTime = certificate.ValidTo

'Close the PDF document
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Retrieve-certificate-details-from-an-existing-PDF/).

### Retrieve digital signature information from an existing PDF document

You can also read the signature settings, such as the hash algorithm and the cryptographic standard, together with the certificate details. The following code snippet retrieves this information using the [IssuerName](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html#Syncfusion_Pdf_Security_PdfCertificate_IssuerName), [ValidFrom](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html#Syncfusion_Pdf_Security_PdfCertificate_ValidFrom), and [ValidTo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfCertificate.html#Syncfusion_Pdf_Security_PdfCertificate_ValidTo) properties.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Retrieve-digital-signature-information-from-PDF/.NET/Retrieve-digital-signature-information-from-PDF/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Get the signature field from PdfLoadedDocument form field collection.
PdfLoadedSignatureField signatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
PdfSignature signature = signatureField.Signature;

//Extract the signature information.
Console.WriteLine("Digitally Signed by: " + signature.Certificate.IssuerName);
Console.WriteLine("Valid From: " + signature.Certificate.ValidFrom);
Console.WriteLine("Valid To: " + signature.Certificate.ValidTo);
Console.WriteLine("Hash Algorithm : " + signature.Settings.DigestAlgorithm);
Console.WriteLine("Cryptographics Standard : " + signature.Settings.CryptographicStandard);

//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Get the signature field from PdfLoadedDocument form field collection.
PdfLoadedSignatureField signatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
PdfSignature signature = signatureField.Signature;

//Extract the signature information.
Console.WriteLine("Digitally Signed by: " + signature.Certificate.IssuerName);
Console.WriteLine("Valid From: " + signature.Certificate.ValidFrom);
Console.WriteLine("Valid To: " + signature.Certificate.ValidTo);
Console.WriteLine("Hash Algorithm : " + signature.Settings.DigestAlgorithm);
Console.WriteLine("Cryptographics Standard : " + signature.Settings.CryptographicStandard);

//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

'Load an existing PDF document. 
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")

'Get the signature field from PdfLoadedDocument form field collection.
Dim signatureField As PdfLoadedSignatureField = TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)
Dim signature As PdfSignature = signatureField.Signature

'Extract the signature information.
Console.WriteLine("Digitally Signed by: " & signature.Certificate.IssuerName)
Console.WriteLine("Valid From: " & signature.Certificate.ValidFrom)
Console.WriteLine("Valid To: " & signature.Certificate.ValidTo)
Console.WriteLine("Hash Algorithm : " & signature.Settings.DigestAlgorithm)
Console.WriteLine("Cryptographics Standard : " & signature.Settings.CryptographicStandard)

'Close the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Retrieve-digital-signature-information-from-PDF/).

## Retrieve revocation certificate information from a digital signature

The following code example illustrates how to retrieve revocation certificate information from a digital signature using [PdfSignerCertificate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignerCertificate.html).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Retrieve-revocation-certificate-information/.NET/Retrieve-revocation-certificate-information/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Load the PDF document
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Get signature field.
PdfLoadedSignatureField loadedSignatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
//X509Certificate2Collection to check the signer's identity using root certificates.
X509CertificateCollection collection = new X509CertificateCollection();
//Create new X509Certificate2 with the root certificate.
X509Certificate2 certificate = new X509Certificate2(@"Root.cer");
//Add the certificate to the collection.
collection.Add(certificate);
//Create new X509Certificate2 with the intermediate certificate.
certificate = new X509Certificate2(@"Intermediate.cer");
//Add the certificate to the collection.
collection.Add(certificate);
//Validate signature and get the validation result.
PdfSignatureValidationResult result = loadedSignatureField.ValidateSignature(collection);

foreach (PdfSignerCertificate signerCertificate in result.SignerCertificates)
{
    if (signerCertificate.OcspCertificate != null)
    {
        foreach (X509Certificate2 item in signerCertificate.OcspCertificate.Certificates)
        {
            string subjectName = "The OCSP Response was signed by " + item.SubjectName.Name;
        }
        bool isEmbbed = signerCertificate.OcspCertificate.IsEmbedded;
        DateTime validForm = signerCertificate.OcspCertificate.ValidFrom;
        DateTime validTo = signerCertificate.OcspCertificate.ValidTo;

    }
    if (signerCertificate.CrlCertificate != null)
    {
        foreach (X509Certificate2 item in signerCertificate.CrlCertificate.Certificates)
        {
            string subjectName = "The CRL was signed by " + item.SubjectName.Name;
        }
        bool isEmbbed = signerCertificate.CrlCertificate.IsEmbedded;
        DateTime validForm = signerCertificate.CrlCertificate.ValidFrom;
        DateTime validTo = signerCertificate.CrlCertificate.ValidTo;
    }
}

//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Load an existing signed PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Get signature field.
PdfLoadedSignatureField loadedSignatureField = loadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
//X509Certificate2Collection to check the signer's identity using root certificates.
X509CertificateCollection collection = new X509CertificateCollection();
//Create new X509Certificate2 with the root certificate.
X509Certificate2 certificate = new X509Certificate2(@"Root.cer");
//Add the certificate to the collection.
collection.Add(certificate);
//Create new X509Certificate2 with the intermediate certificate.
certificate = new X509Certificate2(@"Intermediate.cer");
//Add the certificate to the collection.
collection.Add(certificate);

//Validate signature and get the validation result.
PdfSignatureValidationResult result = loadedSignatureField.ValidateSignature(collection);

foreach (PdfSignerCertificate signerCertificate in result.SignerCertificates)
{
    if (signerCertificate.OcspCertificate != null)
    {
        foreach (X509Certificate2 item in signerCertificate.OcspCertificate.Certificates)
        {
            string subjectName = "The OCSP Response was signed by " + item.SubjectName.Name;
        }
        bool isEmbbed = signerCertificate.OcspCertificate.IsEmbedded;
        DateTime validForm = signerCertificate.OcspCertificate.ValidFrom;
        DateTime validTo = signerCertificate.OcspCertificate.ValidTo;

    }
    if (signerCertificate.CrlCertificate != null)
    {
        foreach (X509Certificate2 item in signerCertificate.CrlCertificate.Certificates)
        {
            string subjectName = "The CRL was signed by " + item.SubjectName.Name;
        }
        bool isEmbbed = signerCertificate.CrlCertificate.IsEmbedded;
        DateTime validForm = signerCertificate.CrlCertificate.ValidFrom;
        DateTime validTo = signerCertificate.CrlCertificate.ValidTo;
    }
}
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography.X509Certificates

'Load an existing signed PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")

'Get signature field.
Dim loadedSignatureField As PdfLoadedSignatureField = TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)
'X509Certificate2Collection to check the signer's identity using root certificates.
Dim collection As X509CertificateCollection = New X509CertificateCollection()
'Create new X509Certificate2 with the root certificate.
Dim certificate As X509Certificate2 = New X509Certificate2("Root.cer")
'Add the certificate to the collection.
collection.Add(certificate)
'Create new X509Certificate2 with the intermediate certificate.
certificate = New X509Certificate2("Intermediate.cer")
'Add the certificate to the collection.
collection.Add(certificate)

'Validate signature and get the validation result.
Dim result As PdfSignatureValidationResult = loadedSignatureField.ValidateSignature(collection)

For Each signerCertificate As PdfSignerCertificate In result.SignerCertificates

    If signerCertificate.OcspCertificate IsNot Nothing Then

        For Each item As X509Certificate2 In signerCertificate.OcspCertificate.Certificates
            Dim subjectName As String = "The OCSP Response was signed by " & item.SubjectName.Name
        Next

        Dim isEmbbed As Boolean = signerCertificate.OcspCertificate.IsEmbedded
        Dim validForm As DateTime = signerCertificate.OcspCertificate.ValidFrom
        Dim validTo As DateTime = signerCertificate.OcspCertificate.ValidTo
    End If

    If signerCertificate.CrlCertificate IsNot Nothing Then

        For Each item As X509Certificate2 In signerCertificate.CrlCertificate.Certificates
            Dim subjectName As String = "The CRL was signed by " & item.SubjectName.Name
        Next

        Dim isEmbbed As Boolean = signerCertificate.CrlCertificate.IsEmbedded
        Dim validForm As DateTime = signerCertificate.CrlCertificate.ValidFrom
        Dim validTo As DateTime = signerCertificate.CrlCertificate.ValidTo
    End If
Next
'Close the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Retrieve-revocation-certificate-information).

<a id="retrieve-revocation-certificate-information-from-digital-signature-embed-timestamp" aria-label="Retrieve revocation certificate information from digital signature embed timestamp"></a>

## Retrieve revocation certificate information from a digital signature timestamp

The following code example illustrates how to retrieve revocation certificate information from a digital signature embed timestamp using [PdfSignerCertificate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignerCertificate.html).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Retrieve-revocation-certificate-information-from-digital-signature-embed-timestamp/.NET/Program.cs" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Load an existing PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");
//Gets the signature field.
PdfLoadedSignatureField signatureField = document.Form.Fields[0] as PdfLoadedSignatureField;
//Validates signature and gets the validation result.
PdfSignatureValidationResult result = signatureField.ValidateSignature();
//Gets signer certificates
PdfSignerCertificate[] certifcate = result.TimeStampInformation.SignerCertificates;
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;
using System.Security.Cryptography.X509Certificates;

//Load an existing PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");
//Gets the signature field.
PdfLoadedSignatureField signatureField = document.Form.Fields[0] as PdfLoadedSignatureField;
//Validates signature and gets the validation result.
PdfSignatureValidationResult result = signatureField.ValidateSignature();
//Gets signer certificates
PdfSignerCertificate[] certifcate = result.TimeStampInformation.SignerCertificates;
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security
Imports System.Security.Cryptography.X509Certificates

'Load an existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")
'Gets the signature field.
Dim loadedSignatureField As PdfLoadedSignatureField = TryCast(loadedDocument.Form.Fields(0), PdfLoadedSignatureField)
'Validates signature and gets the validation result.
Dim result As PdfSignatureValidationResult = loadedSignatureField.ValidateSignature()
'Gets signer certificates
Dim certifcate As PdfSignerCertificate() = result.TimeStampInformation.SignerCertificates
'Close the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Retrieve-revocation-certificate-information-from-digital-signature-embed-timestamp).

## Retrieve signed revision information from a digital signature

The following code example illustrates how to retrieve signed revision information from a digital signature using the [Revision](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedSignatureField.html#Syncfusion_Pdf_Parsing_PdfLoadedSignatureField_Revision) property of [PdfLoadedSignatureField](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedSignatureField.html).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Retrieve-signed-revision-information/.NET/Retrieve-signed-revision-information/Program.cs" %}

using Syncfusion.Pdf.Parsing;

//Load an existing PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");
//Get the document revisions. 
PdfRevision[] revisions = document.Revisions;
foreach (PdfRevision rev in revisions)
{
    //Get revision start position.
    long startPosition = rev.StartPosition;
}
//Load the existing signature field.
PdfLoadedSignatureField field = document.Form.Fields[0] as PdfLoadedSignatureField;
//Get the revision of the signature.
int revisionIndex = field.Revision;
//Close the document.
document.Close(true);
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;

//Load an existing PDF document
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");
//Get the document revisions. 
PdfRevision[] revisions = document.Revisions;
foreach (PdfRevision rev in revisions)
{
    //Get revision start position.
    long startPosition = rev.StartPosition;
}
//Load the existing signature field.
PdfLoadedSignatureField field = document.Form.Fields[0] as PdfLoadedSignatureField;
//Get the revision of the signature.
int revisionIndex = field.Revision;
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing

'Load an existing PDF document.
Dim document As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")
'Get the document revisions. 
Dim revisions As PdfRevision() = document.Revisions
For Each rev As PdfRevision In revisions
    'Get revision start position.
    Dim startPosition As Long = rev.StartPosition
Next
'Load the existing signature field.
Dim field As PdfLoadedSignatureField = TryCast(document.Form.Fields(0), PdfLoadedSignatureField)
'Get the revision of the signature.
Dim revisionIndex As Integer = field.Revision
'Close the document.
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Retrieve-signed-revision-information).

## Get images from the existing signed signature field

Use the `GetImages` method within the [PdfLoadedSignatureField](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedSignatureField.html) class to obtain images from the appearance of an existing signed signature field. The following code example provides a demonstration of this functionality.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Get-images-from-the-existing-signed-signature-field/.NET/Get-images-from-the-existing-signed-signature-field/Program.cs" %}

using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

//Load an existing PDF file.
PdfLoadedDocument ldoc = new PdfLoadedDocument("Input.pdf");
//Get the existing signed signature field.
PdfLoadedSignatureField loadedSignature = ldoc.Form.Fields[0] as PdfLoadedSignatureField;
//Get the image.
Image[] images = loadedSignature.GetImages();
for (int i = 0; i < images.Length; i++) {
    images[i].Save("Image" + i.ToString() + ".jpg", ImageFormat.Png);
}
//Close a PDF document.
ldoc.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

//Load an existing PDF file.
PdfLoadedDocument ldoc = new PdfLoadedDocument("Input.pdf");
//Get the existing signed signature field.
PdfLoadedSignatureField loadedSignature = ldoc.Form.Fields[0] as PdfLoadedSignatureField;
//Get the image.
Image[] images = loadedSignature.GetImages();
for (int i = 0; i < images.Length; i++) {
    images[i].Save("Image" + i.ToString() + ".jpg", ImageFormat.Png);
}
//Close a PDF document.
ldoc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Interactive

'Load an existing PDF file.
Dim fileStream As FileStream = New FileStream("Input.pdf", FileMode.Open, FileAccess.Read)
Dim ldoc As PdfLoadedDocument = New PdfLoadedDocument(fileStream)
'Get the existing signed signature field.
Dim loadedSignature As PdfLoadedSignatureField = TryCast(ldoc.Form.Fields(0), PdfLoadedSignatureField)
'Get the image.
Dim images As Image() = loadedSignature.GetImages()
For i As Integer = 0 To images.Length - 1
    images(i).Save("Image.jpg", Imaging.ImageFormat.Png)
Next
'Close a PDF document.
ldoc.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Get-images-from-the-existing-signed-signature-field).

N> This method retrieves the images when rendered on the signed signature field appearance; otherwise, it will return null.

## Remove existing digital signatures from a PDF document

The following code example illustrates how to remove existing digital signatures from a PDF document using the [Remove](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfFieldCollection.html#Syncfusion_Pdf_Interactive_PdfFieldCollection_Remove_Syncfusion_Pdf_Interactive_PdfField_) method in the [PdfLoadedFormFieldCollection](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedFormFieldCollection.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Digital%20Signature/Remove_existing_digital_signature_from_PDF/.NET/Remove_existing_digital_signature_from_PDF/Program.cs" %}

using Syncfusion.Pdf.Parsing;

//Load an existing PDF document.
PdfLoadedDocument pdfLoadedDocument = new PdfLoadedDocument("Input.pdf");

//Get the signature field from PDF form field collection.
PdfLoadedSignatureField signatureField = pdfLoadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
//Remove signature field from form field collection.
pdfLoadedDocument.Form.Fields.Remove(signatureField);

//Save and close the PDF document.
pdfLoadedDocument.Save("RemoveDigital.pdf");
pdfLoadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;

//Load an existing PDF document.
PdfLoadedDocument pdfLoadedDocument = new PdfLoadedDocument("Input.pdf");

//Get the signature field from PDF form field collection.
PdfLoadedSignatureField signatureField = pdfLoadedDocument.Form.Fields[0] as PdfLoadedSignatureField;
//Remove signature field from form field collection.
pdfLoadedDocument.Form.Fields.Remove(signatureField);

//Save and close the PDF document.
pdfLoadedDocument.Save("RemoveDigital.pdf");
pdfLoadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing

'Load an existing PDF document.
Dim pdfLoadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")

'Get the signature field from PDF form field collection.
Dim signatureField As PdfLoadedSignatureField = TryCast(pdfLoadedDocument.Form.Fields(0), PdfLoadedSignatureField)
'Remove signature field from form field collection.
pdfLoadedDocument.Form.Fields.Remove(signatureField)

'Save and close the PDF document.
pdfLoadedDocument.Save("RemoveDigital.pdf")
pdfLoadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Digital%20Signature/Remove_existing_digital_signature_from_PDF/).

## Post-Quantum Cryptography (ML-DSA) and Composite ML-DSA Digital Signatures

Post-quantum cryptography (PQC) protects signed documents against attacks from future quantum computers. The Syncfusion PDF library supports ML-DSA (Module-Lattice-Based Digital Signature Algorithm) for PDF signing. You can sign with a pure ML-DSA key or with a composite key that combines ML-DSA and a classical algorithm.

* **ML-DSA**: a pure post-quantum signature, for example `PdfSignatureAlgorithm.MLDsa65`.
* **Composite ML-DSA**: one signature that combines an ML-DSA key with a classical key, such as Ed25519, for example `PdfSignatureAlgorithm.MLDsa44Ed25519Sha512`. A composite signature stays secure as long as either algorithm is unbroken.

The examples below use the following files. Replace the file names with your own, and keep private keys outside source control.

| File | Content |
|---|---|
| `mldsa65-chain.pem` | ML-DSA-65 certificate chain in PEM format |
| `mldsa65-key.pem` | ML-DSA-65 private key in PEM format |
| `composite-key.p8` | Composite private key in PKCS#8 DER format |
| `composite-leaf.der` | Composite signing certificate in DER format |
| `composite-ca.der` | Issuing CA certificate in DER format |

N> The examples are provided for C# (cross-platform and Windows-specific) and VB.NET, and use the same .NET PDF Library packages listed in the [Prerequisites](#prerequisites).

### Sign a PDF with an ML-DSA-65 certificate

Load an ML-DSA-65 certificate and private key from PEM files using the `PdfCertificate.FromPem` API. Configure the signature to use the `MLDsa65` algorithm with the `SHAKE256` digest and the CAdES standard, and apply a timestamp to create a quantum-safe digital signature.

The following example signs a PDF document using an ML-DSA-65 certificate and saves the signed PDF.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.IO;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Load the certificate chain and the private key from PEM files
string certificatePem = File.ReadAllText(@"mldsa65-chain.pem");
string privateKeyPem = File.ReadAllText(@"mldsa65-key.pem");

PdfCertificate certificate = PdfCertificate.FromPem(certificatePem, privateKeyPem);

//Create a new PDF document and add a page
PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

//Draw text on the page
page.Graphics.DrawString("ML-DSA-65 Signed Document",
    new PdfStandardFont(PdfFontFamily.Helvetica, 12),
    PdfBrushes.Black,
    new PointF(20, 20));

//Create the digital signature
PdfSignature signature = new PdfSignature(document, page, certificate, "MLDsa65Signature");

//Use the ML-DSA-65 algorithm, the SHAKE256 digest and the CAdES standard
signature.Settings.SignatureAlgorithm = PdfSignatureAlgorithm.MLDsa65;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHAKE256;
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;

//Add a timestamp and reserve space for the timestamp response
signature.TimeStampServer = new TimeStampServer(new Uri("http://timestamp.digicert.com"));
signature.TimeStampReserve = 32768;

//Save the signed document
document.Save("MLDsa65Signed.pdf");
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Drawing;
using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Load the certificate chain and the private key from PEM files
string certificatePem = File.ReadAllText(@"mldsa65-chain.pem");
string privateKeyPem = File.ReadAllText(@"mldsa65-key.pem");

PdfCertificate certificate = PdfCertificate.FromPem(certificatePem, privateKeyPem);

//Create a new PDF document and add a page
PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

//Draw text on the page
page.Graphics.DrawString("ML-DSA-65 Signed Document",
    new PdfStandardFont(PdfFontFamily.Helvetica, 12),
    PdfBrushes.Black,
    new PointF(20, 20));

//Create the digital signature
PdfSignature signature = new PdfSignature(document, page, certificate, "MLDsa65Signature");

//Use the ML-DSA-65 algorithm, the SHAKE256 digest and the CAdES standard
signature.Settings.SignatureAlgorithm = PdfSignatureAlgorithm.MLDsa65;
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHAKE256;
signature.Settings.CryptographicStandard = CryptographicStandard.CADES;

//Add a timestamp and reserve space for the timestamp response
signature.TimeStampServer = new TimeStampServer(new Uri("http://timestamp.digicert.com"));
signature.TimeStampReserve = 32768;

//Save the signed document
document.Save("MLDsa65Signed.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Drawing
Imports System.IO
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security

' Load the certificate chain and the private key from PEM files
Dim certificatePem As String = File.ReadAllText("mldsa65-chain.pem")
Dim privateKeyPem As String = File.ReadAllText("mldsa65-key.pem")

Dim certificate As PdfCertificate = PdfCertificate.FromPem(certificatePem, privateKeyPem)

' Create a new PDF document and add a page
Dim document As New PdfDocument()
Dim page As PdfPage = document.Pages.Add()

' Draw text on the page
page.Graphics.DrawString("ML-DSA-65 Signed Document",
    New PdfStandardFont(PdfFontFamily.Helvetica, 12),
    PdfBrushes.Black,
    New PointF(20, 20))

' Create the digital signature
Dim signature As New PdfSignature(document, page, certificate, "MLDsa65Signature")

' Use the ML-DSA-65 algorithm, the SHAKE256 digest and the CAdES standard
signature.Settings.SignatureAlgorithm = PdfSignatureAlgorithm.MLDsa65
signature.Settings.DigestAlgorithm = DigestAlgorithm.SHAKE256
signature.Settings.CryptographicStandard = CryptographicStandard.CADES

' Add a timestamp and reserve space for the timestamp response
signature.TimeStampServer = New TimeStampServer(New Uri("http://timestamp.digicert.com"))
signature.TimeStampReserve = 32768

' Save the signed document
document.Save("MLDsa65Signed.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

### Sign a PDF with a composite ML-DSA-44 and Ed25519 certificate

A composite certificate holds two keys: one ML-DSA key and one Ed25519 key. Load the PKCS#8 private key as DER bytes, and pass the certificate chain as a list of DER-encoded certificates. The second argument of `PdfCertificate.FromPkcs8` is the private key password; pass `null` (`Nothing` in VB.NET) when the key is not encrypted.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Collections.Generic;
using System.IO;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Load the PKCS#8 private key and the DER-encoded certificate chain
byte[] privateKeyDer = File.ReadAllBytes(@"composite-key.p8");

List<byte[]> certificates = new List<byte[]>
{
    File.ReadAllBytes(@"composite-leaf.der"),
    File.ReadAllBytes(@"composite-ca.der")
};

PdfCertificate certificate = PdfCertificate.FromPkcs8(privateKeyDer, null, certificates);

//Create a new PDF document and add a page
PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

//Draw text on the page
page.Graphics.DrawString("Composite ML-DSA Signed Document",
    new PdfStandardFont(PdfFontFamily.Helvetica, 12),
    PdfBrushes.Black,
    new PointF(20, 20));

//Create the digital signature with the composite algorithm
PdfSignature signature = new PdfSignature(document, page, certificate, "CompositeSignature");
signature.Settings.SignatureAlgorithm = PdfSignatureAlgorithm.MLDsa44Ed25519Sha512;

//Save the signed document
document.Save("CompositeMLDsa.pdf");
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Collections.Generic;
using System.Drawing;
using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Security;

//Load the PKCS#8 private key and the DER-encoded certificate chain
byte[] privateKeyDer = File.ReadAllBytes(@"composite-key.p8");

List<byte[]> certificates = new List<byte[]>
{
    File.ReadAllBytes(@"composite-leaf.der"),
    File.ReadAllBytes(@"composite-ca.der")
};

PdfCertificate certificate = PdfCertificate.FromPkcs8(privateKeyDer, null, certificates);

//Create a new PDF document and add a page
PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

//Draw text on the page
page.Graphics.DrawString("Composite ML-DSA Signed Document",
    new PdfStandardFont(PdfFontFamily.Helvetica, 12),
    PdfBrushes.Black,
    new PointF(20, 20));

//Create the digital signature with the composite algorithm
PdfSignature signature = new PdfSignature(document, page, certificate, "CompositeSignature");
signature.Settings.SignatureAlgorithm = PdfSignatureAlgorithm.MLDsa44Ed25519Sha512;

//Save the signed document
document.Save("CompositeMLDsa.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Collections.Generic
Imports System.Drawing
Imports System.IO
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Security

' Load the PKCS#8 private key and the DER-encoded certificate chain
Dim privateKeyDer As Byte() = File.ReadAllBytes("composite-key.p8")

Dim certificates As New List(Of Byte()) From {
    File.ReadAllBytes("composite-leaf.der"),
    File.ReadAllBytes("composite-ca.der")
}

Dim certificate As PdfCertificate = PdfCertificate.FromPkcs8(privateKeyDer, Nothing, certificates)

' Create a new PDF document and add a page
Dim document As New PdfDocument()
Dim page As PdfPage = document.Pages.Add()

' Draw text on the page
page.Graphics.DrawString("Composite ML-DSA Signed Document",
    New PdfStandardFont(PdfFontFamily.Helvetica, 12),
    PdfBrushes.Black,
    New PointF(20, 20))

' Create the digital signature with the composite algorithm
Dim signature As New PdfSignature(document, page, certificate, "CompositeSignature")
signature.Settings.SignatureAlgorithm = PdfSignatureAlgorithm.MLDsa44Ed25519Sha512

' Save the signed document
document.Save("CompositeMLDsa.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

### Validate post-quantum PDF signatures

The Syncfusion<sup>&reg;</sup> PDF library validates PDF signatures created with ML-DSA and composite ML-DSA certificates. The validation APIs verify the signature and document integrity, identify the signature algorithm, report the algorithm details of each composite component and of the timestamp signature, and indicate whether the signature is quantum resistant.

### Validate an ML-DSA signed PDF document

Open the signed PDF document and validate a signature field. The validation result provides the signature status, algorithm details, timestamp information, and quantum-resistance metadata.

The example below validates the first signature field in the document. Set `ValidateRevocationStatus` to `false` when the machine cannot reach the revocation servers.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.IO;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Open the signed PDF document
using FileStream documentStream = new FileStream("MLDsa65Signed.pdf", FileMode.Open, FileAccess.Read);
using PdfLoadedDocument document = new PdfLoadedDocument(documentStream);

//Get the first signature field
PdfLoadedSignatureField signatureField = (PdfLoadedSignatureField)document.Form.Fields[0];

//Validate the signature without checking revocation status
PdfSignatureValidationResult result = signatureField.ValidateSignature(
    new PdfSignatureValidationOptions
    {
        ValidateRevocationStatus = false
    });

Console.WriteLine($"Is Signature Valid: {result.IsSignatureValid}");
Console.WriteLine($"Is Quantum Resistant: {result.IsQuantumResistant}");

//Print the algorithm details
PdfSignatureAlgorithmInfo info = result.SignatureAlgorithmInfo;

Console.WriteLine($"Algorithm: {info.Algorithm}");
Console.WriteLine($"Family: {info.Family}");
Console.WriteLine($"Name: {info.Name}");
Console.WriteLine($"OID: {info.Oid}");
Console.WriteLine($"Digest: {info.DigestAlgorithm}");
Console.WriteLine($"Digest OID: {info.DigestAlgorithmOid}");
Console.WriteLine($"NIST Category: {info.NistSecurityCategory}");
Console.WriteLine($"Is Supported: {info.IsSupported}");

//Print the timestamp algorithm details, when the signature has a timestamp
if (result.TimeStampInformation?.SignatureAlgorithmInfo != null)
{
    PdfSignatureAlgorithmInfo tsaInfo = result.TimeStampInformation.SignatureAlgorithmInfo;

    Console.WriteLine($"TSA Algorithm: {tsaInfo.Name}");
    Console.WriteLine($"TSA Family: {tsaInfo.Family}");
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.IO;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Open the signed PDF document
using FileStream documentStream = new FileStream("MLDsa65Signed.pdf", FileMode.Open, FileAccess.Read);
using PdfLoadedDocument document = new PdfLoadedDocument(documentStream);

//Get the first signature field
PdfLoadedSignatureField signatureField = (PdfLoadedSignatureField)document.Form.Fields[0];

//Validate the signature without checking revocation status
PdfSignatureValidationResult result = signatureField.ValidateSignature(
    new PdfSignatureValidationOptions
    {
        ValidateRevocationStatus = false
    });

Console.WriteLine($"Is Signature Valid: {result.IsSignatureValid}");
Console.WriteLine($"Is Quantum Resistant: {result.IsQuantumResistant}");

//Print the algorithm details
PdfSignatureAlgorithmInfo info = result.SignatureAlgorithmInfo;

Console.WriteLine($"Algorithm: {info.Algorithm}");
Console.WriteLine($"Family: {info.Family}");
Console.WriteLine($"Name: {info.Name}");
Console.WriteLine($"OID: {info.Oid}");
Console.WriteLine($"Digest: {info.DigestAlgorithm}");
Console.WriteLine($"Digest OID: {info.DigestAlgorithmOid}");
Console.WriteLine($"NIST Category: {info.NistSecurityCategory}");
Console.WriteLine($"Is Supported: {info.IsSupported}");

//Print the timestamp algorithm details, when the signature has a timestamp
if (result.TimeStampInformation?.SignatureAlgorithmInfo != null)
{
    PdfSignatureAlgorithmInfo tsaInfo = result.TimeStampInformation.SignatureAlgorithmInfo;

    Console.WriteLine($"TSA Algorithm: {tsaInfo.Name}");
    Console.WriteLine($"TSA Family: {tsaInfo.Family}");
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.IO
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

' Open the signed PDF document
Using documentStream As New FileStream("MLDsa65Signed.pdf", FileMode.Open, FileAccess.Read)
    Using document As New PdfLoadedDocument(documentStream)

        ' Get the first signature field
        Dim signatureField As PdfLoadedSignatureField = DirectCast(document.Form.Fields(0), PdfLoadedSignatureField)

        ' Validate the signature without checking revocation status
        Dim result As PdfSignatureValidationResult = signatureField.ValidateSignature(
            New PdfSignatureValidationOptions With {.ValidateRevocationStatus = False})

        Console.WriteLine($"Is Signature Valid: {result.IsSignatureValid}")
        Console.WriteLine($"Is Quantum Resistant: {result.IsQuantumResistant}")

        ' Print the algorithm details
        Dim info As PdfSignatureAlgorithmInfo = result.SignatureAlgorithmInfo

        Console.WriteLine($"Algorithm: {info.Algorithm}")
        Console.WriteLine($"Family: {info.Family}")
        Console.WriteLine($"Name: {info.Name}")
        Console.WriteLine($"OID: {info.Oid}")
        Console.WriteLine($"Digest: {info.DigestAlgorithm}")
        Console.WriteLine($"Digest OID: {info.DigestAlgorithmOid}")
        Console.WriteLine($"NIST Category: {info.NistSecurityCategory}")
        Console.WriteLine($"Is Supported: {info.IsSupported}")

        ' Print the timestamp algorithm details, when the signature has a timestamp
        If result.TimeStampInformation IsNot Nothing AndAlso result.TimeStampInformation.SignatureAlgorithmInfo IsNot Nothing Then
            Dim tsaInfo As PdfSignatureAlgorithmInfo = result.TimeStampInformation.SignatureAlgorithmInfo

            Console.WriteLine($"TSA Algorithm: {tsaInfo.Name}")
            Console.WriteLine($"TSA Family: {tsaInfo.Family}")
        End If

    End Using
End Using

{% endhighlight %}

{% endtabs %}

### Validate a composite ML-DSA signed PDF document

Validate the signature of a composite ML-DSA signed PDF document to verify its validity and view details about each signature component, such as the ML-DSA and Ed25519 algorithms.

The following example validates a composite ML-DSA signed PDF document and displays information about the signature and its components.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.IO;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Open the signed PDF document
using FileStream documentStream = new FileStream("CompositeMLDsa.pdf", FileMode.Open, FileAccess.Read);
using PdfLoadedDocument document = new PdfLoadedDocument(documentStream);

//Get the first signature field
PdfLoadedSignatureField signatureField = (PdfLoadedSignatureField)document.Form.Fields[0];

//Validate the signature without checking revocation status
PdfSignatureValidationResult result = signatureField.ValidateSignature(
    new PdfSignatureValidationOptions
    {
        ValidateRevocationStatus = false
    });

Console.WriteLine($"Is Signature Valid: {result.IsSignatureValid}");
Console.WriteLine($"Is Quantum Resistant: {result.IsQuantumResistant}");

PdfSignatureAlgorithmInfo info = result.SignatureAlgorithmInfo;

Console.WriteLine($"Algorithm: {info.Algorithm}");
Console.WriteLine($"Family: {info.Family}");
Console.WriteLine($"Name: {info.Name}");
Console.WriteLine($"OID: {info.Oid}");

//Print the status of each component of the composite signature
foreach (PdfSignatureComponentResult component in info.Components)
{
    Console.WriteLine($"Component: {component.Name}, " +
        $"Family: {component.Family}, " +
        $"PQC: {component.IsQuantumResistant}, " +
        $"Supported: {component.IsSupported}, " +
        $"Valid: {component.IsValid}");
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.IO;
using Syncfusion.Pdf.Parsing;
using Syncfusion.Pdf.Security;

//Open the signed PDF document
using FileStream documentStream = new FileStream("CompositeMLDsa.pdf", FileMode.Open, FileAccess.Read);
using PdfLoadedDocument document = new PdfLoadedDocument(documentStream);

//Get the first signature field
PdfLoadedSignatureField signatureField = (PdfLoadedSignatureField)document.Form.Fields[0];

//Validate the signature without checking revocation status
PdfSignatureValidationResult result = signatureField.ValidateSignature(
    new PdfSignatureValidationOptions
    {
        ValidateRevocationStatus = false
    });

Console.WriteLine($"Is Signature Valid: {result.IsSignatureValid}");
Console.WriteLine($"Is Quantum Resistant: {result.IsQuantumResistant}");

PdfSignatureAlgorithmInfo info = result.SignatureAlgorithmInfo;

Console.WriteLine($"Algorithm: {info.Algorithm}");
Console.WriteLine($"Family: {info.Family}");
Console.WriteLine($"Name: {info.Name}");
Console.WriteLine($"OID: {info.Oid}");

//Print the status of each component of the composite signature
foreach (PdfSignatureComponentResult component in info.Components)
{
    Console.WriteLine($"Component: {component.Name}, " +
        $"Family: {component.Family}, " +
        $"PQC: {component.IsQuantumResistant}, " +
        $"Supported: {component.IsSupported}, " +
        $"Valid: {component.IsValid}");
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.IO
Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Security

' Open the signed PDF document
Using documentStream As New FileStream("CompositeMLDsa.pdf", FileMode.Open, FileAccess.Read)
    Using document As New PdfLoadedDocument(documentStream)

        ' Get the first signature field
        Dim signatureField As PdfLoadedSignatureField = DirectCast(document.Form.Fields(0), PdfLoadedSignatureField)

        ' Validate the signature without checking revocation status
        Dim result As PdfSignatureValidationResult = signatureField.ValidateSignature(
            New PdfSignatureValidationOptions With {.ValidateRevocationStatus = False})

        Console.WriteLine($"Is Signature Valid: {result.IsSignatureValid}")
        Console.WriteLine($"Is Quantum Resistant: {result.IsQuantumResistant}")

        Dim info As PdfSignatureAlgorithmInfo = result.SignatureAlgorithmInfo

        Console.WriteLine($"Algorithm: {info.Algorithm}")
        Console.WriteLine($"Family: {info.Family}")
        Console.WriteLine($"Name: {info.Name}")
        Console.WriteLine($"OID: {info.Oid}")

        ' Print the status of each component of the composite signature
        For Each component As PdfSignatureComponentResult In info.Components
            Console.WriteLine($"Component: {component.Name}, " &
                $"Family: {component.Family}, " &
                $"PQC: {component.IsQuantumResistant}, " &
                $"Supported: {component.IsSupported}, " &
                $"Valid: {component.IsValid}")
        Next

    End Using
End Using

{% endhighlight %}

{% endtabs %}

## Troubleshooting

<th style="font-size:14px"><b>Signature is not visible after signing the document.
</b></th>

<table>
<tr>
<th style="font-size:14px">Reason
</th>
<td style="font-size:14px">
<b>The signature bounds is not properly set, due to this may appear invisible.</b>
</td>
</tr>
<tr>
<th style="font-size:14px"> Solution
</th>
<td>We recommend ensuring that the bounds value of the signature field is correctly set and drawing the image with the signature to ensure its visibility 
{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Set the signature bounds.
signature.Bounds= new RectangleF(new PointF(0, 0), new SizeF(100, 100));

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Set the signature bounds.
signature.Bounds = new RectangleF(new PointF(0, 0), new SizeF(100, 100));

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Set the signature bounds.
signature.Bounds = New RectangleF(New PointF(0, 0), New SizeF(100, 100))

{% endhighlight %}
{% endtabs %}
</td>
</tr>
</table>

<th style="font-size:14px"><b>Digital signature with LTA `Overflow exception when using custom timestamp server`.
</b></th>

<table>

<th style="font-size:14px" width="100px">Exception
</th>
<th style="font-size:14px">when signing a PDF with LTA using a custom timestamp server.
System.OverflowException: `Arithmetic operation resulted in an overflow`.
</th>

<tr>
<th style="font-size:14px" width="100px">Reason
</th>
<td>This exception occurs when the `EstimatedSignatureSize` is set too small to accommodate the data returned by certain timestamp servers. Some servers may return a larger timestamp token or include additional certificate/OCSP information, which exceeds the allocated space, causing an arithmetic overflow.
</td>
</tr>

<tr>
<th style="font-size:14px" width="100px">Solution
</th>
<td>Increase the <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Security.PdfSignature.html#Syncfusion_Pdf_Security_PdfSignature_EstimatedSignatureSize" aria-label="Class reference documentation link">EstimatedSignatureSize</a> property when configuring the PDF digital signature to ensure enough space is reserved for the full timestamp and LTV content.
<br><br/>
{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

// Set the estimated signature size
signature.EstimatedSignatureSize = 20000;

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

// Set the estimated signature size
signature.EstimatedSignatureSize = 20000;

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

' Set the estimated signature size
signature.EstimatedSignatureSize = 20000

{% endhighlight %}
{% endtabs %}
</td>
</tr>

</table>

<th style="font-size:14px"><b>Adobe Acrobat shows "signer's identity is unknown".
</b></th>

<table>
<tr>
<th style="font-size:14px" width="100px">Reason
</th>
<td>The signing certificate does not chain to a root trusted by Adobe Acrobat (the Adobe Approved Trust List or the EU trusted list), or the certificate is self-signed.
</td>
</tr>
<tr>
<th style="font-size:14px" width="100px">Solution
</th>
<td>Use a certificate issued by a trusted certificate authority. For testing, add the root certificate to the trusted certificates in the PDF reader.
</td>
</tr>
</table>

<th style="font-size:14px"><b>Signature becomes invalid after saving the document.
</b></th>

<table>
<tr>
<th style="font-size:14px" width="100px">Reason
</th>
<td>The document was changed after signing in a way that is not an incremental update made by the library.
</td>
</tr>
<tr>
<th style="font-size:14px" width="100px">Solution
</th>
<td>Make all content changes before signing. See <a href="#recommended-order-of-operations" aria-label="Go to the recommended order of operations section">Recommended order of operations</a>.
</td>
</tr>
</table>

<th style="font-size:14px"><b>Revocation check fails or times out.
</b></th>

<table>
<tr>
<th style="font-size:14px" width="100px">Reason
</th>
<td>The OCSP or CRL endpoint cannot be reached, often because of a proxy or a network restriction.
</td>
</tr>
<tr>
<th style="font-size:14px" width="100px">Solution
</th>
<td>Supply revocation data with the <code>OCSPResponseData</code> and <code>CRLResponseData</code> properties, configure the proxy, or set <code>NetworkSettings.AllowNetworkAccess = false</code> / adjust <code>NetworkSettings.RequestTimeout</code>. See <a href="#configure-network-retrieval-for-signature-validation" aria-label="Configure network retrieval for signature validation">Configure network retrieval for signature validation</a> and <a href="#external-ocsp-and-crl-data-for-pdf-signature-validation" aria-label="Go to the external OCSP and CRL data section">External OCSP and CRL data for PDF signature validation</a>.
</td>
</tr>
</table>

<th style="font-size:14px"><b>Trusted-list load returns <code>PartiallyValid</code> or <code>Invalid</code>.
</b></th>

<table>
<tr>
<th style="font-size:14px" width="100px">Reason
</th>
<td>One or more national trusted lists could not be downloaded or authenticated.
</td>
</tr>
<tr>
<th style="font-size:14px" width="100px">Solution
</th>
<td>Check <code>LoadResult</code> and its errors. Use <code>IncludedCountries</code> to limit the lists, or load the lists from local files. See <a href="#load-trusted-lists-offline" aria-label="Go to the load trusted lists offline section">Load trusted lists offline</a>.
</td>
</tr>
</table>
