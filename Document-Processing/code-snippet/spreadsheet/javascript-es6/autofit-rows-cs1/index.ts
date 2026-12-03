import { Spreadsheet } from '@syncfusion/ej2-spreadsheet';
import { data } from './datasource.ts';
import { enableRipple } from '@syncfusion/ej2-base';

enableRipple(true);

let spreadsheet: Spreadsheet = new Spreadsheet({
    sheets: [{ name: 'Sheet1', ranges: [{ dataSource: data }] }, { name: 'Sheet2', ranges: [{ dataSource: data }] }],
    created: (): void => {
        // AutoFit a single row and a row range in the active sheet.
        spreadsheet.autoFit('1');
        spreadsheet.autoFit('2:5');
        // AutoFit rows on another sheet.
        spreadsheet.autoFit('Sheet2!1:3');
    }
});

spreadsheet.appendTo('#spreadsheet');
