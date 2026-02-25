import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Monuments from './pages/Monuments';
import Culture from './pages/Culture';
import Tours from './pages/Tours';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/monuments" element={<Monuments />} />
            <Route path="/culture" element={<Culture />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <footer className="glass-dark" style={{ color: 'white', padding: '3rem 0', marginTop: '5rem' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div>
              <h3 className="heritage-font" style={{ color: 'var(--saffron)', marginBottom: '1rem' }}>Heritage Explorer</h3>
              <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Inspiring awareness of Indian culture and heritage through digital innovation.</p>
            </div>
            <div>
              <h4 style={{ marginBottom: '1rem' }}>Explore</h4>
              <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.9rem', color: '#ccc' }}>
                <li>Monuments</li>
                <li>Virtual Tours</li>
                <li>Culture & Arts</li>
                <li>History</li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '1rem' }}>Contact</h4>
              <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Email: info@heritage-explorer.in</p>
              <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Phone: +91 11 2345 6789</p>
            </div>
          </div>
          <div className="container" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '2rem', paddingTop: '1rem', textAlign: 'center', fontSize: '0.8rem', color: '#888' }}>
            © 2026 Indian Heritage Explorer. All rights reserved.
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
