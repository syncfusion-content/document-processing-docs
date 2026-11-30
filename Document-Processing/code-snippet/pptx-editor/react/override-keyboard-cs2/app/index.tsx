import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PptxEditorComponent, Inject, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, PptxEditorKeyDownEventArgs } from '@syncfusion/ej2-react-pptxeditor';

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
