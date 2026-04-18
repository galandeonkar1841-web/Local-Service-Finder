import ServiceCard from './ServiceCard'
import { Search } from 'lucide-react'
import './ServicesGrid.css'

export default function ServicesGrid({ providers, onBook, onView, searchQuery }) {
  return (
    <section className="services-grid-section">
      <div className="services-grid-inner">
        <div className="grid-header">
          <div className="grid-header-left">
            <h2 className="grid-title">
              {searchQuery
                ? `Results for "${searchQuery}"`
                : 'Available Near You'}
            </h2>
            <span className="grid-count">{providers.length} found</span>
          </div>
          <select className="sort-select" defaultValue="rating">
            <option value="rating">Sort: Top Rated</option>
            <option value="distance">Sort: Nearest</option>
            <option value="price">Sort: Price ↑</option>
          </select>
        </div>

        {providers.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><Search size={40} /></div>
            <h3>No services found</h3>
            <p>Try a different category or search term</p>
          </div>
        ) : (
          <div className="cards-grid">
            {providers.map((p, i) => (
              <div key={p.id} style={{ animationDelay: `${i * 0.05}s` }}>
                <ServiceCard provider={p} onBook={onBook} onView={onView} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
