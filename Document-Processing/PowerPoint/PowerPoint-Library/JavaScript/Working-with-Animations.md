---
layout: post
title: Working with Animations in JavaScript PowerPoint | Syncfusion
description: Learn how to add, modify, reorder, and remove animation effects on shapes and text in a presentation using the Syncfusion JavaScript PowerPoint Library.
platform: document-processing
control: PowerPoint
documentation: ug
keywords: javascript, powerpoint, animation, animation effect, interactive animation, exit effect, effect timing
---

# Working with Animations in JavaScript PowerPoint

Animation is the visual effect applied to a shape or text on a slide during a slide show. You can add, modify, reorder, and remove animation effects in a PowerPoint presentation using the Syncfusion<sup>&reg;</sup> JavaScript PowerPoint Library.

N> Refer to the appropriate tabs in the code snippet section: **TypeScript** for TypeScript applications and **JavaScript** for JavaScript applications.

## Prerequisites

Before you begin, make sure the following npm package is installed in your application.

```sh
npm install @syncfusion/ej2-pptx
```

For more information on package setup for each platform, refer to [Getting Started](./Getting-Started).

## Adding Animation Effect to Shapes

The following code example demonstrates how to add an animation effect to a shape.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType, EffectType, EffectSubtype, EffectTriggerType } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
let cubeShape = slide.shapes.addShape(AutoShapeType.Cube, { x: 100, y: 100, width: 300, height: 300 });
// Accesses the animation sequence to create effects.
let sequence = slide.timeline.mainSequence;
// Adds the bounce effect to the shape.
let bounceEffect = sequence.addEffect(cubeShape, EffectType.Bounce, EffectSubtype.None, EffectTriggerType.OnClick);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
var cubeShape = slide.shapes.addShape(ej.pptx.AutoShapeType.Cube, { x: 100, y: 100, width: 300, height: 300 });
// Accesses the animation sequence to create effects.
var sequence = slide.timeline.mainSequence;
// Adds the bounce effect to the shape.
var bounceEffect = sequence.addEffect(cubeShape, ej.pptx.EffectType.Bounce, ej.pptx.EffectSubtype.None, ej.pptx.EffectTriggerType.OnClick);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

N> `timeline` is always available on a slide, even when the slide has no animation. Adding an effect with a subtype that the effect does not support throws an error that lists the supported subtypes.

## Adding Interactive Animation

The following code example demonstrates how to add an interactive animation that plays when a button shape is clicked.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType, EffectType, EffectSubtype, EffectTriggerType } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
let cubeShape = slide.shapes.addShape(AutoShapeType.Cube, { x: 200, y: 100, width: 300, height: 300 });
// Adds a shape to act as a button.
let buttonShape = slide.shapes.addShape(AutoShapeType.Oval, { x: 130, y: 75, width: 50, height: 50 });
// Creates the interactive sequence to trigger the animation effects with the button click.
let interactiveSequence = slide.timeline.interactiveSequences.add(buttonShape);
// Adds the fly effect with the top subtype to animate the shape flying in from the top.
let flyEffect = interactiveSequence.addEffect(cubeShape, EffectType.Fly, EffectSubtype.Top, EffectTriggerType.OnClick);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
var cubeShape = slide.shapes.addShape(ej.pptx.AutoShapeType.Cube, { x: 200, y: 100, width: 300, height: 300 });
// Adds a shape to act as a button.
var buttonShape = slide.shapes.addShape(ej.pptx.AutoShapeType.Oval, { x: 130, y: 75, width: 50, height: 50 });
// Creates the interactive sequence to trigger the animation effects with the button click.
var interactiveSequence = slide.timeline.interactiveSequences.add(buttonShape);
// Adds the fly effect with the top subtype to animate the shape flying in from the top.
var flyEffect = interactiveSequence.addEffect(cubeShape, ej.pptx.EffectType.Fly, ej.pptx.EffectSubtype.Top, ej.pptx.EffectTriggerType.OnClick);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## Adding Animation to Text

