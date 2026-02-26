import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './LoginPage.css';

const DEMO_ACCOUNTS = {
  admin: { email: 'admin@pathwise.com', password: 'admin123', name: 'Alex Admin', role: 'admin' },
  user: { email: 'student@pathwise.com', password: 'student123', name: 'Emma Wilson', role: 'user' },
};

export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [selectedDemo, setSelectedDemo] = useState(null);
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleDemoLogin = (type) => {
    const account = DEMO_ACCOUNTS[type];
    setSelectedDemo(type);
    setForm({ email: account.email, password: account.password, name: account.name });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(r => setTimeout(r, 800));

    const match = Object.values(DEMO_ACCOUNTS).find(
      a => a.email === form.email && a.password === form.password
    );

    if (match) {
      login(match.role, { name: match.name, email: match.email });
      navigate(match.role === 'admin' ? '/admin' : '/dashboard');
    } else if (mode === 'register' && form.name && form.email && form.password) {
      login('user', { name: form.name, email: form.email });
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Try the demo accounts below.');
    }
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="bg-orb orb-1" />
        <div className="bg-orb orb-2" />
        <div className="bg-orb orb-3" />
        <div className="bg-grid" />
      </div>

      <div className="login-container">
        {/* Left panel */}
        <div className="login-left animate-fade-in">
          <div className="brand">
            <div className="brand-logo">⬡</div>
            <div className="brand-name">PathWise</div>
          </div>
          <div className="login-headline">
            <h1>Navigate Your<br /><span className="gradient-text">Future Career</span></h1>
            <p>Connect with expert counselors, explore career paths, and unlock your potential with personalized guidance.</p>
          </div>
          <div className="login-features">
            {[
              { icon: '🧭', text: '500+ Career Pathways' },
              { icon: '🎓', text: 'Expert Counselors' },
              { icon: '📈', text: 'Skills Assessment' },
              { icon: '📚', text: 'Learning Resources' },
            ].map((f, i) => (
              <div key={i} className="feature-chip" style={{ animationDelay: `${i * 0.1}s` }}>
                <span>{f.icon}</span> {f.text}
              </div>
            ))}
          </div>
          <div className="login-stats">
            <div className="login-stat">
              <div className="login-stat-value">15K+</div>
              <div className="login-stat-label">Students</div>
            </div>
            <div className="login-stat-divider" />
            <div className="login-stat">
              <div className="login-stat-value">98%</div>
              <div className="login-stat-label">Satisfaction</div>
            </div>
            <div className="login-stat-divider" />
            <div className="login-stat">
              <div className="login-stat-value">200+</div>
              <div className="login-stat-label">Counselors</div>
            </div>
          </div>
        </div>

        {/* Right panel - Form */}
        <div className="login-right animate-fade-in stagger-2">
          <div className="login-card">
            <div className="login-card-header">
              <h2>{mode === 'login' ? 'Welcome back' : 'Get started'}</h2>
              <p>{mode === 'login' ? 'Sign in to your account' : 'Create your free account'}</p>
            </div>

            {/* Demo accounts */}
            <div className="demo-section">
              <div className="demo-label">Quick Demo Access</div>
              <div className="demo-btns">
                <button
                  className={`demo-btn ${selectedDemo === 'user' ? 'active' : ''}`}
                  onClick={() => handleDemoLogin('user')}
                >
                  <span>🎓</span> Student
                </button>
                <button
                  className={`demo-btn admin ${selectedDemo === 'admin' ? 'active' : ''}`}
                  onClick={() => handleDemoLogin('admin')}
                >
                  <span>⚙️</span> Admin
                </button>
              </div>
            </div>

            <div className="login-divider"><span>or continue with email</span></div>

            <form onSubmit={handleSubmit} className="login-form">
              {mode === 'register' && (
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    required
                  />
                </div>
              )}
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  required
                />
              </div>

              {error && <div className="form-error">{error}</div>}

              <button type="submit" className="btn btn-primary btn-lg submit-btn" disabled={loading}>
                {loading ? <span className="spinner" /> : null}
                {loading ? 'Signing in...' : mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="login-toggle">
              {mode === 'login' ? (
                <span>Don't have an account? <button onClick={() => setMode('register')}>Sign up free</button></span>
              ) : (
                <span>Already have an account? <button onClick={() => setMode('login')}>Sign in</button></span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
