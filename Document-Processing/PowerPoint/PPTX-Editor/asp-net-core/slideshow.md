---
layout: post
title: Slide Show in ASP.NET Core PPTX Editor | Syncfusion
description: Slide Show in ASP.NET Core PPTX Editor starts a presentation from the beginning, from the current slide, or in Presenter View.
control: SlideShow
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Slide Show in ASP.NET Core PPTX Editor

The Slide Show tab allows you to present the loaded presentation in full-screen mode. It includes the following options:

**From Beginning** - Starts the slide show from the first slide.
**From Current Slide** - Starts the slide show from the currently selected slide.
**Presenter View** - Opens Presenter View with speaker notes and presentation controls.

These options are also available from the Present dropdown.

Slide Show functionality is available only when the `SlideShow` module is injected and [enableSlideShow](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableSlideShow) is set to `true`. The default value of [enableSlideShow](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableSlideShow) is `true`. If the module is not injected or [enableSlideShow](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableSlideShow) is set to `false`, Slide Show commands are unavailable. These commands also have no effect when no presentation is loaded.

N> Slides are rendered using HTML, CSS, and SVG. PowerPoint slide transitions and animations are currently not supported during Slide Show playback.

## From Beginning

**From Beginning** starts the presentation at the first slide.

![SlideShow View](../images/SlideShowView.png)

The following example injects the `SlideShow` module and starts the presentation from the first slide after the presentation is created.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}

<ejs-pptxeditor id="pptxeditor"
                height="590px"
                enableSlideShow="true"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
</ejs-pptxeditor>

<script>

    ej.pptxeditor.PptxEditor.Inject(
        ej.pptxeditor.SlideShow
    );

    window.onload = function () {

        var pptxeditor =
            document.getElementById('pptxeditor').ej2_instances[0];

        console.log(pptxeditor);

        pptxeditor.startSlideShowFromBeginning();

    };

</script>

{% endhighlight %}
{% highlight c# tabtitle="HomeController.cs" %}

public IActionResult Index()
{
    return View();
}

{% endhighlight %}
{% endtabs %}

## From Current Slide

**From Current Slide** starts the presentation at the slide that is currently selected in the editor.

The following example injects the `SlideShow` module and starts the presentation from the current slide after the presentation is created.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
<ejs-pptxeditor id="pptxeditor"
                height="590px"
                enableSlideShow="true"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
</ejs-pptxeditor>

<script>

    ej.pptxeditor.PptxEditor.Inject(
        ej.pptxeditor.SlideShow
    );

    window.onload = function () {

        var pptxeditor =
            document.getElementById('pptxeditor').ej2_instances[0];

        console.log(pptxeditor);

        pptxeditor.startSlideShowFromCurrent();

    };

</script>

{% endhighlight %}
{% highlight c# tabtitle="HomeController.cs" %}

public IActionResult Index()
{
    return View();
}

{% endhighlight %}
{% endtabs %}

## Presenter View

**Presenter View** opens the presenter panel for the currently running presentation. If a slide show is not already running, the PPTX Editor automatically starts the presentation from the current slide and then opens Presenter View.

Presenter View provides the following information and controls:

* Current slide preview
* Next slide preview
* Speaker notes (when available)
* Presentation timer
* Slide counter
* Previous slide navigation
* Next slide navigation
* Jump-to-slide navigation

![Slide Presenter View](../images/SlidePresenterView.png)

The following example injects the `SlideShow` module and starts the presentation in Presenter View from the first slide after the presentation is created.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}

<ejs-pptxeditor id="pptxeditor"
                height="590px"
                enableSlideShow="true"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
</ejs-pptxeditor>

<script>

    ej.pptxeditor.PptxEditor.Inject(
        ej.pptxeditor.SlideShow
    );

    window.onload = function () {

        var pptxeditor =
            document.getElementById('pptxeditor').ej2_instances[0];

        console.log(pptxeditor);

        pptxeditor.startPresenterView();

    };

</script>

{% endhighlight %}
{% highlight c# tabtitle="HomeController.cs" %}

public IActionResult Index()
{
    return View();
}

{% endhighlight %}
{% endtabs %}


## Present Dropdown

The **Present** dropdown in the Slide Show toolbar provides the same three options: **From Beginning**, **From Current Slide**, and **Presenter View**.

![Presenter Dropdown](../images/PresenterDropdown.png)

## Enable or Disable Slide Show

The following example demonstrates how to disable the slide show. [enableSlideShow](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableSlideShow) controls whether Slide Show is available. The default value is `true`, so Slide Show works when the `SlideShow` module is injected. Set [enableSlideShow](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableSlideShow) to `false` to disable it. Slide Show actions then have no effect.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}

<ejs-pptxeditor id="pptxeditor"
                height="590px"
                enableSlideShow="false"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
</ejs-pptxeditor>

{% endhighlight %}
{% highlight c# tabtitle="HomeController.cs" %}

public IActionResult Index()
{
    return View();
}

{% endhighlight %}
{% endtabs %}
