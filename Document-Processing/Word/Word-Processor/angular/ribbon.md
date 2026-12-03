---
layout: post
title: Ribbon in Angular DOCX Editor | Syncfusion
description: Ribbon in Angular DOCX Editor provides a tabbed command interface to access editing tools and manage document content efficiently.
platform: document-processing
control: Ribbon
documentation: ug
domainurl: ##DomainURL##
---

# Ribbon in Angular DOCX Editor

The [Angular DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/angular-docx-editor) (Document Editor) provides a modern Ribbon interface similar to Microsoft Word's interface. This Ribbon UI provides an efficient and intuitive way to access editing features, organizing commands within well-structured tabs and groups to enhance your document editing experience. Additionally, the Ribbon interface supports contextual tabs. Contextual tabs appear only when certain elements, such as tables, images, or headers/footers, are selected in the document.

You can switch between the classic **Toolbar** and the new **Ribbon** UI, and you can also choose between **Classic** and **Simplified** ribbon layouts.

## Enable ribbon mode

To enable Ribbon in Angular DOCX Editor, use the [`toolbarMode`](https://ej2.syncfusion.com/angular/documentation/api/document-editor-container#toolbarmode) property of `DocumentEditorContainer`. The available toolbar modes are:

- **'Toolbar'** - The traditional toolbar UI.
- **'Ribbon'** - The Ribbon UI, which provides a tabbed interface with grouped commands.

By default, `toolbarMode` is `Toolbar`.

To use Ribbon mode, add the DOCX Editor component and its dependent component styles available in the **../node_modules/@syncfusion** package folder. This can be referenced in [src/styles.css] using the following code.

```css
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/document-editor/index.css";
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/document-editor-container/index.css";
```

The following code shows how to enable the `Ribbon` in the DOCX Editor.

```typescript
/**
 * Add below codes in app.component.html file
 */
<ejs-documenteditorcontainer #documenteditor_default [enableToolbar]=true [locale]="culture" [toolbarMode]="'Ribbon'" (created)="onCreate()" (documentChange)="onDocumentChange()" height="600px" [serviceUrl]="hostUrl" style="display:block;" [toolbarMode]="toolbarMode"></ejs-documenteditorcontainer>

/**
 * Add below codes in app.component.ts file
 */
import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { ToolbarService, DocumentEditorContainerComponent, RibbonService, DocumentEditorContainerModule } from '@syncfusion/ej2-angular-documenteditor';
import { SwitchModule } from '@syncfusion/ej2-angular-buttons';

@Component({
    selector: 'app-root',
    templateUrl: 'app.component.html',
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService, RibbonService],
    standalone: true,
    imports: [DocumentEditorContainerModule, SwitchModule,  ]
})
export class AppComponent {
    public hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';

    @ViewChild('documenteditor_default')
    public container: DocumentEditorContainerComponent;
    public toolbarMode: string = 'Ribbon'; // Options: 'Ribbon' or 'Toolbar'
}
```

## Ribbon layouts

DOCX Editor provides two different Ribbon layouts:

- **Classic**: A traditional Office-like ribbon with detailed grouping and larger icons
- **Simplified**: A more compact ribbon design with streamlined controls

By default, `ribbonLayout` is set to `Simplified`.

### Classic Ribbon

The Classic Ribbon displays commands in labeled groups, providing greater command visibility and quick access to document editing features.

![Classic Ribbon](images/classic-ribbon.png)

### Simplified Ribbon

The Simplified Ribbon reduces ribbon height and organizes items and groups into a single row, creating a more compact interface, providing more room for the document.

![Simplified Ribbon](images/simplified-ribbon.png)

### Ribbon Layout Comparison

| Classic Ribbon | Simplified Ribbon |
|----------------|-------------------|
| Grouped commands with section labels. | Compact single-row command layout. |
| Higher command visibility. | More document workspace. |
| Best for advanced editing. | Best for focused editing. |

### Choose a Layout

| Scenario | Recommended Layout |
|-----------|-------------------|
| Advanced editing and formatting | Classic |
| Reading and reviewing documents | Simplified |
| Maximum command visibility | Classic |
| Maximum document workspace | Simplified |

The following code shows how to configure the ribbon layout in the DOCX Editor:

```typescript
/**
 * Add below codes in app.component.html file
 */
<ejs-documenteditorcontainer #documenteditor_default [enableToolbar]=true [locale]="culture" [toolbarMode]="'Ribbon'" (created)="onCreate()" (documentChange)="onDocumentChange()" height="600px" [serviceUrl]="hostUrl" style="display:block;" [toolbarMode]="toolbarMode" [ribbonLayout]="ribbonLayout"></ejs-documenteditorcontainer>

/**
 * Add below codes in app.component.ts file
 */
import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { ToolbarService, DocumentEditorContainerComponent, RibbonService, DocumentEditorContainerModule } from '@syncfusion/ej2-angular-documenteditor';
import { SwitchModule } from '@syncfusion/ej2-angular-buttons';

@Component({
    selector: 'app-root',
    templateUrl: 'app.component.html',
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService, RibbonService],
    standalone: true,
    imports: [DocumentEditorContainerModule, SwitchModule,  ]
})
export class AppComponent {
    public hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';

    @ViewChild('documenteditor_default')
    public container: DocumentEditorContainerComponent;
    public toolbarMode: string = 'Ribbon'; // Options: 'Ribbon' or 'Toolbar'
    public ribbonLayout: string= 'Simplified'; // Options: 'Simplified' or 'Classic'
}
```

## See also

* [How to customize the ribbon](./how-to/customize-ribbon)
