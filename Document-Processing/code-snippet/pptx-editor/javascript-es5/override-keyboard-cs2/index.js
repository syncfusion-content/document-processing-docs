// Inject the required modules
ej.pptxeditor.PptxEditor.Inject(
    ej.pptxeditor.Toolbar,
    ej.pptxeditor.ThumbnailView,
    ej.pptxeditor.Magnification,
    ej.pptxeditor.Navigation,
    ej.pptxeditor.Print,
    ej.pptxeditor.SlideShow
);

// Initialize PPTX Editor component
var pptxEditor = new ej.pptxeditor.PptxEditor({
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx',
    enableSlideShow: true
});

// Render the PPTX Editor
pptxEditor.appendTo('#pptxEditor');

// Override keyboard shortcut inside keyDown event.
pptxEditor.keyDown = function (args) {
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
};
