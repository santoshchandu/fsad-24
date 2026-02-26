import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CAREER_PATHS } from '../data/mockData';
import './ProfilePage.css';

export default function ProfilePage() {
  const { currentUser, currentRole, savedCareers, bookedSessions, toggleSaveCareer } = useApp();
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    bio: 'Passionate about technology and looking to break into software engineering.',
    location: 'San Francisco, CA',
    education: 'B.S. Computer Science (2025)',
    interests: ['Technology', 'Design', 'Finance'],
  });
  const [saved, setSaved] = useState(false);

  const mySavedCareers = CAREER_PATHS.filter(c => savedCareers.includes(c.id));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="profile-page animate-fade-in">
      {/* Profile Header */}
      <div className="profile-header card">
        <div className="profile-avatar-area">
          <div className="profile-avatar" style={{ background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))' }}>
            {profile.name.charAt(0)}
          </div>
          <div className="profile-badge">{currentRole === 'admin' ? '⚙️ Admin' : '🎓 Student'}</div>
        </div>
        <div className="profile-header-info">
          <h2>{profile.name}</h2>
          <div className="text-muted">{profile.email}</div>
          <div className="profile-chips">
            <span className="tag">📍 {profile.location}</span>
            <span className="tag">🎓 {profile.education}</span>
            <span className="tag">🗓 Joined Feb 2024</span>
          </div>
        </div>
        <div className="profile-header-stats">
          <div className="pstat">
            <div className="pstat-val">{savedCareers.length}</div>
            <div className="pstat-lbl">Saved Careers</div>
          </div>
          <div className="pstat">
            <div className="pstat-val">{bookedSessions.length}</div>
            <div className="pstat-lbl">Sessions</div>
          </div>
          <div className="pstat">
            <div className="pstat-val">75%</div>
            <div className="pstat-lbl">Complete</div>
          </div>
        </div>
      </div>

      {/* Profile completion bar */}
      <div className="card completion-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Profile Completion</span>
          <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>75%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '75%' }} />
        </div>
        <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { label: 'Basic Info', done: true },
            { label: 'Education', done: true },
            { label: 'Skills', done: true },
            { label: 'Assessment', done: false },
          ].map((item, i) => (
            <span key={i} className={`completion-check ${item.done ? 'done' : ''}`}>
              {item.done ? '✓' : '○'} {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* Tab nav */}
      <div className="tab-nav" style={{ marginBottom: 24, maxWidth: 500 }}>
        {['profile', 'careers', 'sessions', 'settings'].map(tab => (
          <button key={tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <div className="profile-grid">
          <div className="card">
            <div className="section-title" style={{ marginBottom: 20 }}>Personal Information</div>
            <div className="form-fields">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label>Bio</label>
                <textarea value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} style={{ height: 80, resize: 'none' }} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Location</label>
                  <input value={profile.location} onChange={e => setProfile(p => ({ ...p, location: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label>Education</label>
                  <input value={profile.education} onChange={e => setProfile(p => ({ ...p, education: e.target.value }))} />
                </div>
              </div>
              <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: 8 }}>
                {saved ? '✓ Saved!' : 'Save Changes'}
              </button>
            </div>
          </div>

          <div className="card">
            <div className="section-title" style={{ marginBottom: 20 }}>Career Interests</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
              {['Technology', 'Healthcare', 'Finance', 'Design', 'Law', 'Education', 'Marketing', 'Engineering'].map(interest => (
                <button
                  key={interest}
                  className={`interest-btn ${profile.interests.includes(interest) ? 'active' : ''}`}
                  onClick={() => setProfile(p => ({
                    ...p,
                    interests: p.interests.includes(interest)
                      ? p.interests.filter(i => i !== interest)
                      : [...p.interests, interest]
                  }))}
                >
                  {interest}
                </button>
              ))}
            </div>

            <div className="divider" />
            <div className="section-title" style={{ margin: '16px 0' }}>Skills</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { name: 'Python', level: 85 },
                { name: 'Data Analysis', level: 70 },
                { name: 'Communication', level: 90 },
                { name: 'Problem Solving', level: 80 },
              ].map((s, i) => (
                <div key={i} className="skill-row">
                  <div className="skill-row-header">
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-score">{s.level}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'careers' && (
        <div>
          {mySavedCareers.length > 0 ? (
            <div className="grid-auto">
              {mySavedCareers.map(career => (
                <div key={career.id} className="card card-interactive">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div className="career-icon-sm" style={{ background: career.color + '20', color: career.color }}>
                      {career.icon}
                    </div>
                    <button
                      className="save-btn saved"
                      onClick={() => toggleSaveCareer(career.id)}
                    >❤️</button>
                  </div>
                  <div style={{ color: career.color, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{career.category}</div>
                  <h3 style={{ marginBottom: 8, fontSize: '1rem' }}>{career.title}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                    <span className="text-sm text-muted">{career.avgSalary}/yr</span>
                    <span style={{ fontSize: 13, color: 'var(--accent-green)', fontWeight: 600 }}>↑{career.growthRate}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state card">
              <div className="empty-icon">❤️</div>
              <h3>No saved careers yet</h3>
              <p>Explore career paths and save the ones that interest you</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'sessions' && (
        <div className="card">
          <div className="section-title" style={{ marginBottom: 20 }}>My Sessions</div>
          {bookedSessions.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {bookedSessions.map((s, i) => (
                <div key={i} className="session-item">
                  <div className="session-item-icon">📅</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>with {s.counselorName}</div>
                    <div className="text-sm text-muted">{s.date} · {s.time}</div>
                    <div className="text-sm" style={{ color: 'var(--accent-cyan)', marginTop: 2 }}>{s.topic}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="status upcoming">upcoming</span>
                    <div className="text-sm" style={{ color: 'var(--accent-cyan)', marginTop: 4 }}>{s.price}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📅</div>
              <h3>No sessions yet</h3>
              <p>Book a session with a career counselor to get personalized guidance</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="profile-grid">
          <div className="card">
            <div className="section-title" style={{ marginBottom: 20 }}>Notifications</div>
            {[
              { label: 'Session reminders', desc: 'Get notified before upcoming sessions' },
              { label: 'New resources', desc: 'Be informed when new content is added' },
              { label: 'Career matches', desc: 'Receive personalized career suggestions' },
              { label: 'Newsletter', desc: 'Weekly career insights and tips' },
            ].map((setting, i) => (
              <div key={i} className="setting-row">
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{setting.label}</div>
                  <div className="text-sm text-muted">{setting.desc}</div>
                </div>
                <div className="toggle-switch">
                  <input type="checkbox" id={`s${i}`} defaultChecked={i < 3} />
                  <label htmlFor={`s${i}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="section-title" style={{ marginBottom: 20 }}>Privacy & Security</div>
            {[
              { label: 'Profile visibility', desc: 'Make your profile visible to counselors' },
              { label: 'Two-factor auth', desc: 'Add extra security to your account' },
              { label: 'Activity tracking', desc: 'Allow us to improve recommendations' },
            ].map((setting, i) => (
              <div key={i} className="setting-row">
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{setting.label}</div>
                  <div className="text-sm text-muted">{setting.desc}</div>
                </div>
                <div className="toggle-switch">
                  <input type="checkbox" id={`p${i}`} defaultChecked={i === 0} />
                  <label htmlFor={`p${i}`} />
                </div>
              </div>
            ))}
            <div className="divider" />
            <button className="btn btn-ghost btn-sm" style={{ color: 'var(--accent-pink)' }}>Delete Account</button>
          </div>
        </div>
      )}
    </div>
  );
}
