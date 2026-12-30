import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RowsDirective, RowDirective, CellsDirective, CellDirective, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';

function App() {
    return (
        <SpreadsheetComponent id='spreadsheet' calculationMode='Automatic'>
            <SheetsDirective>
                <SheetDirective name='Sales'>
                    <RowsDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Product'></CellDirective>
                                <CellDirective value='January'></CellDirective>
                                <CellDirective value='February'></CellDirective>
                                <CellDirective value='March'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective index={2}>
                            <CellsDirective>
                                <CellDirective value='Notebooks'></CellDirective>
                                <CellDirective value={120}></CellDirective>
                                <CellDirective value={150}></CellDirective>
                                <CellDirective value={130}></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Pens'></CellDirective>
                                <CellDirective value={80}></CellDirective>
                                <CellDirective value={100}></CellDirective>
                                <CellDirective value={90}></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective index={9}>
                            <CellsDirective>
                                <CellDirective index={5} value='January total: =SUM(B:B)'></CellDirective>
                                <CellDirective formula='=SUM(B:B)'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='Notebooks total: =SUM(3:3)'></CellDirective>
                                <CellDirective formula='=SUM(3:3)'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='All months: =SUM(B:D)'></CellDirective>
                                <CellDirective formula='=SUM(B:D)'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='Both products: =SUM(3:4)'></CellDirective>
                                <CellDirective formula='=SUM(3:4)'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                    </RowsDirective>
                    <ColumnsDirective>
                        <ColumnDirective width={120}></ColumnDirective>
                        <ColumnDirective width={100}></ColumnDirective>
                        <ColumnDirective width={100}></ColumnDirective>
                        <ColumnDirective width={100}></ColumnDirective>
                        <ColumnDirective width={100}></ColumnDirective>
                        <ColumnDirective width={250}></ColumnDirective>
                        <ColumnDirective width={100}></ColumnDirective>
                    </ColumnsDirective>
                </SheetDirective>
            </SheetsDirective>
        </SpreadsheetComponent>
    );
}

export default App;

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
