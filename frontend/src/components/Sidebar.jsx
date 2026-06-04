import './Sidebar.css';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Sidebar() {
  const [platformFilter, setPlatformFilter] = useState(null);

  const platforms = [
    { name: 'netflix', id: 'netflix', color: '#e50914', label: 'Netflix' },
    { name: 'prime', id: 'prime', color: '#00a8e0', label: 'Prime Video' },
    { name: 'hotstar', id: 'hotstar', color: '#113ccf', label: 'Hotstar' },
    { name: 'sunnxt', id: 'sunnxt', color: '#1ce783', label: 'sunnxt' },
    { name: 'zee5', id: 'zee5', color: '#ff6b35', label: 'Zee5' },
    { name: 'sonyliv', id: 'sonyliv', color: '#ff0000', label: 'SonyLiv' }
  ];

  const navItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboards', path: '/dashboard' },
    { id: 'recommendations', icon: '✨', label: 'Recommendations', path: '/recommendations' },
    { id: 'analytics', icon: '📈', label: 'Analytics', path: '/analytics' },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-mark">STREAM INTELLIGENCE</div>
        <div className="logo-sub">Analytics & Recommendation Platform</div>
        <img src={logo} width="100" height="100" alt="Logo" className="logo-img" />
        <div className="platform-dots">
          {platforms.map((p) => (
            <span
              key={p.name}
              className="pdot"
              style={{ backgroundColor: p.color }}
              title={p.label}
              onClick={() => setPlatformFilter(p.name)}
            />
          ))}
          <span className="pdot-label">6 Sources</span>
        </div>
      </div>

      <nav className="nav">
        <div className="nav-section">Main</div>
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="user-panel">
        <div className="user-section-title">User</div>
        <div className="user-profile">
          <div className="user-avatar">U</div>
          <div>
            <div className="user-name">Admin User</div>
            <div className="user-role">Analytics Manager</div>
          </div>
        </div>
      </div>

      <div className="etl-status">
        <div className="uppercase">ETL Pipeline</div>
        <div className="status-item">
          <div className="pulse-animation status-dot" style={{ backgroundColor: 'var(--green)' }} />
          <span>Pandas processing</span>
        </div>
        <div className="status-item">
          <div className="pulse-animation status-dot" style={{ backgroundColor: 'var(--green)' }} />
          <span>MySQL sync</span>
        </div>
        <div className="status-item">
          <div className="pulse-animation status-dot" style={{ backgroundColor: 'var(--amber)' }} />
          <span>FastAPI serving</span>
        </div>
      </div>
    </aside>
  );
}
