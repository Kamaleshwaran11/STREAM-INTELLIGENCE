import './Topbar.css';

export default function Topbar({ title = 'Analytics Dashboard', subtitle = '', user = 'admin@streamiq.io', isLive = true }) {
  return (
    <div className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        {subtitle && <div className="topbar-meta">{subtitle}</div>}
      </div>
      <div className="topbar-right">
        {isLive && (
          <div className="live-badge">
            <span className="live-dot"></span>
            Live
          </div>
        )}
        <div className="user-info">
          <span>👤</span>
          {user}
        </div>
      </div>
    </div>
  );
}
