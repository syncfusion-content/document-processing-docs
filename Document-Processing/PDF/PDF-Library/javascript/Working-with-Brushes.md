---
title: Brushes in JavaScript PDF Library | Syncfusion
description: Fill PDF content with solid, gradient, tiling, and hatch brushes using the Syncfusion JavaScript PDF Library.
platform: document-processing
control: PDF
documentation: UG
---
# Brushes in JavaScript PDF Library

A brush defines the fill used when drawing content on a PDF page. Use `PdfBrush` to create a solid color, linear gradient, radial gradient, tiling pattern, or hatch pattern. Pass the brush to a `PdfGraphics` drawing method such as `drawRectangle`, `drawEllipse`, `drawPolygon`, `drawPie`, `drawPath`, or `drawString`. You can also use a pen with a brush to draw an outline and fill together.

The following examples use JavaScript module imports from `@syncfusion/ej2-pdf`. They require a version of the library that includes these brush options.

## Solid brush

A solid brush fills content with one RGB color. Pass a color to `PdfBrush`, or pass an options object with `type: PdfBrushType.solid` and `color`. Calling `new PdfBrush()` creates a black brush.

This example fills a rectangle with blue.

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
import { PdfDocument, PdfBrush } from '@syncfusion/ej2-pdf';

const document = new PdfDocument();
const page = document.addPage();
const brush = new PdfBrush({ r: 0, g: 84, b: 166 });
page.graphics.drawRectangle({ x: 20, y: 20, width: 200, height: 100 }, brush);
document.save('SolidBrush.pdf');
document.destroy();
{% endhighlight %}
{% endtabs %}

## Linear gradient brush

A linear gradient blends colors along a straight line. Set `type` to `PdfBrushType.linearGradient` and supply either `startPoint` and `endPoint`, or `bounds` and a `PdfLinearGradientMode`. The modes are `horizontal`, `vertical`, `forwardDiagonal`, and `backwardDiagonal`.

This example blends red into blue from left to right across the rectangle.

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
import { PdfDocument, PdfBrush, PdfBrushType, PdfLinearGradientMode } from '@syncfusion/ej2-pdf';

const document = new PdfDocument();
const page = document.addPage();
const bounds = { x: 20, y: 20, width: 200, height: 100 };
const brush = new PdfBrush({
  type: PdfBrushType.linearGradient,
  bounds: bounds,
  mode: PdfLinearGradientMode.horizontal,
  startColor: { r: 255, g: 0, b: 0 },
  endColor: { r: 0, g: 0, b: 255 }
});
page.graphics.drawRectangle(bounds, brush);
document.save('LinearGradientBrush.pdf');
document.destroy();
{% endhighlight %}
{% endtabs %}

## Multi-color linear gradient brush

Use `colorStops` to blend more than two colors. Each stop has a `position` from 0 to 1 and an RGB `color`. Specify at least two stops in nondecreasing position order. Use distinct positions to avoid the small adjustments applied to duplicate positions. Do not combine `colorStops` with `startColor`, `endColor`, or `blendFactors`.

This example places yellow halfway between red and blue.

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
import { PdfDocument, PdfBrush, PdfBrushType } from '@syncfusion/ej2-pdf';

const document = new PdfDocument();
const page = document.addPage();
const brush = new PdfBrush({
  type: PdfBrushType.linearGradient,
  startPoint: { x: 20, y: 20 },
  endPoint: { x: 220, y: 20 },
  colorStops: [
    { position: 0, color: { r: 255, g: 0, b: 0 } },
    { position: 0.5, color: { r: 255, g: 255, b: 0 } },
    { position: 1, color: { r: 0, g: 0, b: 255 } }
  ]
});
page.graphics.drawRectangle({ x: 20, y: 20, width: 200, height: 100 }, brush);
document.save('MultiColorGradientBrush.pdf');
document.destroy();
{% endhighlight %}
{% endtabs %}

## Radial gradient brush

