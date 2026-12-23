---
title: Actions in .NET PDF Library | Syncfusion
description: Learn how to add document and form field actions in the .NET PDF Library, including Sound, JavaScript, URI, Launch, Named, Submit, Reset, and embedded GoTo.
platform: document-processing
control: PDF
documentation: UG
---
# Actions in .NET PDF Library

Essential<sup>&reg;</sup> PDF supports different actions that can be triggered by different events and user interactions.

To quickly get started, work with actions in your application to automate tasks and streamline workflows. Watch this video:
{% youtube "https://youtu.be/IVunNPJNBwI?si=Iz7h7nPNmSU0pLNz" %}

## Adding an action to the PDF

The below code example illustrates how to add the action to the PDF document using [PdfLaunchAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfLaunchAction.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-action-to-the-PDF-document/.NET/Add-action-to-the-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document.
PdfDocument document = new PdfDocument();

//Create and add new launch Action to the document.
PdfLaunchAction action = new PdfLaunchAction("logo.png");
document.Actions.AfterOpen = action;

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document
PdfDocument document = new PdfDocument();

//Create and add new launch action to the document
PdfLaunchAction action = new PdfLaunchAction("logo.png");
document.Actions.AfterOpen = action;

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

'Create a new PDF document
Dim document As New PdfDocument()

'Create and add new launch action to the document
Dim action As New PdfLaunchAction("logo.png")
document.Actions.AfterOpen = action

'Save the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-action-to-the-PDF-document/).

## Supported action types

Essential<sup>&reg;</sup> PDF supports the following types of actions. See the sections below for detailed examples and usage:

* [PdfSoundAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfSoundAction.html)
* [PdfJavaScriptAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfJavaScriptAction.html)
* [PdfUriAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfUriAction.html)
* [PdfGoToAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfGoToAction.html)
* [PdfLaunchAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfLaunchAction.html)
* [PdfNamedAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfNamedAction.html)
* [PdfSubmitAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfSubmitAction.html)
* [PdfResetAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfResetAction.html)
* [PdfRemoteGoToAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfRemoteGoToAction.html)
* [PdfEmbeddedGoToAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfEmbeddedGoToAction.html)

### Sound action

The [PdfSoundAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfSoundAction.html) plays a specified music file in the PDF document. Volume and repeat can be specified for the sound action.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-the-sound-action-to-PDF-document/.NET/Add-the-sound-action-to-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add a page
PdfPage page = document.Pages.Add();

//Create a sound action
PdfSoundAction soundAction = new PdfSoundAction("Startup.wav");
soundAction.Sound.Bits = 16;
soundAction.Sound.Channels = PdfSoundChannels.Stereo;
soundAction.Sound.Encoding = PdfSoundEncoding.Signed;
soundAction.Volume = 0.9f;

//Set the sound action
document.Actions.AfterOpen = soundAction;

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add a page
PdfPage page = document.Pages.Add();

//Create a sound action
PdfSoundAction soundAction = new PdfSoundAction("../../Data/Startup.wav");
soundAction.Sound.Bits = 16;
soundAction.Sound.Channels = PdfSoundChannels.Stereo;
soundAction.Sound.Encoding = PdfSoundEncoding.Signed;
soundAction.Volume = 0.9f;

//Set the sound action
document.Actions.AfterOpen = soundAction;

//Save and close the PDF document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

'Create a new document
Dim document As New PdfDocument()
'Add a page
Dim page As PdfPage = document.Pages.Add()

'Create a sound action
Dim soundAction As New PdfSoundAction("../../Data/Startup.wav")
soundAction.Sound.Bits = 16
soundAction.Sound.Channels = PdfSoundChannels.Stereo
soundAction.Sound.Encoding = PdfSoundEncoding.Signed
soundAction.Volume = 0.9F

'Set the sound action
document.Actions.AfterOpen = soundAction

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-the-sound-action-to-PDF-document/).

### JavaScript action

The [PdfJavaScriptAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfJavaScriptAction.html) executes **JavaScript** code embedded in the PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-JavaScript-action-to-the-PDF-document/.NET/Add-JavaScript-action-to-the-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add a page
PdfPage page = document.Pages.Add();

//Create JavaScript action
PdfJavaScriptAction scriptAction = new PdfJavaScriptAction("app.alert(\"Hello World!!!\")");

//Add the JavaScript action
document.Actions.AfterOpen = scriptAction;

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add a page
PdfPage page = document.Pages.Add();

//Create JavaScript action
PdfJavaScriptAction scriptAction = new PdfJavaScriptAction("app.alert(\"Hello World!!!\")");

//Add the JavaScript action
document.Actions.AfterOpen = scriptAction;

//Save and close the PDF document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

'Create a new document
Dim document As New PdfDocument()
'Add a page
Dim page As PdfPage = document.Pages.Add()

'Create JavaScript action
Dim scriptAction As New PdfJavaScriptAction("app.alert(""Hello World!!!"")")

'Add the JavaScript action
document.Actions.AfterOpen = scriptAction

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-JavaScript-action-to-the-PDF-document/).

N> For more PDF JavaScript code examples, refer to the [Adobe JavaScript Developer Guide](https://opensource.adobe.com/dc-acrobat-sdk-docs/library/jsdevguide/index.html).

### URI action

The [PdfUriAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfUriAction.html) allows you to create a hyperlink that can open a web page in a web browser.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-URI-action-to-the-PDF-document/.NET/Add-URI-action-to-the-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document with PDF/A standard
PdfDocument document = new PdfDocument();

//Create a URI action
PdfUriAction uriAction = new PdfUriAction("http://www.google.com");

//Add the action to the document
document.Actions.AfterOpen = uriAction;

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document with PDF/A standard
PdfDocument document = new PdfDocument();

//Create a uri action
PdfUriAction uriAction = new PdfUriAction("http://www.google.com");

//Add the action to the document
document.Actions.AfterOpen = uriAction;

//Save and close the PDF document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

'Create a new document with PDF/A standard
Dim document As New PdfDocument()

'Create a URI action
Dim uriAction As New PdfUriAction("http://www.google.com")

'Add the action to the document
document.Actions.AfterOpen = uriAction

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-URI-action-to-the-PDF-document/).

### GoTo action

The [PdfGoToAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfGoToAction.html) navigates to a specified page in the current document. You can also specify a location on the destination page.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-GoTo-action-to-the-PDF-document/.NET/Add-GoTo-action-to-the-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add first page
PdfPage page = document.Pages.Add();
//Add second page
PdfPage secondPage = document.Pages.Add();

//Set the goto action
PdfGoToAction gotoAction = new PdfGoToAction(secondPage);
//Set destination location
gotoAction.Destination = new PdfDestination(secondPage, new PointF(0, 100));

//Add the action to the document
document.Actions.AfterOpen = gotoAction;

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add first page
PdfPage page = document.Pages.Add();
//Add second page
PdfPage secondPage = document.Pages.Add();

//Set the goto action
PdfGoToAction gotoAction = new PdfGoToAction(secondPage);
//Set destination location
gotoAction.Destination = new PdfDestination(secondPage, new PointF(0, 100));

//Add the action to the document
document.Actions.AfterOpen = gotoAction;

//Save and close the PDF document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

