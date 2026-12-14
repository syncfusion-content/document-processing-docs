---
layout: post
title: Images in Vue PPTX Editor | Syncfusion
description: Learn how to insert, resize, move and delete pictures on slides in the Vue PPTX Editor, and insert local image files with insertPictureFile().
platform: document-processing
control: Images
documentation: ug
domainurl: ##DomainURL##
---

# Images in Vue PPTX Editor

Pictures can be inserted, resized, moved, and deleted directly in the Vue PPTX Editor. Select a picture by clicking it. The editor displays selection handles around the picture, which can be used to resize it, while dragging the picture allows it to be repositioned on the slide.

## Inserting an image

You can insert an image from your local device onto the current slide. When inserted, the image is automatically centered on the slide and scaled to fit within the available slide area. The file picker accepts PNG, JPG, JPEG, SVG, BMP and GIF files.

The following example demonstrates how to open a file picker and insert an image using the `insertPictureFile()` method.

{% tabs %}
{% highlight html tabtitle="App.vue (Composition API)" %}
<template>
  <div id="app">
    <input ref="pictureUpload" type="file" id="insertImageButton" accept=".jpg,.jpeg,.png,.bmp,.svg,.gif"
      style="position: fixed; left: -110em" @change="onInsertImage" />
    <button @click="insertPicture">Insert picture</button>
    <ejs-pptxeditor ref="pptxEditor" id="pptxEditor" :enableEditor="true">
    </ejs-pptxeditor>
  </div>
</template>

<script>
import { ref } from 'vue';
import {
  PptxEditorComponent,
  Editor
} from '@syncfusion/ej2-vue-pptxeditor';

export default {
  name: 'App',
  components: {
    'ejs-pptxeditor': PptxEditorComponent
  },
  provide: {
    pptxeditor: [Editor]
  },
  setup() {
    const pictureUpload = ref(null);
    const pptxEditor = ref(null);

    function insertPicture() {
      pictureUpload.value.value = '';
      // Open the file picker.
      pictureUpload.value.click();
    }

    function onInsertImage(args) {
      const file = args.target.files && args.target.files[0];
      if (file) {
        // Insert the chosen image as a picture on the current slide.
        void pptxEditor.value.ej2Instances.insertPictureFile(file);
      }
    }

    return { pictureUpload, pptxEditor, insertPicture, onInsertImage };
  }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>
{% endhighlight %}
{% highlight html tabtitle="App.vue (Options API)" %}
<template>
  <div id="app">
    <input ref="pictureUpload" type="file" id="insertImageButton" accept=".jpg,.jpeg,.png,.bmp,.svg,.gif"
      style="position: fixed; left: -110em" @change="onInsertImage" />
    <button @click="insertPicture">Insert picture</button>
    <ejs-pptxeditor ref="pptxEditor" id="pptxEditor" :enableEditor="true">
    </ejs-pptxeditor>
  </div>
</template>

<script>
import {
  PptxEditorComponent,
  Editor
} from '@syncfusion/ej2-vue-pptxeditor';

export default {
  name: 'App',
  components: {
    'ejs-pptxeditor': PptxEditorComponent
  },
  provide: {
    pptxeditor: [Editor]
  },
  methods: {
    insertPicture() {
      this.$refs.pictureUpload.value = '';
      // Open the file picker.
      this.$refs.pictureUpload.click();
    },
    onInsertImage(args) {
      const file = args.target.files && args.target.files[0];
      if (file) {
        // Insert the chosen image as a picture on the current slide.
        void this.$refs.pptxEditor.ej2Instances.insertPictureFile(file);
      }
    }
  }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>
{% endhighlight %}
{% endtabs %}

## Image Restrictions

	• Inserting images directly from a URL is not supported in the current release.
  
N>  Image editing features are available only when the `Editor` module is injected and `enableEditor` is set to `true`.
