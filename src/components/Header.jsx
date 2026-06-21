import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = React.memo(() => {
  return (
    <header className="main-header" aria-label="Main Navigation">
      <div className="logo flex" style={{ alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '2rem' }} role="img" aria-label="leaf">🌿</span>
        <h2 style={{ margin: 0 }}>Carbonly</h2>
      </div>
      <nav className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
          Dashboard
        </NavLink>
        <NavLink to="/tracker" className={({ isActive }) => (isActive ? 'active' : '')}>
          Tracker
        </NavLink>
        <NavLink to="/challenges" className={({ isActive }) => (isActive ? 'active' : '')}>
          Challenges
        </NavLink>
        <NavLink to="/community" className={({ isActive }) => (isActive ? 'active' : '')}>
          Community
        </NavLink>
      </nav>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;
