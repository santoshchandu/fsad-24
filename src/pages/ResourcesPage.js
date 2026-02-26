import React, { useState } from 'react';
import { RESOURCES } from '../data/mockData';
import './ResourcesPage.css';

const TYPE_FILTERS = ['All', 'Video Course', 'Guide', 'Practice Set', 'Workshop', 'Webinar'];

export default function ResourcesPage() {
  const [activeType, setActiveType] = useState('All');
  const [search, setSearch] = useState('');
  const [accessed, setAccessed] = useState([]);

  const filtered = RESOURCES.filter(r =>
    (activeType === 'All' || r.type === activeType) &&
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  const typeColors = {
    'Video Course': 'badge-pink',
    'Guide': 'badge-cyan',
    'Practice Set': 'badge-yellow',
    'Workshop': 'badge-green',
    'Webinar': 'badge-purple'
  };

  return (
    <div className="resources-page animate-fade-in">
      <div className="page-header">
        <div>
          <h2>Learning Resources</h2>
          <p>Curated content to boost your career readiness</p>
        </div>
        <div className="search-bar" style={{ maxWidth: 280 }}>
          <span className="search-icon">🔍</span>
          <input placeholder="Search resources..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Stats banner */}
      <div className="resources-banner">
        {[
          { value: '50+', label: 'Resources' },
          { value: '45K+', label: 'Learners' },
          { value: '4.8★', label: 'Avg Rating' },
          { value: 'Free', label: 'Access' },
        ].map((s, i) => (
          <div key={i} className="banner-stat">
            <div className="banner-stat-value">{s.value}</div>
            <div className="banner-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="scroll-x" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 8, minWidth: 'max-content' }}>
          {TYPE_FILTERS.map(t => (
            <button
              key={t}
              className={`cat-btn ${activeType === t ? 'active' : ''}`}
              onClick={() => setActiveType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Resources grid */}
      <div className="resources-grid">
        {filtered.map((resource, i) => (
          <div key={resource.id} className={`resource-card card card-interactive animate-fade-in stagger-${(i % 4) + 1}`}>
            <div className="resource-icon-area">
              <div className="resource-emoji">{resource.icon}</div>
              <div className={`badge ${typeColors[resource.type] || 'badge-cyan'}`}>{resource.type}</div>
            </div>

            <div className="resource-info">
              <h3 className="resource-title">{resource.title}</h3>
              <p className="resource-desc">{resource.description}</p>
            </div>

            <div className="resource-meta">
              <span className="meta-item">⏱ {resource.duration}</span>
              <span className="meta-item">📊 {resource.level}</span>
              <span className="meta-item">👥 {resource.enrolled.toLocaleString()}</span>
            </div>

            <div className="resource-footer">
              <div className="resource-rating">
                <span className="stars">{'★'.repeat(Math.floor(resource.rating))}</span>
                <span className="rating-val">{resource.rating}</span>
              </div>
              <button
                className={`btn btn-sm ${accessed.includes(resource.id) ? 'btn-secondary' : 'btn-primary'}`}
                onClick={() => setAccessed(p => p.includes(resource.id) ? p : [...p, resource.id])}
              >
                {accessed.includes(resource.id) ? '✓ Accessed' : 'Access Now'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3>No resources found</h3>
          <p>Try changing your filters</p>
        </div>
      )}
    </div>
  );
}
