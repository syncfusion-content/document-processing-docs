---
layout: post
title: Mobile Zoom and Scroll Issues in ASP.NET Core PDF Viewer | Syncfusion
description: Fix touch, scroll and zoom problems of the ASP.NET Core PDF Viewer on phones and tablets, including pinch zoom, pan mode and page layout.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Touch, Scroll and Zoom Problems on Mobile in ASP.NET Core PDF Viewer

Use this page when the viewer does not scroll, zoom or respond to touch on a phone or tablet.

## Check the viewer settings

1. Check `enablePinchZoom`. Its default is `true`. When it is `false`, pinch gestures do not change the zoom level.
2. Check `minZoom` and `maxZoom`. The defaults are `10` and `400`. A narrow range can make pinch zoom look stuck. See [Restrict zoom on mobile](../how-to/restricting-zoom-in-mobile-mode).
3. Check `interactionMode`. The values are `TextSelection` and `Pan`. In `Pan` mode, a drag moves the page. In `TextSelection` mode, a drag selects text, which can feel like a scroll problem on a touch screen.
4. Check `enableDesktopMode`. When it is `true`, a mobile device shows the desktop toolbar, and the viewer switches the interaction mode to `Pan`. Set it to `false` to use the mobile toolbar. See [Mobile toolbar](../mobile-toolbar).
5. Check `zoomMode`. `FitToWidth` and `FitToPage` fit the page to the viewer, which is useful on narrow screens. See [Fit modes](../magnification).

## Check your page layout

The viewer needs a container with a size, and page-level styles can break touch input.

1. Give the viewer a height, for example `height: 100%` inside a parent that has a height. A container with no height shows nothing to scroll.
2. Do not put the viewer inside another element that scrolls. Two nested scroll areas compete for the same touch gesture.
3. Check the viewport meta tag. Pages that set `user-scalable=no` or `maximum-scale=1` stop the browser from zooming, and some browsers then ignore pinch gestures.
4. Check CSS on the container and its parents. `touch-action: none` and `overflow: hidden` block scrolling and gestures.
5. Update the layout when the container changes size. Call [`updateViewerContainer()`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#updateviewercontainer) after a resize or an orientation change that the viewer does not detect.

{% tabs %}
{% highlight cshtml tabtitle="Standalone" %}
<div style="width:100%;height:100vh">
    <ejs-pdfviewer id="container"
                   style="height:100%"
                   resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
                   documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
                   enablePinchZoom="true"
                   enableDesktopMode="false"
                   minZoom="25"
                   maxZoom="300">
        </ejs-pdfviewer>
</div>

<script>
    window.onload = function () {
        var viewer = document.getElementById('container').ej2_instances[0];
        viewer.interactionMode = 'Pan';
        viewer.zoomMode = 'FitToWidth';
    };
</script>
{% endhighlight %}
{% endtabs %}

## Scrolling is slow on a large document

Large pages use a lot of memory on a phone. Limit `maxZoom`, and lower `initialRenderPages`. See [Resolve slow loading, freezing and high memory use](./large-pdf-performance-issues).

## Annotation tools are hard to use on touch

See [Annotations in mobile view](../annotation/annotations-in-mobile-view) for the touch gestures and the mobile annotation toolbar.

## See also

* [Mobile toolbar](../mobile-toolbar)
* [Annotations in mobile view](../annotation/annotations-in-mobile-view)
* [Zoom](../magnification)
* [Interaction mode](../interaction-mode)
