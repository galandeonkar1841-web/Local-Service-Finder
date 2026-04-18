import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, CheckCircle, ChevronRight, Zap } from 'lucide-react';
import './BookingModal.css';

const TIME_SLOTS = [
  '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM'
];

const TODAY = new Date();
const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(TODAY);
  d.setDate(TODAY.getDate() + i);
  return d;
});

const formatDate = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
const formatDateShort = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

export default function BookingModal({ provider, onClose }) {
  const [step, setStep] = useState(1); // 1: select, 2: details, 3: confirm
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [booked, setBooked] = useState(false);

  if (!provider) return null;

  const canNext1 = selectedDate && selectedTime;
  const canNext2 = address.trim().length > 5;

  const handleConfirm = () => {
    setBooked(true);
  };

  return (
    <div className="booking-overlay" onClick={onClose}>
      <div className="booking-modal" onClick={e => e.stopPropagation()}>
        <button className="booking-close" onClick={onClose}><X size={16} /></button>

        {!booked ? (
          <>
            {/* Progress */}
            <div className="booking-progress">
              {['Schedule', 'Address', 'Confirm'].map((s, i) => (
                <div key={s} className={`progress-step ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
                  <div className="step-circle">{step > i + 1 ? '✓' : i + 1}</div>
                  <span className="step-label">{s}</span>
                </div>
              ))}
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${((step - 1) / 2) * 100}%` }} />
              </div>
            </div>

            {/* Provider Info */}
            <div className="booking-provider">
              <div className="bp-avatar" style={{ background: `${provider.avatarColor}22`, color: provider.avatarColor }}>
                {provider.avatar}
              </div>
              <div>
                <div className="bp-name">{provider.name}</div>
                <div className="bp-price">{provider.price} {provider.priceNote}</div>
              </div>
            </div>

            {/* Step 1: Date & Time */}
            {step === 1 && (
              <div className="booking-step">
                <h3 className="step-title"><Calendar size={16} /> Choose Date & Time</h3>

                <div className="date-grid">
                  {DATES.map((d, i) => (
                    <button
                      key={i}
                      className={`date-chip ${selectedDate === i ? 'active' : ''}`}
                      onClick={() => setSelectedDate(i)}
                    >
                      <span className="date-day">{i === 0 ? 'Today' : formatDate(d).split(',')[0]}</span>
                      <span className="date-num">{formatDateShort(d)}</span>
                    </button>
                  ))}
                </div>

                <h4 className="time-heading"><Clock size={14} /> Available Slots</h4>
                <div className="time-grid">
                  {TIME_SLOTS.map(t => (
                    <button
                      key={t}
                      className={`time-chip ${selectedTime === t ? 'active' : ''}`}
                      onClick={() => setSelectedTime(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Address */}
            {step === 2 && (
              <div className="booking-step">
                <h3 className="step-title"><MapPin size={16} /> Service Address</h3>
                <div className="field">
                  <label>Full Address</label>
                  <textarea
                    placeholder="Flat no, Building name, Street, Area..."
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="field">
                  <label>Additional Notes (Optional)</label>
                  <textarea
                    placeholder="Any specific instructions for the service provider..."
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    rows={2}
                  />
                </div>
                <div className="selected-summary">
                  <span>📅 {selectedDate === 0 ? 'Today' : formatDate(DATES[selectedDate])}</span>
                  <span>🕐 {selectedTime}</span>
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div className="booking-step">
                <h3 className="step-title">Review Booking</h3>
                <div className="confirm-card">
                  <div className="confirm-row"><span>Provider</span><strong>{provider.name}</strong></div>
                  <div className="confirm-row"><span>Date</span><strong>{selectedDate === 0 ? 'Today' : formatDate(DATES[selectedDate])}</strong></div>
                  <div className="confirm-row"><span>Time</span><strong>{selectedTime}</strong></div>
                  <div className="confirm-row"><span>Address</span><strong>{address}</strong></div>
                  {notes && <div className="confirm-row"><span>Notes</span><strong>{notes}</strong></div>}
                  <div className="confirm-row total"><span>Estimated Cost</span><strong className="highlight">{provider.price} {provider.priceNote}</strong></div>
                </div>
                <p className="confirm-note">
                  * Final charges may vary based on actual work. Payment is collected after service completion.
                </p>
              </div>
            )}

            {/* Navigation */}
            <div className="booking-nav">
              {step > 1 && (
                <button className="nav-btn nav-back" onClick={() => setStep(s => s - 1)}>
                  ← Back
                </button>
              )}
              {step < 3 ? (
                <button
                  className={`nav-btn nav-next ${(step === 1 ? !canNext1 : !canNext2) ? 'disabled' : ''}`}
                  disabled={step === 1 ? !canNext1 : !canNext2}
                  onClick={() => setStep(s => s + 1)}
                >
                  Continue <ChevronRight size={15} />
                </button>
              ) : (
                <button className="nav-btn nav-confirm" onClick={handleConfirm}>
                  <Zap size={15} /> Confirm Booking
                </button>
              )}
            </div>
          </>
        ) : (
          /* Success State */
          <div className="booking-success">
            <div className="success-icon">
              <CheckCircle size={52} />
            </div>
            <h2 className="success-title">Booking Confirmed!</h2>
            <p className="success-sub">
              <strong>{provider.name}</strong> will arrive at<br />
              {selectedDate === 0 ? 'Today' : formatDate(DATES[selectedDate])} · {selectedTime}
            </p>
            <div className="success-id">
              Booking ID: <strong>#NF{Math.random().toString(36).substr(2, 6).toUpperCase()}</strong>
            </div>
            <button className="success-btn" onClick={onClose}>Done</button>
          </div>
        )}
      </div>
    </div>
  );
}
