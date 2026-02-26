import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { COUNSELORS } from '../data/mockData';
import './CounselorsPage.css';

const TIME_SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'];
const DATES = ['Feb 26', 'Feb 27', 'Feb 28', 'Mar 1', 'Mar 2', 'Mar 3'];

export default function CounselorsPage() {
  const { bookSession } = useApp();
  const [selectedCounselor, setSelectedCounselor] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({ date: '', time: '', topic: '' });
  const [bookingDone, setBookingDone] = useState(false);
  const [search, setSearch] = useState('');
  const [filterSpec, setFilterSpec] = useState('All');

  const specialties = ['All', ...new Set(COUNSELORS.map(c => c.specialty))];

  const filtered = COUNSELORS.filter(c =>
    (filterSpec === 'All' || c.specialty === filterSpec) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleBook = () => {
    bookSession({
      counselorName: selectedCounselor.name,
      counselorId: selectedCounselor.id,
      date: bookingData.date,
      time: bookingData.time,
      topic: bookingData.topic,
      price: selectedCounselor.sessionPrice
    });
    setBookingDone(true);
  };

  const resetBooking = () => {
    setSelectedCounselor(null);
    setBookingStep(1);
    setBookingData({ date: '', time: '', topic: '' });
    setBookingDone(false);
  };

  return (
    <div className="counselors-page animate-fade-in">
      <div className="page-header">
        <div>
          <h2>Find Your Counselor</h2>
          <p>Connect with expert career counselors for personalized guidance</p>
        </div>
        <div className="search-bar" style={{ maxWidth: 280 }}>
          <span className="search-icon">🔍</span>
          <input placeholder="Search counselors..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="scroll-x" style={{ marginBottom: 24 }}>
        <div className="category-filters" style={{ margin: 0 }}>
          {specialties.map(s => (
            <button key={s} className={`cat-btn ${filterSpec === s ? 'active' : ''}`} onClick={() => setFilterSpec(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="counselors-grid">
        {filtered.map((counselor, i) => (
          <div key={counselor.id} className={`counselor-card card animate-fade-in stagger-${(i % 4) + 1}`}>
            <div className="counselor-card-header">
              <div className="avatar avatar-xl" style={{ background: `linear-gradient(135deg, ${counselor.color}, var(--accent-purple))`, fontSize: '1.3rem' }}>
                {counselor.avatar}
              </div>
              <div className="counselor-avail">
                <span className="status upcoming">available</span>
                <span className="text-xs text-muted">{counselor.nextAvailable}</span>
              </div>
            </div>

            <div className="counselor-info">
              <h3>{counselor.name}</h3>
              <div className="counselor-spec-label">{counselor.specialty}</div>
              <div className="counselor-meta">
                <span className="stars" style={{ fontSize: '13px' }}>{'★'.repeat(Math.floor(counselor.rating))}</span>
                <span className="text-sm" style={{ color: 'var(--accent-yellow)' }}>{counselor.rating}</span>
                <span className="text-sm text-muted">({counselor.reviews} reviews)</span>
              </div>
              <div className="text-sm text-muted">{counselor.experience} experience</div>
            </div>

            <p className="counselor-bio">{counselor.bio}</p>

            <div className="expertise-tags">
              {counselor.expertise.map((e, i) => <span key={i} className="tag">{e}</span>)}
            </div>

            <div className="counselor-card-footer">
              <div className="counselor-price">{counselor.sessionPrice}</div>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => { setSelectedCounselor(counselor); setBookingDone(false); setBookingStep(1); }}
              >
                Book Session
              </button>
            </div>

            <div className="availability">
              <span className="text-xs text-muted">Available: {counselor.availability}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedCounselor && (
        <div className="modal-overlay" onClick={resetBooking}>
          <div className="modal booking-modal" onClick={e => e.stopPropagation()}>
            {bookingDone ? (
              <div className="booking-success">
                <div className="success-icon">🎉</div>
                <h3>Session Booked!</h3>
                <p>Your session with <strong>{selectedCounselor.name}</strong> on <strong>{bookingData.date}</strong> at <strong>{bookingData.time}</strong> is confirmed.</p>
                <div className="booking-confirm-card">
                  <div className="avatar" style={{ background: `linear-gradient(135deg, ${selectedCounselor.color}, var(--accent-purple))`, fontSize: '1rem' }}>
                    {selectedCounselor.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{selectedCounselor.name}</div>
                    <div className="text-sm text-muted">{bookingData.date} · {bookingData.time}</div>
                    <div className="text-sm" style={{ color: 'var(--accent-cyan)' }}>{selectedCounselor.sessionPrice}</div>
                  </div>
                </div>
                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={resetBooking}>
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="booking-header">
                  <div>
                    <h3>Book a Session</h3>
                    <div className="text-sm text-muted">with {selectedCounselor.name}</div>
                  </div>
                  <button className="modal-close" onClick={resetBooking}>✕</button>
                </div>

                <div className="booking-steps">
                  {[1, 2, 3].map(s => (
                    <div key={s} className={`booking-step-indicator ${s <= bookingStep ? 'active' : ''}`}>
                      <div className="step-num">{s}</div>
                      <div className="step-lbl">{['Date', 'Time', 'Topic'][s - 1]}</div>
                    </div>
                  ))}
                </div>

                {bookingStep === 1 && (
                  <div className="booking-content">
                    <div className="booking-section-title">Select a Date</div>
                    <div className="date-grid">
                      {DATES.map(d => (
                        <button
                          key={d}
                          className={`date-btn ${bookingData.date === d ? 'active' : ''}`}
                          onClick={() => setBookingData(p => ({ ...p, date: d }))}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                    <button
                      className="btn btn-primary"
                      disabled={!bookingData.date}
                      onClick={() => setBookingStep(2)}
                      style={{ width: '100%', justifyContent: 'center', marginTop: 20 }}
                    >
                      Next →
                    </button>
                  </div>
                )}

                {bookingStep === 2 && (
                  <div className="booking-content">
                    <div className="booking-section-title">Select a Time</div>
                    <div className="time-grid">
                      {TIME_SLOTS.map(t => (
                        <button
                          key={t}
                          className={`time-btn ${bookingData.time === t ? 'active' : ''}`}
                          onClick={() => setBookingData(p => ({ ...p, time: t }))}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                      <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setBookingStep(1)}>← Back</button>
                      <button className="btn btn-primary" disabled={!bookingData.time} onClick={() => setBookingStep(3)} style={{ flex: 1, justifyContent: 'center' }}>Next →</button>
                    </div>
                  </div>
                )}

                {bookingStep === 3 && (
                  <div className="booking-content">
                    <div className="booking-section-title">What would you like to discuss?</div>
                    <div className="topic-suggestions">
                      {['Career change advice', 'Resume review', 'Interview prep', 'Salary negotiation', 'Industry insights'].map(t => (
                        <button
                          key={t}
                          className={`topic-chip ${bookingData.topic === t ? 'active' : ''}`}
                          onClick={() => setBookingData(p => ({ ...p, topic: t }))}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <textarea
                      placeholder="Or describe your topic in detail..."
                      value={bookingData.topic}
                      onChange={e => setBookingData(p => ({ ...p, topic: e.target.value }))}
                      style={{ marginTop: 12, height: 80, resize: 'none' }}
                    />
                    <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                      <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setBookingStep(2)}>← Back</button>
                      <button className="btn btn-primary" disabled={!bookingData.topic} onClick={handleBook} style={{ flex: 1, justifyContent: 'center' }}>
                        Confirm Booking
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
