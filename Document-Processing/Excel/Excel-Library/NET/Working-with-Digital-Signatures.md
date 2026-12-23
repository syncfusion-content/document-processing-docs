---
title: Digital signature in .NET Excel library | Syncfusion
description: Learn how to add, validate, inspect, and remove digital signatures in Excel workbooks using the Syncfusion .NET Excel library (XlsIO) with code examples.
platform: document-processing
control: XlsIO
documentation: UG
---

# Digital signature in .NET Excel library

A digital signature is an electronic, encrypted stamp created with a certificate. It confirms the identity of the signer and shows that the content has not been changed since it was signed. Digital signatures are used in Excel documents to establish authenticity, integrity, and trust, for example in approved reports and financial statements.

Using the [.NET Excel Library](https://www.syncfusion.com/document-sdk/net-excel-library) (XlsIO), you can add one or more digital signatures to a workbook using a certificate that contains a private key, validate and inspect the signatures in an existing workbook, and remove signatures from a workbook.

N> XlsIO supports digital signatures only in XLSX format workbooks.

## Add Invisible Digital Signature

To sign a workbook, create an [OfficeDigitalSignatureCertificate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Office.OfficeDigitalSignatureCertificate.html) from a certificate file and its password, configure a [SignatureSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Office.SignatureSettings.html) instance, and pass both to the `AddDigitalSignature` method of the workbook. The certificate must contain a private key.

The following code example shows how to add an invisible digital signature to a workbook. The signature is embedded in the workbook without any visible indicator on the worksheet.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  application.DefaultVersion = ExcelVersion.Xlsx;
  IWorkbook workbook = application.Workbooks.Create(1);
  IWorksheet worksheet = workbook.Worksheets[0];
  worksheet.Range["A1"].Text = "Signed content";

  //Load the certificate that contains the private key.
  OfficeDigitalSignatureCertificate certificate = new OfficeDigitalSignatureCertificate("Certificate.pfx", "password");

  //Set the signature settings.
  SignatureSettings settings = new SignatureSettings();
  settings.Comments = "Approved";

  //Queue the digital signature. The workbook is signed when it is saved.
  workbook.AddDigitalSignature(certificate, settings);

  //Save the workbook, which applies the digital signature.
  workbook.SaveAs("Output.xlsx");
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  application.DefaultVersion = ExcelVersion.Xlsx;
  IWorkbook workbook = application.Workbooks.Create(1);
  IWorksheet worksheet = workbook.Worksheets[0];
  worksheet.Range["A1"].Text = "Signed content";

  //Load the certificate that contains the private key.
  OfficeDigitalSignatureCertificate certificate = new OfficeDigitalSignatureCertificate("Certificate.pfx", "password");

  //Set the signature settings.
  SignatureSettings settings = new SignatureSettings();
  settings.Comments = "Approved";

  //Queue the digital signature. The workbook is signed when it is saved.
  workbook.AddDigitalSignature(certificate, settings);

  //Save the workbook, which applies the digital signature.
  workbook.SaveAs("Output.xlsx");
}
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Using excelEngine As ExcelEngine = New ExcelEngine()
  Dim application As IApplication = excelEngine.Excel
  application.DefaultVersion = ExcelVersion.Xlsx
  Dim workbook As IWorkbook = application.Workbooks.Create(1)
  Dim worksheet As IWorksheet = workbook.Worksheets(0)
  worksheet.Range("A1").Text = "Signed content"

  'Load the certificate that contains the private key.
  Dim certificate As New OfficeDigitalSignatureCertificate("Certificate.pfx", "password")

  'Set the signature settings.
  Dim settings As New SignatureSettings()
  settings.Comments = "Approved"

  'Queue the digital signature. The workbook is signed when it is saved.
  workbook.AddDigitalSignature(certificate, settings)

  'Save the workbook, which applies the digital signature.
  workbook.SaveAs("Output.xlsx")
End Using
{% endhighlight %}
{% endtabs %}

N> `AddDigitalSignature()` only queues the signature operation. The actual signing happens when the workbook is saved using `SaveAs()`.

## Add Multiple Digital Signatures

