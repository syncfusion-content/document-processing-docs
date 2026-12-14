---
layout: post
title: Images in ASP.NET Core PPTX Editor | Syncfusion
description: Learn how to insert, resize, move and delete pictures on slides in the ASP.NET Core PPTX Editor, and insert local image files with insertPictureFile().
platform: document-processing
control: Images
documentation: ug
domainurl: ##DomainURL##
---

# Images in ASP.NET Core PPTX Editor

Pictures can be inserted, resized, moved, and deleted directly in the ASP.NET Core PPTX Editor. Select a picture by clicking it. The editor displays selection handles around the picture, which can be used to resize it, while dragging the picture allows it to be repositioned on the slide.

## Inserting an image

You can insert an image from your local device onto the current slide. When inserted, the image is automatically centered on the slide and scaled to fit within the available slide area. The file picker accepts PNG, JPG, JPEG, SVG, BMP and GIF files.

## Image Restrictions

	• Inserting images directly from a URL is not supported in the current release.

N>  Image editing features are available only when the `Editor` module is injected and `enableEditor` is set to `true`.
