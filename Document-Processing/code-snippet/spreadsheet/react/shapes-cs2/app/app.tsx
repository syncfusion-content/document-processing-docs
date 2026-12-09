import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RowsDirective, RowDirective, CellsDirective, CellDirective, CellStyleModel, ShapeModel } from '@syncfusion/ej2-react-spreadsheet';
import { RangeDirective, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';
import { projectData } from './datasource';

function App() {
    const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);
    // Ids of the shapes this sample has inserted, so that the buttons can delete them.
    const shapeIds = React.useRef<string[]>([]);
    const shapeCounter = React.useRef<number>(0);
    const style: CellStyleModel = { backgroundColor: '#357cd2', color: '#fff', fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' };

    // Insert a shape beside the table. Each new shape goes three rows lower than the one before it.
    const addShape = (shape: ShapeModel): void => {
        const spreadsheet = spreadsheetRef.current;
        if (spreadsheet) {
            shapeCounter.current += 1;
            const id = 'shape-' + shapeCounter.current;
            const row = 2 + shapeIds.current.length * 3;
            spreadsheet.insertShape([{ ...shape, id: id, address: [row, 5] }]);
            shapeIds.current.push(id);
        }
    };

    const addStatusShape = (): void => {
        addShape({
            type: 'RoundRect', text: 'Status note', width: 200, height: 60,
            style: { backgroundColor: '#fde68a', outline: '1px solid #d97706', color: '#1e293b' }
        });
    };

    const addTextBox = (): void => {
        addShape({
            type: 'Rect', isTextBox: true, text: 'Add a review note', width: 200, height: 60,
            style: { backgroundColor: '#FFFFFF', outline: '1px solid #BCBCBC', color: '#000000' }
        });
    };

    const removeLastShape = (): void => {
        const spreadsheet = spreadsheetRef.current;
        const id = shapeIds.current.pop();
        if (spreadsheet && id) {
            spreadsheet.deleteShape(id);
        }
    };

    const removeAllShapes = (): void => {
        const spreadsheet = spreadsheetRef.current;
        if (spreadsheet) {
            shapeIds.current.splice(0).forEach((id: string) => spreadsheet.deleteShape(id));
        }
    };

    function onCreated(): void {
        const spreadsheet = spreadsheetRef.current;
        if (spreadsheet) {
            spreadsheet.merge('A1:D1');
            spreadsheet.cellFormat({ fontWeight: 'bold', textAlign: 'center' }, 'A3:D3');
            addShape({
                type: 'RoundRect', text: 'Overall status: 2 of 6 tasks done', width: 220, height: 60,
                style: { backgroundColor: '#176481', outline: '2px solid #000000', color: '#FFFFFF', fontWeight: 'bold' }
            });
        }
    }

    return (
        <div>
            <div className='control-pane'>
                <div className='control-section'>
                    <button className='custom-btn e-btn' onClick={addStatusShape}>Add status shape</button>
                    <button className='custom-btn e-btn' onClick={addTextBox}>Add text box</button>
                    <button className='custom-btn e-btn' onClick={removeLastShape}>Remove last shape</button>
                    <button className='custom-btn e-btn' onClick={removeAllShapes}>Remove all shapes</button>
                </div>
            </div>
            <SpreadsheetComponent ref={spreadsheetRef} allowShape={true} created={onCreated}
                openUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open'
                saveUrl='https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save'>
                <SheetsDirective>
                    <SheetDirective name='Project Status'>
                        <RowsDirective>
                            <RowDirective height={30}>
                                <CellsDirective>
                                    <CellDirective value='Project Status 2026' style={style}></CellDirective>
                                </CellsDirective>
                            </RowDirective>
                        </RowsDirective>
                        <RangesDirective>
                            <RangeDirective dataSource={projectData} startCell='A3'></RangeDirective>
                        </RangesDirective>
                        <ColumnsDirective>
                            <ColumnDirective width={160}></ColumnDirective>
                            <ColumnDirective width={130}></ColumnDirective>
                            <ColumnDirective width={120}></ColumnDirective>
                            <ColumnDirective width={110}></ColumnDirective>
                            <ColumnDirective width={30}></ColumnDirective>
                            <ColumnDirective width={220}></ColumnDirective>
                        </ColumnsDirective>
                    </SheetDirective>
                </SheetsDirective>
            </SpreadsheetComponent>
        </div>
    );
}

export default App;

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
