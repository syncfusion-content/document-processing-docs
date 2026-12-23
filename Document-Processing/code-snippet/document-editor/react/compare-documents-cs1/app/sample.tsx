
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useRef } from 'react';
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-react-documenteditor';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { originalDocument, revisedDocument } from './data';

DocumentEditorContainerComponent.Inject(Toolbar);

function App() {
    let container = useRef<DocumentEditorContainerComponent>(null);

    //Utilise the correct Service URL where the CompareDocuments Web API is hosted.
    let serviceUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';

    let originalDocument: Object = originalDocument;//Pass the SFDT content for Original document
    let revisedDocument: Object = revisedDocument;//Pass the SFDT content for Original document
    
    // Compare the original and revised documents by sending the SFDT contents as form files
    // to the server-side CompareDocuments Web API and load the resultant document
    // with tracked changes into the Document Editor.
    function onCompareClick() {
        const formData = new FormData();
        formData.append('OriginalFile', new Blob([originalDocument], { type: 'application/json' }), 'original.sfdt');
        formData.append('RevisedFile', new Blob([revisedDocument], { type: 'application/json' }), 'revised.sfdt');
        fetch(serviceUrl + 'CompareDocuments', {
            method: 'POST',
            body: formData
        }).then(response => {
            if (response.ok) {
                return response.text();
            } else {
                alert('Failed to compare the documents. Please try again.');
            }
        }).then((sfdt: string) => {
            if (sfdt) {
                // Open the compared document with tracked changes in the Document Editor
                container.current.documentEditor.showRevisions = true;
                container.current.documentEditor.open(sfdt);
            }
        }).catch(() => {
            alert('Failed to compare the documents. Please try again.');
        });
    }

    return (
        <div>
            <ButtonComponent cssClass='e-primary' onClick={onCompareClick}>Compare</ButtonComponent>
            <DocumentEditorContainerComponent id="container" height={'590px'}
                serviceUrl={serviceUrl} enableToolbar={false} ref={container} />
        </div>
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById('sample'));
