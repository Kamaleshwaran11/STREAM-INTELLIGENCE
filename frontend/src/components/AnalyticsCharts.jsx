import { useState, useEffect } from 'react';
import './AnalyticsCharts.css';

export default function AnalyticsCharts({ data = null }) {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    if (data) {
      setChartData(data);
    }
  }, [data]);

  if (!chartData) {
    return <div className="card">Loading charts...</div>;
  }

  const platforms = chartData.platforms || [];
  const genres = chartData.genres || [];
  const contentTypes = chartData.content_types || [];
  const ratings = chartData.rating_distribution || [];
  const yearTrend = chartData.year_trend || [];

  const maxPlatformCount = Math.max(...platforms.map(p => p.value), 1);
  const maxGenreCount = Math.max(...genres.map(g => g.value), 1);
  const maxRatingCount = Math.max(...ratings.map(r => r.value), 1);
  const maxYearCount = Math.max(...yearTrend.map(y => y.value), 1);

  return (
    <div className="analytics-charts-container">
      {/* Platform Distribution - Bar Chart */}
      <div className="card chart-card">
        <div className="card-header">
          <span className="card-title">📊 Content by Platform</span>
        </div>
        <div className="bar-chart">
          {platforms.map((platform) => (
            <div key={platform.label} className="bar-item">
              <div className="bar-label-left">{platform.label}</div>
              <div className="bar-container">
                <div
                  className="bar-fill"
                  style={{
                    width: `${(platform.value / maxPlatformCount) * 100}%`,
                    backgroundColor: ['#e50914', '#00a8e0', '#1f1f1f', '#52b788', '#ffc300', '#ff5722', '#9c27b0'][
                      platforms.indexOf(platform) % 7
                    ],
                  }}
                />
              </div>
              <div className="bar-value">{platform.value.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Genre Distribution - Horizontal Bar Chart */}
      <div className="card chart-card">
        <div className="card-header">
          <span className="card-title">🎬 Top Genres</span>
        </div>
        <div className="horizontal-bar-chart">
          {genres.slice(0, 8).map((genre, idx) => (
            <div key={genre.label} className="h-bar-item">
              <div className="h-bar-label">{genre.label}</div>
              <div className="h-bar-container">
                <div
                  className="h-bar-fill"
                  style={{
                    width: `${(genre.value / maxGenreCount) * 100}%`,
                    backgroundColor: ['#7b5ea7', '#f4a261', '#e76f51', '#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e63946'][idx % 8],
                  }}
                />
              </div>
              <div className="h-bar-value">{genre.value.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Type - Pie Chart */}
      <div className="card chart-card">
        <div className="card-header">
          <span className="card-title">📺 Content Type Mix</span>
        </div>
        <div className="pie-chart-container">
          <div className="pie-chart">
            {contentTypes.map((type, idx) => {
              const prevPercent = contentTypes.slice(0, idx).reduce((sum, t) => sum + t.value, 0) / 
                                   contentTypes.reduce((sum, t) => sum + t.value, 0) * 100;
              const currPercent = type.value / contentTypes.reduce((sum, t) => sum + t.value, 0) * 100;
              const colors = ['#e50914', '#00a8e0', '#1f1f1f', '#52b788'];
              
              return (
                <div
                  key={type.label}
                  className="pie-segment"
                  style={{
                    background: colors[idx % 4],
                    width: `${currPercent}%`,
                  }}
                  title={`${type.label}: ${type.value.toLocaleString()} (${currPercent.toFixed(1)}%)`}
                />
              );
            })}
          </div>
          <div className="pie-legend">
            {contentTypes.map((type, idx) => {
              const percent = (type.value / contentTypes.reduce((sum, t) => sum + t.value, 0)) * 100;
              const colors = ['#e50914', '#00a8e0', '#1f1f1f', '#52b788'];
              return (
                <div key={type.label} className="legend-item">
                  <div className="legend-color" style={{ backgroundColor: colors[idx % 4] }} />
                  <span>{type.label}</span>
                  <span className="legend-value">{percent.toFixed(1)}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Rating Distribution - Histogram */}
      <div className="card chart-card">
        <div className="card-header">
          <span className="card-title">⭐ Rating Distribution</span>
        </div>
        <div className="histogram">
          {ratings.map((rating) => (
            <div key={rating.label} className="hist-item">
              <div className="hist-bar">
                <div
                  className="hist-fill"
                  style={{
                    height: `${(rating.value / maxRatingCount) * 100}%`,
                    backgroundColor: '#5b64ff',
                  }}
                />
              </div>
              <div className="hist-label">{rating.label}</div>
              <div className="hist-count">{rating.value.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Year Trend - Line Chart */}
      <div className="card chart-card chart-card-full">
        <div className="card-header">
          <span className="card-title">📈 Content Release Trends (by Year)</span>
        </div>
        <div className="line-chart-container">
          <div className="line-chart">
            {/* Grid lines */}
            <div className="chart-grid">
              {[...Array(5)].map((_, i) => (
                <div key={`grid-${i}`} className="grid-line" />
              ))}
            </div>

            {/* Line and points */}
            <svg className="chart-svg" viewBox={`0 0 ${yearTrend.length * 30} 200`}>
              {/* Line */}
              <polyline
                points={yearTrend
                  .map(
                    (trend, idx) =>
                      `${idx * 30 + 15},${200 - (trend.value / maxYearCount) * 150}`
                  )
                  .join(' ')}
                fill="none"
                stroke="#5b64ff"
                strokeWidth="2"
              />
              {/* Points */}
              {yearTrend.map((trend, idx) => (
                <circle
                  key={`point-${idx}`}
                  cx={idx * 30 + 15}
                  cy={200 - (trend.value / maxYearCount) * 150}
                  r="4"
                  fill="#5b64ff"
                />
              ))}
            </svg>

            {/* Labels */}
            <div className="chart-labels">
              {yearTrend.map((trend, idx) => (
                <div key={`label-${idx}`} className="chart-label">
                  <span className="year">{trend.label}</span>
                  <span className="count">{trend.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
