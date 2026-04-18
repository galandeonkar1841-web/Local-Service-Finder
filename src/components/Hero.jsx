import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import './Hero.css';

const SUGGESTIONS = ['plumber', 'electrician', 'AC repair', 'deep cleaning', 'painter', 'carpenter'];

export default function Hero({ onSearch }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const handleSubmit = (val) => {
    onSearch(val || query);
  };

  return (
    <section className="hero">
      {/* Background orbs */}
      <div className="hero-orb hero-orb--1" />
      <div className="hero-orb hero-orb--2" />
      <div className="hero-orb hero-orb--3" />

      <div className="hero__content">
        <div className="hero__eyebrow">
          <Sparkles size={14} />
          <span>Trusted Pros, Right Around You</span>
        </div>

        <h1 className="hero__title">
          Find Local Services
          <br />
          <span className="hero__title--accent">In Minutes</span>
        </h1>

        <p className="hero__subtitle">
          Book verified plumbers, electricians, cleaners & more —
          <br />transparent pricing, real reviews, zero hassle.
        </p>

        {/* Search Bar */}
        <div className={`search-bar ${focused ? 'focused' : ''}`}>
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search for plumber, electrician, AC repair..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
          <button className="search-btn" onClick={() => handleSubmit()}>
            Search
          </button>
        </div>

        {/* Quick Suggestions */}
        <div className="hero__suggestions">
          <span className="suggestions-label">Popular:</span>
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              className="suggestion-chip"
              onClick={() => { setQuery(s); handleSubmit(s); }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Strip */}
      <div className="hero__stats">
        {[
          { num: '2,400+', label: 'Verified Pros' },
          { num: '18,000+', label: 'Bookings Done' },
          { num: '4.8★', label: 'Avg Rating' },
          { num: '15+', label: 'Service Types' },
        ].map(stat => (
          <div key={stat.label} className="stat-item">
            <span className="stat-num">{stat.num}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
