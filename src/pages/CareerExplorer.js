import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CAREER_PATHS } from '../data/mockData';
import './CareerExplorer.css';

const CATEGORIES = ['All', 'Technology', 'Healthcare', 'Legal', 'Design', 'Business', 'Finance', 'Education'];

export default function CareerExplorer() {
  const { savedCareers, toggleSaveCareer } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedCareer, setSelectedCareer] = useState(null);

  const filtered = CAREER_PATHS.filter(c =>
    (activeCategory === 'All' || c.category === activeCategory) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="career-explorer animate-fade-in">
      {/* Header */}
      <div className="explorer-header">
        <div>
          <h2>Explore Career Paths</h2>
          <p>Discover {CAREER_PATHS.length}+ career pathways with detailed insights</p>
        </div>
        <div className="search-bar" style={{ maxWidth: 300 }}>
          <span className="search-icon">🔍</span>
          <input
            placeholder="Search careers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Category filters */}
      <div className="scroll-x">
        <div className="category-filters">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Career cards grid */}
      <div className="careers-grid">
        {filtered.map((career, i) => (
          <div
            key={career.id}
            className={`career-card card-interactive animate-fade-in stagger-${(i % 4) + 1}`}
            onClick={() => setSelectedCareer(career)}
          >
            <div className="career-card-top">
              <div className="career-icon-wrap" style={{ background: `${career.color}15`, border: `1px solid ${career.color}30` }}>
                <span className="career-icon">{career.icon}</span>
              </div>
              <button
                className={`save-btn ${savedCareers.includes(career.id) ? 'saved' : ''}`}
                onClick={e => { e.stopPropagation(); toggleSaveCareer(career.id); }}
              >
                {savedCareers.includes(career.id) ? '❤️' : '🤍'}
              </button>
            </div>

            <div className="career-card-body">
              <div className="career-category" style={{ color: career.color }}>{career.category}</div>
              <h3 className="career-title">{career.title}</h3>
              <p className="career-desc">{career.description}</p>
            </div>

            <div className="career-card-stats">
              <div className="career-stat">
                <div className="career-stat-value">{career.avgSalary}</div>
                <div className="career-stat-label">Avg Salary</div>
              </div>
              <div className="career-stat-divider" />
              <div className="career-stat">
                <div className="career-stat-value" style={{ color: 'var(--accent-green)' }}>↑{career.growthRate}</div>
                <div className="career-stat-label">Growth</div>
              </div>
            </div>

            <div className="career-card-footer">
              <span className={`demand-badge demand-${career.demand.toLowerCase().replace(' ', '-')}`}>
                {career.demand} Demand
              </span>
              <span className="career-edu">{career.education.split(' ').slice(0, 2).join(' ')}...</span>
            </div>

            <div className="career-skills-preview">
              {career.skills.slice(0, 3).map((s, i) => <span key={i} className="tag">{s}</span>)}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No careers found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      )}

      {/* Career detail modal */}
      {selectedCareer && (
        <div className="modal-overlay" onClick={() => setSelectedCareer(null)}>
          <div className="modal career-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div className="career-icon-wrap" style={{ background: `${selectedCareer.color}15`, border: `1px solid ${selectedCareer.color}30` }}>
                  <span className="career-icon">{selectedCareer.icon}</span>
                </div>
                <div>
                  <h3 style={{ margin: 0 }}>{selectedCareer.title}</h3>
                  <span style={{ color: selectedCareer.color, fontSize: 13 }}>{selectedCareer.category}</span>
                </div>
              </div>
              <button className="modal-close" onClick={() => setSelectedCareer(null)}>✕</button>
            </div>

            <p style={{ margin: '16px 0' }}>{selectedCareer.description}</p>

            <div className="modal-stats">
              <div className="modal-stat"><div className="modal-stat-val">{selectedCareer.avgSalary}</div><div className="modal-stat-lbl">Avg Salary/yr</div></div>
              <div className="modal-stat"><div className="modal-stat-val" style={{ color: 'var(--accent-green)' }}>↑{selectedCareer.growthRate}</div><div className="modal-stat-lbl">Job Growth</div></div>
              <div className="modal-stat"><div className="modal-stat-val">{selectedCareer.demand}</div><div className="modal-stat-lbl">Market Demand</div></div>
            </div>

            <div className="divider" />

            <div className="modal-section">
              <div className="modal-section-title">Required Skills</div>
              <div className="skills-tags">
                {selectedCareer.skills.map((s, i) => <span key={i} className="tag">{s}</span>)}
              </div>
            </div>

            <div className="modal-section">
              <div className="modal-section-title">Career Roadmap</div>
              <div className="roadmap">
                {selectedCareer.roadmap.map((step, i) => (
                  <div key={i} className="roadmap-step">
                    <div className="roadmap-num" style={{ background: selectedCareer.color + '20', color: selectedCareer.color }}>{i + 1}</div>
                    <div className="roadmap-text">{step}</div>
                    {i < selectedCareer.roadmap.length - 1 && <div className="roadmap-arrow">→</div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="modal-section">
              <div className="modal-section-title">Top Companies</div>
              <div className="skills-tags">
                {selectedCareer.topCompanies.map((c, i) => <span key={i} className="tag">🏢 {c}</span>)}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                Find Counselors for {selectedCareer.title}
              </button>
              <button
                className={`btn ${savedCareers.includes(selectedCareer.id) ? 'btn-secondary' : 'btn-ghost'}`}
                onClick={() => toggleSaveCareer(selectedCareer.id)}
              >
                {savedCareers.includes(selectedCareer.id) ? '❤️ Saved' : '🤍 Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
