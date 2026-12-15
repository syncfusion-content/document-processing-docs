import { Spreadsheet, SheetModel } from '@syncfusion/ej2-spreadsheet';
import { projectData } from './datasource.ts';
import { enableRipple } from '@syncfusion/ej2-base';

enableRipple(true);

// Shapes defined in the sheet model are rendered when the sheet loads.
let statusShapes: any[] = [
    {
        id: 'status_on_track',
        type: 'RoundRect',
        address: 'F2',
        width: 200,
        height: 60,
        text: 'Overall status: On track',
        style: { backgroundColor: '#2E7D32', outline: '2px solid #1B5E20', color: '#FFFFFF', fontSize: '13pt', fontWeight: 'bold' }
    }
];

let sheets: SheetModel[] = [
    {
        name: 'Project Tracker',
        ranges: [{ dataSource: projectData }],
        shapes: statusShapes,
        columns: [
            { width: 180 }, { width: 110 }, { width: 110 }, { width: 110 }
        ]
    }
];

let spreadsheet: Spreadsheet = new Spreadsheet({
    sheets: sheets,
    created: (): void => {
        spreadsheet.cellFormat({ backgroundColor: '#1F4E79', color: '#FFFFFF', fontWeight: 'bold' }, 'A1:D1');
    }
});

spreadsheet.appendTo('#spreadsheet');

// Insert a shape with the insertShape method.
document.getElementById('addRiskFlag').addEventListener('click', (): void => {
    spreadsheet.insertShape([{
        id: 'risk_flag',
        type: 'Diamond',
        address: 'F6',
        width: 200,
        height: 90,
        text: 'Risk: vendor delay',
        style: { backgroundColor: '#FFF2CC', outline: '2px dashed #BF8F00', color: '#7F6000', fontSize: '12pt', fontWeight: 'bold' }
    }]);
});

// Delete a shape by its id.
document.getElementById('removeRiskFlag').addEventListener('click', (): void => {
    spreadsheet.deleteShape('risk_flag');
});
