import { Link, useNavigate } from 'react-router-dom';
import { Compass, Menu, X, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass-dark" style={{ position: 'fixed', width: '100%', top: 0, zIndex: 1000, color: 'white', padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--saffron)', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold' }}>
          <Compass size={28} />
          <span className="heritage-font">Heritage Explorer</span>
        </Link>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="nav-links">
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
          <Link to="/monuments" style={{ color: 'white', textDecoration: 'none' }}>Monuments</Link>
          <Link to="/culture" style={{ color: 'white', textDecoration: 'none' }}>Culture</Link>
          <Link to="/tours" style={{ color: 'white', textDecoration: 'none' }}>Virtual Tours</Link>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link to="/dashboard" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--saffron)',
                textDecoration: 'none',
                fontWeight: '600'
              }}>
                <User size={18} /> {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Dashboard
              </Link>
              <button
                onClick={handleLogout}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--saffron)',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-saffron">Join Us</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
