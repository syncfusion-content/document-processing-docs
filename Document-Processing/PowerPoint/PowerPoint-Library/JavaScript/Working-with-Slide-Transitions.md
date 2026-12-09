---
layout: post
title: Working with Slide Transitions in JavaScript PowerPoint | Syncfusion
description: Learn how to set, modify, and configure slide transition effects, duration, delay, trigger mode, and speed using the Syncfusion JavaScript PowerPoint Library.
platform: document-processing
control: PowerPoint
documentation: ug
keywords: javascript, powerpoint, slide transition, transition effect, transition duration, transition speed
---

# Working with Slide Transitions in JavaScript PowerPoint

A slide transition is the visual effect that plays when a slide appears during a slide show. You can set, modify, and configure slide transitions in a PowerPoint presentation using the Syncfusion<sup>&reg;</sup> JavaScript PowerPoint Library.

N> Refer to the appropriate tabs in the code snippet section: **TypeScript** for TypeScript applications and **JavaScript** for JavaScript applications.

## Prerequisites

Before you begin, make sure the following npm package is installed in your application.

```sh
npm install @syncfusion/ej2-pptx
```

For more information on package setup for each platform, refer to [Getting Started](./Getting-Started).

## Set a Transition Effect to a PowerPoint Slide

The following code example demonstrates how to set a transition effect and its option on a slide.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType, TransitionEffect, TransitionEffectOption } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
let cubeShape = slide.shapes.addShape(AutoShapeType.Cube, { x: 100, y: 100, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = TransitionEffect.Checkerboard;
// Sets the transition effect option.
slide.slideTransition.transitionEffectOption = TransitionEffectOption.Across;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
var cubeShape = slide.shapes.addShape(ej.pptx.AutoShapeType.Cube, { x: 100, y: 100, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = ej.pptx.TransitionEffect.Checkerboard;
// Sets the transition effect option.
slide.slideTransition.transitionEffectOption = ej.pptx.TransitionEffectOption.Across;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% endtabs %}

N> `slideTransition` is always available on a slide, even when the slide has no transition. Setting an effect option that the effect does not support throws an error.

## Modify a Transition Effect Applied to a PowerPoint Slide

The following code example demonstrates how to modify the transition effect applied to a slide in an existing presentation.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, TransitionEffect, TransitionEffectOption } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Modifies the transition effect applied to the slide.
slide.slideTransition.transitionEffect = TransitionEffect.Cover;
// Sets the transition effect option.
slide.slideTransition.transitionEffectOption = TransitionEffectOption.Right;
// Saves the Presentation to the file system.
await pptxDoc.save('Transition.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Modifies the transition effect applied to the slide.
slide.slideTransition.transitionEffect = ej.pptx.TransitionEffect.Cover;
// Sets the transition effect option.
slide.slideTransition.transitionEffectOption = ej.pptx.TransitionEffectOption.Right;
// Saves the Presentation to the file system.
await pptxDoc.save('Transition.pptx');

{% endhighlight %}
{% endtabs %}

## Set the Transition Duration

The following code example demonstrates how to set the duration of the transition effect.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType, TransitionEffect } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
let cubeShape = slide.shapes.addShape(AutoShapeType.Cube, { x: 50, y: 200, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = TransitionEffect.Checkerboard;
// Sets the duration of the transition effect in seconds.
slide.slideTransition.duration = 40;
// Saves the Presentation to the file system.
await pptxDoc.save('Transition.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
var cubeShape = slide.shapes.addShape(ej.pptx.AutoShapeType.Cube, { x: 50, y: 200, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = ej.pptx.TransitionEffect.Checkerboard;
// Sets the duration of the transition effect in seconds.
slide.slideTransition.duration = 40;
// Saves the Presentation to the file system.
await pptxDoc.save('Transition.pptx');

{% endhighlight %}
{% endtabs %}

N> The duration is specified in seconds. A value of `0` removes the authored duration.

## Set the Transition Delay

The following code example demonstrates how to advance to the next slide automatically after a time delay.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType, TransitionEffect } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
let cubeShape = slide.shapes.addShape(AutoShapeType.Cube, { x: 50, y: 200, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = TransitionEffect.Checkerboard;
// Enables the transition time delay.
slide.slideTransition.triggerOnTimeDelay = true;
// Assigns the advance time delay in seconds.
slide.slideTransition.timeDelay = 5;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
var cubeShape = slide.shapes.addShape(ej.pptx.AutoShapeType.Cube, { x: 50, y: 200, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = ej.pptx.TransitionEffect.Checkerboard;
// Enables the transition time delay.
slide.slideTransition.triggerOnTimeDelay = true;
// Assigns the advance time delay in seconds.
slide.slideTransition.timeDelay = 5;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% endtabs %}

N> The `timeDelay` value is saved in the file only while `triggerOnTimeDelay` is `true`.

## Set the Trigger Mode for the Transition

The following code example demonstrates how to advance to the next slide on a mouse click.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType, TransitionEffect } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
let cubeShape = slide.shapes.addShape(AutoShapeType.Cube, { x: 50, y: 200, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = TransitionEffect.Checkerboard;
// Sets the advance on click to true. This enables the next transition after a click.
slide.slideTransition.triggerOnClick = true;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
var cubeShape = slide.shapes.addShape(ej.pptx.AutoShapeType.Cube, { x: 50, y: 200, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = ej.pptx.TransitionEffect.Checkerboard;
// Sets the advance on click to true. This enables the next transition after a click.
slide.slideTransition.triggerOnClick = true;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% endtabs %}

## Set the Speed for Transition Effect

The following code example demonstrates how to set the speed of the transition effect using the `TransitionSpeed` enumeration. The available values are `Slow`, `Medium`, and `Fast`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType, TransitionEffect, TransitionSpeed } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
let cubeShape = slide.shapes.addShape(AutoShapeType.Cube, { x: 50, y: 200, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = TransitionEffect.Checkerboard;
// Sets the transition speed.
slide.slideTransition.speed = TransitionSpeed.Medium;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
var cubeShape = slide.shapes.addShape(ej.pptx.AutoShapeType.Cube, { x: 50, y: 200, width: 300, height: 300 });
// Sets the transition effect type.
slide.slideTransition.transitionEffect = ej.pptx.TransitionEffect.Checkerboard;
// Sets the transition speed.
slide.slideTransition.speed = ej.pptx.TransitionSpeed.Medium;
// Saves the Presentation to the file system.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% endtabs %}

## Supported Transition Effect Types

The following transition effects are available in the `TransitionEffect` enumeration. The direction or variant of an effect is set using the `TransitionEffectOption` enumeration.

* Blinds
* Checkerboard
* Circle
* Comb
* Cover
* Cut
* Diamond
* Dissolve
* FadeAway
* Newsflash
* Plus
* Push
* Random
* RandomBars
* Split
* Strips
* Wedge
* Wheel
* Wipe
* Zoom
* Vortex
* Switch
* Flip
* Ripple
* Honeycomb
* Cube
* Box
* Rotate
* Orbit
* Doors
* Window
* FerrisWheel
* Gallery
* Conveyor
* Pan
* GlitterDiamond
* GlitterHexagon
* Warp
* FlyThrough
* Flashbulb
* Shred
* Reveal
* FallOver
* Drape
* Curtains
* Wind
* Prestige
* Fracture
* Crush
* PeelOff
* PageCurlSingle
* PageCurlDouble
* Origami
* Airplane
* Morph
* Uncover

## Online Demo

* Explore how to set slide transitions in a PowerPoint presentation with the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library).

## Related API References

* `Slide.slideTransition`
* `SlideTransition.transitionEffect`
* `SlideTransition.transitionEffectOption`
* `SlideTransition.duration`
* `SlideTransition.timeDelay`
* `SlideTransition.triggerOnTimeDelay`
* `SlideTransition.triggerOnClick`
* `SlideTransition.speed`
* `TransitionEffect`, `TransitionEffectOption`, `TransitionSpeed`

## See Also

* [Working with Slides](./Working-with-Slide)
* [Working with Shapes](./Working-with-shapes)
