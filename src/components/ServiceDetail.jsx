import React from 'react';
import { X, MapPin, Clock, Star, Phone, MessageCircle, Zap, Award, ThumbsUp } from 'lucide-react';
import './ServiceDetail.css';

function StarRating({ rating, size = 14 }) {
  return (
    <div className="stars-row">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={size}
          className={i <= Math.round(rating) ? 'star filled' : 'star'}
        />
      ))}
    </div>
  );
}

export default function ServiceDetail({ provider, onClose, onBook }) {
  if (!provider) return null;

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-panel" onClick={e => e.stopPropagation()}>
        {/* Close */}
        <button className="detail-close" onClick={onClose}>
          <X size={18} />
        </button>

        {/* Header */}
        <div className="detail-header">
          <div
            className="detail-avatar"
            style={{ background: `${provider.avatarColor}22`, color: provider.avatarColor }}
          >
            {provider.avatar}
          </div>
          <div className="detail-name-block">
            <h2 className="detail-name">{provider.name}</h2>
            <div className="detail-rating-row">
              <StarRating rating={provider.rating} />
              <span className="detail-rating-num">{provider.rating}</span>
              <span className="detail-reviews">({provider.reviewCount} reviews)</span>
            </div>
            <div className="detail-location">
              <MapPin size={13} />
              {provider.location} · {provider.distance} away
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="detail-stats">
          <div className="dstat">
            <Award size={16} className="dstat-icon" />
            <span className="dstat-val">{provider.experience}</span>
            <span className="dstat-label">Experience</span>
          </div>
          <div className="dstat">
            <ThumbsUp size={16} className="dstat-icon" />
            <span className="dstat-val">{provider.rating}/5</span>
            <span className="dstat-label">Rating</span>
          </div>
          <div className="dstat">
            <Star size={16} className="dstat-icon" />
            <span className="dstat-val">{provider.reviewCount}</span>
            <span className="dstat-label">Reviews</span>
          </div>
          <div className={`dstat availability ${provider.available ? 'avail' : 'busy'}`}>
            <Clock size={16} className="dstat-icon" />
            <span className="dstat-val">{provider.available ? 'Now' : 'Busy'}</span>
            <span className="dstat-label">Status</span>
          </div>
        </div>

        {/* Description */}
        <div className="detail-section">
          <h3 className="detail-section-title">About</h3>
          <p className="detail-desc">{provider.description}</p>
        </div>

        {/* Services */}
        <div className="detail-section">
          <h3 className="detail-section-title">Services Offered</h3>
          <div className="detail-service-tags">
            {provider.tags.map(tag => (
              <span key={tag} className="detail-stag">{tag}</span>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="detail-section">
          <h3 className="detail-section-title">Customer Reviews</h3>
          <div className="reviews-list">
            {provider.reviews.map((rev, i) => (
              <div key={i} className="review-item">
                <div className="review-top">
                  <div className="review-avatar">{rev.name[0]}</div>
                  <div className="review-meta">
                    <span className="review-name">{rev.name}</span>
                    <StarRating rating={rev.rating} size={12} />
                  </div>
                  <span className="review-date">{rev.date}</span>
                </div>
                <p className="review-comment">"{rev.comment}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="detail-actions">
          <button className="action-btn action-btn--ghost">
            <Phone size={15} /> Call
          </button>
          <button className="action-btn action-btn--ghost">
            <MessageCircle size={15} /> Chat
          </button>
          <button
            className={`action-btn action-btn--primary ${!provider.available ? 'disabled' : ''}`}
            onClick={() => provider.available && onBook(provider)}
            disabled={!provider.available}
          >
            <Zap size={15} />
            {provider.available ? 'Book Now · ' + provider.price : 'Currently Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
}
