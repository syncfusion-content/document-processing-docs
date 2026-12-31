---
layout: post
title: Missing Modules or Toolbar in ASP.NET Core PDF Viewer | Syncfusion
description: Find out why toolbar items or features are missing in the ASP.NET Core PDF Viewer, including modules not injected and enable properties set to false.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Missing Toolbar Items and Features in ASP.NET Core PDF Viewer

The ASP.NET Core PDF Viewer turns features on with `enable...` properties. A feature is missing when its property is `false`, or when the page does not load the Syncfusion script and register `<ejs-scripts>`. Use this page when a toolbar item, a panel or a whole feature is missing.

## Check the property

| Missing feature | Property that must not be `false` |
|---|---|
| Toolbar | `enableToolbar` |
| Zoom controls | `enableMagnification` |
| Page navigation | `enableNavigation` |
| Hyperlinks | `enableHyperlink` |
| Page thumbnails | `enableThumbnail` |
| Bookmarks | `enableBookmark` |
| Text selection | `enableTextSelection` |
| Text search | `enableTextSearch` |
| Print | `enablePrint` |
| Download | `enableDownload` |
| Annotations | `enableAnnotation` and `enableAnnotationToolbar` |
| Form fields | `enableFormFields` |
| Form designer | `enableFormDesigner` and `enableFormDesignerToolbar` |
| Page organizer | `enablePageOrganizer` |

## Steps

1. Register `<ejs-scripts>` at the end of the page layout, and load `ej2.min.js`. See [Getting started](../getting-started).
2. Check that the matching property is not set to `false`.
3. Open the browser console. For some modules the viewer writes `Module '<name>' is not available in PDF Viewer component! You either misspelled the module name or forgot to load it.`
4. Check `toolbarSettings.toolbarItems`. If you set this list, only the items in it are shown. Add the missing item name, such as `SearchOption`, `PrintOption` or `DownloadOption`. See [Primary toolbar](../toolbar-customization/primary-toolbar).
5. Check `toolbarSettings.annotationToolbarItems` and `formDesignerToolbarItems` for the annotation and form designer toolbars. See [Annotation toolbar](../toolbar-customization/annotation-toolbar) and [Form designer toolbar](../toolbar-customization/form-designer-toolbar).
6. If you build your own toolbar, use the viewer's methods instead of the built-in items. See [Custom toolbar](../toolbar-customization/custom-toolbar).
7. On a phone or tablet, the viewer shows the mobile toolbar, which has fewer items. Set `enableDesktopMode` to `true` to show the desktop toolbar on a mobile device. See [Mobile toolbar](../mobile-toolbar).

{% tabs %}
{% highlight cshtml tabtitle="Standalone" %}
<div style="width:100%;height:640px">
    <ejs-pdfviewer id="container"
                   style="height:100%"
                   resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
                   documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf">
        </ejs-pdfviewer>
</div>

<script>
    window.onload = function () {
        var viewer = document.getElementById('container').ej2_instances[0];
        viewer.toolbarSettings = { toolbarItems: ['OpenOption', 'PageNavigationTool', 'MagnificationTool', 'SelectionTool', 'SearchOption', 'PrintOption', 'DownloadOption', 'AnnotationEditTool'] };
    };
</script>
{% endhighlight %}
{% endtabs %}

## Module methods return nothing

A call such as `viewer.textSearch.searchText()` or `viewer.print.print()` fails when the feature is turned off, because the property on the viewer is `undefined`. Set the matching `enable...` property to `true` and call the method after the document loads.

## See also

* [Feature modules](../feature-module)
* [Toolbar customization](../toolbar-customization/overview)
* [Primary toolbar](../toolbar-customization/primary-toolbar)
* [Resolve missing icons or a broken layout](./missing-icons-or-broken-layout)
