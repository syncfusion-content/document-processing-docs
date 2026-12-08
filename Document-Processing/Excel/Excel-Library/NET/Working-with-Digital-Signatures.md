---
title: Digital Signatures in Excel Documents | Syncfusion
description: Learn how to add and remove digital signatures in Excel documents using the Syncfusion .NET Excel (XlsIO) library.
platform: document-processing
control: XlsIO
documentation: UG
---

# Working with Digital Signatures in Excel Documents

A digital signature is an electronic, encrypted stamp created with a certificate. It confirms the identity of the signer and shows that the content has not been changed since it was signed. Digital signatures are used in Excel documents to establish authenticity, integrity, and trust, for example in approved reports and financial statements.

Syncfusion<sup>&reg;</sup> XlsIO supports adding digital signatures to Excel workbooks using a certificate that contains a private key.

N> Digital signatures are supported only for the Open XML formats such as XLSX.

## Add Digital Signature

To sign a workbook, create an [OfficeDigitalSignatureCertificate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Office.OfficeDigitalSignatureCertificate.html) from a certificate file and its password, configure a [SignatureSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Office.SignatureSettings.html) instance, and pass both to the `AddDigitalSignature` method of the workbook. The certificate must contain a private key.

The following code example shows how to add a digital signature to a workbook.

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