'Create a new document
Dim document As New PdfDocument()
'Add first page
Dim page As PdfPage = document.Pages.Add()
'Add second page
Dim secondPage As PdfPage = document.Pages.Add()

'Set the goto action
Dim gotoAction As New PdfGoToAction(secondPage)
'Set destination location
gotoAction.Destination = New PdfDestination(secondPage, New PointF(0, 100))

'Add the action to the document
document.Actions.AfterOpen = gotoAction

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-GoTo-action-to-the-PDF-document/).

### Launch action

The [PdfLaunchAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfLaunchAction.html) launches an external file. The following code example demonstrates how to add a launch action to a PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-lauch-action-to-PDF-document/.NET/Add-lauch-action-to-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document.
PdfDocument document = new PdfDocument();

//Create and add new launch Action to the document.
PdfLaunchAction action = new PdfLaunchAction("logo.png");
document.Actions.AfterOpen = action;

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document
PdfDocument document = new PdfDocument();

//Create and add new launch Action to the document
PdfLaunchAction action = new PdfLaunchAction("logo.png");

//Add the action to the document. 
document.Actions.AfterOpen = action;

//Save and close the document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

'Create a new PDF document
Dim document As New PdfDocument()

'Create and add new launch Action to the document
Dim action As New PdfLaunchAction("logo.png")

'Add the action to the document. 
document.Actions.AfterOpen = action

'Save and close the document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-lauch-action-to-PDF-document/.NET).

### Named action

The [PdfNamedAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfNamedAction.html) executes the following predefined **PDF** actions using the [PdfActionDestination](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfActionDestination.html) enum:

* FirstPage
* LastPage
* NextPage
* PreviousPage

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-named-action-to-PDF-document/.NET/Add-named-action-to-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add the page
document.Pages.Add();
document.Pages.Add();

//Create a named action
PdfNamedAction namedAction = new PdfNamedAction(PdfActionDestination.LastPage);

//Add the named action
document.Actions.AfterOpen = namedAction;

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add the page
document.Pages.Add();
document.Pages.Add();

//Create a named action
PdfNamedAction namedAction = new PdfNamedAction(PdfActionDestination.LastPage);

//Add the named action
document.Actions.AfterOpen = namedAction;

//Save and close the PDF document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

'Create a new document
Dim document As New PdfDocument()
'Add the page
document.Pages.Add()
document.Pages.Add()

'Create a named action
Dim namedAction As New PdfNamedAction(PdfActionDestination.LastPage)

'Add the named action
document.Actions.AfterOpen = namedAction

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-named-action-to-PDF-document).

### Submit action

The [PdfSubmitAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfSubmitAction.html) submits data entered in PDF forms using a [PdfButtonField](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfButtonField.html) form field.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-submit-action-to-the-PDF-document/.NET/Add-submit-action-to-the-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a PDF document
PdfDocument document = new PdfDocument();
//Add a new page
PdfPage page = document.Pages.Add();

//Create a Button field
PdfButtonField submitButton = new PdfButtonField(page, "Submit data");
submitButton.Bounds = new RectangleF(100, 60, 50, 20);
submitButton.ToolTip = "Submit";
//Add button field to the form
document.Form.Fields.Add(submitButton);

//Create a submit action. It submit the data of the form fields to the mentioned URL
PdfSubmitAction submitAction = new PdfSubmitAction("http://www.syncfusionforms.com/Submit.aspx");
submitAction.DataFormat = SubmitDataFormat.Html;
submitButton.Actions.GotFocus = submitAction;

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a PDF document
PdfDocument document = new PdfDocument();
//Add a new page
PdfPage page = document.Pages.Add();

//Create a Button field
PdfButtonField submitButton = new PdfButtonField(page, "Submit data");
submitButton.Bounds = new RectangleF(100, 60, 50, 20);
submitButton.ToolTip = "Submit";
//Add button field to the form
document.Form.Fields.Add(submitButton);

//Create a submit action. It submit the data of the form fields to the mentioned URL
PdfSubmitAction submitAction = new PdfSubmitAction("http://www.syncfusionforms.com/Submit.aspx");
submitAction.DataFormat = SubmitDataFormat.Html;
submitButton.Actions.GotFocus = submitAction;

//Save and close the PDF document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

'Create a PDF document
Dim document As New PdfDocument()
'Add a new page
Dim page As PdfPage = document.Pages.Add()

'Create a Button field.
Dim submitButton As New PdfButtonField(page, "Submit data")
submitButton.Bounds = New RectangleF(100, 60, 50, 20)
submitButton.ToolTip = "Submit"
'Add button field to the form
document.Form.Fields.Add(submitButton)

'Create a submit action. It submit the data of the form fields to the mentioned URL
Dim submitAction As New PdfSubmitAction("http://www.example.com/Submit.aspx")
submitAction.DataFormat = SubmitDataFormat.Html
submitButton.Actions.GotFocus = submitAction

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-submit-action-to-the-PDF-document).

### Reset action

The [PdfResetAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfResetAction.html) resets all form fields in the PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Reset-form-fields-in-the-PDF-document/.NET/Reset-form-fields-in-the-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

//Create a PDF document
PdfDocument document = new PdfDocument();
//Add a new page
PdfPage page = document.Pages.Add();

//Create a Text box field
PdfTextBoxField textBoxField = new PdfTextBoxField(page, "FirstName");
//Set properties to the textbox
textBoxField.BorderColor = new PdfColor(Color.Gray);
textBoxField.BorderStyle = PdfBorderStyle.Beveled;
textBoxField.Bounds = new RectangleF(80, 0, 100, 20);
textBoxField.Text = "First Name";

//Add the form field to the document
document.Form.Fields.Add(textBoxField);

//Create a Button field
PdfButtonField clearButton = new PdfButtonField(page, "Clear");
clearButton.Bounds = new RectangleF(100, 60, 50, 20);
clearButton.ToolTip = "Clear";
//Add button field to the form
document.Form.Fields.Add(clearButton);

//Create an instance of reset action
PdfResetAction resetAction = new PdfResetAction();
clearButton.Actions.GotFocus = resetAction;

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

//Create a PDF document
PdfDocument document = new PdfDocument();
//Add a new page
PdfPage page = document.Pages.Add();

//Create a Text box field
PdfTextBoxField textBoxField = new PdfTextBoxField(page, "FirstName");
//Set properties to the textbox
textBoxField.BorderColor = new PdfColor(Color.Gray);
textBoxField.BorderStyle = PdfBorderStyle.Beveled;
textBoxField.Bounds = new RectangleF(80, 0, 100, 20);
textBoxField.Text = "First Name";

//Add the form field to the document
document.Form.Fields.Add(textBoxField);

//Create a Button field.
PdfButtonField clearButton = new PdfButtonField(page, "Clear");
clearButton.Bounds = new RectangleF(100, 60, 50, 20);
clearButton.ToolTip = "Clear";
//Add button field to the form
document.Form.Fields.Add(clearButton);

//Create an instance of reset action
PdfResetAction resetAction = new PdfResetAction();
clearButton.Actions.GotFocus = resetAction;

//Save and close the PDF document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Interactive

'Create a PDF document
Dim document As New PdfDocument()
'Add a new page
Dim page As PdfPage = document.Pages.Add()

