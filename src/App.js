import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import DestinationList from './components/DestinationList';
import TravelDetail from './components/TravelDetail';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>Agencia de Viajes</h1>
        <nav>
          <Link to="/">Inicio</Link>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<DestinationList />} />
          <Route path="/destination/:id" element={<TravelDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;