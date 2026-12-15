ej.base.enableRipple(true);

var spreadsheet = new ej.spreadsheet.Spreadsheet({
    sheets: [
        {
            name: 'Invoice',
            ranges: [{ dataSource: invoiceData }],
            columns: [
                { width: 200 }, { width: 80 }, { width: 100 }, { width: 110 }
            ]
        }
    ],
    created: function () {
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
