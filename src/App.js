// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import StatsPage from './pages/StatsPage';
import Health from './components/Health';

export default function App() {
  return (
    <div className="app-root">
      <Header />

      <main className="container" style={{ paddingTop: '1.25rem' }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/code/:code" element={<StatsPage />} />

          {/* Accept both paths so header links and direct URLs work */}
          <Route path="/healthz" element={<Health />} />
          <Route path="/health" element={<Health />} />
        </Routes>
      </main>
    </div>
  );
}
