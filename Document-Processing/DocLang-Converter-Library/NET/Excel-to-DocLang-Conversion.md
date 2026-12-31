---
title: Convert Excel to DocLang in .NET | Syncfusion
description: Learn how to convert an Excel workbook to DocLang in .NET using the Syncfusion® .NET DocLang Converter and save it as DCLX or DCLG.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Convert Excel to DocLang in .NET

## Overview

The Syncfusion<sup>®</sup> .NET DocLang Converter converts an Excel workbook to a DocLang package (`.dclx`) or to DocLang XML (`.dclg`).

## Convert an Excel File

The following namespaces are required to compile the code:

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.DocLangConverter;
using Syncfusion.XlsIO;
{% endhighlight %}
{% endtabs %}

The following code example illustrates how to convert an Excel workbook to DocLang by passing an `IWorkbook` instance to the `Convert` method.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Create an instance of ExcelEngine.
using (ExcelEngine excelEngine = new ExcelEngine())
{
    IApplication application = excelEngine.Excel;
    application.DefaultVersion = ExcelVersion.Xlsx;
    //Open the Excel workbook file stream.
    using (FileStream inputStream = new FileStream("Data/Input.xlsx", FileMode.Open, FileAccess.Read))
    {
        //Loads an existing Excel workbook.
        IWorkbook workbook = application.Workbooks.Open(inputStream);
        //Creates an instance of the DocLangConverter.
        DocLangConverter converter = new DocLangConverter();
        //Converts the workbook instance to DocLang.
        DocLangDocument doclang = converter.Convert(workbook);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
}
{% endhighlight %}
{% endtabs %}

N> If you want to save the document in DCLG format, use `.dclg` as the output file extension (for example, `Output.dclg`). The rest of the code remains unchanged.

## Convert an Excel File with Settings

The converter provides the following settings for Excel workbooks.

**IncludeHiddenSheets**

Set this property to `true` to include the hidden worksheets during conversion. The default value is `false`.

**IncludeHiddenRowsAndColumns**

Set this property to `true` to include the cells of hidden rows and columns during conversion. The default value is `false`.

**IncludeSheetNames**

Set this property to `false` to omit the sheet name that starts each sheet as a heading. The default value is `true`.

The following code example illustrates how to convert an Excel workbook with these settings.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Create an instance of ExcelEngine.
using (ExcelEngine excelEngine = new ExcelEngine())
{
    IApplication application = excelEngine.Excel;
    application.DefaultVersion = ExcelVersion.Xlsx;
    //Open the Excel workbook file stream.
    using (FileStream inputStream = new FileStream("Data/Input.xlsx", FileMode.Open, FileAccess.Read))
    {
        //Loads an existing Excel workbook.
        IWorkbook workbook = application.Workbooks.Open(inputStream);
        //Creates an instance of the DocLangConverter.
        DocLangConverter converter = new DocLangConverter();
        converter.Settings.Excel.IncludeHiddenSheets = true;
        converter.Settings.Excel.IncludeHiddenRowsAndColumns = true;
        converter.Settings.Excel.IncludeSheetNames = false;
        //Converts the workbook instance to DocLang.
        DocLangDocument doclang = converter.Convert(workbook);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
}
{% endhighlight %}
{% endtabs %}
