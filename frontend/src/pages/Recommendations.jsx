import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ContentTable from "../components/ContentTable";
import { fetchRecommendations } from "../services/api";
import './Dashboard.css';

export default function Recommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('hybrid');
  const [selectedTitle, setSelectedTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [error, setError] = useState('');
  const [algorithmInfo, setAlgorithmInfo] = useState({
    hybrid: {
      name: '🔀 Hybrid (Recommended)',
      description: 'Combines TF-IDF (60%) + NMF (40%) for best results',
      accuracy: '89%',
      speed: 'Medium',
    },
    tfidf: {
      name: '📄 TF-IDF (Fast)',
      description: 'Content-based filtering using text similarity',
      accuracy: '78%',
      speed: 'Fast',
    },
    nmf: {
      name: '🧮 NMF (Smart)',
      description: 'Discovers hidden patterns in content relationships',
      accuracy: '76%',
      speed: 'Slow',
    },
    popularity: {
      name: '⭐ Popularity (Trending)',
      description: 'Shows trending content by rating and popularity',
      accuracy: 'N/A',
      speed: 'Instant',
    },
  });

  useEffect(() => {
    const loadRecommendations = async () => {
      if (!searchInput.trim() && selectedTitle === '') {
        setRecommendations([]);
        return;
      }

      try {
        setLoading(true);
        setError('');
        const data = await fetchRecommendations(selectedTitle || searchInput, 12, selectedAlgorithm);
        setRecommendations(data.recommendations || []);
      } catch (err) {
        setError('Unable to load recommendations. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadRecommendations();
  }, [selectedTitle, selectedAlgorithm, searchInput]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSelectedTitle(searchInput);
  };

  const currentAlgo = algorithmInfo[selectedAlgorithm];

  return (
    <Layout
      topbarTitle="✨ Smart Recommendations"
      topbarMeta="AI-powered suggestions using 4 ML algorithms"
    >
      <div className="content">
        {/* Hero Banner */}
        <div className="hero-banner">
          <div className="hero-content">
            <h1 className="hero-title">✨ Personalized Recommendations</h1>
            <p className="hero-subtitle">Find your next favorite show using AI algorithms</p>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-value">4</div>
              <div className="stat-label">ML Algorithms</div>
            </div>
            <div className="hero-stat">
              <div className="stat-value">11K+</div>
              <div className="stat-label">Titles to Choose</div>
            </div>
            <div className="hero-stat">
              <div className="stat-value">{currentAlgo.accuracy}</div>
              <div className="stat-label">Accuracy</div>
            </div>
          </div>
        </div>

        {/* Search & Algorithm Selection */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">🔍 Search & Algorithm Selection</span>
          </div>
          <div className="card-body" style={{ padding: '20px' }}>
            {/* Search Box */}
            <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  placeholder="Enter a movie or TV show title (e.g., Breaking Bad, Inception)..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text)',
                    fontSize: '14px',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: '12px 24px',
                    borderRadius: '8px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #5b64ff, #7b5ea7)',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  Search
                </button>
              </div>
            </form>

            {/* Algorithm Selector */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              {Object.entries(algorithmInfo).map(([key, algo]) => (
                <div
                  key={key}
                  onClick={() => setSelectedAlgorithm(key)}
                  style={{
                    padding: '16px',
                    borderRadius: '8px',
                    border: selectedAlgorithm === key ? '2px solid #5b64ff' : '1px solid var(--border)',
                    background: selectedAlgorithm === key ? 'rgba(91, 100, 255, 0.1)' : 'var(--bg-secondary)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '6px', color: selectedAlgorithm === key ? '#5b64ff' : 'var(--text)' }}>
                    {algo.name}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '8px' }}>
                    {algo.description}
                  </div>
                  <div style={{ display: 'flex', gap: '10px', fontSize: '11px' }}>
                    <span>📊 {algo.accuracy}</span>
                    <span>⚡ {algo.speed}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Algorithm Details */}
            <div
              style={{
                marginTop: '16px',
                padding: '14px',
                background: 'rgba(91, 100, 255, 0.08)',
                border: '1px solid rgba(91, 100, 255, 0.2)',
                borderRadius: '8px',
                fontSize: '13px',
              }}
            >
              <div style={{ fontWeight: '600', marginBottom: '4px', color: '#5b64ff' }}>
                {currentAlgo.name}
              </div>
              <div>{currentAlgo.description}</div>
            </div>
          </div>
        </div>

        {/* Results */}
        {error && (
          <div className="card">
            <div className="error-banner">{error}</div>
          </div>
        )}

        {loading && (
          <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: 'var(--muted)' }}>⏳ Finding recommendations with {currentAlgo.name.toLowerCase()}...</p>
          </div>
        )}

        {!loading && recommendations.length > 0 && (
          <ContentTable
            data={recommendations}
            title={selectedTitle ? `${recommendations.length} Results for "${selectedTitle}"` : 'Recommended for You'}
            action={`Using: ${selectedAlgorithm.toUpperCase()}`}
          />
        )}

        {!loading && searchInput === '' && selectedTitle === '' && (
          <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎬</div>
            <p style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>Start Exploring</p>
            <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
              Search for a title to get personalized recommendations
            </p>
          </div>
        )}

        {!loading && searchInput !== '' && recommendations.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>❌</div>
            <p style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>No Recommendations Found</p>
            <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
              Try searching for a different title
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
