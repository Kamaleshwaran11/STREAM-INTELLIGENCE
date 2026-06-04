import { useEffect, useState } from "react";
import { fetchDashboardSummary, fetchDashboardTrends, fetchTopContent, fetchChartsData } from "../services/api";
import Layout from "../components/Layout";
import MetricStrip from "../components/MetricStrip";
import ChartsSection from "../components/ChartsSection";
import AnalyticsCharts from "../components/AnalyticsCharts";
import ContentTable from "../components/ContentTable";
import './Dashboard.css';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState([]);
  const [topContent, setTopContent] = useState([]);
  const [chartData, setChartData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [summaryData, trendData, topItems, chartsData] = await Promise.all([
          fetchDashboardSummary(),
          fetchDashboardTrends(),
          fetchTopContent(),
          fetchChartsData(),
        ]);
        setSummary(summaryData);
        setTrends(trendData);
        setTopContent(topItems);
        setChartData(chartsData);
      } catch (err) {
        setError("Unable to load dashboard data. Check backend status.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (error) {
    return (
      <Layout topbarTitle="Analytics Dashboard">
        <div className="content">
          <div className="error-banner">
            ⚠️ {error}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      topbarTitle="Stream Intelligence Analytics"
      topbarMeta={`${loading ? 'Loading' : 'Real-time'} · 7 platforms · 11,582+ titles`}
    >
      <div className="content">
        {loading ? (
          <div className="card">
            <p style={{ textAlign: 'center', padding: '40px', fontSize: '16px', color: 'var(--muted)' }}>
              📊 Loading dashboard data...
            </p>
          </div>
        ) : (
          <>
            {/* Hero Section */}
            <div className="hero-banner">
              <div className="hero-content">
                <h1 className="hero-title">📺 OTT Content Analytics</h1>
                <p className="hero-subtitle">AI-powered insights across 7 streaming platforms</p>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="stat-value">{summary?.total_titles?.toLocaleString() || '11,582'}</div>
                  <div className="stat-label">Total Titles</div>
                </div>
                <div className="hero-stat">
                  <div className="stat-value">7</div>
                  <div className="stat-label">Platforms</div>
                </div>
                <div className="hero-stat">
                  <div className="stat-value">4</div>
                  <div className="stat-label">ML Algorithms</div>
                </div>
              </div>
            </div>

            {/* Metrics Strip */}
            <MetricStrip metrics={summary ? [
              { label: 'Total Titles', value: (summary.total_titles || 11582).toLocaleString(), delta: '▲ 7 platforms', deltaType: 'up', color: 'blue' },
              { label: 'Avg Rating', value: (summary.avg_rating || 7.2).toFixed(1), delta: '▲ Quality scores', deltaType: 'up', color: 'amber' },
              { label: 'Active Users', value: (summary.active_users || 325000).toLocaleString(), delta: '▲ Growing', deltaType: 'up', color: 'green' },
              { label: 'ML Algorithms', value: '4', delta: '▲ AI Powered', deltaType: 'up', color: 'purple' },
            ] : []} />

            {/* Main Analytics Charts */}
            <AnalyticsCharts data={chartData} />

            {/* Content Table */}
            <ContentTable data={topContent} title="🏆 Top Performing Content" action="Top rated across all platforms ↗" />
          </>
        )}
      </div>
    </Layout>
  );
}