'Create a Text box field.
Dim textBoxField As New PdfTextBoxField(page, "FirstName")
'Set properties to the textbox.
textBoxField.BorderColor = New PdfColor(Color.Gray)
textBoxField.BorderStyle = PdfBorderStyle.Beveled
textBoxField.Bounds = New RectangleF(80, 0, 100, 20)
textBoxField.Text = "First Name"

'Add the form field to the document
document.Form.Fields.Add(textBoxField)

'Create a Button field.
Dim clearButton As New PdfButtonField(page, "Clear")
clearButton.Bounds = New RectangleF(100, 60, 50, 20)
clearButton.ToolTip = "Clear"
'Add button field to the form
document.Form.Fields.Add(clearButton)

'Create an instance of reset action
Dim resetAction As New PdfResetAction()
clearButton.Actions.GotFocus = resetAction

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Reset-form-fields-in-the-PDF-document).

## Remote GoTo action

The [PdfRemoteGoToAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfRemoteGoToAction.html) navigates to a specific destination within a remote PDF file.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-GoTo-action-to-the-PDF-document/.NET/Add-GoTo-action-to-the-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document
PdfDocument document = new PdfDocument();
//Create a new page
PdfPage page = document.Pages.Add();
//Create font and font style
PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12f, PdfFontStyle.Bold);
//Create a new PdfButtonField
PdfButtonField submitButton = new PdfButtonField(page, "submitButton");
submitButton.Bounds = new RectangleF(25, 160, 100, 20);
submitButton.Font = font;
submitButton.Text = "Open file";
submitButton.BackColor = new PdfColor(181, 191, 203);
//Create a new remote destination
PdfRemoteDestination remoteDestination = new PdfRemoteDestination();
remoteDestination.RemotePageNumber = 3;
remoteDestination.Mode = PdfDestinationMode.FitToPage;
//Create a new PdfRemoteGoToAction
PdfRemoteGoToAction goToAction = new PdfRemoteGoToAction("input.pdf", remoteDestination);
//Set the IsNewWindow
goToAction.IsNewWindow = true;
//Add the action to the button.
submitButton.Actions.GotFocus = goToAction;
//Add the submit button to a new document
document.Form.Fields.Add(submitButton);
//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document
PdfDocument document = new PdfDocument();
//Create a new page
PdfPage page = document.Pages.Add();
//Create font and font style
PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12f, PdfFontStyle.Bold);
//Create a new PdfButtonField
PdfButtonField submitButton = new PdfButtonField(page, "submitButton");
submitButton.Bounds = new RectangleF(25, 160, 100, 20);
submitButton.Font = font;
submitButton.Text = "Open file";
submitButton.BackColor = new PdfColor(181, 191, 203);
//Create a new remote destination
PdfRemoteDestination remoteDestination = new PdfRemoteDestination();
remoteDestination.RemotePageNumber = 3;
remoteDestination.Mode = PdfDestinationMode.FitToPage;
//Create a new PdfRemoteGoToAction
PdfRemoteGoToAction goToAction = new PdfRemoteGoToAction("input.pdf", remoteDestination);
//Set the IsNewWindow
goToAction.IsNewWindow = true;
//Add the goToAction
submitButton.Actions.GotFocus = goToAction;
//Add the submit button to a new document
document.Form.Fields.Add(submitButton);
//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Interactive

'Create a new document
Dim document As PdfDocument = New PdfDocument
'Create a new page
Dim page As PdfPage = document.Pages.Add
'Create a new font and font style
Dim font As PdfFont = New PdfStandardFont(PdfFontFamily.Helvetica, 12!, PdfFontStyle.Bold)
'Create a new Buttonfield
Dim submitButton As PdfButtonField = New PdfButtonField(page, "submitButton")
submitButton.Bounds = New RectangleF(25, 160, 100, 20)
submitButton.Font = font
submitButton.Text = "Open file"
submitButton.BackColor = New PdfColor(181, 191, 203)
'Create a new PdfRemoteDestination
Dim remoteDestination As PdfRemoteDestination = New PdfRemoteDestination
remoteDestination.RemotePageNumber = 3
remoteDestination.Mode = PdfDestinationMode.FitToPage
'Create a new PdfRemoteGoToAction
Dim goToAction As PdfRemoteGoToAction = New PdfRemoteGoToAction("input.pdf", remoteDestination)
'Set the IsNewWindow
goToAction.IsNewWindow = true
'Add the goToAction
submitButton.Actions.GotFocus = goToAction
'Add the submit button to a new document
document.Form.Fields.Add(submitButton)

'Save the document
document.Save("Output.pdf")
'Close the document
document.Close(true)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-GoTo-action-to-the-PDF-document/.NET).

## Embedded GoTo action

The [PdfEmbeddedGoToAction](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfEmbeddedGoToAction.html) class navigates from a PDF document to a destination in an embedded PDF document. Use [PdfEmbeddedGoToTarget](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfEmbeddedGoToTarget.html) to specify the target relationship and location. The target can be identified by an attachment, by the key of an entry in the document's `EmbeddedFiles` name tree, or by a file attachment annotation.

The relationship is defined by [PdfEmbeddedTargetRelationship](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfEmbeddedTargetRelationship.html):

* `Child` targets a document embedded in the current document.
* `Parent` targets the document that contains the current embedded document.

The following example adds a PDF file as an attachment and adds a link annotation that opens the first page of the attached document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document
PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
page.Graphics.DrawString(
    "Embedded Go-To: Open the attached Child PDF",
    font,
    PdfBrushes.Black,
    new PointF(20, 20));
RectangleF actionBounds = new RectangleF(20, 50, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds);
page.Graphics.DrawString("Open Child PDF", font, PdfBrushes.DarkBlue, new PointF(28, 58));

//Add the PDF file as an attachment
PdfAttachment attachment = new PdfAttachment("Child.pdf", File.ReadAllBytes("Data/Child.pdf"));
document.Attachments.Add(attachment);

//Set the destination in the embedded document
PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

//Create the embedded GoTo target and action
PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    attachment);
PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);
action.IsNewWindow = true;

//Add the action to a link annotation
PdfActionAnnotation link = new PdfActionAnnotation(
    actionBounds,
    action);
page.Annotations.Add(link);

//Save the PDF document to a stream
MemoryStream stream = new MemoryStream();
document.Save(stream);
stream.Position = 0;

//Close the PDF document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document
PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
page.Graphics.DrawString(
    "Embedded Go-To: Open the attached Child PDF",
    font,
    PdfBrushes.Black,
    new PointF(20, 20));
RectangleF actionBounds = new RectangleF(20, 50, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds);
page.Graphics.DrawString("Open Child PDF", font, PdfBrushes.DarkBlue, new PointF(28, 58));

//Add the PDF file as an attachment
PdfAttachment attachment = new PdfAttachment("Child.pdf", File.ReadAllBytes(@"Data\Child.pdf"));
document.Attachments.Add(attachment);

//Set the destination in the embedded document
PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

//Create the embedded GoTo target and action
PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    attachment);
PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);
action.IsNewWindow = true;

//Add the action to a link annotation
PdfActionAnnotation link = new PdfActionAnnotation(
    actionBounds,
    action);
page.Annotations.Add(link);

