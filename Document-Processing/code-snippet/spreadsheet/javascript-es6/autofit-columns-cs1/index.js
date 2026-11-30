ej.base.enableRipple(true);

var spreadsheet = new ej.spreadsheet.Spreadsheet({
    sheets: [{ name: 'Sheet1', ranges: [{ dataSource: data }] }, { name: 'Sheet 2', ranges: [{ dataSource: data }] }],
    created: function () {
        // AutoFit a single column and a column range in the active sheet.
        spreadsheet.autoFit('A');
        spreadsheet.autoFit('B:D');
        // AutoFit columns on another sheet.
        spreadsheet.autoFit('Sheet 2!A:C');
    }
});

spreadsheet.appendTo('#spreadsheet');
