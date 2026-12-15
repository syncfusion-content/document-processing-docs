---
layout: post
title: WebMCP Integration in Angular DOCX Editor | Syncfusion
description: WebMCP integration in Angular DOCX Editor explains setup, tool registration, configuration, and API reference with code examples.
platform: document-processing
control: WebMCP
documentation: ug
---

# WebMCP Integration in Angular DOCX Editor

## Integration

WebMCP integrates seamlessly into your [Angular DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/angular-docx-editor) (Document Editor) application with minimal configuration.

### Prerequisites

Ensure the following before integrating WebMCP:

- Syncfusion DOCX Editor component is installed and configured [Getting Started](./getting-started)
- A Chromium-based browser with the WebMCP origin trial or chrome://flags/#enable-webmcp enabled. The API is experimental, so confirm it in the browser versions you support.

## Getting Started

### Step 1: Configure Your Browser

Before you can use WebMCP locally, enable the feature flag and install the browser extension:

1. **Enable WebMCP Flag**
   - Enable WebMCP for testing via `chrome://flags/`
   - Click **"Relaunch"** to restart Chrome

2. **Install WebMCP Extension**
   - Search for **"WebMCP - Model Context Tool Inspector"** in [Chrome Web Store](https://chromewebstore.google.com/detail/webmcp-model-context-tool/gbpdfapgefenggkahomfgkhfehlcenpd)
   - Click **"Add to Chrome"**
   - Pin the extension icon to your toolbar

3. **Configure Gemini API Key**
   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey) to create or copy an API key
   - Open the WebMCP extension → paste your API key
   - Extension is now ready to use

### Step 2: Import and Inject the Modules

Import and inject the needed modules into your DOCX Editor and WebMCP:

```ts
import {
    DocumentEditorContainerModule,
    DocumentEditorContainerComponent,
    ToolbarService,
    RibbonService
} from '@syncfusion/ej2-angular-documenteditor';

import { WebMcp, DocumentEditorWebMcp } from '@syncfusion/ej2-webmcp';
WebMcp.Inject(DocumentEditorWebMcp);
```

### Step 3: Enable WebMCP

To enable WebMCP functionality, register the Document Editor instance using the `WebMcp.register` method:

```ts
// Tools that change or export the document need user approval on browser WebMCP; without onApprove they are hidden.
WebMcp.configure({
  onApprove: (request) => window.confirm(`Allow the AI to run "${request.tool}"?`)
});
...
...
@ViewChild('container')
  public container!: DocumentEditorContainerComponent;

  public ngAfterViewInit(): void {
    setTimeout(() => {
        if (this.container?.documentEditor) {
            WebMcp.register(this.container.documentEditor, { name: 'container', allowRawDataRead: true, enabledTools: DocumentEditorWebMcp.catalog(this.container.documentEditor).map(t => t.name) });
        }
    });
  }
```
### Step 4: Test Your Setup

**Test with Your Local Setup**
- Run the application locally and open it in a Chromium-based browser.
- Launch the WebMCP extension and confirm that it connects to your application successfully.
- Verify that the registered tools are displayed with your chosen prefix.
- Try a sample prompt that matches your data scenario to validate tool execution and response behavior.

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/Angular-DOCX-Editor-Examples/tree/master/webmcp/getting-started).

**Sample Prompts**
Here are realistic natural language prompts you can test with the WebMCP extension:

{% promptcards %}
{% promptcard Document Information %}
Summarize the current document and report the total page count and word count
{% endpromptcard %}
{% endpromptcards %}

{% promptcards %}
{% promptcard Search and Replace %}
Find every occurrence of "Syncfusion" and replace it with "Syncfusion Inc."
{% endpromptcard %}
{% endpromptcards %}

## Tool Reference

WebMCP tools are organized by category. The tables below provide an overview of all available tools.

### Document Information Tools

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| getBookmarks | Read | Always | Returns all bookmark names available in the current document. |
| getPageCount | Read | Always | Returns the total number of pages in the document. |
| getSelectedText | Read | Always | Retrieves the plain text content of the current selection. |
| getSelectedContent | Read | Always | Retrieves the selected content as formatted SFDT. |


### Search & Navigation Tools

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| find | Read | Always | Finds the next occurrence of specified text in the document. |
| findAll | Read | Always | Finds all occurrences of specified text throughout the document. |
| selectBookmark | Write | Always | Navigates to and selects an existing bookmark. |
| goToPage | Write | Always | Navigates to a specified page in the document. |
| select | Write | Always | Selects content between specified document positions or coordinates. |
| selectAll | Write | Always | Selects all content in the document. |
| selectCurrentWord | Write | Always | Selects the word at the current cursor position. |
| selectParagraph | Write | Always | Selects the current paragraph. |