A workbook can carry more than one digital signature, for example when several approvers must sign the same workbook. Call `AddDigitalSignature` once for each signer before saving. All the queued signatures are applied when the workbook is saved.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  application.DefaultVersion = ExcelVersion.Xlsx;
  IWorkbook workbook = application.Workbooks.Create(1);
  workbook.Worksheets[0].Range["A1"].Text = "Content approved by multiple signers";

  //Load the certificates that contain the private keys.
  string[] certificateFiles = { "Certificate1.pfx", "Certificate2.pfx" };
  string[] approvers = { "Approved by reviewer", "Approved by manager" };

  for (int i = 0; i < certificateFiles.Length; i++)
  {
    OfficeDigitalSignatureCertificate certificate = new OfficeDigitalSignatureCertificate(certificateFiles[i], "password");
    SignatureSettings settings = new SignatureSettings();
    settings.Comments = approvers[i];

    //Queue each digital signature.
    workbook.AddDigitalSignature(certificate, settings);
  }

  //Save the workbook, which applies all the queued digital signatures.
  workbook.SaveAs("Output.xlsx");
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  application.DefaultVersion = ExcelVersion.Xlsx;
  IWorkbook workbook = application.Workbooks.Create(1);
  workbook.Worksheets[0].Range["A1"].Text = "Content approved by multiple signers";

  //Load the certificates that contain the private keys.
  string[] certificateFiles = { "Certificate1.pfx", "Certificate2.pfx" };
  string[] approvers = { "Approved by reviewer", "Approved by manager" };

  for (int i = 0; i < certificateFiles.Length; i++)
  {
    OfficeDigitalSignatureCertificate certificate = new OfficeDigitalSignatureCertificate(certificateFiles[i], "password");
    SignatureSettings settings = new SignatureSettings();
    settings.Comments = approvers[i];

    //Queue each digital signature.
    workbook.AddDigitalSignature(certificate, settings);
  }

  //Save the workbook, which applies all the queued digital signatures.
  workbook.SaveAs("Output.xlsx");
}
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Using excelEngine As ExcelEngine = New ExcelEngine()
  Dim application As IApplication = excelEngine.Excel
  application.DefaultVersion = ExcelVersion.Xlsx
  Dim workbook As IWorkbook = application.Workbooks.Create(1)
  workbook.Worksheets(0).Range("A1").Text = "Content approved by multiple signers"

  'Load the certificates that contain the private keys.
  Dim certificateFiles As String() = {"Certificate1.pfx", "Certificate2.pfx"}
  Dim approvers As String() = {"Approved by reviewer", "Approved by manager"}

  For i As Integer = 0 To certificateFiles.Length - 1
    Dim certificate As New OfficeDigitalSignatureCertificate(certificateFiles(i), "password")
    Dim settings As New SignatureSettings()
    settings.Comments = approvers(i)

    'Queue each digital signature.
    workbook.AddDigitalSignature(certificate, settings)
  Next

  'Save the workbook, which applies all the queued digital signatures.
  workbook.SaveAs("Output.xlsx")
End Using
{% endhighlight %}
{% endtabs %}

## Specify Digital Signature Standard

