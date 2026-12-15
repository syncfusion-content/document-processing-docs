---
layout: post
title: Images in JavaScript PPTX Editor | Syncfusion
description: Learn how to insert, resize, move and delete pictures on slides in the JavaScript PPTX Editor, and review the restrictions for adding images.
platform: document-processing
control: Images
documentation: ug
domainurl: ##DomainURL##
---

# Images in JavaScript PPTX Editor

Pictures can be inserted, resized, moved, and deleted directly in the JavaScript PPTX Editor. Select a picture by clicking it. The editor displays selection handles around the picture, which can be used to resize it, while dragging the picture allows it to be repositioned on the slide.

## Inserting an image

You can insert an image from your local device onto the current slide. When inserted, the image is automatically centered on the slide and scaled to fit within the available slide area. The file picker accepts PNG, JPG, JPEG, SVG, BMP and GIF files.

The following example demonstrates how to open a file picker and insert an image using the `insertPictureFile()` method.

{% tabs %}
{% highlight js tabtitle="index.js" %}

ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Editor);
var editor = new ej.pptxeditor.PptxEditor({
    id: 'editor', theme: 'tailwind', enableEditor: true
});
editor.appendTo('#container');


document.getElementById('insertPicture').addEventListener('click', function () {
  var pictureUpload = document.getElementById('insertImageButton');
  pictureUpload.value = '';
  // Open the file picker.
  pictureUpload.click();
});
document.getElementById('insertImageButton').addEventListener('change', function (args) {
  var file = args.target.files && args.target.files[0];
  if (file) {
    // Insert the chosen image as a picture on the current slide.
    void editor.insertPictureFile(file);
  }
});
{% endhighlight %}
{% highlight html tabtitle="index.html" %}

    <input type="file" id="insertImageButton" accept=".jpg,.jpeg,.png,.bmp,.svg,.gif" style="position: fixed; left: -110em" />
    <button id="insertPicture">Insert picture</button>
    <div id="container"></div>
    <script src="./ej2.min.js"></script>
    <script src="./index.js"></script>
{% endhighlight %}
{% endtabs %}

## Image Restrictions

* Inserting images directly from a URL is not supported in the current release.
  
N>  Image editing features are available only when the `Editor` module is injected and `enableEditor` is set to `true`.
