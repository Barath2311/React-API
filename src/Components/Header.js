import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  return (
    <header className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '1rem 2rem' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.5rem' }}>🍳</span>
          <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.5px', color: '#fff' }}>
            Meal<span style={{ color: 'var(--accent)' }}>Finder</span>
          </h2>
        </Link>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/" style={{ color: location.pathname === '/' ? 'var(--accent)' : 'var(--text-main)', fontWeight: 500, textDecoration: 'none', transition: 'var(--transition)' }}>Home</Link>
          <Link to="/about" style={{ color: location.pathname === '/about' ? 'var(--accent)' : 'var(--text-main)', fontWeight: 500, textDecoration: 'none', transition: 'var(--transition)' }}>About</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;