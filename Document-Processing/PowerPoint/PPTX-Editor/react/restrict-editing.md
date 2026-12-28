---
layout: post
title: Restrict Editing in React PPTX Editor | Syncfusion
description: Learn how to open a presentation in read-only mode in the React PPTX Editor so that viewers can review slides without changing their content.
platform: document-processing
control: Restrict Editing
documentation: ug
domainurl: ##DomainURL##
---

# Restrict Editing in React PPTX Editor

The Restrict Editing feature lets you control how users can change a presentation in the React PPTX Editor. You can open a presentation as read-only so that viewers can review slides without changing their content.

## Read-only mode

Read-only mode prevents users from modifying presentation content. Users can view slides, including text, shapes, tables, and images, without making changes.

You can enable read-only mode in two ways:

1. **Without injecting the Editor module:** Do not inject the `Editor` module to open the presentation in read-only mode.
2. **Using the enableEditor property:** Inject the `Editor` module and set the `enableEditor` property to `false` to disable editing.

### Read-only mode without injecting the Editor module

You can open a presentation in read-only mode by excluding the `Editor` module from the injected services.

The following code example demonstrates how to open a presentation in read-only mode without injecting the `Editor` module.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import * as React from 'react';
import {
  PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow
} from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow);

function App() {
  return (
    <div className='control-section'>
      <PptxEditorComponent id='container' documentPath='https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx' />
    </div>
  );
}

export default App;
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
{% endhighlight %}
{% endtabs %}

### Read-only mode using the enableEditor property

You can also enable read-only mode by injecting the `Editor` module and setting the `enableEditor` property to `false`. This allows users to view the presentation without modifying its content.

The following code example demonstrates how to enable read-only mode using the `enableEditor` property.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import * as React from 'react';
import {
  PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor
} from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor);

function App() {
  return (
    <div className='control-section'>
      <PptxEditorComponent id='container' documentPath='https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx' enableEditor={false} />
    </div>
  );
}

export default App;
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
{% endhighlight %}
{% endtabs %}
