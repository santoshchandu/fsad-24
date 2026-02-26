import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Layout.css';

const NAV_USER = [
  { path: '/dashboard', icon: '⊞', label: 'Dashboard' },
  { path: '/careers', icon: '🧭', label: 'Explore Careers' },
  { path: '/counselors', icon: '🎓', label: 'Counselors' },
  { path: '/resources', icon: '📚', label: 'Resources' },
  { path: '/profile', icon: '👤', label: 'My Profile' },
];

const NAV_ADMIN = [
  { path: '/admin', icon: '⊞', label: 'Overview' },
  { path: '/careers', icon: '🧭', label: 'Career Paths' },
  { path: '/counselors', icon: '🎓', label: 'Counselors' },
  { path: '/resources', icon: '📚', label: 'Resources' },
  { path: '/profile', icon: '⚙️', label: 'Settings' },
];

export default function Layout({ children }) {
  const { currentUser, currentRole, notifications, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifs, setShowNotifs] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = currentRole === 'admin' ? NAV_ADMIN : NAV_USER;
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      {/* Mobile overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-mark">⬡</div>
          <div>
            <div className="logo-text">PathWise</div>
            <div className="logo-sub">{currentRole === 'admin' ? 'Admin Console' : 'Career Platform'}</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <button
              key={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => { navigate(item.path); setSidebarOpen(false); }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {location.pathname === item.path && <span className="nav-active-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="avatar" style={{ background: 'linear-gradient(135deg, #00D4FF, #A78BFA)' }}>
              {currentUser?.name?.charAt(0) || 'U'}
            </div>
            <div className="user-details">
              <div className="user-name">{currentUser?.name || 'User'}</div>
              <div className="user-role">{currentRole === 'admin' ? 'Administrator' : 'Student'}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Logout">⟵</button>
        </div>
      </aside>

      {/* Main content */}
      <div className="main-wrapper">
        {/* Top bar */}
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          <div className="topbar-title">
            {navItems.find(n => n.path === location.pathname)?.label || 'PathWise'}
          </div>
          <div className="topbar-actions">
            <div className="notif-wrapper">
              <button className="icon-btn" onClick={() => setShowNotifs(!showNotifs)}>
                🔔
                {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
              </button>
              {showNotifs && (
                <div className="notif-dropdown">
                  <div className="notif-header">Notifications</div>
                  {notifications.length === 0 ? (
                    <div className="notif-empty">No notifications</div>
                  ) : notifications.map(n => (
                    <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                      <div className="notif-msg">{n.message}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {currentRole === 'admin' && (
              <span className="badge badge-pink" style={{ fontSize: '11px' }}>Admin</span>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}
