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
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
});

// Render the PPTX Editor
pptxEditor.appendTo('#pptxEditor');

// Prevent keyboard shortcut inside keyDown event.
pptxEditor.keyDown = function (args) {
    var keyCode = args.event.which || args.event.keyCode;
    var isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);

    // 67 is the character code for 'C'
    if (isCtrlKey && keyCode === 67) {
        // Prevent built-in editor copy action
        args.isHandled = true;
        args.event.preventDefault();
    }
};
