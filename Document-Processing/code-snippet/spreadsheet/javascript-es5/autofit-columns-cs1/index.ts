import { Spreadsheet } from '@syncfusion/ej2-spreadsheet';
import { data } from './datasource.ts';
import { enableRipple } from '@syncfusion/ej2-base';

enableRipple(true);

let spreadsheet: Spreadsheet = new Spreadsheet({
    sheets: [{ name: 'Sheet1', ranges: [{ dataSource: data }] }, { name: 'Sheet 2', ranges: [{ dataSource: data }] }],
    created: (): void => {
        // AutoFit a single column and a column range in the active sheet.
        spreadsheet.autoFit('A');
        spreadsheet.autoFit('B:D');
        // AutoFit columns on another sheet.
        spreadsheet.autoFit('Sheet 2!A:C');
    }
});

spreadsheet.appendTo('#spreadsheet');
