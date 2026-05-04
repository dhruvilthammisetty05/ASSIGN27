import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Books from './components/Books';
import Authors from './components/Authors';
import Tags from './components/Tags';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <div className="glass-panel">
            <Routes>
              <Route path="/" element={<Books />} />
              <Route path="/authors" element={<Authors />} />
              <Route path="/tags" element={<Tags />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
