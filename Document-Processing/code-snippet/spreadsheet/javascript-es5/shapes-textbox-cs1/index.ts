import { Spreadsheet, SheetModel } from '@syncfusion/ej2-spreadsheet';
import { invoiceData } from './datasource.ts';
import { enableRipple } from '@syncfusion/ej2-base';

enableRipple(true);

let sheets: SheetModel[] = [
    {
        name: 'Invoice',
        ranges: [{ dataSource: invoiceData }],
        columns: [
            { width: 200 }, { width: 80 }, { width: 100 }, { width: 110 }
        ]
    }
];

let spreadsheet: Spreadsheet = new Spreadsheet({
    sheets: sheets,
    created: (): void => {
        spreadsheet.cellFormat({ backgroundColor: '#1F4E79', color: '#FFFFFF', fontWeight: 'bold' }, 'A1:D1');
        spreadsheet.numberFormat('$#,##0.00', 'C2:D5');

        // Add a payment note next to the invoice lines.
        spreadsheet.insertShape([{
            type: 'TextBox',
            isTextBox: true,
            address: 'F2',
            width: 260,
            height: 110,
            text: 'Payment terms\nNet 30 days from the invoice date.\nA 2% discount applies if paid within 10 days.',
            style: { backgroundColor: '#FFF8E1', outline: '1px solid #F2B84B', color: '#3E2F00', fontSize: '11pt' }
        }]);
    }
});

spreadsheet.appendTo('#spreadsheet');