The following code example demonstrates how to animate the text of a shape paragraph by paragraph in an existing presentation.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, EffectType, EffectSubtype, EffectTriggerType, BuildType } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Retrieves the first shape.
let shape = slide.shapes[0];
// Accesses the animation sequence to create effects.
let sequence = slide.timeline.mainSequence;
// Adds the swivel effect with the vertical subtype. The build type represents the paragraph level to animate.
let swivelEffect = sequence.addEffect(shape, EffectType.Swivel, EffectSubtype.Vertical, EffectTriggerType.OnClick, BuildType.ByLevelParagraphs1);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Retrieves the first shape.
var shape = slide.shapes[0];
// Accesses the animation sequence to create effects.
var sequence = slide.timeline.mainSequence;
// Adds the swivel effect with the vertical subtype. The build type represents the paragraph level to animate.
var swivelEffect = sequence.addEffect(shape, ej.pptx.EffectType.Swivel, ej.pptx.EffectSubtype.Vertical, ej.pptx.EffectTriggerType.OnClick, ej.pptx.BuildType.ByLevelParagraphs1);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

N> A paragraph build type adds one effect for each paragraph of the chosen level or higher and returns the first effect. It throws an error when the shape has no text.

## Adding Exit Animation Effect

The following code example demonstrates how to change the class of an effect from entrance to exit.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType, EffectType, EffectSubtype, EffectTriggerType, EffectPresetClassType } from '@syncfusion/ej2-pptx';

// Creates a PowerPoint Presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide to the Presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
let cubeShape = slide.shapes.addShape(AutoShapeType.Cube, { x: 100, y: 100, width: 300, height: 300 });
// Accesses the animation sequence to create effects.
let sequence = slide.timeline.mainSequence;
// Adds the random bars effect to the shape.
let effect = sequence.addEffect(cubeShape, EffectType.RandomBars, EffectSubtype.None, EffectTriggerType.OnClick);
// Changes the preset class type of the effect from the default entrance to exit.
effect.presetClassType = EffectPresetClassType.Exit;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// Creates a PowerPoint Presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide to the Presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
var cubeShape = slide.shapes.addShape(ej.pptx.AutoShapeType.Cube, { x: 100, y: 100, width: 300, height: 300 });
// Accesses the animation sequence to create effects.
var sequence = slide.timeline.mainSequence;
// Adds the random bars effect to the shape.
var effect = sequence.addEffect(cubeShape, ej.pptx.EffectType.RandomBars, ej.pptx.EffectSubtype.None, ej.pptx.EffectTriggerType.OnClick);
// Changes the preset class type of the effect from the default entrance to exit.
effect.presetClassType = ej.pptx.EffectPresetClassType.Exit;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

N> `Exit` is accepted only for entrance effects that have an exit form. For other effects, setting `presetClassType` to a different class throws an error.

## Edit Existing Animation Effect

The following code example demonstrates how to change the type of an existing animation effect.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, EffectType } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Retrieves the first shape.
let shape = slide.shapes[0];
// Accesses the animation main sequence to modify the effects.
let sequence = slide.timeline.mainSequence;
// Gets the animation effects of the shape.
let animationEffects = sequence.getEffectsByShape(shape);
// Retrieves the first animation effect.
let animationEffect = animationEffects[0];
// Changes the animation effect type to GrowAndTurn.
animationEffect.type = EffectType.GrowAndTurn;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Retrieves the first shape.
var shape = slide.shapes[0];
// Accesses the animation main sequence to modify the effects.
var sequence = slide.timeline.mainSequence;
// Gets the animation effects of the shape.
var animationEffects = sequence.getEffectsByShape(shape);
// Retrieves the first animation effect.
var animationEffect = animationEffects[0];
// Changes the animation effect type to GrowAndTurn.
animationEffect.type = ej.pptx.EffectType.GrowAndTurn;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## Modifying Animation Effect Subtype

