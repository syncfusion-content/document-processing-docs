---
layout: post
title: Images in Angular PPTX Editor | Syncfusion
description: Learn how to insert, resize, move and delete pictures on slides in the Angular PPTX Editor, and insert local image files with insertPictureFile().
platform: document-processing
control: Images
documentation: ug
domainurl: ##DomainURL##
---

# Images in Angular PPTX Editor

Pictures can be inserted, resized, moved, and deleted directly in the Angular PPTX Editor. Select a picture by clicking it. The editor displays selection handles around the picture, which can be used to resize it, while dragging the picture allows it to be repositioned on the slide.

## Inserting an image

You can insert an image from your local device onto the current slide. When inserted, the image is automatically centered on the slide and scaled to fit within the available slide area. The file picker accepts PNG, JPG, JPEG, SVG, BMP and GIF files.

The following example demonstrates how to open a file picker and insert an image using the `insertPictureFile()` method.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}

import { Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { PptxEditorComponent, EditorService } from '@syncfusion/ej2-angular-pptxeditor';
@Component({
    selector: 'app-root',
    template: `<div class="content-wrapper">
        <input #pictureUpload type="file" accept=".jpg,.jpeg,.png,.bmp,.svg,.gif"
            style="position: fixed; left: -110em" (change)="onInsertImage($event)" />
        <button (click)="insertPicture()">Insert picture</button>
        <ejs-pptxeditor #editor id="pptxEditor" [enableEditor]="true">
        </ejs-pptxeditor>
    </div>`,
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent],
    providers: [EditorService]
})
export class AppComponent {
    @ViewChild('pictureUpload') pictureUpload!: ElementRef<HTMLInputElement>;
    @ViewChild('editor') editor!: PptxEditorComponent;
    insertPicture(): void {
        this.pictureUpload.nativeElement.value = '';
        // Open the file picker.
        this.pictureUpload.nativeElement.click();
    }
    onInsertImage(args: Event): void {
        const input: HTMLInputElement = args.target as HTMLInputElement;
        const file: File | undefined = input.files?.[0] ?? undefined;
        if (file) {
            // Insert the chosen image as a picture on the current slide.
            void this.editor.insertPictureFile(file);
        }
    }
}
{% endhighlight %}
{% endtabs %}

## Image Restrictions

	• Inserting images directly from a URL is not supported in the current release.

N>  Image editing features are available only when the `Editor` module is injected and 
`enableEditor` is set to `true`.
