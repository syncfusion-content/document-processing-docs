import { Component, ViewChild } from '@angular/core';
import { SpreadsheetAllModule, SpreadsheetComponent } from '@syncfusion/ej2-angular-spreadsheet';
import { dataSource } from './datasource';

@Component({
    imports: [SpreadsheetAllModule],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-spreadsheet #spreadsheet (created)="created()">
                <e-sheets>
                  <e-sheet name="Sheet1">
                    <e-ranges>
                      <e-range [dataSource]="data"></e-range>
                    </e-ranges>
                  </e-sheet>
                  <e-sheet name="Sheet2">
                    <e-ranges>
                      <e-range [dataSource]="data"></e-range>
                    </e-ranges>
                  </e-sheet>
                </e-sheets>
              </ejs-spreadsheet>`
})
export class AppComponent {
    @ViewChild('spreadsheet')
    spreadsheetObj: SpreadsheetComponent | undefined;

    data: object[] = dataSource;

    created() {
        // AutoFit a single row and a row range in the active sheet.
        this.spreadsheetObj!.autoFit('1');
        this.spreadsheetObj!.autoFit('2:5');
        // AutoFit rows on another sheet.
        this.spreadsheetObj!.autoFit('Sheet2!1:3');
    }
}
