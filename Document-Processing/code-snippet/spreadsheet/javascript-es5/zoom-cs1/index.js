var columns = [
    {
        width: 100
    },
    {
        width: 92
    },
    {
        width: 96
    },
    {
        width: 110
    },
    {
        width: 92
    },
    {
        width: 96
    },
    {
        width: 96
    }
];

var spreadsheet = new ej.spreadsheet.Spreadsheet({
    sheets: [{ name: 'Price Details', zoomFactor: 0.75, ranges: [{ dataSource: defaultData }], columns: columns, rowCount: 9, colCount: 7 }],
    created: function () {
        spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }, 'A1:G1');
    }
});

// Render initialized Spreadsheet.
spreadsheet.appendTo('#spreadsheet');
