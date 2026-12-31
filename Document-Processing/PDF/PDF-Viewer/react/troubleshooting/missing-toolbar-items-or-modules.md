---
layout: post
title: Toolbar Items or Features Missing in React PDF Viewer | Syncfusion
description: Find out why toolbar items or features are missing in the React PDF Viewer, including modules not injected and enable properties set to false.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Missing Toolbar Items and Features in React PDF Viewer

The React PDF Viewer loads each feature as a module. A feature appears only when two things are true: you add its module to the `Inject` services, and its `enable...` property is not `false`. Use this page when a toolbar item, a panel or a whole feature is missing.

## Check the module and the property

| Missing feature | Module to inject | Property that must not be `false` |
|---|---|---|
| Toolbar | `Toolbar` | `enableToolbar` |
| Zoom controls | `Magnification` | `enableMagnification` |
| Page navigation | `Navigation` | `enableNavigation` |
| Hyperlinks | `LinkAnnotation` | `enableHyperlink` |
| Page thumbnails | `ThumbnailView` | `enableThumbnail` |
| Bookmarks | `BookmarkView` | `enableBookmark` |
| Text selection | `TextSelection` | `enableTextSelection` |
| Text search | `TextSearch` | `enableTextSearch` |
| Print | `Print` | `enablePrint` |
| Download | `Toolbar` | `enableDownload` |
| Annotations | `Annotation` | `enableAnnotation` and `enableAnnotationToolbar` |
| Form fields | `FormFields` | `enableFormFields` |
| Form designer | `FormDesigner` | `enableFormDesigner` and `enableFormDesignerToolbar` |
| Page organizer | `PageOrganizer` | `enablePageOrganizer` |

## Steps

1. Import the module from `@syncfusion/ej2-react-pdfviewer` and add it to the `services` array of `Inject`. A module that you import but do not add to `services` is not loaded.
2. Check that the matching property is not set to `false`.
3. Open the browser console. For some modules the viewer writes `Module '<name>' is not available in PDF Viewer component! You either misspelled the module name or forgot to load it.`
4. Check `toolbarSettings.toolbarItems`. If you set this list, only the items in it are shown. Add the missing item name, such as `SearchOption`, `PrintOption` or `DownloadOption`. See [Primary toolbar](../toolbar-customization/primary-toolbar).
5. Check `toolbarSettings.annotationToolbarItems` and `formDesignerToolbarItems` for the annotation and form designer toolbars. See [Annotation toolbar](../toolbar-customization/annotation-toolbar) and [Form designer toolbar](../toolbar-customization/form-designer-toolbar).
6. If you build your own toolbar, use the viewer's methods instead of the built-in items. See [Custom toolbar](../toolbar-customization/custom-toolbar).
7. On a phone or tablet, the viewer shows the mobile toolbar, which has fewer items. Set `enableDesktopMode` to `true` to show the desktop toolbar on a mobile device. See [Mobile toolbar](../mobile-toolbar).

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import {
  PdfViewerComponent, Inject, Toolbar, Magnification, Navigation, LinkAnnotation, ThumbnailView,
  BookmarkView, TextSelection, TextSearch, Print, Annotation, FormFields, FormDesigner, PageOrganizer
} from '@syncfusion/ej2-react-pdfviewer';

function App() {
  return (
    <PdfViewerComponent
      id="container"
      documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
      resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
      toolbarSettings={{
        toolbarItems: [
          'OpenOption', 'PageNavigationTool', 'MagnificationTool', 'SelectionTool',
          'SearchOption', 'PrintOption', 'DownloadOption', 'AnnotationEditTool'
        ]
      }}
      style={{ height: '640px' }}>
      <Inject services={[
        Toolbar, Magnification, Navigation, LinkAnnotation, ThumbnailView, BookmarkView,
        TextSelection, TextSearch, Print, Annotation, FormFields, FormDesigner, PageOrganizer
      ]} />
    </PdfViewerComponent>
  );
}

ReactDOM.createRoot(document.getElementById('sample')).render(<App />);
{% endraw %}
{% endhighlight %}
{% endtabs %}

## Module methods return nothing

A call such as `viewer.textSearch.searchText()` or `viewer.print.print()` fails when the module is not loaded, because the property on the viewer is `undefined`. Inject the module and call the method after the document loads.

## See also

* [Feature modules](../feature-module)
* [Toolbar customization](../toolbar-customization/overview)
* [Primary toolbar](../toolbar-customization/primary-toolbar)
* [Resolve missing icons or a broken layout](./missing-icons-or-broken-layout)