//Save and close the PDF document
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports System.IO
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Interactive

'Create a new PDF document
Dim document As New PdfDocument()
Dim page As PdfPage = document.Pages.Add()

Dim font As PdfFont = New PdfStandardFont(PdfFontFamily.Helvetica, 12)
page.Graphics.DrawString(
    "Embedded Go-To: Open the attached Child PDF",
    font,
    PdfBrushes.Black,
    New PointF(20, 20))
Dim actionBounds As New RectangleF(20, 50, 180, 30)
page.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds)
page.Graphics.DrawString("Open Child PDF", font, PdfBrushes.DarkBlue, New PointF(28, 58))

'Add the PDF file as an attachment
Dim attachment As New PdfAttachment("Child.pdf", File.ReadAllBytes("Data\Child.pdf"))
document.Attachments.Add(attachment)

'Set the destination in the embedded document
Dim destination As New PdfRemoteDestination()
destination.RemotePageNumber = 0
destination.Mode = PdfDestinationMode.FitToPage

'Create the embedded GoTo target and action
Dim target As New PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    attachment)
Dim action As New PdfEmbeddedGoToAction(destination, target)
action.IsNewWindow = True

'Add the action to a link annotation
Dim link As New PdfActionAnnotation(
    actionBounds,
    action)
page.Annotations.Add(link)

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

`RemotePageNumber` is zero-based.

### Targeting an embedded file by name

When the child attachment is known by its key in the PDF name tree, pass the key directly to the target constructor. The attachment key can differ from the attachment file name.
For this example, `RemotePageNumber = 2` requires `Child.pdf` to contain at least three pages.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
page.Graphics.DrawString(
    "Embedded Go-To: Target by attachment key",
    font,
    PdfBrushes.Black,
    new PointF(20, 20));
RectangleF actionBounds = new RectangleF(20, 50, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds);
page.Graphics.DrawString("Open Child PDF", font, PdfBrushes.DarkBlue, new PointF(28, 58));

PdfAttachment attachment = new PdfAttachment("Child.pdf", File.ReadAllBytes("Data/Child.pdf"));
document.Attachments.Add(attachment);

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    attachment.Key);

PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 2;
destination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

PdfActionAnnotation link = new PdfActionAnnotation(
    actionBounds,
    action);
page.Annotations.Add(link);

MemoryStream stream = new MemoryStream();
document.Save(stream);
stream.Position = 0;
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
page.Graphics.DrawString(
    "Embedded Go-To: Target by attachment key",
    font,
    PdfBrushes.Black,
    new PointF(20, 20));
RectangleF actionBounds = new RectangleF(20, 50, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds);
page.Graphics.DrawString("Open Child PDF", font, PdfBrushes.DarkBlue, new PointF(28, 58));

PdfAttachment attachment = new PdfAttachment("Child.pdf", File.ReadAllBytes(@"Data\Child.pdf"));
document.Attachments.Add(attachment);

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    attachment.Key);

PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 2;
destination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

PdfActionAnnotation link = new PdfActionAnnotation(
    actionBounds,
    action);
page.Annotations.Add(link);

document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports System.IO
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Interactive

Dim document As New PdfDocument()
Dim page As PdfPage = document.Pages.Add()

Dim font As PdfFont = New PdfStandardFont(PdfFontFamily.Helvetica, 12)
page.Graphics.DrawString(
    "Embedded Go-To: Target by attachment key",
    font,
    PdfBrushes.Black,
    New PointF(20, 20))
Dim actionBounds As New RectangleF(20, 50, 180, 30)
page.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds)
page.Graphics.DrawString("Open Child PDF", font, PdfBrushes.DarkBlue, New PointF(28, 58))

Dim attachment As New PdfAttachment("Child.pdf", File.ReadAllBytes("Data\Child.pdf"))
document.Attachments.Add(attachment)

Dim target As New PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    attachment.Key)

Dim destination As New PdfRemoteDestination()
destination.RemotePageNumber = 2
destination.Mode = PdfDestinationMode.FitToPage

Dim action As New PdfEmbeddedGoToAction(destination, target)

Dim link As New PdfActionAnnotation(
    actionBounds,
    action)
page.Annotations.Add(link)

document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

### Targeting a file attachment annotation

Use [PdfAttachmentAnnotation](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfAttachmentAnnotation.html) when the child document is referenced by an attachment annotation. A target can identify the annotation by the zero-based page and annotation indices or by its page and annotation names.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
page.Graphics.DrawString(
    "Embedded Go-To: Target by attachment annotation",
    font,
    PdfBrushes.Black,
    new PointF(20, 20));
RectangleF actionBounds = new RectangleF(20, 95, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds);
page.Graphics.DrawString("Open Child PDF", font, PdfBrushes.DarkBlue, new PointF(28, 103));

PdfAttachmentAnnotation attachmentAnnotation = new PdfAttachmentAnnotation(
    new RectangleF(20, 50, 30, 30),
    "Child.pdf",
    File.ReadAllBytes("Data/Child.pdf"));
attachmentAnnotation.Name = "ChildAttachment";
page.Annotations.Add(attachmentAnnotation);

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    pageIndex: 0,
    annotationName: "ChildAttachment");

PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

PdfActionAnnotation link = new PdfActionAnnotation(
    actionBounds,
    action);
page.Annotations.Add(link);

MemoryStream stream = new MemoryStream();
document.Save(stream);
stream.Position = 0;
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
page.Graphics.DrawString(
    "Embedded Go-To: Target by attachment annotation",
    font,
    PdfBrushes.Black,
    new PointF(20, 20));
RectangleF actionBounds = new RectangleF(20, 95, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds);
page.Graphics.DrawString("Open Child PDF", font, PdfBrushes.DarkBlue, new PointF(28, 103));

PdfAttachmentAnnotation attachmentAnnotation = new PdfAttachmentAnnotation(
    new RectangleF(20, 50, 30, 30),
    "Child.pdf",
    File.ReadAllBytes(@"Data\Child.pdf"));
attachmentAnnotation.Name = "ChildAttachment";
page.Annotations.Add(attachmentAnnotation);

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    pageIndex: 0,
    annotationName: "ChildAttachment");

PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

PdfActionAnnotation link = new PdfActionAnnotation(
    actionBounds,
    action);
page.Annotations.Add(link);

document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports System.IO
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Interactive

Dim document As New PdfDocument()
Dim page As PdfPage = document.Pages.Add()

Dim font As PdfFont = New PdfStandardFont(PdfFontFamily.Helvetica, 12)
page.Graphics.DrawString(
    "Embedded Go-To: Target by attachment annotation",
    font,
    PdfBrushes.Black,
    New PointF(20, 20))
Dim actionBounds As New RectangleF(20, 95, 180, 30)
page.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds)
page.Graphics.DrawString("Open Child PDF", font, PdfBrushes.DarkBlue, New PointF(28, 103))

Dim attachmentAnnotation As New PdfAttachmentAnnotation(
    New RectangleF(20, 50, 30, 30),
    "Child.pdf",
    File.ReadAllBytes("Data\Child.pdf"))
attachmentAnnotation.Name = "ChildAttachment"
page.Annotations.Add(attachmentAnnotation)

Dim target As New PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    pageIndex:=0,
    annotationName:="ChildAttachment")

