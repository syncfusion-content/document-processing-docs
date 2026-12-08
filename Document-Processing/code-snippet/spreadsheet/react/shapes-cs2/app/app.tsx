import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, ShapeModel } from '@syncfusion/ej2-react-spreadsheet';

function App(): React.ReactElement {
  const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);

  const insertShape = (): void => {
    // Shapes inserted with insertShape are not recorded in the Undo stack.
    const shape: ShapeModel = {
      id: 'shape-2',
      type: 'Ellipse',
      left: 100,
      top: 200,
      width: 180,
      height: 120,
      style: { fillColor: '#F07132', outline: '2px solid #B6502B' }
    };
    spreadsheetRef.current?.insertShape([shape]);
  };

  const selectShape = (): void => {
    spreadsheetRef.current?.selectShape('shape-2');
  };

  const deselectShape = (): void => {
    spreadsheetRef.current?.deselectShape();
  };

  const deleteShape = (): void => {
    spreadsheetRef.current?.deleteShape('shape-2');
  };

  return (
    <div>
      <button onClick={insertShape}>Insert Shape</button>
      <button onClick={selectShape}>Select Shape</button>
      <button onClick={deselectShape}>Deselect Shape</button>
      <button onClick={deleteShape}>Delete Shape</button>
      <SpreadsheetComponent ref={spreadsheetRef}></SpreadsheetComponent>
    </div>
  );
}

export default App;

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
