---
layout: post
title: Images in TypeScript PPTX Editor | Syncfusion
description: Learn how to insert, resize, move and delete pictures on slides in the TypeScript PPTX Editor, and insert local image files with insertPictureFile().
platform: document-processing
control: Images
documentation: ug
domainurl: ##DomainURL##
---

# Images in TypeScript PPTX Editor

Pictures can be inserted, resized, moved, and deleted directly in the TypeScript PPTX Editor. Select a picture by clicking it. The editor displays selection handles around the picture, which can be used to resize it, while dragging the picture allows it to be repositioned on the slide.

## Inserting an image

You can insert an image from your local device onto the current slide. When inserted, the image is automatically centered on the slide and scaled to fit within the available slide area. The file picker accepts PNG, JPG, JPEG, SVG, BMP and GIF files.

The following example demonstrates how to open a file picker and insert an image using the `insertPictureFile()` method.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
import { PptxEditor, Editor } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(Editor);

const pptxEditor: PptxEditor = new PptxEditor({ enableEditor: true }, '#pptxEditor');

document.getElementById('insertPicture')!.addEventListener('click', (): void => {
  const pictureUpload: HTMLInputElement = document.getElementById('insertImageButton') as HTMLInputElement;
  pictureUpload.value = '';
  // Open the file picker.
  pictureUpload.click();
});

document.getElementById('insertImageButton')!.addEventListener('change', (args: Event): void => {
  const input: HTMLInputElement = args.target as HTMLInputElement;
  

const file: File | undefined = input.files?.[0] ?? undefined;
  if (file) {
    // Insert the chosen image as a picture on the current slide.
    void pptxEditor.insertPictureFile(file);
  }
});
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<input type="file" id="insertImageButton" accept=".jpg,.jpeg,.png,.bmp,.svg,.gif"
  style="position: fixed; left: -110em" />
<button id="insertPicture">Insert picture</button>
<div id="pptxEditor"></div>
<script type="module" src="index.ts"></script>
{% endhighlight %}
{% endtabs %}

## Image Restrictions

	• Inserting images directly from a URL is not supported in the current release.

N>  Image editing features are available only when the `Editor` module is injected and `enableEditor` is set to `true`.