Dim destination As New PdfRemoteDestination()
destination.RemotePageNumber = 0
destination.Mode = PdfDestinationMode.FitToPage

Dim action As New PdfEmbeddedGoToAction(destination, target)

Dim link As New PdfActionAnnotation(
    actionBounds,
    action)
page.Annotations.Add(link)

document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

The target constructor also accepts a named destination for the page. Use a named page destination together with either `annotationIndex` or `annotationName`. A child target must identify either an embedded-file key or both a page locater and an attachment-annotation locater. A parent target cannot contain an embedded-file key, page locater, or annotation locater.

### Targeting a parent or sibling document

Use `Parent` to navigate from an embedded document back to the document that contains it. Add `NextTarget` to continue through the target chain to a sibling document embedded in that parent.

A parent/sibling target chain must be placed inside the child document. A top-level PDF cannot trigger this chain because it has no parent document.

The following example creates a parent PDF with `Child.pdf` and `Sibling.pdf` attachments. It adds the link action to `Child.pdf`. Open `Child.pdf` from the parent PDF's attachments panel, and then click the **Open Sibling PDF** rectangle to navigate to the sibling document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

PdfDocument parentDocument = new PdfDocument();
PdfPage parentPage = parentDocument.Pages.Add();
PdfFont instructionFont = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
parentPage.Graphics.DrawString(
    "Open Child.pdf from the Attachments panel.",
    instructionFont,
    PdfBrushes.Black,
    new PointF(20, 20));

PdfAttachment siblingAttachment = new PdfAttachment(
    "Sibling.pdf",
    File.ReadAllBytes("Data/Sibling.pdf"));
parentDocument.Attachments.Add(siblingAttachment);

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Parent);
target.NextTarget = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    siblingAttachment.Key);

PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

PdfDocument childDocument = new PdfDocument();
PdfPage childPage = childDocument.Pages.Add();
PdfFont childFont = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
childPage.Graphics.DrawString(
    "Go to the sibling document",
    childFont,
    PdfBrushes.Black,
    new PointF(20, 20));
RectangleF actionBounds = new RectangleF(20, 50, 180, 30);
childPage.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds);
childPage.Graphics.DrawString(
    "Open Sibling PDF",
    childFont,
    PdfBrushes.DarkBlue,
    new PointF(28, 58));
childPage.Annotations.Add(new PdfActionAnnotation(
    actionBounds,
    action));

MemoryStream childStream = new MemoryStream();
childDocument.Save(childStream);
parentDocument.Attachments.Add(
    new PdfAttachment("Child.pdf", childStream.ToArray()));

parentDocument.Save("Parent-Sibling-Sample.pdf");
parentDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

PdfDocument parentDocument = new PdfDocument();
PdfPage parentPage = parentDocument.Pages.Add();
PdfFont instructionFont = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
parentPage.Graphics.DrawString(
    "Open Child.pdf from the Attachments panel.",
    instructionFont,
    PdfBrushes.Black,
    new PointF(20, 20));

PdfAttachment siblingAttachment = new PdfAttachment(
    "Sibling.pdf",
    File.ReadAllBytes(@"Data\Sibling.pdf"));
parentDocument.Attachments.Add(siblingAttachment);

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Parent);
target.NextTarget = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    siblingAttachment.Key);

PdfRemoteDestination destination = new PdfRemoteDestination();
destination.RemotePageNumber = 0;
destination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction action = new PdfEmbeddedGoToAction(destination, target);

PdfDocument childDocument = new PdfDocument();
PdfPage childPage = childDocument.Pages.Add();
PdfFont childFont = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
childPage.Graphics.DrawString(
    "Go to the sibling document",
    childFont,
    PdfBrushes.Black,
    new PointF(20, 20));
RectangleF actionBounds = new RectangleF(20, 50, 180, 30);
childPage.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds);
childPage.Graphics.DrawString(
    "Open Sibling PDF",
    childFont,
    PdfBrushes.DarkBlue,
    new PointF(28, 58));
childPage.Annotations.Add(new PdfActionAnnotation(
    actionBounds,
    action));

MemoryStream childStream = new MemoryStream();
childDocument.Save(childStream);
parentDocument.Attachments.Add(
    new PdfAttachment("Child.pdf", childStream.ToArray()));

parentDocument.Save("Parent-Sibling-Sample.pdf");
parentDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports System.IO
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Interactive

Dim parentDocument As New PdfDocument()
Dim parentPage As PdfPage = parentDocument.Pages.Add()
Dim instructionFont As PdfFont = New PdfStandardFont(PdfFontFamily.Helvetica, 12)
parentPage.Graphics.DrawString(
    "Open Child.pdf from the Attachments panel.",
    instructionFont,
    PdfBrushes.Black,
    New PointF(20, 20))

Dim siblingAttachment As New PdfAttachment(
    "Sibling.pdf",
    File.ReadAllBytes("Data\Sibling.pdf"))
parentDocument.Attachments.Add(siblingAttachment)

Dim target As New PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Parent)
target.NextTarget = New PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    siblingAttachment.Key)

Dim destination As New PdfRemoteDestination()
destination.RemotePageNumber = 0
destination.Mode = PdfDestinationMode.FitToPage

Dim action As New PdfEmbeddedGoToAction(destination, target)

Dim childDocument As New PdfDocument()
Dim childPage As PdfPage = childDocument.Pages.Add()
Dim childFont As PdfFont = New PdfStandardFont(PdfFontFamily.Helvetica, 12)
childPage.Graphics.DrawString(
    "Go to the sibling document",
    childFont,
    PdfBrushes.Black,
    New PointF(20, 20))
Dim actionBounds As New RectangleF(20, 50, 180, 30)
childPage.Graphics.DrawRectangle(PdfPens.DarkBlue, actionBounds)
childPage.Graphics.DrawString(
    "Open Sibling PDF",
    childFont,
    PdfBrushes.DarkBlue,
    New PointF(28, 58))
childPage.Annotations.Add(New PdfActionAnnotation(
    actionBounds,
    action))

Dim childStream As New MemoryStream()
childDocument.Save(childStream)
parentDocument.Attachments.Add(
    New PdfAttachment("Child.pdf", childStream.ToArray()))

parentDocument.Save("Parent-Sibling-Sample.pdf")
parentDocument.Close(True)

{% endhighlight %}

{% endtabs %}

The destination applies to the final document in the target chain. Target chains support up to 64 levels and cannot contain cycles.

### Using named destinations and file references

Use [PdfRemoteDestination](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfRemoteDestination.html) for an explicit destination, or pass a destination name to the action constructor. `PdfRemoteDestination` supports `Location`, `FitToPage`, `FitR`, `FitH`, `FitV`, `FitB`, `FitBH`, and `FitBV`.

The action can also refer to a file through `FilePath` or [PdfFileSpecificationBase](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfFileSpecificationBase.html). `FilePath` and `FileSpecification` are alternatives. An action must contain a destination and at least one target or file reference.

When using a destination name, the name must already exist as a named destination in the target PDF.

The first action uses a named destination and a child target to open the embedded `Child.pdf`. The second action demonstrates an external file reference. It uses `/F` with an explicit destination and does not use `/T`, because `/T` identifies a target inside the current embedded-document hierarchy.

