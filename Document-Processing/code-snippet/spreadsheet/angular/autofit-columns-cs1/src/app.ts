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
                  <e-sheet name="Sheet 2">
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
        // AutoFit a single column and a column range in the active sheet.
        this.spreadsheetObj!.autoFit('A');
        this.spreadsheetObj!.autoFit('B:D');
        // AutoFit columns on another sheet.
        this.spreadsheetObj!.autoFit('Sheet 2!A:C');
    }
}