### Content Editing Tools

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| insertText | Write | Always | Inserts plain text at the current cursor or selection position. |
| paste | Write | Always | Pastes formatted SFDT content while preserving document structure and formatting. |
| replaceAll | Write | Always | Replaces all occurrences of specified text with new content. |
| insertBookmark | Write | Always | Creates a bookmark at the current cursor position for navigation. |
| insertField | Write | Always | Inserts dynamic fields such as merge fields, or page numbers. |
| insertImage | Write | Always | Inserts an image with optional sizing and alternate text. |
| insertHyperlink | Write | Always | Inserts a hyperlink with optional display text and screen tip. |


### Formatting Tools

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| formatCharacter | Write | Always | Applies character formatting such as font, size, color, bold, italic, and highlighting. |
| formatParagraph | Write | Always | Applies paragraph formatting such as alignment, indentation, and spacing. |


### Protection & Permissions Tools

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| enforceProtection | Write | Always | Protects the document and restricts editing with a password. |
| stopProtection | Write | Always | Removes document protection and restores editing access. |
| insertEditingRegion | Write | Always | Creates an editable region for specific users in a protected document. |


### Document Management Tools

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| saveDocument | Write | Always | Saves or exports the current document in DOCX, DOTX, TXT, or SFDT format. |
| configureDocumentEditorSettings | Write | Always | Configures editor appearance and behavior settings such as ruler, bookmarks, navigation pane, and fonts. |
| print | Write | Always | Opens the print dialog for the current document. |

## Code Examples

### Basic Setup

Set up a DOCX Editor with WebMCP enabled and register tools on creation.

```ts
import { Component, ViewChild, AfterViewInit } from '@angular/core';

import {
    DocumentEditorContainerModule,
    DocumentEditorContainerComponent,
    ToolbarService,
    RibbonService
} from '@syncfusion/ej2-angular-documenteditor';

import { WebMcp, DocumentEditorWebMcp } from '@syncfusion/ej2-webmcp';
WebMcp.Inject(DocumentEditorWebMcp);
// Tools that change or export the document need user approval on browser WebMCP; without onApprove they are hidden.
WebMcp.configure({
  onApprove: (request) => window.confirm(`Allow the AI to run "${request.tool}"?`)
});

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [DocumentEditorContainerModule],
    template: `
    <!-- Use the following service URL only for demo purposes -->
    <ejs-documenteditorcontainer
        #container
        serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
        height="590px"
        style="width:100%;display:block"
        [enableToolbar]="true"
        [toolbarMode]="'Ribbon'">
    </ejs-documenteditorcontainer>
`,
    providers: [ToolbarService, RibbonService]
})

export class AppComponent implements AfterViewInit {

  @ViewChild('container')
  public container!: DocumentEditorContainerComponent;

  public ngAfterViewInit(): void {
    setTimeout(() => {
        if (this.container?.documentEditor) {
            this.container.documentEditor.documentName = 'WebMCP Tool Demo';
            WebMcp.register(this.container.documentEditor, { name: 'container', allowRawDataRead: true, enabledTools: DocumentEditorWebMcp.catalog(this.container.documentEditor).map(t => t.name) });
        }
        document.title = 'WebMCP Tool Demo - DocumentEditorContainer';
    });
  }
}
```
N> [View Sample in GitHub](https://github.com/SyncfusionExamples/Angular-DOCX-Editor-Examples/tree/master/webmcp/getting-started).


## Troubleshooting FAQs

### What are the common causes of "WebMCP Not Available" or an "modelContext is Undefined" errors?

1. Verify WebMCP flag is enabled:
   - Open `chrome://flags/#enable-webmcp-testing`
   - Confirm it shows "Enabled"
   - Fully restart Chrome (not just reload the page)
2. Check your Chrome version is up-to-date (WebMCP requires recent Chromium)
3. Ensure you're testing on a secure context (HTTPS or localhost)


### Why aren't my registered tools displayed in the extension?

1. Verify that WebMCP is enabled in the `DocumentEditorContainer` configuration using `WebMcp.register(container.documentEditor, { name: 'container', allowRawDataRead: true, enabledTools: DocumentEditorWebMcp.catalog(container.documentEditor).map(t => t.name) });` to make the available tools accessible
2. Open DevTools (F12) → Console, check for errors
3. Try refreshing the page and opening the extension again
4. Verify the tool prefix is correct (check console logs)


### Why don't registered tools execute?

1. Check your Gemini API key is valid:
   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Create a new key if needed
   - Re-enter it in the WebMCP extension
2. Verify the extension has permission to access the site:
   - Right-click WebMCP extension → Manage extension
   - Ensure "Allow on this site" is enabled


### Why do I get a "Permission denied" or "Secure context required" error?

1. WebMCP requires HTTPS in production or localhost for development
2. If using cross-origin tools, both sites must be HTTPS
3. Test locally using `localhost:4200` or similar


## See Also

* [Getting Started](getting-started)
* [Supported File Formats](supported-fileformats)