When testing a file reference, keep `External.pdf` beside the generated PDF. The viewer must permit opening a referenced external file.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

PdfDocument externalDocument = new PdfDocument();
PdfPage externalPage = externalDocument.Pages.Add();
externalPage.Graphics.DrawString(
    "External PDF",
    new PdfStandardFont(PdfFontFamily.Helvetica, 18),
    PdfBrushes.DarkGreen,
    new PointF(20, 20));
externalDocument.Save("External.pdf");
externalDocument.Close(true);

PdfDocument childDocument = new PdfDocument();
PdfPage childPage = childDocument.Pages.Add();
childPage.Graphics.DrawString(
    "Chapter 1",
    new PdfStandardFont(PdfFontFamily.Helvetica, 18),
    PdfBrushes.Black,
    new PointF(20, 20));
PdfNamedDestination chapterOne = new PdfNamedDestination("Chapter 1");
chapterOne.Destination = new PdfDestination(childPage);
chapterOne.Destination.Mode = PdfDestinationMode.FitToPage;
childDocument.NamedDestinationCollection.Add(chapterOne);

MemoryStream childStream = new MemoryStream();
childDocument.Save(childStream);
PdfAttachment attachment = new PdfAttachment("Child.pdf", childStream.ToArray());
document.Attachments.Add(attachment);

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    attachment);

PdfEmbeddedGoToAction namedDestinationAction =
    new PdfEmbeddedGoToAction("Chapter 1", target);
namedDestinationAction.IsNewWindow = true;

PdfRemoteDestination fileDestination = new PdfRemoteDestination();
fileDestination.RemotePageNumber = 0;
fileDestination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction fileAction =
    new PdfEmbeddedGoToAction("External.pdf", fileDestination);
fileAction.IsNewWindow = true;

PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
page.Graphics.DrawString("Named destination action", font, PdfBrushes.Black, new PointF(20, 20));
RectangleF namedBounds = new RectangleF(20, 45, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkBlue, namedBounds);
page.Graphics.DrawString("Open Chapter 1", font, PdfBrushes.DarkBlue, new PointF(28, 53));
page.Annotations.Add(new PdfActionAnnotation(namedBounds, namedDestinationAction));

page.Graphics.DrawString("External file reference action", font, PdfBrushes.Black, new PointF(20, 90));
RectangleF fileBounds = new RectangleF(20, 115, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkGreen, fileBounds);
page.Graphics.DrawString("Open External PDF", font, PdfBrushes.DarkGreen, new PointF(28, 123));
page.Annotations.Add(new PdfActionAnnotation(fileBounds, fileAction));

MemoryStream stream = new MemoryStream();
document.Save(stream);
stream.Position = 0;
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

PdfDocument document = new PdfDocument();
PdfPage page = document.Pages.Add();

PdfDocument externalDocument = new PdfDocument();
PdfPage externalPage = externalDocument.Pages.Add();
externalPage.Graphics.DrawString(
    "External PDF",
    new PdfStandardFont(PdfFontFamily.Helvetica, 18),
    PdfBrushes.DarkGreen,
    new PointF(20, 20));
externalDocument.Save("External.pdf");
externalDocument.Close(true);

PdfDocument childDocument = new PdfDocument();
PdfPage childPage = childDocument.Pages.Add();
childPage.Graphics.DrawString(
    "Chapter 1",
    new PdfStandardFont(PdfFontFamily.Helvetica, 18),
    PdfBrushes.Black,
    new PointF(20, 20));
PdfNamedDestination chapterOne = new PdfNamedDestination("Chapter 1");
chapterOne.Destination = new PdfDestination(childPage);
chapterOne.Destination.Mode = PdfDestinationMode.FitToPage;
childDocument.NamedDestinationCollection.Add(chapterOne);

MemoryStream childStream = new MemoryStream();
childDocument.Save(childStream);
PdfAttachment attachment = new PdfAttachment("Child.pdf", childStream.ToArray());
document.Attachments.Add(attachment);

PdfEmbeddedGoToTarget target = new PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    attachment);

PdfEmbeddedGoToAction namedDestinationAction =
    new PdfEmbeddedGoToAction("Chapter 1", target);
namedDestinationAction.IsNewWindow = true;

PdfRemoteDestination fileDestination = new PdfRemoteDestination();
fileDestination.RemotePageNumber = 0;
fileDestination.Mode = PdfDestinationMode.FitToPage;

PdfEmbeddedGoToAction fileAction =
    new PdfEmbeddedGoToAction("External.pdf", fileDestination);
fileAction.IsNewWindow = true;

PdfFont font = new PdfStandardFont(PdfFontFamily.Helvetica, 12);
page.Graphics.DrawString("Named destination action", font, PdfBrushes.Black, new PointF(20, 20));
RectangleF namedBounds = new RectangleF(20, 45, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkBlue, namedBounds);
page.Graphics.DrawString("Open Chapter 1", font, PdfBrushes.DarkBlue, new PointF(28, 53));
page.Annotations.Add(new PdfActionAnnotation(namedBounds, namedDestinationAction));

page.Graphics.DrawString("External file reference action", font, PdfBrushes.Black, new PointF(20, 90));
RectangleF fileBounds = new RectangleF(20, 115, 180, 30);
page.Graphics.DrawRectangle(PdfPens.DarkGreen, fileBounds);
page.Graphics.DrawString("Open External PDF", font, PdfBrushes.DarkGreen, new PointF(28, 123));
page.Annotations.Add(new PdfActionAnnotation(fileBounds, fileAction));

document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports System.IO
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Interactive

Dim document As New PdfDocument()
Dim page As PdfPage = document.Pages.Add()

Dim externalDocument As New PdfDocument()
Dim externalPage As PdfPage = externalDocument.Pages.Add()
externalPage.Graphics.DrawString(
    "External PDF",
    New PdfStandardFont(PdfFontFamily.Helvetica, 18),
    PdfBrushes.DarkGreen,
    New PointF(20, 20))
externalDocument.Save("External.pdf")
externalDocument.Close(True)

Dim childDocument As New PdfDocument()
Dim childPage As PdfPage = childDocument.Pages.Add()
childPage.Graphics.DrawString(
    "Chapter 1",
    New PdfStandardFont(PdfFontFamily.Helvetica, 18),
    PdfBrushes.Black,
    New PointF(20, 20))
Dim chapterOne As New PdfNamedDestination("Chapter 1")
chapterOne.Destination = New PdfDestination(childPage)
chapterOne.Destination.Mode = PdfDestinationMode.FitToPage
childDocument.NamedDestinationCollection.Add(chapterOne)

Dim childStream As New MemoryStream()
childDocument.Save(childStream)
Dim attachment As New PdfAttachment("Child.pdf", childStream.ToArray())
document.Attachments.Add(attachment)

Dim target As New PdfEmbeddedGoToTarget(
    PdfEmbeddedTargetRelationship.Child,
    attachment)

Dim namedDestinationAction As New PdfEmbeddedGoToAction("Chapter 1", target)
namedDestinationAction.IsNewWindow = True

Dim fileDestination As New PdfRemoteDestination()
fileDestination.RemotePageNumber = 0
fileDestination.Mode = PdfDestinationMode.FitToPage

