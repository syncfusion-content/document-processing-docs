---
layout: post
title: WebMCP Integration in React DOCX Editor | Syncfusion
description: WebMCP integration in React DOCX Editor explains setup, tool registration, configuration, and API reference with code examples.
platform: document-processing
control: WebMCP
documentation: ug
---

# WebMCP Integration in React DOCX Editor

## Integration

WebMCP integrates seamlessly into your [React DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/react-docx-editor) (Document Editor) application with minimal configuration. 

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
import { DocumentEditorContainerComponent, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { WebMcp, DocumentEditorWebMcp } from '@syncfusion/ej2-webmcp';
WebMcp.Inject(DocumentEditorWebMcp);
```

### Step 3: Enable WebMCP

To enable WebMCP functionality, register the Document Editor instance using the `WebMcp.register` method.

```ts
React.useEffect(() => {
    if(container){
        WebMcp.register(container.documentEditor, { name: 'container' });
    }
  }, []);
<DocumentEditorContainerComponent
          id="container"
          ref={(scope) => { container = scope; }}
          // Use the following service URL only for demo purposes
          serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
          height="100%"
          enableToolbar={true}
          toolbarMode="Ribbon"
        >
</DocumentEditorContainerComponent>
```

### Step 4: Test Your Setup

**Test with Your Local Setup**
- Run the application locally and open it in a Chromium-based browser.
- Launch the WebMCP extension and confirm that it connects to your application successfully.
- Verify that the registered tools are displayed with your chosen prefix.
- Try a sample prompt that matches your data scenario to validate tool execution and response behavior.

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/React-DOCX-Editor-Examples/tree/master/webmcp/getting-started).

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
| getBookmarks | Read | Always | Returns the names of all bookmarks in the DocumentEditor document. |
| getPageCount | Read | Always | Returns the number of pages in the DocumentEditor document. |

### Search & Navigation Tools

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| find | Read | Always | Selects the next occurrence of a text in the DocumentEditor, from the current selection. |
| findAll | Read | Always | Finds and highlights every occurrence of a text in the DocumentEditor; returns the match count and the start and end positions of each match, without document text. |
| selectBookmark | Write | Always | Selects the content of a named bookmark in the DocumentEditor. |
| goToPage | Write | Always | Moves the DocumentEditor cursor to the start of a 1-based page number. |
| select | Write | Always | Selects the DocumentEditor content between two hierarchical positions such as "0;0;1" (section;block;offset). |
| selectAll | Write | Always | Selects all content of the DocumentEditor document. |
| selectCurrentWord | Write | Always | Selects the word at the cursor in the DocumentEditor. |
| selectParagraph | Write | Always | Selects the paragraph at the cursor in the DocumentEditor. |

### Content Editing Tools

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| insertText | Write | Always | Inserts plain text at the DocumentEditor cursor, replacing the selection. |

### Formatting Tools

| Tool Name | Type | Condition | Description |
|-----------|------|-----------|-------------|
| formatCharacter | Write | Always | Applies character formatting (bold, italic, underline, font, colors, caps) to the selection in the DocumentEditor. |
| formatParagraph | Write | Always | Applies paragraph formatting (alignment, indents, spacing) to the selected paragraphs in the DocumentEditor. |


## Code Examples

### Basic Setup

Set up a DocumentEditorContainer with WebMCP enabled and register tools on creation.

```ts
import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { DocumentEditorContainerComponent, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import './index.css';
import { WebMcp, DocumentEditorWebMcp } from '@syncfusion/ej2-webmcp';
WebMcp.Inject(DocumentEditorWebMcp);
DocumentEditorContainerComponent.Inject(Ribbon);

// tslint:disable:max-line-length
const WebMCPApp = () => {
  let container;

  React.useEffect(() => {
    if(container){
        container.documentEditor.documentName = 'WebMCP Tool Demo';
        WebMcp.register(container.documentEditor, { name: 'container' });
    }
    document.title = 'WebMCP Tool Demo - DocumentEditorContainer'; 
  }, []);

  return (
     <div style={{ height: 'calc(100vh - 16px)' }}>
        <DocumentEditorContainerComponent
          id="container"
          ref={(scope) => { container = scope; }}
          serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
          height="100%"
          enableToolbar={true}
          toolbarMode="Ribbon"
        >
        </DocumentEditorContainerComponent>      
    </div>
  );
};
export default WebMCPApp;
createRoot(document.getElementById('sample')).render(<WebMCPApp />);
```

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/React-DOCX-Editor-Examples/tree/master/webmcp/getting-started).


## Troubleshooting FAQs

### What are the common causes of "WebMCP Not Available" or an "modelContext is Undefined" errors?

1. Verify WebMCP flag is enabled:
   - Open `chrome://flags/#enable-webmcp-testing`
   - Confirm it shows "Enabled"
   - Fully restart Chrome (not just reload the page)
2. Check your Chrome version is up-to-date (WebMCP requires recent Chromium)
3. Ensure you're testing on a secure context (HTTPS or localhost)

### Why aren't my registered tools displayed in the extension?

1. Verify that WebMCP is enabled in the `DocumentEditorContainer` configuration using `WebMcp.register(container.documentEditor, { name: 'container' });` to make the available tools accessible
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
3. Test locally using `localhost:3000` or similar

## See Also

* [Getting Started](getting-started)
* [Supported File Formats](supported-fileformats)
