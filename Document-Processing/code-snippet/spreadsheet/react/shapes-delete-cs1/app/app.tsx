import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';

function App(): React.ReactElement {
  const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);

  const handleCreated = () => {
    const spreadsheet = spreadsheetRef.current;
    spreadsheet.insertShape([{ id: 'shape1', type: 'Ellipse', address: 'C4', width: 150, height: 90 }]);
  };

  const deleteShape = () => {
    spreadsheetRef.current.deleteShape('shape1');
  };

  return (
    <div>
      <button onClick={deleteShape}>Delete Shape</button>
      <SpreadsheetComponent ref={spreadsheetRef} created={handleCreated} />
    </div>
  );
}

export default App;

const root = createRoot(document.getElementById('root'));
root.render(<App />);
