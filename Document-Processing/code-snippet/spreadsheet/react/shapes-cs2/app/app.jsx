import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';

function App() {
  const spreadsheetRef = React.useRef(null);

  const insertShape = () => {
    // Shapes inserted with insertShape are not recorded in the Undo stack.
    spreadsheetRef.current.insertShape([
      {
        id: 'shape-2',
        type: 'Ellipse',
        left: 100,
        top: 200,
        width: 180,
        height: 120,
        style: { fillColor: '#F07132', outline: '2px solid #B6502B' }
      }
    ]);
  };

  const selectShape = () => {
    spreadsheetRef.current.selectShape('shape-2');
  };

  const deselectShape = () => {
    spreadsheetRef.current.deselectShape();
  };

  const deleteShape = () => {
    spreadsheetRef.current.deleteShape('shape-2');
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

const root = createRoot(document.getElementById('root'));
root.render(<App />);
