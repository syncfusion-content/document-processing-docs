---
layout: post
title: Annotation Edit and Lock Issues in Angular PDF Viewer | Syncfusion
description: Find out why annotations cannot be selected, moved, edited or deleted in the Angular PDF Viewer because of lock, interaction or read-only settings.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Annotations That Cannot Be Edited in Angular PDF Viewer

When users cannot select, move, resize, edit or delete an annotation, a lock or read-only setting is usually the cause. Check the settings below from the broadest to the narrowest.

## Check the settings

| Setting | Effect when it is on | Where to look |
|---|---|---|
| `readOnlySettings.annotations` | Users cannot add, select, move, resize, edit or delete any annotation. Comments are read only too. | [Read-only mode](../how-to/read-only-settings) |
| `readOnlySettings.comments` | Existing comments stay visible, but users cannot add, edit, reply to or delete them. | [Read-only mode](../how-to/read-only-settings) |
| `annotationSettings.isLock` | Annotations cannot be moved, resized, edited or deleted. | [Annotation permissions](../annotation/annotation-permission) |
| Per-type `isLock`, for example `rectangleSettings` | The same lock, for one annotation type only. | [Lock annotations](../how-to/lock-annotation-in-a-document) |
| `allowedInteractions` | Lists the actions that stay available on a locked annotation. | [Annotation permissions](../annotation/annotation-permission) |
| `enableAnnotation` and `enableAnnotationToolbar` | When `false`, the annotation tools and toolbar are not available. | [Feature modules](../feature-module) |

## Steps

1. Search your code for `readOnlySettings`. If `annotations` is `true`, nothing can be edited. Set it to `false` or remove it.
2. Search for `isLock: true` in `annotationSettings` and in the per-type settings. A locked annotation cannot be moved, resized or edited.
3. Check `allowedInteractions`. The values are `Select`, `Move`, `Resize`, `Delete`, `PropertyChange` and `None`. Add the actions users need. For example, a locked annotation can still be deleted when `AllowedInteraction.Delete` is in the list.
4. Confirm `AnnotationService` is in the component `providers` array and that `enableAnnotation` is not `false`.

## Lock an annotation but let users select and delete it

{% tabs %}
{% highlight ts tabtitle="Standalone" %}
import { Component, ViewChild } from '@angular/core';
import {
  PdfViewerComponent,
  PdfViewerModule,
  ToolbarService,
  AnnotationService,
  TextSelectionService,
  AllowedInteraction,
  AnnotationSettingsModel
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [ToolbarService, AnnotationService, TextSelectionService],
  template: `
      <ejs-pdfviewer
        #viewer
        id="viewer"
        [documentPath]="document"
        [resourceUrl]="resource"
        [annotationSettings]="annotationSettings"
        style="height:640px;display:block">
      </ejs-pdfviewer>
  `
})
export class AppComponent {
  public document: string = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';
  public annotationSettings: AnnotationSettingsModel = { isLock: true, allowedInteractions: [AllowedInteraction.Select, AllowedInteraction.Delete] };
  @ViewChild('viewer') viewer!: PdfViewerComponent;


}
{% endhighlight %}
{% endtabs %}

N> `annotationSettings` sets the default for annotations created after it is applied. Per-type settings such as `highlightSettings` or `rectangleSettings` set the lock for that type.

## See also

* [Annotation permissions](../annotation/annotation-permission)
* [Lock annotations](../how-to/lock-annotation-in-a-document)
* [Read-only mode](../how-to/read-only-settings)
