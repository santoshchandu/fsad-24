import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CAREER_PATHS, COUNSELORS, RESOURCES } from '../data/mockData';
import './Dashboard.css';

export default function UserDashboard() {
  const { currentUser, savedCareers, bookedSessions } = useApp();
  const navigate = useNavigate();

  const upcomingSession = bookedSessions[bookedSessions.length - 1];
  const recommendedCareers = CAREER_PATHS.slice(0, 3);
  const topCounselor = COUNSELORS[0];

  return (
    <div className="dashboard animate-fade-in">
      {/* Hero greeting */}
      <div className="dashboard-hero">
        <div className="hero-content">
          <div className="greeting-badge">
            <span className="greeting-dot" />
            Good day, {currentUser?.name?.split(' ')[0] || 'Student'}
          </div>
          <h1>Your Career Journey<br />Starts <span className="gradient-text">Here</span></h1>
          <p>You have {savedCareers.length} saved career paths and {bookedSessions.length} upcoming sessions.</p>
          <div className="hero-ctas">
            <button className="btn btn-primary" onClick={() => navigate('/careers')}>
              🧭 Explore Careers
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/counselors')}>
              🎓 Book a Session
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="career-orbit">
            {['💻', '🏥', '⚖️', '🎨', '📊', '💰'].map((icon, i) => (
              <div key={i} className="orbit-icon" style={{ '--i': i }}>
                <div className="orbit-inner">{icon}</div>
              </div>
            ))}
            <div className="orbit-center">🌟</div>
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid-4 quick-stats">
        {[
          { label: 'Careers Saved', value: savedCareers.length, icon: '❤️', color: 'var(--accent-pink)' },
          { label: 'Sessions Booked', value: bookedSessions.length, icon: '📅', color: 'var(--accent-cyan)' },
          { label: 'Resources Accessed', value: 12, icon: '📚', color: 'var(--accent-yellow)' },
          { label: 'Profile Complete', value: '75%', icon: '✅', color: 'var(--accent-green)' },
        ].map((stat, i) => (
          <div key={i} className={`stat-card animate-fade-in stagger-${i + 1}`}>
            <div className="stat-icon" style={{ color: stat.color }}>{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Recommended careers */}
        <div className="card">
          <div className="section-header">
            <div className="section-title">Recommended for You</div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/careers')}>View all →</button>
          </div>
          <div className="career-list">
            {recommendedCareers.map(career => (
              <div key={career.id} className="career-list-item" onClick={() => navigate('/careers')}>
                <div className="career-list-icon" style={{ background: `${career.color}20`, color: career.color }}>
                  {career.icon}
                </div>
                <div className="career-list-info">
                  <div className="career-list-title">{career.title}</div>
                  <div className="career-list-meta">
                    <span className="badge badge-cyan">{career.demand}</span>
                    <span className="text-sm text-muted">{career.avgSalary}/yr</span>
                  </div>
                </div>
                <div className="career-list-growth" style={{ color: 'var(--accent-green)' }}>
                  ↑{career.growthRate}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills assessment */}
        <div className="card">
          <div className="section-header">
            <div className="section-title">Skills Profile</div>
            <span className="badge badge-yellow">75% complete</span>
          </div>
          <div className="skills-list">
            {[
              { skill: 'Analytical Thinking', score: 85 },
              { skill: 'Communication', score: 72 },
              { skill: 'Technical Aptitude', score: 90 },
              { skill: 'Creative Thinking', score: 65 },
              { skill: 'Leadership', score: 58 },
            ].map((s, i) => (
              <div key={i} className="skill-row">
                <div className="skill-row-header">
                  <span className="skill-name">{s.skill}</span>
                  <span className="skill-score">{s.score}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${s.score}%` }} />
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-ghost btn-sm" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
            Take Full Assessment
          </button>
        </div>

        {/* Featured counselor */}
        <div className="card counselor-spotlight">
          <div className="section-header">
            <div className="section-title">Featured Counselor</div>
            <span className="badge badge-green">Available Today</span>
          </div>
          <div className="counselor-featured">
            <div className="avatar avatar-lg" style={{ background: `linear-gradient(135deg, ${topCounselor.color}, var(--accent-purple))`, fontSize: '1.2rem' }}>
              {topCounselor.avatar}
            </div>
            <div>
              <div className="counselor-name">{topCounselor.name}</div>
              <div className="counselor-spec">{topCounselor.specialty}</div>
              <div className="stars">{'★'.repeat(5)}</div>
              <div className="text-sm text-muted">{topCounselor.rating} · {topCounselor.reviews} reviews</div>
            </div>
          </div>
          <p style={{ fontSize: 13, marginTop: 12 }}>{topCounselor.bio}</p>
          <div className="expertise-tags">
            {topCounselor.expertise.map((e, i) => <span key={i} className="tag">{e}</span>)}
          </div>
          <button className="btn btn-primary" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}
            onClick={() => navigate('/counselors')}>
            Book a Session · {topCounselor.sessionPrice}
          </button>
        </div>

        {/* Upcoming session or CTA */}
        <div className="card session-card">
          <div className="section-title" style={{ marginBottom: 16 }}>
            {upcomingSession ? 'Upcoming Session' : 'No Sessions Booked'}
          </div>
          {upcomingSession ? (
            <div className="upcoming-session">
              <div className="session-info">
                <div className="session-date-badge">
                  <div className="session-day">15</div>
                  <div className="session-month">FEB</div>
                </div>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>with {upcomingSession.counselorName}</div>
                  <div className="text-sm text-muted">{upcomingSession.date} · {upcomingSession.time}</div>
                  <span className="status upcoming">upcoming</span>
                </div>
              </div>
              <div className="divider" />
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Join Session</button>
                <button className="btn btn-ghost btn-sm">Reschedule</button>
              </div>
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '30px 0' }}>
              <div className="empty-icon">📅</div>
              <p>Book a session with a career counselor to get personalized guidance</p>
              <button className="btn btn-primary btn-sm" style={{ marginTop: 16 }} onClick={() => navigate('/counselors')}>
                Browse Counselors
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Resources section */}
      <div className="card" style={{ marginTop: 24 }}>
        <div className="section-header">
          <div className="section-title">Continue Learning</div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/resources')}>All resources →</button>
        </div>
        <div className="grid-3">
          {RESOURCES.slice(0, 3).map(r => (
            <div key={r.id} className="resource-mini card-interactive" style={{ cursor: 'pointer', background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '16px' }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{r.icon}</div>
              <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 14 }}>{r.title}</div>
              <div className="text-sm text-muted">{r.type} · {r.duration}</div>
              <div className="stars" style={{ marginTop: 8, fontSize: 12 }}>{'★'.repeat(Math.floor(r.rating))} <span className="text-muted text-xs">{r.rating}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
