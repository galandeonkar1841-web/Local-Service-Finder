import React from 'react';
import { MapPin, Clock, Star, ChevronRight, Zap } from 'lucide-react';
import './ServiceCard.css';

function StarRating({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={12}
          className={i <= Math.round(rating) ? 'star filled' : 'star'}
        />
      ))}
    </div>
  );
}

export default function ServiceCard({ provider, onBook, onView }) {
  const badgeClass = {
    green: 'tag--green',
    orange: 'tag--orange',
    yellow: 'tag--yellow',
  }[provider.badgeType] || 'tag--orange';

  return (
    <div className="service-card" onClick={() => onView(provider)}>
      {/* Header */}
      <div className="card__header">
        <div
          className="card__avatar"
          style={{ background: `${provider.avatarColor}22`, color: provider.avatarColor }}
        >
          {provider.avatar}
        </div>
        <div className="card__meta">
          <div className="card__name-row">
            <h3 className="card__name">{provider.name}</h3>
            <span className={`tag ${badgeClass}`}>{provider.badge}</span>
          </div>
          <div className="card__rating-row">
            <StarRating rating={provider.rating} />
            <span className="rating-num">{provider.rating}</span>
            <span className="review-count">({provider.reviewCount} reviews)</span>
          </div>
        </div>
      </div>

      {/* Info Row */}
      <div className="card__info">
        <span className="info-item">
          <MapPin size={12} />
          {provider.location} · {provider.distance}
        </span>
        <span className="info-item">
          <Clock size={12} />
          {provider.experience} exp
        </span>
        <span className={`availability-dot ${provider.available ? 'available' : 'busy'}`}>
          <span className="dot-pulse" />
          {provider.available ? 'Available Now' : 'Busy'}
        </span>
      </div>

      {/* Description */}
      <p className="card__desc">{provider.description}</p>

      {/* Tags */}
      <div className="card__tags">
        {provider.tags.map(tag => (
          <span key={tag} className="service-tag">{tag}</span>
        ))}
      </div>

      {/* Footer */}
      <div className="card__footer">
        <div className="card__price">
          <span className="price-amount">{provider.price}</span>
          <span className="price-note">{provider.priceNote}</span>
        </div>
        <div className="card__actions">
          <button
            className="btn-view"
            onClick={e => { e.stopPropagation(); onView(provider); }}
          >
            View <ChevronRight size={14} />
          </button>
          <button
            className={`btn-book ${!provider.available ? 'disabled' : ''}`}
            onClick={e => { e.stopPropagation(); if (provider.available) onBook(provider); }}
            disabled={!provider.available}
          >
            <Zap size={14} />
            {provider.available ? 'Book Now' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
}