The following code example shows how to set the XmlDSig level of a digital signature. Use `XmlDsigLevel.XmlDSig` for a standard XMLDSig signature or `XmlDsigLevel.XAdEsEpes` for an XAdES-EPES signature with an explicit signature policy.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  application.DefaultVersion = ExcelVersion.Xlsx;
  IWorkbook workbook = application.Workbooks.Create(1);
  IWorksheet worksheet = workbook.Worksheets[0];
  worksheet.Range["A1"].Text = "Signed content";

  //Load the certificate that contains the private key.
  OfficeDigitalSignatureCertificate certificate = new OfficeDigitalSignatureCertificate("Certificate.pfx", "password");

  //Set the signature settings.
  SignatureSettings settings = new SignatureSettings();
  settings.Comments = "Approved";
  //Set the signature standard. Use XmlDSig for a standard XMLDSig signature.
  settings.XmlDsigLevel = XmlDsigLevel.XAdEsEpes;

  //Queue the digital signature. The workbook is signed when it is saved.
  workbook.AddDigitalSignature(certificate, settings);

  //Save the workbook, which applies the digital signature.
  workbook.SaveAs("Output.xlsx");
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  application.DefaultVersion = ExcelVersion.Xlsx;
  IWorkbook workbook = application.Workbooks.Create(1);
  IWorksheet worksheet = workbook.Worksheets[0];
  worksheet.Range["A1"].Text = "Signed content";

  //Load the certificate that contains the private key.
  OfficeDigitalSignatureCertificate certificate = new OfficeDigitalSignatureCertificate("Certificate.pfx", "password");

  //Set the signature settings.
  SignatureSettings settings = new SignatureSettings();
  settings.Comments = "Approved";
  //Set the signature standard. Use XmlDSig for a standard XMLDSig signature.
  settings.XmlDsigLevel = XmlDsigLevel.XAdEsEpes;

  //Queue the digital signature. The workbook is signed when it is saved.
  workbook.AddDigitalSignature(certificate, settings);

  //Save the workbook, which applies the digital signature.
  workbook.SaveAs("Output.xlsx");
}
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Using excelEngine As ExcelEngine = New ExcelEngine()
  Dim application As IApplication = excelEngine.Excel
  application.DefaultVersion = ExcelVersion.Xlsx
  Dim workbook As IWorkbook = application.Workbooks.Create(1)
  Dim worksheet As IWorksheet = workbook.Worksheets(0)
  worksheet.Range("A1").Text = "Signed content"

  'Load the certificate that contains the private key.
  Dim certificate As New OfficeDigitalSignatureCertificate("Certificate.pfx", "password")

  'Set the signature settings.
  Dim settings As New SignatureSettings()
  settings.Comments = "Approved"
  'Set the signature standard. Use XmlDSig for a standard XMLDSig signature.
  settings.XmlDsigLevel = XmlDsigLevel.XAdEsEpes

  'Queue the digital signature. The workbook is signed when it is saved.
  workbook.AddDigitalSignature(certificate, settings)

  'Save the workbook, which applies the digital signature.
  workbook.SaveAs("Output.xlsx")
End Using
{% endhighlight %}
{% endtabs %}

## Validate Digital Signature

The following code example shows how to validate the digital signatures present in an existing workbook. The `IsValid` property returns `false` when the signed content has been modified after signing.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  IWorkbook workbook = application.Workbooks.Open("SignedWorkbook.xlsx");

  //Get the digital signature collection of the workbook.
  OfficeDigitalSignatureCollection signatures = workbook.DigitalSignatures;

  //Check whether every digital signature in the collection is valid.
  Console.WriteLine("All signatures are valid : " + signatures.IsValid);

  //Check each signature individually.
  foreach (OfficeDigitalSignature signature in signatures)
  {
    Console.WriteLine("Signature is valid : " + signature.IsValid);
  }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  IWorkbook workbook = application.Workbooks.Open("SignedWorkbook.xlsx");

  //Get the digital signature collection of the workbook.
  OfficeDigitalSignatureCollection signatures = workbook.DigitalSignatures;

  //Check whether every digital signature in the collection is valid.
  Console.WriteLine("All signatures are valid : " + signatures.IsValid);

  //Check each signature individually.
  foreach (OfficeDigitalSignature signature in signatures)
  {
    Console.WriteLine("Signature is valid : " + signature.IsValid);
  }
}
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Using excelEngine As ExcelEngine = New ExcelEngine()
  Dim application As IApplication = excelEngine.Excel
  Dim workbook As IWorkbook = application.Workbooks.Open("SignedWorkbook.xlsx")

  'Get the digital signature collection of the workbook.
  Dim signatures As OfficeDigitalSignatureCollection = workbook.DigitalSignatures

  'Check whether every digital signature in the collection is valid.
  Console.WriteLine("All signatures are valid : " & signatures.IsValid)

  'Check each signature individually.
  For Each signature As OfficeDigitalSignature In signatures
    Console.WriteLine("Signature is valid : " & signature.IsValid)
  Next
End Using
{% endhighlight %}
{% endtabs %}

## Inspect Digital Signature

