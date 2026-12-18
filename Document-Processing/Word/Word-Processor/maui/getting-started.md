---
layout: post
title: Getting Started with .NET MAUI DOCX Editor | Syncfusion®
description: Learn how to get started with the Syncfusion® .NET MAUI DOCX Editor control. Explore setup, features, examples, and customization options.
platform: MAUI
control: SfDocumentEditor
documentation: ug
keywords: .net maui document editor, maui word processor, maui docx editor, sfdocumenteditor.
---

# Getting Started with .NET MAUI DOCX Editor

This section provides a quick overview of how to get started with the [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) and a walkthrough to configure the control in a real-time scenario. Follow the steps below to add the .NET MAUI DOCX Editor control to your project.

{% tabcontents %}
{% tabcontent Visual Studio %}

## Prerequisites

Before proceeding, ensure the following are set up:

1. Install [.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) or later.
2. Set up a .NET MAUI environment with Visual Studio 2022 v17.12 or later.

## Step 1: Create a new .NET MAUI project

1. Go to **File > New > Project** and choose the **.NET MAUI App** template.
2. Name the project and choose a location. Then click **Next**.
3. Select the .NET framework version and click **Create**.

## Step 2: Install the Syncfusion® .NET MAUI DOCX Editor NuGet package

1. In **Solution Explorer,** right-click the project and choose **Manage NuGet Packages.**
2. Search for `Syncfusion.Maui.DocumentEditor` and install the latest version.
3. Ensure the necessary dependencies are installed correctly, and the project is restored.

{% endtabcontent %}
{% tabcontent Visual Studio Code %}

## Prerequisites

Before proceeding, ensure the following are set up:

1. Install [.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) or later.
2. Set up a .NET MAUI environment with Visual Studio Code.
3. Ensure that the .NET MAUI workloads are installed and configured as described [here](https://learn.microsoft.com/en-us/dotnet/maui/get-started/installation?view=net-maui-9.0&tabs=visual-studio-code).

## Step 1: Create a new .NET MAUI project

1. Open the command palette by pressing `Ctrl+Shift+P` and type **.NET:New Project** and enter.
2. Choose the **.NET MAUI App** template.
3. Select the project location, type the project name and press **Enter**.
4. Then choose **Create project.**

## Step 2: Install the Syncfusion® .NET MAUI DOCX Editor NuGet package

1. Press <kbd>Ctrl</kbd> + <kbd>`</kbd> (backtick) to open the integrated terminal in Visual Studio Code.
2. Ensure you're in the project root directory where your .csproj file is located.
3. Run the command `dotnet add package Syncfusion.Maui.DocumentEditor` to install the Syncfusion® .NET MAUI DOCX Editor NuGet package.
4. To ensure all dependencies are installed, run `dotnet restore`.

{% endtabcontent %}
{% tabcontent JetBrains Rider %}

## Prerequisites

Before proceeding, ensure the following are set up:

1. Install [.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) or later.
2. Set up a .NET MAUI environment with JetBrains Rider 2024.3 or later.
3. Make sure the MAUI workloads are installed and configured as described [here.](https://www.jetbrains.com/help/rider/MAUI.html#before-you-start)

## Step 1: Create a new .NET MAUI project

1. Go to **File > New Solution,** Select .NET (C#) and choose the .NET MAUI App template.
2. Enter the Project Name, Solution Name, and Location.
3. Select the .NET framework version and click Create.

## Step 2: Install the Syncfusion® MAUI DOCX Editor NuGet package

1. In **Solution Explorer,** right-click the project and choose **Manage NuGet Packages.**
2. Search for `Syncfusion.Maui.DocumentEditor` and install the latest version.
3. Ensure the necessary dependencies are installed correctly, and the project is restored. If not, Open the Terminal in Rider and manually run: `dotnet restore`

{% endtabcontent %}
{% endtabcontents %}

## Step 3: Register Syncfusion handler
 
Make sure to add the namespace.
 
{% tabs %}
{% highlight C# %}
using Syncfusion.Maui.Core.Hosting;
{% endhighlight %}
{% endtabs %}
 
Register the Syncfusion core handler in your `CreateMauiApp` method of `MauiProgram.cs` file to use Syncfusion controls.
 
{% tabs %}
{% highlight C# %}
builder.ConfigureSyncfusionCore();
{% endhighlight %}
{% endtabs %}
 
## Step 4: Import DOCX Editor namespace

Add the following namespace in your XAML or C#.
{% tabs %}
{% highlight XAML %}

xmlns:editor="clr-namespace:Syncfusion.Maui.DocumentEditor;assembly=Syncfusion.Maui.DocumentEditor"

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

{% endhighlight %}
{% endtabs %}

## Step 5: Add the DOCX Editor component

Initialize the [`SfDocumentEditor`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html) to create and edit documents. The control fills the available space and shows a built-in ribbon.

{% tabs %}
{% highlight XAML hl_lines="1" %}

<editor:SfDocumentEditor x:Name="documentEditor" />

{% endhighlight %}
{% highlight C# hl_lines="3 4" %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

## Step 6: Open a document

Wait for the [`EditorReady`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EditorReady) event before you call any API method. The following example opens a Word document that is added to the project's `Resources/Raw` folder.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         EditorReady="OnEditorReady" />

{% endhighlight %}
{% highlight C# hl_lines="3 4 5 6" %}

private async void OnEditorReady(object sender, DocumentInitializedEventArgs e)
{
    using Stream stream = await FileSystem.OpenAppPackageFileAsync("GettingStarted.docx");
    await documentEditor.OpenDocumentAsync(stream, DocumentFormat.Docx, "GettingStarted.docx");
}

{% endhighlight %}
{% endtabs %}

![Output of MAUI DOCX Editor](images\maui-docx-editor.gif)

N> On Mac Catalyst, add the `com.apple.security.files.user-selected.read-write` and `com.apple.security.print` entitlements to `Entitlements.plist` so users can open, save, and print documents.

## Sample

A live sample for the Getting Started scenario will be available at the following link.

[.NET MAUI Spreadsheet getting started sample](https://github.com/syncfusion/docx-editor-sdk-net-maui-demos)
