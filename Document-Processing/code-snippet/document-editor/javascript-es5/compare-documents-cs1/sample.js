/* jshint esversion: 6, browser: true */



//Initialize the Document Editor component with the valid online web service link.
var documenteditor = new ej.documenteditor.DocumentEditor({ isReadOnly: false, height: '590px', serviceUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/' });

//Enable all built in modules.
documenteditor.enableAllModules();

//Render the Document Editor component.
documenteditor.appendTo('#DocumentEditor');

var compareButton = new ej.buttons.Button({
    content: 'Compare Documents',
    isPrimary: true
});

compareButton.appendTo('#compare');

//Original document SFDT content.
var originalDocument = originalDocSfdt;//Pass the original document SFDT string;
//Revised document SFDT content.
var revisedDocument = revisedDocSfdt;//Pass the revised document SFDT string;

ej.popups.createSpinner({
    // Specify the target for the spinner to show
    target: document.getElementById('container')
});
document.getElementById('compare').addEventListener('click', function () {
    ej.popups.showSpinner(document.getElementById('DocumentEditor'));

    var formData = new FormData();
    //Convert the SFDT contents to Blob objects and append them to the FormData.
    formData.append('OriginalFile', new Blob([originalDocument], { type: 'application/json' }), 'original.sfdt');
    formData.append('RevisedFile', new Blob([revisedDocument], { type: 'application/json' }), 'revised.sfdt');
    //Send the original and revised documents to the server-side CompareDocuments Web API.
    var httpRequest = new XMLHttpRequest();
    httpRequest.open('POST', 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/CompareDocuments', true);
    httpRequest.onload = function () {
        if (httpRequest.readyState === 4 && httpRequest.status === 200) {
            //Open the resultant SFDT content returned from the server side in the Document Editor to view the comparison result with tracked changes.
            documenteditor.showRevisions = true;
            documenteditor.open(httpRequest.responseText);
        } else {
            alert('Failed to compare the documents. Please try again.');
        }
        ej.popups.hideSpinner(document.getElementById('DocumentEditor'));

    };
    httpRequest.send(formData);
});