The following code example shows how to read the details of the digital signatures in an existing workbook, such as the number of signatures, the comments, and the certificate used to sign.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  IWorkbook workbook = application.Workbooks.Open("SignedWorkbook.xlsx");

  //Get the digital signature collection of the workbook.
  OfficeDigitalSignatureCollection signatures = workbook.DigitalSignatures;
  Console.WriteLine("Signature count : " + signatures.Count);

  foreach (OfficeDigitalSignature signature in signatures)
  {
    //Get the comments recorded with the signature.
    Console.WriteLine("Comments : " + signature.Comments);
    //Get the certificate used to create the signature.
    Console.WriteLine("Subject : " + signature.Certificate.Subject);
    //Check whether the signature is valid.
    Console.WriteLine("Is valid : " + signature.IsValid);
  }

  //Retrieve a specific signature by index.
  if (signatures.Count > 0)
    Console.WriteLine("First signature comments : " + signatures[0].Comments);
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  IWorkbook workbook = application.Workbooks.Open("SignedWorkbook.xlsx");

  //Get the digital signature collection of the workbook.
  OfficeDigitalSignatureCollection signatures = workbook.DigitalSignatures;
  Console.WriteLine("Signature count : " + signatures.Count);

  foreach (OfficeDigitalSignature signature in signatures)
  {
    //Get the comments recorded with the signature.
    Console.WriteLine("Comments : " + signature.Comments);
    //Get the certificate used to create the signature.
    Console.WriteLine("Subject : " + signature.Certificate.Subject);
    //Check whether the signature is valid.
    Console.WriteLine("Is valid : " + signature.IsValid);
  }

  //Retrieve a specific signature by index.
  if (signatures.Count > 0)
    Console.WriteLine("First signature comments : " + signatures[0].Comments);
}
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Using excelEngine As ExcelEngine = New ExcelEngine()
  Dim application As IApplication = excelEngine.Excel
  Dim workbook As IWorkbook = application.Workbooks.Open("SignedWorkbook.xlsx")

  'Get the digital signature collection of the workbook.
  Dim signatures As OfficeDigitalSignatureCollection = workbook.DigitalSignatures
  Console.WriteLine("Signature count : " & signatures.Count)

  For Each signature As OfficeDigitalSignature In signatures
    'Get the comments recorded with the signature.
    Console.WriteLine("Comments : " & signature.Comments)
    'Get the certificate used to create the signature.
    Console.WriteLine("Subject : " & signature.Certificate.Subject)
    'Check whether the signature is valid.
    Console.WriteLine("Is valid : " & signature.IsValid)
  Next

  'Retrieve a specific signature by index.
  If signatures.Count > 0 Then
    Console.WriteLine("First signature comments : " & signatures(0).Comments)
  End If
End Using
{% endhighlight %}
{% endtabs %}

## Remove Digital Signature

The `RemoveAllDigitalSignatures` method of the workbook removes all the digital signatures read from an opened workbook, along with any signatures added using `AddDigitalSignature()` that are not saved yet. The workbook saved afterwards contains no digital signature.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  application.DefaultVersion = ExcelVersion.Xlsx;
  IWorkbook workbook = application.Workbooks.Open("SignedWorkbook.xlsx");

  //Remove all the digital signatures from the workbook.
  workbook.RemoveAllDigitalSignatures();

  workbook.SaveAs("Output.xlsx");
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (ExcelEngine excelEngine = new ExcelEngine())
{
  IApplication application = excelEngine.Excel;
  application.DefaultVersion = ExcelVersion.Xlsx;
  IWorkbook workbook = application.Workbooks.Open("SignedWorkbook.xlsx");

  //Remove all the digital signatures from the workbook.
  workbook.RemoveAllDigitalSignatures();

  workbook.SaveAs("Output.xlsx");
}
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Using excelEngine As ExcelEngine = New ExcelEngine()
  Dim application As IApplication = excelEngine.Excel
  application.DefaultVersion = ExcelVersion.Xlsx
  Dim workbook As IWorkbook = application.Workbooks.Open("SignedWorkbook.xlsx")

  'Remove all the digital signatures from the workbook.
  workbook.RemoveAllDigitalSignatures()

  workbook.SaveAs("Output.xlsx")
End Using
{% endhighlight %}
{% endtabs %}

N> Removing an individual digital signature is not supported through the public XlsIO API. Only all the signatures can be removed at once.

## Limitations

The [.NET Excel Library](https://www.syncfusion.com/document-sdk/net-excel-library) (XlsIO) has the following limitations when working with digital signatures in Excel workbooks.

**Supported Format**

XlsIO supports digital signatures only in XLSX format workbooks. XLS and other formats are not supported.

**Certificate Storage**

The certificate must be provided as a PFX or P12 file that contains a private key. The certificate store is not used to load signing certificates.

**Signed Workbook Modification**

Digital signatures loaded from an opened workbook are not preserved when the workbook is saved again, because the saved content no longer matches what was signed. To keep the workbook signed after making changes, add a new digital signature before saving.

**Signature Line**

Signature lines are not supported in Excel workbooks. XlsIO supports only invisible digital signatures.
