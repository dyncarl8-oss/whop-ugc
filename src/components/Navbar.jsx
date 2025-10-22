import React from 'react';
import './Navbar.css';

function Navbar({ currentPage, onPageChange, user, onLogout }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'products', label: 'Products', icon: '📦' },
    { id: 'scripts', label: 'Scripts', icon: '📝' },
    { id: 'generate', label: 'Generate', icon: '🎬' },
    { id: 'videos', label: 'Videos', icon: '🎥' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>🎬 UGC Ad Generator</h2>
        </div>

        <div className="navbar-menu">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => onPageChange(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="navbar-user">
          <span className="user-email">{user?.email}</span>
          <button className="btn btn-outline btn-small" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

