import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ServiceList from './components/ServiceList';
import ServiceDetails from './components/ServiceDetails';
import index from './index.css';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<ServiceList />} />
        <Route path="/:id/details" element={<ServiceDetails />} />
      </Routes>
    </div>
  );
}

export default App;