import './ChartsSection.css';

export default function ChartsSection() {
  const platforms = [
    { name: 'Netflix', count: 3412, color: '#e50914' },
    { name: 'Prime', count: 2476, color: '#00a8e0' },
    { name: 'Disney+', count: 1892, color: '#113ccf' },
    { name: 'Hulu', count: 1141, color: '#1ce783' },
  ];

  const genres = [
    { name: 'Drama', pct: 28, color: 'var(--purple)' },
    { name: 'Comedy', pct: 19, color: 'var(--amber)' },
    { name: 'Action', pct: 17, color: 'var(--red)' },
    { name: 'Sci-Fi', pct: 14, color: 'var(--blue)' },
    { name: 'Horror', pct: 10, color: '#e63946' },
    { name: 'Documentary', pct: 8, color: 'var(--green)' },
    { name: 'Animation', pct: 4, color: '#4cc9f0' },
  ];

  const maxPlatformCount = Math.max(...platforms.map((p) => p.count));
  const watchTimeData = [2, 1, 1, 1, 1, 2, 4, 8, 12, 15, 14, 13, 11, 13, 15, 18, 22, 30, 45, 52, 48, 38, 25, 12];
  const maxWatchTime = Math.max(...watchTimeData);

  return (
    <div className="grid-2">
      {/* Content by Platform */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Content by Platform</span>
          <span className="card-action">Export CSV ↗</span>
        </div>
        <div className="chart-bars">
          {platforms.map((platform) => (
            <div key={platform.name} className="bar-group">
              <div
                className="bar"
                style={{
                  height: `${(platform.count / maxPlatformCount) * 100}%`,
                  backgroundColor: platform.color,
                  opacity: 0.8,
                }}
              />
              <div
                className="bar"
                style={{
                  height: `${((platform.count / maxPlatformCount) * 60)}%`,
                  backgroundColor: platform.color,
                  opacity: 0.4,
                }}
              />
            </div>
          ))}
        </div>
        <div className="bar-labels">
          {platforms.map((platform) => (
            <span key={platform.name} className="bar-label">
              {platform.name}
              <br />
              <span style={{ color: 'var(--text)' }}>{platform.count.toLocaleString()}</span>
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '1px', background: 'rgba(255,255,255,.5)' }} />
            <span style={{ fontSize: '9px', color: 'var(--muted)' }}>Movies</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '1px', background: 'rgba(255,255,255,.2)' }} />
            <span style={{ fontSize: '9px', color: 'var(--muted)' }}>TV Shows</span>
          </div>
        </div>
      </div>

      {/* Genre Breakdown & Heatmap */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Genre Breakdown</span>
          <span className="card-action">Full report ↗</span>
        </div>
        <div className="genre-grid">
          {genres.map((genre) => (
            <div key={genre.name} className="genre-item">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="genre-name">{genre.name}</span>
                <span style={{ fontSize: '9px', color: 'var(--text)' }}>{genre.pct}%</span>
              </div>
              <div className="genre-track">
                <div className="genre-fill" style={{ width: `${genre.pct}%`, backgroundColor: genre.color }} />
              </div>
            </div>
          ))}
        </div>

        {/* Watch time heatmap */}
        <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
          <div className="card-title" style={{ marginBottom: '7px' }}>Watch time — hourly (today)</div>
          <div className="heatmap">
            {watchTimeData.map((value, index) => {
              const intensity = value / maxWatchTime;
              const r = Math.round(230 * intensity);
              const g = Math.round(57 + 126 * (1 - intensity));
              const b = Math.round(70 + 68 * (1 - intensity));
              return (
                <div
                  key={index}
                  className="heat-cell"
                  title={`${index}:00 — ${value}K viewers`}
                  style={{
                    backgroundColor: `rgb(${r},${g},${b})`,
                    opacity: 0.2 + intensity * 0.8,
                  }}
                />
              );
            })}
          </div>
          <div className="heatmap-labels">
            <span className="heatmap-label">12am</span>
            <span className="heatmap-label">6am</span>
            <span className="heatmap-label">12pm</span>
            <span className="heatmap-label">6pm</span>
            <span className="heatmap-label">11pm</span>
          </div>
        </div>
      </div>
    </div>
  );
}
