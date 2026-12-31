---
layout: post
title: Text Search or Selection Fails in ASP.NET Core PDF Viewer | Syncfusion
description: Find out why text search or text selection finds nothing in the ASP.NET Core PDF Viewer, including scanned PDFs, missing modules and interaction mode.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Text Search and Text Selection Problems in ASP.NET Core PDF Viewer

Use this page when the search box finds nothing, search highlights are missing, or users cannot select or copy text.

## The PDF has no text to find

Text search and text selection read the text that is stored in the PDF. A scanned PDF stores each page as an image, so it has no text for the viewer to find or select. The viewer does not run optical character recognition (OCR).

To check a document, open it in another PDF reader and try to select a word. If you cannot select it there either, run OCR on the file with an OCR tool, and load the result.

You can also test from code. [`extractText`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#extracttext) returns the text of a page. An empty `pageText` means the page has no text. See [Extract text](../how-to/extract-text).

## Search finds nothing in a PDF that has text

1. Check that `enableTextSelection` and `enableTextSearch` are not `false`. Without the module, the toolbar search item is not enabled.
2. Wait for the document to load before you call `textSearch.searchText()`. Run the search in the [`documentLoad`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#documentload) event.
3. Check **Match Case**. A case-sensitive search does not find `pdf` when the document has `PDF`.
4. Search for part of a word. Text that is split across lines, or stored with extra spaces or special ligatures, may not match the exact string that you typed.
5. Check the text itself. Some PDFs map characters to the wrong code points, so the characters that you see are not the characters that the search reads. Use `extractText` to see what the viewer reads.
6. Handle [`textSearchComplete`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#textsearchcomplete) and [`textSearchHighlight`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#textsearchhighlight) to see whether the search runs.

{% tabs %}
{% highlight cshtml tabtitle="Standalone" %}
<button type="button" onclick="checkText()">Check page 1 for text</button>
<button type="button" onclick="search()">Search for "PDF"</button>
<div style="width:100%;height:640px">
    <ejs-pdfviewer id="container"
                   style="height:100%"
                   resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
                   documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
                   textSearchComplete="onSearchComplete">
        </ejs-pdfviewer>
</div>

<script>
    function checkText() {
        var viewer = document.getElementById('container').ej2_instances[0];
        viewer.extractText(0, 'TextOnly').then((result) => {
          console.log(result.pageText.length > 0 ? 'Page 1 has text.' : 'Page 1 has no text.');
        });
    }

    function search() {
        var viewer = document.getElementById('container').ej2_instances[0];
        viewer.textSearch.searchText('PDF', false);
    }

    function onSearchComplete(args) {
        console.log('Search complete', args);
    }
</script>
{% endhighlight %}
{% endtabs %}

## Text cannot be selected or copied

1. Check that `enableTextSelection` is not `false`. See [Enable or disable text selection](../how-to/enable-text-selection).
2. Check `interactionMode`. The values are `TextSelection` and `Pan`. In `Pan` mode, dragging moves the page instead of selecting text. On a touch device with `enableDesktopMode` set, the viewer switches to `Pan` mode.
3. Check your CSS. A rule such as `user-select: none` on a parent element blocks selection.
4. Check the document. Scanned pages have no text to select, as described above.

## See also

* [Text search overview](../text-search)
* [Text selection overview](../textselection)
* [Feature modules](../feature-module)