A radial gradient blends colors between circles. Set `type` to `PdfBrushType.radialGradient`, and provide the outer `center` and `radius`. The optional `focus` and `focusRadius` define the inner circle; they default to the center and zero. Like a linear gradient, a radial gradient accepts either a start and end color or `colorStops`.

This example blends white at the center into blue at the outer circle.

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
import { PdfDocument, PdfBrush, PdfBrushType } from '@syncfusion/ej2-pdf';

const document = new PdfDocument();
const page = document.addPage();
const brush = new PdfBrush({
  type: PdfBrushType.radialGradient,
  center: { x: 120, y: 120 },
  radius: 100,
  startColor: { r: 255, g: 255, b: 255 },
  endColor: { r: 0, g: 84, b: 166 }
});
page.graphics.drawRectangle({ x: 20, y: 20, width: 200, height: 200 }, brush);
document.save('RadialGradientBrush.pdf');
document.destroy();
{% endhighlight %}
{% endtabs %}

### Gradient options

Linear and radial gradients also support these options:

- `blendFactors`: With `startColor` and `endColor`, specify an array of `{ position, factor }` entries to control the blend. Positions must be nondecreasing, and both values must be between 0 and 1. A factor of 0 selects the start color and 1 selects the end color.
- `extend`: Set a `PdfGradientExtend` value (`none`, `start`, `end`, or `both`) to control whether the gradient extends beyond its endpoints. The default is `both`.
- `antiAlias`: Set to `true` to request anti-aliasing for the PDF shading. The default is `false`.
- `backColor`: Supply an RGB background color for the shading. If omitted, the shading has no background color entry.

Gradient colors use RGB components; per-stop alpha is not supported. When the first or last stop does not reach 0 or 1, the nearest stop color extends to that endpoint.

## Tiling brush

A tiling brush repeats a `PdfTemplate` across the filled area. Set `type` to `PdfBrushType.tiling` and supply a template with positive width and height. The optional `spacing` adds horizontal and vertical space between tiles, and `offset` shifts the pattern. Both default to zero.

This example repeats a small blue square, leaving space between tiles.

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
import { PdfDocument, PdfTemplate, PdfBrush, PdfBrushType } from '@syncfusion/ej2-pdf';

const document = new PdfDocument();
const page = document.addPage();
const tile = new PdfTemplate({ width: 20, height: 20 });
tile.graphics.drawRectangle(
  { x: 0, y: 0, width: 10, height: 10 },
  new PdfBrush({ r: 0, g: 84, b: 166 })
);
const brush = new PdfBrush({
  type: PdfBrushType.tiling,
  template: tile,
  spacing: { width: 5, height: 5 },
  offset: { x: 0, y: 0 }
});
page.graphics.drawRectangle({ x: 20, y: 20, width: 200, height: 100 }, brush);
document.save('TilingBrush.pdf');
document.destroy();
{% endhighlight %}
{% endtabs %}

## Hatch brush

A hatch brush fills an area with a repeated pattern in foreground and background colors. Set `type` to `PdfBrushType.hatch` and choose a `PdfHatchStyle`. The optional `foreColor` and `backColor` default to black and white. Hatch patterns use fixed-size tiles; the brush does not expose a hatch scale option.

This example draws a blue cross pattern on a white background.

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
import { PdfDocument, PdfBrush, PdfBrushType, PdfHatchStyle } from '@syncfusion/ej2-pdf';

const document = new PdfDocument();
const page = document.addPage();
const brush = new PdfBrush({
  type: PdfBrushType.hatch,
  hatchStyle: PdfHatchStyle.cross,
  foreColor: { r: 0, g: 84, b: 166 },
  backColor: { r: 255, g: 255, b: 255 }
});
page.graphics.drawRectangle({ x: 20, y: 20, width: 200, height: 100 }, brush);
document.save('HatchBrush.pdf');
document.destroy();
{% endhighlight %}
{% endtabs %}