Dim fileAction As New PdfEmbeddedGoToAction("External.pdf", fileDestination)
fileAction.IsNewWindow = True

Dim font As PdfFont = New PdfStandardFont(PdfFontFamily.Helvetica, 12)
page.Graphics.DrawString("Named destination action", font, PdfBrushes.Black, New PointF(20, 20))
Dim namedBounds As New RectangleF(20, 45, 180, 30)
page.Graphics.DrawRectangle(PdfPens.DarkBlue, namedBounds)
page.Graphics.DrawString("Open Chapter 1", font, PdfBrushes.DarkBlue, New PointF(28, 53))
page.Annotations.Add(New PdfActionAnnotation(namedBounds, namedDestinationAction))

page.Graphics.DrawString("External file reference action", font, PdfBrushes.Black, New PointF(20, 90))
Dim fileBounds As New RectangleF(20, 115, 180, 30)
page.Graphics.DrawRectangle(PdfPens.DarkGreen, fileBounds)
page.Graphics.DrawString("Open External PDF", font, PdfBrushes.DarkGreen, New PointF(28, 123))
page.Annotations.Add(New PdfActionAnnotation(fileBounds, fileAction))

document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

`IsNewWindow` controls the optional `/NewWindow` preference. Its default value is `null`, which lets the PDF viewer choose. Set it to `true` or `false` to request opening in a new window or the current window. The PDF viewer must support embedded GoTo actions to perform the navigation.

## Adding an action to the form field

Essential<sup>&reg;</sup> PDF supports adding actions to form fields. The following code example demonstrates how to add actions to form fields in a PDF document using the [PdfFieldActions](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Interactive.PdfFieldActions.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Adding-an-action-to-the-form-fields-in-PDF-document/.NET/Adding-an-action-to-the-form-fields-in-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document
PdfDocument document = new PdfDocument();
//Creates a new page
PdfPage page = document.Pages.Add();

//Create a new PdfButtonField
PdfButtonField submitButton = new PdfButtonField(page, "submitButton");
submitButton.Bounds = new RectangleF(25, 160, 100, 20);
submitButton.Text = "Apply";
submitButton.BackColor = new PdfColor(181, 191, 203);

//Create a new PdfJavaScriptAction
PdfJavaScriptAction scriptAction = new PdfJavaScriptAction("app.alert(\"You are looking at Form field action of PDF \")");
//Set the scriptAction to submitButton
submitButton.Actions.MouseDown = scriptAction;

//Add the submit button to the new document
document.Form.Fields.Add(submitButton);

//Save the document
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Interactive;

//Create a new PDF document
PdfDocument document = new PdfDocument();
//Creates a new page
PdfPage page = document.Pages.Add();

//Create a new PdfButtonField
PdfButtonField submitButton = new PdfButtonField(page, "submitButton");
submitButton.Bounds = new RectangleF(25, 160, 100, 20);
submitButton.Text = "Apply";
submitButton.BackColor = new PdfColor(181, 191, 203);

//Create a new PdfJavaScriptAction
PdfJavaScriptAction scriptAction = new PdfJavaScriptAction("app.alert(\"You are looking at Form field action of PDF \")");
//Set the scriptAction to submitButton
submitButton.Actions.MouseDown = scriptAction;

//Add the submit button to the new document
document.Form.Fields.Add(submitButton);

//Save document to disk
document.Save("Output.pdf");
//Close the document
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Interactive

'Create a new PDF document
Dim document As New PdfDocument()

'Creates a new page
Dim page As PdfPage = document.Pages.Add()

'Create a new PdfButtonField
Dim submitButton As New PdfButtonField(page, "submitButton")
submitButton.Bounds = New RectangleF(25, 160, 100, 20)
submitButton.Text = "Apply"
submitButton.BackColor = New PdfColor(181, 191, 203)

'Create a new PdfJavaScriptAction
Dim scriptAction As New PdfJavaScriptAction("app.alert(\"You are looking at Form field action of PDF \")")
'Set the scriptAction to submitButton
submitButton.Actions.MouseDown = scriptAction

'Add the submit button to the new document
document.Form.Fields.Add(submitButton)

'Save document to disk
document.Save("Output.pdf")
'Close the document
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Adding-an-action-to-the-form-fields-in-PDF-document/).

## Adding an action to the bookmarks

Essential<sup>&reg;</sup> PDF supports adding actions to [Bookmarks](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/working-with-bookmarks). The following code example demonstrates how to add a URI action to a bookmark.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Adding-an-action-to-the-bookmark-in-the-PDF-document/.NET/Adding-an-action-to-the-bookmark-in-the-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add a page
PdfPage page = document.Pages.Add();

//Create document bookmarks
PdfBookmark bookmark = document.Bookmarks.Add("Page 1");
//Set the text style and color
bookmark.TextStyle = PdfTextStyle.Bold;
bookmark.Color = Color.Red;

//Create a Uri action
PdfUriAction uriAction = new PdfUriAction("http://www.google.com");
//Set the Uri action to the bookmark 
bookmark.Action = uriAction;

//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;

//Create a new document
PdfDocument document = new PdfDocument();
//Add a page
PdfPage page = document.Pages.Add();

//Create document bookmarks
PdfBookmark bookmark = document.Bookmarks.Add("Page 1");
//Set the text style and color
bookmark.TextStyle = PdfTextStyle.Bold;
bookmark.Color = Color.Red;

//Create a Uri action
PdfUriAction uriAction = new PdfUriAction("http://www.google.com");
//Set the Uri action to bookmark
bookmark.Action = uriAction;

