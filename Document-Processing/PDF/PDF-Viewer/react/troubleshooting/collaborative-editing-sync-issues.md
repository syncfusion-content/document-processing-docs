---
layout: post
title: Collaborative Editing Does Not Sync in React PDF Viewer | Syncfusion
description: Troubleshoot collaborative editing in the React PDF Viewer when changes do not reach other users, covering the flag, event, room, server and Redis.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Collaborative Editing Sync Problems in React PDF Viewer

Use this page when changes that one user makes do not appear for the other users in the same room. Collaborative editing has a client part and a server part. Check the client first, then the server. For the architecture, see [Collaborative editing overview](../collaborative-editing/overview).

## How a change travels

1. A user edits the document in the viewer.
2. The viewer raises the `documentChanged` event. It does this only when `enableCollaborativeEditing` is `true`.
3. Your handler sends the operation to the server route `UpdateAction`.
4. The server stores the operation in Redis and sends it to the other users in the room.
5. The adapter on each client applies the remote operation to its viewer.

A problem at any step stops the sync. Find the first step that does not happen.

## Check the client

1. Set `enableCollaborativeEditing` to `true`. Its default is `false`, and without it the viewer never raises `documentChanged`.
2. Handle `documentChanged` and log the arguments. If the event does not fire when you edit, the problem is on the client. If it fires, go on to the server.
3. Make sure the `Annotation` module is injected for annotation changes, `FormFields` for form field changes, and `PageOrganizer` for page changes.
4. Use the same room name on every client. Users in different rooms never see each other's changes.
5. Join the room after the document loads. Create the adapter and the collaboration client after the viewer raises `documentLoad` or `resourcesLoaded`, as in the sample on [Collaborative editing with Node.js](../collaborative-editing/using-redis-cache-nodejs).
6. Set `connectionType` to match the server. Use `websocket` for the Node.js server and `signalr` for the ASP.NET Core server.
7. Check that the service address that you give the collaboration client points to the running Collaboration Server.
8. Do not call `destroy()` while users edit. It resets the collaborative state of that viewer, and the user stops receiving changes.

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import {
  PdfViewerComponent, Inject, Toolbar, Annotation, TextSelection, FormFields, FormDesigner, PageOrganizer
} from '@syncfusion/ej2-react-pdfviewer';

function App() {
  const handleDocumentChanged = (args) => {
    // This must run for every local edit. If it does not, check enableCollaborativeEditing.
    console.log('documentChanged', args);
  };
  return (
    <PdfViewerComponent
      id="container"
      documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
      resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
      enableCollaborativeEditing={true}
      documentChanged={handleDocumentChanged}
      style={{ height: '640px' }}>
      <Inject services={[Toolbar, Annotation, TextSelection, FormFields, FormDesigner, PageOrganizer]} />
    </PdfViewerComponent>
  );
}

ReactDOM.createRoot(document.getElementById('sample')).render(<App />);
{% endraw %}
{% endhighlight %}
{% endtabs %}

## Check the server

1. Confirm that Redis is running and that the Collaboration Server can reach it. The server stores and sends operations through Redis.
2. Check the server log for errors on the `ImportFile`, `UpdateAction` and `GetPDFDocument` routes under `/api/CollaborativeEditing`.
3. Do not add your own Socket.IO Redis adapter. The Collaboration Server manages its own transport.
4. Allow your React app's origin in the server's CORS settings. A blocked request shows as a network error in the browser console.
5. If you run more than one server instance, all instances must use the same Redis. See [Estimate Redis and Collaboration Server capacity](../../../../Collaborator/faq#6-how-do-i-calculate-the-redis-and-server-configuration-for-collaborative-editing).
6. Check that the browser can open a WebSocket or SignalR connection through your proxy or load balancer.

## A user joins late and sees an old document

The server returns the saved document and the pending operations when a user joins. If the late user sees an old version, check that `ImportFile` returns the current version, and that the client loads the result of `GetPDFDocument`.

## See also

* [Collaborative editing overview](../collaborative-editing/overview)
* [Collaborative editing with Node.js](../collaborative-editing/using-redis-cache-nodejs)
* [Collaborative editing with ASP.NET Core](../collaborative-editing/using-redis-cache-asp-net-core)
* [Collaboration Server](../../../../Collaborator/collaboration-server)
