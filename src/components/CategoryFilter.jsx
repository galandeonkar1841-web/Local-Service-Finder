import React, { useRef } from 'react';
import './CategoryFilter.css';

export default function CategoryFilter({ categories, selected, onChange }) {
  const scrollRef = useRef(null);

  return (
    <section className="category-section" id="services">
      <div className="category-section__inner">
        <div className="section-header">
          <h2 className="section-title">Browse by Category</h2>
          <span className="section-count">{categories.length - 1} services available</span>
        </div>

        <div className="category-scroll" ref={scrollRef}>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-pill ${selected === cat.id ? 'active' : ''}`}
              style={{
                '--cat-color': cat.color,
              }}
              onClick={() => onChange(cat.id)}
            >
              <span className="cat-icon">{cat.icon}</span>
              <span className="cat-label">{cat.label}</span>
              {selected === cat.id && <span className="cat-active-dot" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
