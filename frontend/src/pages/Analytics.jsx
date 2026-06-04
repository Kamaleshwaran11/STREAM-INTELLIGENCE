import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import AnalyticsCharts from "../components/AnalyticsCharts";
import { fetchAnalyticsSummary, fetchChartsData } from "../services/api";
import './Dashboard.css';

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setLoading(true);
        const [analyticsData, chartsData] = await Promise.all([
          fetchAnalyticsSummary(),
          fetchChartsData(),
        ]);
        setAnalytics(analyticsData);
        setChartData(chartsData);
      } catch (err) {
        setError('Unable to load analytics data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  return (
    <Layout
      topbarTitle="📊 Analytics"
      topbarMeta="Deep dive into OTT content metrics"
    >
      <div className="content">
        {loading ? (
          <div className="card">
            <p style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>Loading analytics...</p>
          </div>
        ) : error ? (
          <div className="card">
            <div className="error-banner">{error}</div>
          </div>
        ) : (
          <>
            {/* Summary Hero */}
            <div className="hero-banner">
              <div className="hero-content">
                <h1 className="hero-title">📈 Content Analytics Overview</h1>
                <p className="hero-subtitle">Comprehensive metrics across all platforms</p>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="stat-value">{analytics?.total_titles?.toLocaleString()}</div>
                  <div className="stat-label">Total Titles</div>
                </div>
                <div className="hero-stat">
                  <div className="stat-value">{Object.keys(analytics?.platform_distribution || {}).length}</div>
                  <div className="stat-label">Platforms</div>
                </div>
                <div className="hero-stat">
                  <div className="stat-value">{analytics?.top_genres?.length || 0}</div>
                  <div className="stat-label">Top Genres</div>
                </div>
              </div>
            </div>

            {/* Summary Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {/* Platform Distribution */}
              <div className="card">
                <div className="card-header">
                  <span className="card-title">🌍 Platform Distribution</span>
                </div>
                <div className="card-body" style={{ display: 'grid', gap: '12px' }}>
                  {Object.entries(analytics?.platform_distribution || {}).map(([platform, count]) => (
                    <div key={platform} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 60px', gap: '12px', alignItems: 'center' }}>
                      <span style={{ fontWeight: '600', fontSize: '13px' }}>{platform}</span>
                      <div style={{ background: 'var(--bg-secondary)', borderRadius: '4px', height: '20px', overflow: 'hidden' }}>
                        <div
                          style={{
                            height: '100%',
                            width: `${(count / Math.max(...Object.values(analytics?.platform_distribution || {}))) * 100}%`,
                            background: 'linear-gradient(90deg, #5b64ff, #7b5ea7)',
                            borderRadius: '4px',
                          }}
                        />
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: '600', textAlign: 'right' }}>{count.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content Mix */}
              <div className="card">
                <div className="card-header">
                  <span className="card-title">📺 Content Mix</span>
                </div>
                <div className="card-body" style={{ display: 'grid', gap: '12px' }}>
                  {Object.entries(analytics?.content_mix || {}).map(([type, count], idx) => {
                    const total = Object.values(analytics?.content_mix || {}).reduce((a, b) => a + b, 0);
                    const percent = ((count / total) * 100).toFixed(1);
                    const colors = ['#5b64ff', '#7b5ea7', '#f4a261', '#e76f51'];
                    return (
                      <div key={type} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 70px', gap: '12px', alignItems: 'center' }}>
                        <span style={{ fontWeight: '600', fontSize: '13px' }}>{type}</span>
                        <div style={{ background: 'var(--bg-secondary)', borderRadius: '4px', height: '20px', overflow: 'hidden' }}>
                          <div
                            style={{
                              height: '100%',
                              width: `${percent}%`,
                              background: colors[idx % colors.length],
                              borderRadius: '4px',
                            }}
                          />
                        </div>
                        <span style={{ fontSize: '12px', fontWeight: '600', textAlign: 'right' }}>{percent}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Top Genres */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">🎬 Top Genres</span>
              </div>
              <div className="card-body" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {analytics?.top_genres?.map((genre, idx) => (
                  <div
                    key={genre}
                    style={{
                      padding: '8px 16px',
                      background: ['rgba(91, 100, 255, 0.2)', 'rgba(123, 94, 167, 0.2)', 'rgba(244, 162, 97, 0.2)', 'rgba(230, 126, 34, 0.2)'][idx % 4],
                      border: ['1px solid rgba(91, 100, 255, 0.4)', '1px solid rgba(123, 94, 167, 0.4)', '1px solid rgba(244, 162, 97, 0.4)', '1px solid rgba(230, 126, 34, 0.4)'][idx % 4],
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: '600',
                      color: ['#5b64ff', '#7b5ea7', '#f4a261', '#e76f51'][idx % 4],
                    }}
                  >
                    {genre}
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Charts */}
            <AnalyticsCharts data={chartData} />
          </>
        )}
      </div>
    </Layout>
  );
}
