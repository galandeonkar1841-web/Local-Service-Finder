import React, { useState } from 'react';
import { MapPin, Bell, User, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ location, onLocationChange, locations }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        {/* Logo */}
        <div className="navbar__logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">NearFix</span>
        </div>

        {/* Location Selector */}
        <div className="navbar__location" onClick={() => setLocOpen(!locOpen)}>
          <MapPin size={15} className="loc-icon" />
          <span className="loc-text">{location}</span>
          <span className="loc-chevron">{locOpen ? '▲' : '▼'}</span>
          {locOpen && (
            <div className="loc-dropdown">
              {locations.map(loc => (
                <div
                  key={loc}
                  className={`loc-option ${loc === location ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); onLocationChange(loc); setLocOpen(false); }}
                >
                  <MapPin size={12} />
                  {loc}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="navbar__actions">
          <button className="icon-btn" aria-label="Notifications">
            <Bell size={18} />
            <span className="notif-dot" />
          </button>
          <button className="icon-btn" aria-label="Profile">
            <User size={18} />
          </button>
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <a href="#services">Browse Services</a>
          <a href="#how">How it Works</a>
          <a href="#bookings">My Bookings</a>
          <a href="#help">Help</a>
        </div>
      )}
    </nav>
  );
}
