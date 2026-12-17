---
layout: post
title: Images in ASP.NET Core PPTX Editor | Syncfusion
description: Learn how to insert, resize, move and delete pictures on slides in the ASP.NET Core PPTX Editor, and review the restrictions for adding images.
platform: document-processing
control: Images
documentation: ug
domainurl: ##DomainURL##
---

# Images in ASP.NET Core PPTX Editor

Pictures can be inserted, resized, moved, and deleted directly in the ASP.NET Core PPTX Editor. Select a picture by clicking it. The editor displays selection handles around the picture, which can be used to resize it, while dragging the picture allows it to be repositioned on the slide.

## Inserting an image

You can insert an image from your local device onto the current slide. When inserted, the image is automatically centered on the slide and scaled to fit within the available slide area. The file picker accepts PNG, JPG, JPEG, SVG, BMP and GIF files.

The following example demonstrates how to open a file picker and insert an image using the `insertPictureFile()` method.

{% tabs %}
{% highlight cshtml tabtitle="index.cshtml" %}

<input type="file" id="insertImageButton" style="position: fixed; left: -110em;" accept=".jpg,.jpeg,.png,.bmp,.svg,.gif" onchange="onInsertImage(event)" />
<button type="button" onclick="insertPicture()">Insert picture</button>

<ejs-pptxeditor id="pptxeditor"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
</ejs-pptxeditor>

<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Editor);

    function getPptxEditor() {
        return document.getElementById('pptxeditor').ej2_instances[0];
    }

    function insertPicture() {
        var pictureUpload = document.getElementById('insertImageButton');
        pictureUpload.value = '';
        // Open the file picker.
        pictureUpload.click();
    }

    function onInsertImage(args) {
        var file = args.target.files && args.target.files[0];
        if (file) {
            // Insert the chosen image as a picture on the current slide.
            getPptxEditor().insertPictureFile(file);
        }
    }
</script>

{% endhighlight %}
{% endtabs %}

## Image Restrictions

* Inserting images directly from a URL is not supported in the current release.

N>  Image editing features are available only when the `Editor` module is injected and `enableEditor` is set to `true`.
