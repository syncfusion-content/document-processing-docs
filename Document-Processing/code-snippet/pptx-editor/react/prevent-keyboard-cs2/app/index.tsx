import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PptxEditorComponent, Inject, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, PptxEditorKeyDownEventArgs } from '@syncfusion/ej2-react-pptxeditor';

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
