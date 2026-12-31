---
layout: post
title: Font or Non-Latin Text Wrong in Angular PDF Viewer | Syncfusion
description: Fix missing, square or garbled characters, wrong fonts and right-to-left text in the Angular PDF Viewer by using custom fonts and checking the PDF.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Font and Character Rendering Problems in Angular PDF Viewer

Use this page when text shows as empty boxes, question marks or the wrong font, or when Arabic, Hebrew, Chinese, Japanese, Korean or other non-Latin text looks wrong.

## Where the problem appears

| Where | Likely cause | What to do |
|---|---|---|
| Page text of the PDF | The font is not embedded in the PDF, so the viewer has no font to draw the text with. | Add the font with `customFonts` so the viewer can render the existing text. |
| Text in form fields | The field uses a font that the viewer does not have. | Add the font with `customFonts`. |
| Text in free text annotations | The annotation uses a font that the viewer does not have. | Add the font with `customFonts`. |
| Viewer buttons and labels | The UI text is in another language or direction. | Set the locale and `enableRtl`. |

## Add custom fonts

The viewer loads TrueType font (TTF) files that you list in `customFonts`. The files must be in the folder that `resourceUrl` points to, or you can give an absolute URL. This also fixes text that is already in the PDF but is not embedded: the viewer uses the listed font to draw it. The viewer cannot embed a font into the PDF file itself.

1. Copy the TTF files into the `resourceUrl` folder, for example inside the `ej2-pdfviewer-lib` folder that your app serves.
2. List each file name in `customFonts`. A relative name is resolved against `resourceUrl`.
3. If you use an absolute URL, enable CORS on the server that hosts the font.
4. Make sure the font contains the glyphs for the language. A Latin-only font cannot draw Arabic or Chinese characters.

{% tabs %}
{% highlight ts tabtitle="Standalone" %}
import { Component, ViewChild } from '@angular/core';
import {
  PdfViewerComponent,
  PdfViewerModule,
  ToolbarService,
  AnnotationService,
  TextSelectionService,
  FormFieldsService,
  FormDesignerService
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [ToolbarService, AnnotationService, TextSelectionService, FormFieldsService, FormDesignerService],
  template: `
      <ejs-pdfviewer
        #viewer
        id="viewer"
        [documentPath]="document"
        [resourceUrl]="resource"
        [customFonts]="customFonts"
        style="height:640px;display:block">
      </ejs-pdfviewer>
  `
})
export class AppComponent {
  public document: string = 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf';
  public resource: string = window.location.origin + '/ej2-pdfviewer-lib';
  public customFonts: string[] = ['calibri.ttf', 'fallback-fonts/NotoSansArabic-Regular.ttf'];
  @ViewChild('viewer') viewer!: PdfViewerComponent;


}
{% endhighlight %}
{% endtabs %}

N> The font files in the example are placeholders. Use your own TTF files and file names. See [Add custom fonts](../how-to/custom-fonts) for the full procedure.

## Check the resources

If the page is blank, or no text renders at all, the viewer may not have loaded its PDFium resources. See [Resolve PDFium resource loading issues](./pdfium-resource-loading-issues).

## Right-to-left text and UI language

- Set `enableRtl` to mirror the viewer interface for right-to-left languages. See [RTL language support](../Localization/rtl-language-support).
- To translate the viewer interface, set the locale. See [Localization](../Localization/default-language).

## Annotation text looks different after loading

If annotations in a file show a different look from the one you created, set `showAnnotationAppearance` to `true` to draw them with the appearance stored in the PDF. See [Appearance-based annotation rendering](../annotation/appearance-based-annotation-rendering).

## See also

* [Add custom fonts](../how-to/custom-fonts)
* [Custom font in signature field](../how-to/custom-font-signature-field)
* [RTL language support](../Localization/rtl-language-support)
