
import { Button } from '@syncfusion/ej2-buttons';
import { DocumentEditor } from '@syncfusion/ej2-documenteditor';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import { originalDocument, revisedDocument } from './data';

//Initialize the Document Editor component with the valid online web service link.
let documenteditor: DocumentEditor = new DocumentEditor({ isReadOnly: false, height: '590px', serviceUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/' });

//Enable all built in modules.
documenteditor.enableAllModules();

//Render the Document Editor component.
documenteditor.appendTo('#DocumentEditor');

// Initialize EJ2 Button
let compareButton: Button = new Button({
    content: 'Compare Documents',
    cssClass: 'e-primary',
    iconCss: 'e-icons e-compare'
});

compareButton.appendTo('#compare');

//Original document SFDT content.
let originalDoc: string = JSON.stringify(originalDocument); //Pass the SFDT content for Original Document

//Revised document SFDT content.
let revisedDoc: string = JSON.stringify(revisedDocument); //Pass the SFDT content for Revised Document
createSpinner({
    // Specify the target for the spinner to show
    target: document.getElementById('container')
});
document.getElementById('compare').addEventListener('click', function () {
    showSpinner(document.getElementById('DocumentEditor'));

    let formData: FormData = new FormData();
    //Convert the SFDT contents to Blob objects and append them to the FormData.
    formData.append('OriginalFile', new Blob([originalDoc], { type: 'application/json' }), 'original.sfdt');
    formData.append('RevisedFile', new Blob([revisedDoc], { type: 'application/json' }), 'revised.sfdt');
    //Send the original and revised documents to the server-side CompareDocuments Web API.
    let httpRequest: XMLHttpRequest = new XMLHttpRequest();
    httpRequest.open('POST', 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/CompareDocuments', true);
    httpRequest.onload = function () {
        if (httpRequest.readyState === 4 && httpRequest.status === 200) {
            //Open the resultant SFDT content returned from the server side in the Document Editor to view the comparison result with tracked changes.
            documenteditor.showRevisions = true;
            documenteditor.open(httpRequest.responseText);
        } else {
            alert('Failed to compare the documents. Please try again.');
        }
        hideSpinner(document.getElementById('DocumentEditor'));

    };
    httpRequest.send(formData);
});
