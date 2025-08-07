import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contacts';
import NotFound from './components/NotFound'; // 404 page
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navbar */}
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} /> {/* 404 Route */}
        </Routes>

        {/* Footer */}
        <footer style={{ backgroundColor: '#eee', padding: '1rem', textAlign: 'center' }}>
          <p>&copy; 2025 MyReactApp. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
