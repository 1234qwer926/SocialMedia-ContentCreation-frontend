import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <header className="app-header">
          <div className="app-header-inner">
            <div className="app-logo">
              <div className="app-logo-icon">SM</div>
              <h1 className="app-logo-title">Content Sync</h1>
            </div>
            <span className="app-badge">Auto Posting · @BRICSinfo</span>
          </div>
        </header>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
