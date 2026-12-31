---
layout: post
title: Missing Toolbar Items or Modules in Angular PDF Viewer | Syncfusion
description: Find out why toolbar items or features are missing in the Angular PDF Viewer, including modules not injected and enable properties set to false.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Missing Toolbar Items and Features in Angular PDF Viewer

The Angular PDF Viewer loads each feature as a module. A feature appears only when two things are true: you add its module to the component `providers` array, and its `enable...` property is not `false`. Use this page when a toolbar item, a panel or a whole feature is missing.

## Check the module and the property

| Missing feature | Module to add | Property that must not be `false` |
|---|---|---|
| Toolbar | `ToolbarService` | `enableToolbar` |
| Zoom controls | `MagnificationService` | `enableMagnification` |
| Page navigation | `NavigationService` | `enableNavigation` |
| Hyperlinks | `LinkAnnotationService` | `enableHyperlink` |
| Page thumbnails | `ThumbnailViewService` | `enableThumbnail` |
| Bookmarks | `BookmarkViewService` | `enableBookmark` |
| Text selection | `TextSelectionService` | `enableTextSelection` |
| Text search | `TextSearchService` | `enableTextSearch` |
| Print | `PrintService` | `enablePrint` |
| Download | `ToolbarService` | `enableDownload` |
| Annotations | `AnnotationService` | `enableAnnotation` and `enableAnnotationToolbar` |
| Form fields | `FormFieldsService` | `enableFormFields` |
| Form designer | `FormDesignerService` | `enableFormDesigner` and `enableFormDesignerToolbar` |
| Page organizer | `PageOrganizerService` | `enablePageOrganizer` |

## Steps

1. Import the service from `@syncfusion/ej2-angular-pdfviewer` and add it to the `providers` array. A service that you import but do not add to `providers` is not loaded.
2. Check that the matching property is not set to `false`.
3. Open the browser console. For some modules the viewer writes `Module '<name>' is not available in PDF Viewer component! You either misspelled the module name or forgot to load it.`
4. Check `toolbarSettings.toolbarItems`. If you set this list, only the items in it are shown. Add the missing item name, such as `SearchOption`, `PrintOption` or `DownloadOption`. See [Primary toolbar](../toolbar-customization/primary-toolbar).
5. Check `toolbarSettings.annotationToolbarItems` and `formDesignerToolbarItems` for the annotation and form designer toolbars. See [Annotation toolbar](../toolbar-customization/annotation-toolbar) and [Form designer toolbar](../toolbar-customization/form-designer-toolbar).
6. If you build your own toolbar, use the viewer's methods instead of the built-in items. See [Custom toolbar](../toolbar-customization/custom-toolbar).
7. On a phone or tablet, the viewer shows the mobile toolbar, which has fewer items. Set `enableDesktopMode` to `true` to show the desktop toolbar on a mobile device. See [Mobile toolbar](../mobile-toolbar).

{% tabs %}
{% highlight ts tabtitle="Standalone" %}
import { Component, ViewChild } from '@angular/core';
import {
  PdfViewerComponent,
  PdfViewerModule,
  ToolbarService,
  MagnificationService,
  NavigationService,
  LinkAnnotationService,
  ThumbnailViewService,
  BookmarkViewService,
  TextSelectionService,
  TextSearchService,
  PrintService,
  AnnotationService,
  FormFieldsService,
  FormDesignerService,
  PageOrganizerService,
  ToolbarSettingsModel
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [ToolbarService, MagnificationService, NavigationService, LinkAnnotationService, ThumbnailViewService, BookmarkViewService, TextSelectionService, TextSearchService, PrintService, AnnotationService, FormFieldsService, FormDesignerService, PageOrganizerService],
  template: `
      <ejs-pdfviewer
        #viewer
        id="viewer"
        [documentPath]="document"
        [resourceUrl]="resource"
        [toolbarSettings]="toolbarSettings"
        style="height:640px;display:block">
      </ejs-pdfviewer>
  `
})
export class AppComponent {
  public document: string = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';
  public toolbarSettings: ToolbarSettingsModel = { toolbarItems: ['OpenOption', 'PageNavigationTool', 'MagnificationTool', 'SelectionTool', 'SearchOption', 'PrintOption', 'DownloadOption', 'AnnotationEditTool'] };
  @ViewChild('viewer') viewer!: PdfViewerComponent;


}
{% endhighlight %}
{% endtabs %}

## Module methods return nothing

A call such as `viewer.textSearch.searchText()` or `viewer.print.print()` fails when the module is not loaded, because the property on the viewer is `undefined`. Add the module and call the method after the document loads.

## See also

* [Feature modules](../feature-module)
* [Toolbar customization](../toolbar-customization/overview)
* [Primary toolbar](../toolbar-customization/primary-toolbar)
* [Resolve missing icons or a broken layout](./missing-icons-or-broken-layout)
