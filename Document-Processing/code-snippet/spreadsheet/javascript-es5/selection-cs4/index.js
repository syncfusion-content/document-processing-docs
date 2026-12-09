// Initialize the Spreadsheet component.

var columns = [
    {
        width: 130
    },
    {
        width: 92
    },
    {
        width: 96
    }
];

var spreadsheet = new ej.spreadsheet.Spreadsheet({
    sheets: [{ name: 'Budget', ranges: [{ dataSource: budgetData }], columns: columns }],
    selectionSettings: { mode: 'Multiple' },
    created: function () {
        // Select the entire worksheet using the full sheet range.
        var rowCount = spreadsheet.getActiveSheet().rowCount;
        var colCount = spreadsheet.getActiveSheet().colCount;
        spreadsheet.selectRange(
            ej.spreadsheet.getRangeAddress([0, 0, rowCount, colCount])
        );
    }
});

// Render initialized Spreadsheet.
spreadsheet.appendTo('#spreadsheet');