The following code example demonstrates how to change the subtype of an existing wheel effect from 2 spokes to 4 spokes.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation, EffectSubtype } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Accesses the animation main sequence to modify the effects.
let sequence = slide.timeline.mainSequence;
// Gets the required animation effect from the slide.
let wheelEffect = sequence.at(0);
// Changes the wheel effect subtype from 2 spokes to 4 spokes.
wheelEffect.subtype = EffectSubtype.Wheel4;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Accesses the animation main sequence to modify the effects.
var sequence = slide.timeline.mainSequence;
// Gets the required animation effect from the slide.
var wheelEffect = sequence.at(0);
// Changes the wheel effect subtype from 2 spokes to 4 spokes.
wheelEffect.subtype = ej.pptx.EffectSubtype.Wheel4;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## Modifying Timing of Animation Effect

The following code example demonstrates how to change the duration of an existing animation effect.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Accesses the animation main sequence to modify the effects.
let sequence = slide.timeline.mainSequence;
// Gets the required animation effect from the slide.
let timingEffect = sequence.at(0);
// Increases the duration of the animation effect. The value is in seconds.
timingEffect.behaviors.at(0).timing.duration = 5;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Accesses the animation main sequence to modify the effects.
var sequence = slide.timeline.mainSequence;
// Gets the required animation effect from the slide.
var timingEffect = sequence.at(0);
// Increases the duration of the animation effect. The value is in seconds.
timingEffect.behaviors.at(0).timing.duration = 5;
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## Reordering the Animation Effects

The following code example demonstrates how to move the second animation effect of a shape to the first position.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Retrieves the first shape.
let shape = slide.shapes[0];
// Accesses the animation sequence.
let sequence = slide.timeline.mainSequence;
// Gets the animation effects of the shape.
let shapeAnimationEffects = sequence.getEffectsByShape(shape);
// Gets the second animation effect of the shape.
let effect = shapeAnimationEffects[1];
// Removes the animation effect from the sequence.
sequence.remove(effect);
// Inserts the removed animation effect as the first.
sequence.insert(0, effect);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Retrieves the first shape.
var shape = slide.shapes[0];
// Accesses the animation sequence.
var sequence = slide.timeline.mainSequence;
// Gets the animation effects of the shape.
var shapeAnimationEffects = sequence.getEffectsByShape(shape);
// Gets the second animation effect of the shape.
var effect = shapeAnimationEffects[1];
// Removes the animation effect from the sequence.
sequence.remove(effect);
// Inserts the removed animation effect as the first.
sequence.insert(0, effect);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## Removing Animation Effect

The following code example demonstrates how to remove all animation effects of a shape.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
let pptxDoc = await Presentation.open(data);
// Retrieves the first slide from the Presentation.
let slide = pptxDoc.slides[0];
// Retrieves the first shape.
let shape = slide.shapes[0];
// Accesses the animation sequence.
let sequence = slide.timeline.mainSequence;
// Gets the animation effects of the shape.
let animationEffects = sequence.getEffectsByShape(shape);
// Removes the animation effects from the main sequence.
for (let effect of animationEffects) {
    sequence.remove(effect);
}
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}

// data is a Uint8Array or Base64 string of an existing .pptx file.
// Opens an existing PowerPoint Presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Retrieves the first slide from the Presentation.
var slide = pptxDoc.slides[0];
// Retrieves the first shape.
var shape = slide.shapes[0];
// Accesses the animation sequence.
var sequence = slide.timeline.mainSequence;
// Gets the animation effects of the shape.
var animationEffects = sequence.getEffectsByShape(shape);
// Removes the animation effects from the main sequence.
for (var effect of animationEffects) {
    sequence.remove(effect);
}
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% endtabs %}

## Supported Animation Effect Types

