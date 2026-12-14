---
layout: post
title: Images in React PPTX Editor | Syncfusion
description: Learn how to insert, resize, move and delete pictures on slides in the React PPTX Editor, and insert local image files with insertPictureFile().
platform: document-processing
control: Images
documentation: ug
domainurl: ##DomainURL##
---

# Images in React PPTX Editor

Pictures can be inserted, resized, moved, and deleted directly in the React PPTX Editor. Select a picture by clicking it. The editor displays selection handles around the picture, which can be used to resize it, while dragging the picture allows it to be repositioned on the slide.

## Inserting an image

You can insert an image from your local device onto the current slide. When inserted, the image is automatically centered on the slide and scaled to fit within the available slide area. The file picker accepts PNG, JPG, JPEG, SVG, BMP and GIF files.

The following example demonstrates how to open a file picker and insert an image using the `insertPictureFile()` method.

{% tabs %}
{% highlight tsx tabtitle="App.tsx" %}
import * as React from 'react';
import {
  PptxEditorComponent,
  Editor,
  Inject
} from '@syncfusion/ej2-react-pptxeditor';

function App() {
  let pptxEditor: PptxEditorComponent;

  function insertPicture() {
    const pictureUpload = document.getElementById('insertImageButton') as HTMLInputElement;
    pictureUpload.value = '';
    // Open the file picker.
    pictureUpload.click();
  }

  function onInsertImage(args: React.ChangeEvent<HTMLInputElement>) {
    const file = args.target.files && args.target.files[0];
    if (file) {
      // Insert the chosen image as a picture on the current slide.
      void pptxEditor.insertPictureFile(file);
    }
  }

  return (
    <div>
      <input
        type="file"
        id="insertImageButton"
        style={{ position: 'fixed', left: '-110em' }}
        accept=".jpg,.jpeg,.png,.bmp,.svg,.gif"
        onChange={onInsertImage}
      />
      <button onClick={insertPicture}>Insert picture</button>
      <PptxEditorComponent
        id="pptxEditor"
        enableEditor={true}
        ref={(scope: PptxEditorComponent) => { pptxEditor = scope; }}
      >
        <Inject services={[ Editor]} />
      </PptxEditorComponent>
    </div>
  );
}

export default App;
{% endhighlight %}
{% endtabs %}

## Image Restrictions

	• Inserting images directly from a URL is not supported in the current release.
  
N>  Image editing features are available only when the `Editor` module is injected and `enableEditor` is set to `true`.
