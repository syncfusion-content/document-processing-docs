---
layout: post
title: Getting Started with JavaScript PPTX Editor | Syncfusion
description: Learn how to get started with the Syncfusion JavaScript PPTX Editor control. Explore setup, features, examples, and customization options.
platform: document-processing
control: Getting started 
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with JavaScript PPTX Editor

JavaScript PPTX Editor enables you to create, edit, view and print PowerPoint presentations in web applications. This section guides you through the steps to get started and create a PPTX Editor in a JavaScript (ES5) application.

## Prerequisites

* [Browser Compatibility](https://ej2.syncfusion.com/javascript/documentation/browser)

## Create a JavaScript application

Create a folder named `pptx-editor-app` with `index.html` and `index.js` files with the default structure. Your application structure should look like this:

```
pptx-editor-app/
├── index.html
└── index.js
```

## Add PPTX Editor resources

Add the required PPTX Editor style and script references to the `index.html` file using one of the following methods:

{% tabcontents %}

{% tabcontent Using Local Resources %}

To use local scripts and styles for the PPTX Editor, follow these steps:

1. Download and install the [PPTX Editor SDK](https://www.syncfusion.com/account/manage-trials/start-trials).
2. Create a `resources` folder in your application (for example, `pptx-editor-app/resources`).
3. From the installed SDK location, copy the `ej2.min.js` package and required theme style file from the following samples folder into the `resources` folder:
   ```
   <Install path>/Syncfusion/Essential Studio/PPTX Editor SDK/{{ site.releaseversion }}/Samples/JavaScript/Samples/JavaScript/dist/
   ```
4. After copying the files, add the style and script references at the end of the **\<head\>** section in the `index.html` file.

{% tabs %}
{% highlight html tabtitle="index.html" %}

<!-- PptxEditor control theme -->
<link href="resources/tailwind3.css" rel="stylesheet" type="text/css" />
<!-- EJ2 controls script -->
<script src="resources/ej2.min.js" type="text/javascript"></script>

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% tabcontent Using CDN Links %}

Reference the scripts and styles directly from the CDN and add at the end of the **\<head\>** section in the `index.html` file.

```
Style: https://unpkg.com/@syncfusion/{THEME_PACKAGE_NAME}@{{ site.releaseversion }}/styles/pptxeditor/index.css
Script: https://cdn.syncfusion.com/ej2/{{ site.releaseversion }}/dist/ej2.min.js
```

{% tabs %}
{% highlight html tabtitle="index.html" %}

<!-- PptxEditor control theme -->
<link href="https://unpkg.com/@syncfusion/ej2-tailwind3-theme@{{ site.releaseversion }}/styles/pptxeditor/index.css" rel="stylesheet" />
<!-- EJ2 controls script -->
<script src="https://cdn.syncfusion.com/ej2/{{ site.releaseversion }}/dist/ej2.min.js" type="text/javascript"></script>

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% endtabcontents %}

N> This example uses the `Tailwind 3` theme. To use a different built-in theme, replace the `tailwind3.css` references with the corresponding theme stylesheets. Refer to the [Themes documentation](https://ej2.syncfusion.com/documentation/appearance/theme) for information about the available themes and the different ways to include theme styles in a JavaScript application. To generate customized resources, refer to the [CRG](https://ej2.syncfusion.com/javascript/documentation/common/custom-resource-generator) documentation.

## Register a Syncfusion License Key

Before initializing the JavaScript (ES5) PPTX Editor control, generate a Syncfusion license key and register it in your application.

- [Generate a Syncfusion License Key](https://help.syncfusion.com/document-processing/licensing/how-to-generate)
- [Register a Syncfusion License Key in JavaScript ES5](https://help.syncfusion.com/document-processing/licensing/how-to-register-in-an-application#javascript-es5)

## Initialize the PPTX Editor

Add a container element in the `index.html` file and initialize the PPTX Editor in the `index.js` file.

{% tabs %}
{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <meta charset="utf-8" />
    <title>Syncfusion JavaScript PPTX Editor</title>
    <!-- Add your script and style references here -->
</head>
<body>
    <!-- Element that renders the PPTX Editor -->
    <div id='pptxEditor'></div>
    <script src="./ej2.min.js"></script>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>

{% endhighlight %}
{% endtabs %}

Then, render the editor and load a PowerPoint presentation using the `documentPath` property.

{% tabs %}
{% highlight js tabtitle="index.js" %}

// Initialize PPTX Editor component
var editor = new ej.pptxeditor.PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx',
    enableEditor: true
});

// Render the PPTX Editor
editor.appendTo('#pptxEditor');

{% endhighlight %}
{% endtabs %}

## Run the application

Open the `index.html` file in a web browser. The JavaScript (ES5) PPTX Editor is rendered with a toolbar, thumbnail pane, and a slide area.