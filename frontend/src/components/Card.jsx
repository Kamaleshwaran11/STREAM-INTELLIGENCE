import './Card.css';

export default function Card({ title, subtitle = '', action = null, children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {(title || action) && (
        <div className="card-header">
          <span className="card-title">{title}</span>
          {subtitle && <span className="card-subtitle">{subtitle}</span>}
          {action && <span className="card-action">{action}</span>}
        </div>
      )}
      {children}
    </div>
  );
}
