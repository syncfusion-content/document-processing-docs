---
layout: post
title: Override Keyboard Shortcuts in React PPTX Editor | Syncfusion
description: Override default keyboard shortcuts in Syncfusion React PPTX Editor to customize user interactions and implement application-specific commands.
platform: document-processing
control: Override Keyboard Shortcuts
documentation: ug
---

# How to Override Keyboard Shortcuts in React PPTX Editor

[React PPTX Editor](https://www.syncfusion.com/pptx-editor-sdk/react-pptx-editor) triggers the `keyDown` event every time a key is pressed and provides an instance of `PptxEditorKeyDownEventArgs`. You can use the `isHandled` property to override the keyboard shortcut behavior.

## Prevent the default keyboard shortcut

The following code shows how to prevent the `Ctrl + C` keyboard shortcut for copying selected content in the PPTX Editor.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PptxEditorComponent, Inject, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow } from '@syncfusion/ej2-react-pptxeditor';

function onKeyDown(args) {
    var keyCode = args.event.which || args.event.keyCode;
    var isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
    // 67 is the character code for 'C'
    if (isCtrlKey && keyCode === 67) {
        // Prevent built-in editor copy action
        args.isHandled = true;
        args.event.preventDefault();
    }
}

function App() {
    return (
        <PptxEditorComponent id="pptxEditor" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" keyDown={onKeyDown}>
            <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]} />
        </PptxEditorComponent>
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById('root'));
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PptxEditorComponent, Inject, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, type PptxEditorKeyDownEventArgs } from '@syncfusion/ej2-react-pptxeditor';

function App() {
    function onKeyDown(args: PptxEditorKeyDownEventArgs): void {
        let keyCode: number = args.event.which || args.event.keyCode;
        let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
        // 67 is the character code for 'C'
        if (isCtrlKey && keyCode === 67) {
            // Prevent built-in editor copy action
            args.isHandled = true;
            args.event.preventDefault();
        }
    }
    return (
        <PptxEditorComponent id="pptxEditor" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" keyDown={onKeyDown}>
            <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]} />
        </PptxEditorComponent>
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById('root'));
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Syncfusion React PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="author" content="Syncfusion" />
    <link href="index.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.38/system.js"></script>
    <script src="systemjs.config.js"></script>
</head>

<body>
    <div id='root'>
        <div id='loader'>Loading....</div>
    </div>
</body>

</html>
{% endhighlight %}
{% endtabs %}

## Override or define the keyboard shortcut

You can override or define a new keyboard shortcut behavior instead of preventing the keyboard shortcut.

For example, the `F5` keyboard shortcut starts the slide show from the beginning by default, and there is no behavior for `Ctrl + Enter`. The following code demonstrates how to override the `F5` shortcut to start the slide show from the current slide and define `Ctrl + Enter` to start the slide show from the beginning.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PptxEditorComponent, Inject, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow } from '@syncfusion/ej2-react-pptxeditor';

function App() {
    var pptxEditor;
    function onKeyDown(args) {
        var keyCode = args.event.which || args.event.keyCode;
        var isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
        var isEnterKey = keyCode === 13;
        // 116 is the character code for 'F5'
        if (!isCtrlKey && keyCode === 116) {
            // Override default F5 action and start the slide show from the current slide
            args.isHandled = true;
            args.event.preventDefault();
            pptxEditor.startSlideShowFromCurrent();
        } else if (isCtrlKey && isEnterKey) {
            // Define a new Ctrl + Enter shortcut to start the slide show from the beginning
            args.isHandled = true;
            pptxEditor.startSlideShowFromBeginning();
        }
    }
    return (
        <PptxEditorComponent id="pptxEditor" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" enableSlideShow={true} keyDown={onKeyDown}
            ref={(scope) => { pptxEditor = scope; }}>
            <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]} />
        </PptxEditorComponent>
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById('root'));
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PptxEditorComponent, Inject, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, type PptxEditorKeyDownEventArgs } from '@syncfusion/ej2-react-pptxeditor';

function App() {
    let pptxEditor: PptxEditorComponent;
    function onKeyDown(args: PptxEditorKeyDownEventArgs): void {
        let keyCode: number = args.event.which || args.event.keyCode;
        let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
        let isEnterKey: boolean = keyCode === 13;
        // 116 is the character code for 'F5'
        if (!isCtrlKey && keyCode === 116) {
            // Override default F5 action and start the slide show from the current slide
            args.isHandled = true;
            args.event.preventDefault();
            pptxEditor.startSlideShowFromCurrent();
        } else if (isCtrlKey && isEnterKey) {
            // Define a new Ctrl + Enter shortcut to start the slide show from the beginning
            args.isHandled = true;
            pptxEditor.startSlideShowFromBeginning();
        }
    }
    return (
        <PptxEditorComponent id="pptxEditor" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" enableSlideShow={true} keyDown={onKeyDown}
            ref={(scope) => { pptxEditor = scope; }}>
            <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]} />
        </PptxEditorComponent>
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById('root'));
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Syncfusion React PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="author" content="Syncfusion" />
    <link href="index.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.38/system.js"></script>
    <script src="systemjs.config.js"></script>
</head>

<body>
    <div id='root'>
        <div id='loader'>Loading....</div>
    </div>
</body>

</html>
{% endhighlight %}
{% endtabs %}
