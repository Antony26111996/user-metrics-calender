import React from 'react';
import Calendar from './components/Calendar';
import DataPopup from './components/DataPopup';
import AddDataModal from './components/AddDataModal';
import './App.css';

function App() {
  return (
    <div className="App">
      <Calendar />
      <DataPopup />
      <AddDataModal />
    </div>
  );
}

export default App;