The `EffectType` enumeration lists the animation effects that you can add to a shape. All members are supported except `EffectType.Custom`, which is only returned for an effect that the library does not recognize and cannot be added.

### Entrance effects

* Appear
* CurveUpDown
* Ascend
* Blinds
* Boomerang
* Bounce
* Box
* CenterRevolve
* Checkerboard
* Circle
* ColorTypewriter
* Compress
* Crawl
* Credits
* Descend
* Diamond
* Dissolve
* EaseInOut
* Expand
* Fade
* FadedSwivel
* FadedZoom
* FlashOnce
* Flip
* Float
* Fly
* Fold
* Glide
* GrowAndTurn
* LightSpeed
* Peek
* Pinwheel
* Plus
* RandomBars
* RandomEffects
* RiseUp
* Sling
* Spinner
* Spiral
* Split
* Stretch
* Strips
* Swish
* Swivel
* Thread
* Unfold
* Wedge
* Wheel
* Whip
* Wipe
* Magnify
* Zoom

### Emphasis effects

* Blast
* Blink
* BoldFlash
* BoldReveal
* BrushOnColor
* BrushOnUnderline
* ChangeFillColor
* ChangeFont
* ChangeFontColor
* ChangeFontSize
* ChangeFontStyle
* ChangeLineColor
* ColorBlend
* ColorWave
* ComplementaryColor
* ComplementaryColor2
* ContrastingColor
* Darken
* Desaturate
* FlashBulb
* Flicker
* GrowShrink
* GrowWithColor
* Lighten
* Shimmer
* Spin
* StyleEmphasis
* Teeter
* Transparency
* VerticalGrow
* Wave

### Motion path effects

* Path4PointStar
* Path5PointStar
* Path6PointStar
* Path8PointStar
* PathArcDown
* PathArcLeft
* PathArcRight
* PathArcUp
* PathBean
* PathBounceLeft
* PathBounceRight
* PathBuzzsaw
* PathCircle
* PathCrescentMoon
* PathCurvedSquare
* PathCurvedX
* PathCurvyLeft
* PathCurvyRight
* PathCurvyStar
* PathDecayingWave
* PathDiagonalDownRight
* PathDiagonalUpRight
* PathDiamond
* PathDown
* PathEqualTriangle
* PathFigure8Four
* PathFootball
* PathFunnel
* PathHeart
* PathHeartbeat
* PathHexagon
* PathHorizontalFigure8
* PathInvertedSquare
* PathInvertedTriangle
* PathLeft
* PathLoopdeLoop
* PathNeutron
* PathOctagon
* PathParallelogram
* PathPeanut
* PathPentagon
* PathPlus
* PathPointyStar
* PathRight
* PathRightTriangle
* PathSCurve1
* PathSCurve2
* PathSineWave
* PathSpiralLeft
* PathSpiralRight
* PathSpring
* PathSquare
* PathStairsDown
* PathSwoosh
* PathTeardrop
* PathTrapezoid
* PathTurnDown
* PathTurnRight
* PathTurnUp
* PathTurnUpRight
* PathUp
* PathUser
* PathVerticalFigure8
* PathWave
* PathZigzag

## Online Demo

* Explore how to add animation effects to a PowerPoint presentation with the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library).

## Related API References

* `Slide.timeline`
* `AnimationTimeline.mainSequence`, `AnimationTimeline.interactiveSequences`
* `Sequences.add`
* `Sequence.addEffect`, `Sequence.at`, `Sequence.getEffectsByShape`, `Sequence.insert`, `Sequence.remove`
* `Effect.type`, `Effect.subtype`, `Effect.presetClassType`, `Effect.behaviors`
* `Behavior.timing`, `Timing.duration`
* `EffectType`, `EffectSubtype`, `EffectTriggerType`, `EffectPresetClassType`, `BuildType`

## See Also

* [Working with Slide Transitions](./Working-with-Slide-Transitions)
* [Working with Shapes](./Working-with-shapes)
