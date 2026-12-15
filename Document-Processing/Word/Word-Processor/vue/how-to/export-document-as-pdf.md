---
layout: post
title: How to Export Document as PDF in Vue DOCX Editor | Syncfusion
description: Export documents as PDF in Syncfusion® Vue DOCX Editor using client-side and server-side export options for flexible document sharing.
control: Export document as pdf 
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# How to Export Document as PDF in Vue DOCX Editor

In this article, we are going to see how to export the document to PDF format. You can export the document as PDF in the following ways:

## Export the document as PDF on the client side

Use the [`Font Manager component`](https://www.npmjs.com/package/@syncfusion/ej2-file-utils) at the application level to export the document as PDF using the `exportAsPdf` API.

The following example code illustrates how to export the document as PDF on the client side.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
  <div id="app">
    <button id='export' v-on:click="onClick">PDF Export</button>
    <ejs-documenteditorcontainer ref='container' :serviceUrl='serviceUrl' height="590px" id='container'
      :enableToolbar='true'></ejs-documenteditorcontainer>
  </div>
</template>
<script setup>
import { DocumentEditorContainerComponent as EjsDocumenteditorcontainer, Toolbar } from '@syncfusion/ej2-vue-documenteditor';
import { FontManager } from '@syncfusion/ej2-file-utils';
import { onMounted, provide, ref } from 'vue';

const container = ref(null);
const serviceUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';

// Base URL where the required font files are available.
const FONTS_BASE_URL = '/Fonts/';

// Register the required fonts for PDF export.
const FONT_FILES = [
  'calibri.ttf',
  'calibrib.ttf',
  'calibrii.ttf',
  'calibril.ttf',
  'calibrili.ttf',
  'calibriz.ttf'
];

// Loads a font file and converts it to base64 for FontManager registration.
async function fontToBase64(fontPath) {
  try {
    // Fetch the font file and convert its contents to base64 for registration.
    const response = await fetch(fontPath);
    if (!response.ok) {
      console.warn('Font fetch failed:', fontPath, response.status);
      return null;
    }
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result;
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
async function loadFonts() {
  // Limit the number of simultaneous font-loading workers.
  const concurrency = 8;
  const base64Fonts = [];
  let index = 0;
  // Each worker loads fonts from the shared list until all files are processed.
  async function worker() {
    while (index < FONT_FILES.length) {
      const current = index++;
      const fileName = FONT_FILES[current];
      const base64 = await fontToBase64(FONTS_BASE_URL + fileName);
      if (base64) {
        // Keep successfully loaded font data for batch registration.
        base64Fonts.push(base64);
      }
    }
  }
  const workers = [];
  for (let i = 0; i < concurrency; i++) {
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

//Inject require modules.
provide('DocumentEditorContainer', [Toolbar]);

onMounted(() => {
  loadFonts();
});

const onClick = function () {
  // Exports the document as a PDF file.
  container.value.ej2Instances.documentEditor.exportAsPdf('Sample');
}
</script>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
  <div id="app">
    <button id='export' v-on:click="onClick">PDF Export</button>
    <ejs-documenteditorcontainer ref='container' :serviceUrl='serviceUrl' height="590px" id='container'
      :enableToolbar='true'></ejs-documenteditorcontainer>
  </div>
</template>
<script>
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-vue-documenteditor';
import { FontManager } from '@syncfusion/ej2-file-utils';

// Base URL where the required font files are available.
const FONTS_BASE_URL = '/Fonts/';

// Register the required fonts for PDF export.
const FONT_FILES = [
  'calibri.ttf',
  'calibrib.ttf',
  'calibrii.ttf',
  'calibril.ttf',
  'calibrili.ttf',
  'calibriz.ttf'
];

// Loads a font file and converts it to base64 for FontManager registration.
async function fontToBase64(fontPath) {
  try {
    // Fetch the font file and convert its contents to base64 for registration.
    const response = await fetch(fontPath);
    if (!response.ok) {
      console.warn('Font fetch failed:', fontPath, response.status);
      return null;
    }
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result;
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
async function loadFonts() {
  // Limit the number of simultaneous font-loading workers.
  const concurrency = 8;
  const base64Fonts = [];
  let index = 0;
  // Each worker loads fonts from the shared list until all files are processed.
  async function worker() {
    while (index < FONT_FILES.length) {
      const current = index++;
      const fileName = FONT_FILES[current];
      const base64 = await fontToBase64(FONTS_BASE_URL + fileName);
      if (base64) {
        // Keep successfully loaded font data for batch registration.
        base64Fonts.push(base64);
      }
    }
  }
  const workers = [];
  for (let i = 0; i < concurrency; i++) {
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

export default {
  components: {
    'ejs-documenteditorcontainer': DocumentEditorContainerComponent
  },
  data() {
    return {
      serviceUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/',
    };
  },
  provide: {
    //Inject require modules.
    DocumentEditorContainer: [Toolbar]
  },
  mounted() {
    loadFonts();
  },
  methods: {
    onClick: function () {
      // Exports the document as a PDF file.
      this.$refs.container.ej2Instances.documentEditor.exportAsPdf('Sample');
    }
  }
};
</script>

{% endhighlight %}
{% endtabs %}

N> The Web API hosted link `https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/` utilized in the DOCX Editor's serviceUrl property is intended solely for demonstration and evaluation purposes. For production deployment, please host your own web service with your required server configurations. You can refer and reuse the [GitHub Web Service example](https://github.com/SyncfusionExamples/EJ2-DocumentEditor-WebServices) or [Docker image](https://hub.docker.com/r/syncfusion/word-processor-server) for hosting your own web service and use for the serviceUrl property.

## Export document as PDF on the server side using Syncfusion<sup style="font-size:70%">&reg;</sup> DocIO

With the help of [`Syncfusion DocIO`](https://help.syncfusion.com/file-formats/docio/word-to-pdf), you can export the document as PDF in server-side. Here, you can search the text.

The following way illustrates how to convert the document as PDF:

* Using [`serialize`](https://ej2.syncfusion.com/vue/documentation/api/document-editor#serialize) API, convert the document as Sfdt and send it to server-side.

  The following example code illustrates how to convert the document to sfdt and pass it to server-side.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
  <div id="app">
    <button id='export' v-on:click="onClick">Export</button>
    <ejs-documenteditorcontainer ref='container' :serviceUrl='serviceUrl' height="590px" id='container'
      :enableToolbar='true'></ejs-documenteditorcontainer>
  </div>
</template>
<script setup>
import { DocumentEditorContainerComponent as EjsDocumenteditorcontainer, Toolbar } from '@syncfusion/ej2-vue-documenteditor';
import { provide, ref } from 'vue';

const container = ref(null);
const serviceUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';

//Inject require modules.
provide('DocumentEditorContainer', [Toolbar])

const onClick = function () {
  let http = new XMLHttpRequest();
  // Replace your running web service Url here
  http.open('POST', 'http://localhost:62869/api/documenteditor/ExportPdf');
  http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
  http.responseType = 'json';
  //Serialize document content as SFDT.
  let sfdt = { content: container.value.ej2Instances.documentEditor.serialize() };
  //Send the sfdt content to server side.
  http.send(JSON.stringify(sfdt));
}

</script>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
  <div id="app">
    <button id='export' v-on:click="onClick">Export</button>
    <ejs-documenteditorcontainer ref='container' :serviceUrl='serviceUrl' height="590px" id='container'
      :enableToolbar='true'></ejs-documenteditorcontainer>
  </div>
</template>
<script>
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-vue-documenteditor';

export default {
  components: {
    'ejs-documenteditorcontainer': DocumentEditorContainerComponent
  },
  data() {
    return {
      serviceUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/'
    };
  },
  provide: {
    //Inject require modules.
    DocumentEditorContainer: [Toolbar]
  },
  methods: {
    onClick: function () {
      let http = new XMLHttpRequest();
      // Replace your running web service Url here
      http.open('POST', 'http://localhost:62869/api/documenteditor/ExportPdf');
      http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
      http.responseType = 'json';
      //Serialize document content as SFDT.
      let sfdt = { content: this.$refs.container.ej2Instances.documentEditor.serialize() };
      //Send the sfdt content to server side.
      http.send(JSON.stringify(sfdt));
    }
  }
};
</script>

{% endhighlight %}
{% endtabs %}

> The Web API hosted link `https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/` utilized in the DOCX Editor's serviceUrl property is intended solely for demonstration and evaluation purposes. For production deployment, please host your own web service with your required server configurations. You can refer and reuse the [GitHub Web Service example](https://github.com/SyncfusionExamples/EJ2-DocumentEditor-WebServices) or [Docker image](https://hub.docker.com/r/syncfusion/word-processor-server) for hosting your own web service and use for the serviceUrl property.

* Using Save API in server-side, you can convert the sfdt to stream.
* Finally, convert the stream to PDF using [`Syncfusion.DocIORenderer.Net.Core`](https://www.nuget.org/packages/Syncfusion.DocIORenderer.Net.Core) library.

  The following example code illustrates how to process the sfdt in server-side.

  ```c#
  [AcceptVerbs("Post")]
  [HttpPost]
  [EnableCors("AllowAllOrigins")]
  [Route("ExportPdf")]
  public void ExportPdf([FromBody]SaveParameter data)
  {
      // Converts the sfdt to stream
      Stream document = WordDocument.Save(data.content, FormatType.Docx);
      Syncfusion.DocIO.DLS.WordDocument doc = new Syncfusion.DocIO.DLS.WordDocument(document, Syncfusion.DocIO.FormatType.Docx);
      //Instantiation of DocIORenderer for Word to PDF conversion
      DocIORenderer render = new DocIORenderer();
      //Converts Word document into PDF document
      PdfDocument pdfDocument = render.ConvertToPDF(doc);
      // Saves the document to server machine file system, you can customize here to save into databases or file servers based on requirement.
      FileStream fileStream = new FileStream("sample.pdf", FileMode.OpenOrCreate, FileAccess.ReadWrite);
      //Saves the PDF file
      pdfDocument.Save(fileStream);
      pdfDocument.Close();
      fileStream.Close();
      document.Close();
  }
  ```

Get the complete working sample in this [`link`](https://github.com/SyncfusionExamples/Export-document-as-PDF-in-Document-Editor/).