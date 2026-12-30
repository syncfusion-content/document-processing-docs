import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RowsDirective, RowDirective, CellsDirective, CellDirective, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';

function App() {
    return (
        <SpreadsheetComponent id='spreadsheet' height={650} showRibbon={false} calculationMode='Automatic'>
            <SheetsDirective>
                <SheetDirective name='Café revenue'>
                    <RowsDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Café revenue by product ($)' style={{ fontWeight: 'bold', fontSize: '14pt' }}></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Product category' style={{ fontWeight: 'bold' }}></CellDirective>
                                <CellDirective value='January' style={{ fontWeight: 'bold' }}></CellDirective>
                                <CellDirective value='February' style={{ fontWeight: 'bold' }}></CellDirective>
                                <CellDirective value='March' style={{ fontWeight: 'bold' }}></CellDirective>
                                <CellDirective value='April' style={{ fontWeight: 'bold' }}></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Espresso drinks'></CellDirective>
                                <CellDirective value={5480} format='$#,##0'></CellDirective>
                                <CellDirective value={5720} format='$#,##0'></CellDirective>
                                <CellDirective value={6190} format='$#,##0'></CellDirective>
                                <CellDirective value={6410} format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Caffè latte'></CellDirective>
                                <CellDirective value={8250} format='$#,##0'></CellDirective>
                                <CellDirective value={8640} format='$#,##0'></CellDirective>
                                <CellDirective value={9010} format='$#,##0'></CellDirective>
                                <CellDirective value={9360} format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Cappuccino'></CellDirective>
                                <CellDirective value={4670} format='$#,##0'></CellDirective>
                                <CellDirective value={4890} format='$#,##0'></CellDirective>
                                <CellDirective value={5120} format='$#,##0'></CellDirective>
                                <CellDirective value={5380} format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Cold brew'></CellDirective>
                                <CellDirective value={3120} format='$#,##0'></CellDirective>
                                <CellDirective value={3480} format='$#,##0'></CellDirective>
                                <CellDirective value={4270} format='$#,##0'></CellDirective>
                                <CellDirective value={4960} format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Tea and infusions'></CellDirective>
                                <CellDirective value={2190} format='$#,##0'></CellDirective>
                                <CellDirective value={2310} format='$#,##0'></CellDirective>
                                <CellDirective value={2450} format='$#,##0'></CellDirective>
                                <CellDirective value={2580} format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective value='Bakery items'></CellDirective>
                                <CellDirective value={5960} format='$#,##0'></CellDirective>
                                <CellDirective value={6140} format='$#,##0'></CellDirective>
                                <CellDirective value={6350} format='$#,##0'></CellDirective>
                                <CellDirective value={6720} format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective index={10}>
                            <CellsDirective>
                                <CellDirective index={5} value='Revenue analysis' style={{ fontWeight: 'bold' }}></CellDirective>
                                <CellDirective value='Result' style={{ fontWeight: 'bold' }}></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='January revenue · SUM(B:B)'></CellDirective>
                                <CellDirective formula='=SUM(B:B)' format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='Average February revenue · AVERAGE(C:C)'></CellDirective>
                                <CellDirective formula='=AVERAGE(C:C)' format='$#,##0.00'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='Highest March revenue · MAX(D:D)'></CellDirective>
                                <CellDirective formula='=MAX(D:D)' format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='Lowest April revenue · MIN(E:E)'></CellDirective>
                                <CellDirective formula='=MIN(E:E)' format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='January entries · COUNT(B:B)'></CellDirective>
                                <CellDirective formula='=COUNT(B:B)'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='Espresso total · SUM(3:3)'></CellDirective>
                                <CellDirective formula='=SUM(3:3)' format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='Latte monthly average · AVERAGE(4:4)'></CellDirective>
                                <CellDirective formula='=AVERAGE(4:4)' format='$#,##0.00'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='Cappuccino best month · MAX(5:5)'></CellDirective>
                                <CellDirective formula='=MAX(5:5)' format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='Four-month revenue · SUM(B:E)'></CellDirective>
                                <CellDirective formula='=SUM(B:E)' format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                        <RowDirective>
                            <CellsDirective>
                                <CellDirective index={5} value='All products · SUM(3:8)'></CellDirective>
                                <CellDirective formula='=SUM(3:8)' format='$#,##0'></CellDirective>
                            </CellsDirective>
                        </RowDirective>
                    </RowsDirective>
                    <ColumnsDirective>
                        <ColumnDirective width={180}></ColumnDirective>
                        <ColumnDirective width={110}></ColumnDirective>
                        <ColumnDirective width={110}></ColumnDirective>
                        <ColumnDirective width={110}></ColumnDirective>
                        <ColumnDirective width={110}></ColumnDirective>
                        <ColumnDirective width={300}></ColumnDirective>
                        <ColumnDirective width={130}></ColumnDirective>
                    </ColumnsDirective>
                </SheetDirective>
            </SheetsDirective>
        </SpreadsheetComponent>
    );
}

export default App;

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