//Save and close the PDF document.
document.Save("Output.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

'Create a new document
Dim document As New PdfDocument()
'Add a page
Dim page As PdfPage = document.Pages.Add()

'Create document bookmarks
Dim bookmark As PdfBookmark = document.Bookmarks.Add("Page 1")
'Set the text style and color
bookmark.TextStyle = PdfTextStyle.Bold
bookmark.Color = Color.Red

'Create a Uri action
Dim uriAction As New PdfUriAction("http://www.google.com")
'Set the Uri action to the bookmark
bookmark.Action = uriAction

'Save and close the PDF document
document.Save("Output.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Adding-an-action-to-the-bookmark-in-the-PDF-document).

## Add actions to the existing PDF document

Use the following code example to add actions to an existing PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Add-actions-to-the-existing-PDF-document/.NET/Add-actions-to-the-existing-PDF-document/Program.cs" %}

using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

//Load an existing PDF document.
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

//Create JavaScript action
PdfJavaScriptAction scriptAction = new PdfJavaScriptAction("app.alert(\"Hello World!!!\")"); 

//Add the JavaScript action
document.Actions.AfterOpen = scriptAction;

//Save the document
document.Save("Output.pdf"); 
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

//Load a document from the disk.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("input.pdf");

//Create JavaScript action.
PdfJavaScriptAction scriptAction = new PdfJavaScriptAction("app.alert(\"Hello World!!!\")");

//Add the JavaScript action.
loadedDocument.Actions.AfterOpen = scriptAction;
           
// Save and close the document.
loadedDocument.Save("Output.pdf");
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive
Imports Syncfusion.Pdf.Parsing

'Create a new PDF document. 
Dim document As New PdfLoadedDocument("input.pdf")

'Create JavaScript action. 
Dim scriptAction As New PdfJavaScriptAction("app.alert(""Hello World!!!"")") 

'Add the JavaScript action.
 document.Actions.AfterOpen = scriptAction

'Save the document to disk.
 document.Save("Output.pdf") 
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Add-actions-to-the-existing-PDF-document).

N> The action assigned to a bookmark works only when the bookmark's destination is not set.

## Document-Level JavaScript Actions

Document-level JavaScript actions enable you to embed interactivity into PDF documents. Using the Essential<sup>&reg;</sup> PDF Library, you can add these actions to execute scripts when the document is opened.

### Adding Document-Level JavaScript Actions

The following example demonstrates how to add document-level JavaScript actions using the [PdfDocumentJavaScriptCollection](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.PdfDocumentJavaScriptCollection.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Adding-Document-Level%20JavaScript-Actions/.NET/Adding-Document-Level%20JavaScript-Actions/Program.cs" %}

using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

// Create a new PDF document instance.
PdfDocument document = new PdfDocument();
// Retrieve the JavaScript collection from the document.
PdfDocumentJavaScriptCollection javaScriptCollection = document.DocumentJavaScripts;

// Define a new JavaScript action that displays an alert with the message "Hello World!!!".
PdfJavaScriptAction javaScriptAction = new PdfJavaScriptAction("app.alert(\"Hello World!!!\")");

// Set the name of the JavaScript action.
javaScriptAction.Name = "Test";
// Add the JavaScript action to the document's JavaScript collection.
javaScriptCollection.Add(javaScriptAction);

//Save the document
document.Save("Output.pdf");

//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

// Create a new PDF document instance.
PdfDocument document = new PdfDocument();
// Retrieve the JavaScript collection from the document.
PdfDocumentJavaScriptCollection javaScriptCollection = document.DocumentJavaScripts;

// Define a new JavaScript action that displays an alert with the message "Hello World!!!".
PdfJavaScriptAction javaScriptAction = new PdfJavaScriptAction("app.alert(\"Hello World!!!\")");

// Set the name of the JavaScript action.
javaScriptAction.Name = "Test";
// Add the JavaScript action to the document's JavaScript collection.
javaScriptCollection.Add(javaScriptAction);

// Save the PDF document to a file named "Output.pdf".
document.Save("Output.pdf");

//Close the document
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive

' Create a new PDF document instance.
Dim document As New PdfDocument()
' Retrieve the JavaScript collection from the document.
Dim javaScriptCollection As PdfDocumentJavaScriptCollection = document.DocumentJavaScripts

' Define a new JavaScript action that displays an alert with the message "Hello World!!!".
Dim javaScriptAction As New PdfJavaScriptAction("app.alert(""Hello World!!!"")")

' Set the name of the JavaScript action.
javaScriptAction.Name = "Test"
' Add the JavaScript action to the document's JavaScript collection.
javaScriptCollection.Add(javaScriptAction)

' Save the PDF document to a file named "Output.pdf".
document.Save("Output.pdf")

' Close the document
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Adding-Document-Level%20JavaScript-Actions/.NET).

### Retrieve Document-Level JavaScript Actions

The following example demonstrates how to retrieve document-level JavaScript actions using the [PdfDocumentJavaScriptCollection](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.PdfDocumentJavaScriptCollection.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Retrieve-Document-Level-JavaScript-Actions/.NET/Retrieve-Document-Level-JavaScript-Actions/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

//Load an existing PDF document.
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

// Retrieve the JavaScript collection from the loaded document.
PdfDocumentJavaScriptCollection javaScriptCollection = document.DocumentJavaScripts;

// Iterate through the JavaScript actions in the collection.
foreach (PdfJavaScriptAction action in javaScriptCollection)
{
    // Display the name of the JavaScript action.
    Console.WriteLine($"Action Name: {action.Name}");

    // Display the JavaScript code associated with the action.
    Console.WriteLine($"JavaScript Code: {action.JavaScript}");
}

// Close the document and release all associated resources.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

// Load an existing PDF document.
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

// Retrieve the JavaScript collection from the loaded document.
PdfDocumentJavaScriptCollection javaScriptCollection = document.DocumentJavaScripts;

// Iterate through the JavaScript actions in the collection.
foreach (PdfJavaScriptAction action in javaScriptCollection)
{
    // Display the name of the JavaScript action.
    Console.WriteLine($"Action Name: {action.Name}");

    // Display the JavaScript code associated with the action.
    Console.WriteLine($"JavaScript Code: {action.JavaScript}");
}

// Close the document and release all associated resources.
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive
Imports Syncfusion.Pdf.Parsing

' Load an existing PDF document.
Dim document As New PdfLoadedDocument("Input.pdf")

' Retrieve the JavaScript collection from the loaded document.
Dim javaScriptCollection As PdfDocumentJavaScriptCollection = document.DocumentJavaScripts

' Iterate through the JavaScript actions in the collection.
For Each action As PdfJavaScriptAction In javaScriptCollection
    ' Display the name of the JavaScript action.
    Console.WriteLine($"Action Name: {action.Name}")

    ' Display the JavaScript code associated with the action.
    Console.WriteLine($"JavaScript Code: {action.JavaScript}")
Next

' Close the document and release all associated resources.
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Retrieve-Document-Level-JavaScript-Actions/.NET).

### Remove Document-Level JavaScript Actions

The following example demonstrates how to remove document-level JavaScript actions using the [PdfDocumentJavaScriptCollection](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.PdfDocumentJavaScriptCollection.html) class.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Actions/Remove-Document-Level-JavaScript-Actions/.NET/Remove-Document-Level-JavaScript-Actions/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

//Load an existing PDF document.
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

// Retrieve the JavaScript collection from the document.
PdfDocumentJavaScriptCollection javaScriptCollection = document.DocumentJavaScripts;

// Access the first JavaScript action in the collection.
PdfJavaScriptAction javaScriptAction = javaScriptCollection[0];

// Remove the selected JavaScript action from the collection.
javaScriptCollection.Remove(javaScriptAction);

// Close the document and release all associated resources.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;

// Load an existing PDF document.
PdfLoadedDocument document = new PdfLoadedDocument("Input.pdf");

// Retrieve the JavaScript collection from the document.
PdfDocumentJavaScriptCollection javaScriptCollection = document.DocumentJavaScripts;

// Access the first JavaScript action in the collection.
PdfJavaScriptAction javaScriptAction = javaScriptCollection[0];

// Remove the selected JavaScript action from the collection.
javaScriptCollection.Remove(javaScriptAction);

// Close the document and release all associated resources.
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Interactive
Imports Syncfusion.Pdf.Parsing

' Load an existing PDF document.
Dim document As New PdfLoadedDocument("Input.pdf")

' Retrieve the JavaScript collection from the document.
Dim javaScriptCollection As PdfDocumentJavaScriptCollection = document.DocumentJavaScripts

' Access the first JavaScript action from the collection.
Dim javaScriptAction As PdfJavaScriptAction = javaScriptCollection(0)

' Remove the selected JavaScript action from the collection.
javaScriptCollection.Remove(javaScriptAction)

' Close the document and release all associated resources.
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Actions/Remove-Document-Level-JavaScript-Actions/.NET).