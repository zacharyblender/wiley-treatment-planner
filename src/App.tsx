import React from 'react';
import { WileyProvider } from './stores/WileyContext';
import { WileyBuilder } from './components/wiley/WileyBuilder';
import './App.css';

function App() {
  return (
    <WileyProvider>
      <div className="App">
        <WileyBuilder />
      </div>
    </WileyProvider>
  );
}

export default App;