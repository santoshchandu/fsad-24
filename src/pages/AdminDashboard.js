import React, { useState } from 'react';
import { ADMIN_STATS, SESSIONS, COUNSELORS, CAREER_PATHS, RESOURCES } from '../data/mockData';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sessions, setSessions] = useState(SESSIONS);

  const stats = [
    { label: 'Total Users', value: ADMIN_STATS.totalUsers.toLocaleString(), change: '+12%', icon: '👥', color: 'var(--accent-cyan)' },
    { label: 'Active Sessions', value: ADMIN_STATS.activeSessions, change: '+8%', icon: '🎓', color: 'var(--accent-purple)' },
    { label: 'Resources Used', value: ADMIN_STATS.resourcesAccessed.toLocaleString(), change: '+24%', icon: '📚', color: 'var(--accent-yellow)' },
    { label: 'Satisfaction', value: `${ADMIN_STATS.satisfactionRate}%`, change: '+2%', icon: '⭐', color: 'var(--accent-green)' },
  ];

  const barData = [65, 80, 45, 90, 70, 85, 92];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="admin-dashboard animate-fade-in">
      {/* Admin Hero */}
      <div className="admin-hero">
        <div>
          <div className="badge badge-pink" style={{ marginBottom: 12 }}>Admin Console</div>
          <h2>Platform Overview</h2>
          <p>Monitor engagement, manage content, and optimize the career guidance platform.</p>
        </div>
        <div className="admin-hero-actions">
          <button className="btn btn-primary">+ Add Resource</button>
          <button className="btn btn-secondary">Export Report</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {stats.map((s, i) => (
          <div key={i} className={`stat-card animate-fade-in stagger-${i + 1}`} style={{ borderLeft: `3px solid ${s.color}` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 24 }}>{s.icon}</span>
              <span className="stat-change up">{s.change} this month</span>
            </div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tab navigation */}
      <div className="tab-nav" style={{ marginBottom: 24, maxWidth: 600 }}>
        {['overview', 'sessions', 'counselors', 'content'].map(tab => (
          <button key={tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="admin-grid">
          {/* Activity chart */}
          <div className="card">
            <div className="section-header">
              <div className="section-title">Weekly Activity</div>
              <span className="badge badge-cyan">This Week</span>
            </div>
            <div className="activity-chart">
              {barData.map((val, i) => (
                <div key={i} className="activity-col">
                  <div className="activity-bar-wrap">
                    <div
                      className="activity-bar"
                      style={{
                        height: `${val}%`,
                        background: `linear-gradient(180deg, var(--accent-cyan), var(--accent-purple))`
                      }}
                    />
                  </div>
                  <div className="activity-day">{days[i]}</div>
                  <div className="activity-val">{val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Top career paths */}
          <div className="card">
            <div className="section-header">
              <div className="section-title">Top Career Paths</div>
            </div>
            {CAREER_PATHS.slice(0, 5).map((c, i) => (
              <div key={i} className="top-career-row">
                <div className="top-career-rank">{i + 1}</div>
                <div className="top-career-icon" style={{ background: c.color + '20', color: c.color }}>{c.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{c.title}</div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${90 - i * 12}%`, background: c.color }} />
                  </div>
                </div>
                <div className="text-sm text-muted">{90 - i * 12}%</div>
              </div>
            ))}
          </div>

          {/* Quick metrics */}
          <div className="card">
            <div className="section-title" style={{ marginBottom: 20 }}>Platform Health</div>
            <div className="metric-list">
              {[
                { label: 'Avg Session Rating', value: `${ADMIN_STATS.avgSessionRating}/5.0`, good: true },
                { label: 'New Users This Month', value: `+${ADMIN_STATS.newUsersThisMonth.toLocaleString()}`, good: true },
                { label: 'Session Completion Rate', value: '87%', good: true },
                { label: 'Avg Response Time', value: '< 2 hours', good: true },
                { label: 'Counselor Utilization', value: '73%', good: true },
                { label: 'Resource Completion', value: '61%', good: false },
              ].map((m, i) => (
                <div key={i} className="metric-row">
                  <div className="metric-label">{m.label}</div>
                  <div className={`metric-value ${m.good ? 'good' : 'warn'}`}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent sessions */}
          <div className="card">
            <div className="section-header">
              <div className="section-title">Recent Sessions</div>
              <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab('sessions')}>View all</button>
            </div>
            {SESSIONS.slice(0, 4).map((s, i) => (
              <div key={i} className="session-row">
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{s.student}</div>
                  <div className="text-sm text-muted">{s.counselor}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className={`status ${s.status}`}>{s.status}</span>
                  <div className="text-xs text-muted" style={{ marginTop: 2 }}>{s.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'sessions' && (
        <div className="card">
          <div className="section-header">
            <div className="section-title">All Sessions</div>
            <span className="badge badge-cyan">{sessions.length} total</span>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Counselor</th>
                  <th>Topic</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sessions.map(s => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.student}</td>
                    <td>{s.counselor}</td>
                    <td className="text-muted">{s.topic}</td>
                    <td className="text-muted">{s.date}</td>
                    <td className="text-muted">{s.time}</td>
                    <td><span className={`status ${s.status}`}>{s.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm">View</button>
                        {s.status === 'pending' && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => setSessions(p => p.map(x => x.id === s.id ? { ...x, status: 'upcoming' } : x))}
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'counselors' && (
        <div className="card">
          <div className="section-header">
            <div className="section-title">Manage Counselors</div>
            <button className="btn btn-primary btn-sm">+ Add Counselor</button>
          </div>
          <div className="counselors-admin-grid">
            {COUNSELORS.map(c => (
              <div key={c.id} className="counselor-admin-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div className="avatar" style={{ background: `linear-gradient(135deg, ${c.color}, var(--accent-purple))` }}>
                    {c.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                    <div className="text-sm text-muted">{c.specialty}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span className="text-sm text-muted">{c.reviews} reviews</span>
                  <span className="stars" style={{ fontSize: 12 }}>★ {c.rating}</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Edit</button>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Profile</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'content' && (
        <div className="card">
          <div className="section-header">
            <div className="section-title">Career Resources</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-ghost btn-sm">Import</button>
              <button className="btn btn-primary btn-sm">+ New Resource</button>
            </div>
          </div>
          <div className="resources-admin-list">
            {RESOURCES.map(r => (
              <div key={r.id} className="resource-admin-row">
                <span style={{ fontSize: 24 }}>{r.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, marginBottom: 2 }}>{r.title}</div>
                  <div className="text-sm text-muted">{r.type} · {r.duration} · {r.enrolled.toLocaleString()} enrolled</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="stars" style={{ fontSize: 12 }}>★ {r.rating}</span>
                  <button className="btn btn-ghost btn-sm">Edit</button>
                  <button className="btn btn-ghost btn-sm" style={{ color: 'var(--accent-pink)' }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
