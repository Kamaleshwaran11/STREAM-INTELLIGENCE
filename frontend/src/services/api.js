import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:8000/api"
});

export async function fetchDashboardSummary() {
  try {
    const { data } = await api.get('/dashboard/summary');
    return data;
  } catch (error) {
    console.warn('Dashboard summary API unavailable, using fallback data.', error);
    return {
      totalTitles: 8921,
      avgRating: 7.4,
      activeUsers: 24100,
      recommendations: 91,
    };
  }
}

export async function fetchDashboardTrends() {
  try {
    const { data } = await api.get('/dashboard/trends');
    return data;
  } catch (error) {
    console.warn('Dashboard trends API unavailable, using fallback data.', error);
    return [
      { label: 'Views', value: 325000, delta: '+12%' },
      { label: 'Playtime', value: 182000, delta: '+8%' },
      { label: 'New Users', value: 12000, delta: '+15%' },
    ];
  }
}

export async function fetchTopContent() {
  try {
    const { data } = await api.get('/dashboard/top-content');
    return data;
  } catch (error) {
    console.warn('Top content API unavailable, using fallback data.', error);
    return [
      { rank: 1, title: 'StreamVision: Crime Scene', platform: 'NetStream', genre: 'Drama / Crime', year: 2024, score: 9.6, rating: 'TV-MA' },
      { rank: 2, title: 'Pandas in Space', platform: 'StreamFlix', genre: 'Sci-Fi / Drama', year: 2023, score: 8.8, rating: 'TV-14' },
      { rank: 3, title: 'Quantum Heist', platform: 'PlayMax', genre: 'Action / Thriller', year: 2025, score: 8.4, rating: 'TV-MA' },
    ];
  }
}

export async function fetchRecommendations(title = '', limit = 10, algorithm = 'hybrid') {
  try {
    const params = { limit, algorithm };
    if (title) params.title = title;
    const { data } = await api.get('/recommendations', { params });
    return data;
  } catch (error) {
    console.warn('Recommendations API unavailable, using fallback data.', error);
    return {
      algorithm: algorithm,
      recommendations: [
        { rank: 1, title: 'Breaking Bad', platform: 'Netflix', genre: 'Crime, Drama', year: 2008, score: 9.5, rating: 'TV-MA' },
        { rank: 2, title: 'Better Call Saul', platform: 'Netflix', genre: 'Crime, Drama', year: 2015, score: 8.9, rating: 'TV-MA' },
        { rank: 3, title: 'The Wire', platform: 'HBO', genre: 'Crime, Drama', year: 2002, score: 9.3, rating: 'TV-MA' },
      ],
      confidence_score: 0.85,
      reasoning: 'Based on content similarity and patterns'
    };
  }
}

export async function fetchAnalyticsSummary() {
  try {
    const { data } = await api.get('/analytics/summary');
    return data;
  } catch (error) {
    console.warn('Analytics API unavailable, using fallback data.', error);
    return {
      platform_distribution: { Netflix: 3421, Prime: 2890, Hotstar: 1654, 'Sony LIV': 845, Zee5: 721, SunNXT: 451 },
      content_mix: { 'TV Show': 5421, Movie: 6161 },
      top_genres: ['Drama', 'Comedy', 'Action', 'Thriller', 'Romance', 'Crime'],
      total_titles: 11582,
    };
  }
}

export async function fetchChartsData() {
  try {
    const { data } = await api.get('/charts/data');
    return data;
  } catch (error) {
    console.warn('Charts API unavailable', error);
    return null;
  }
}

export async function fetchAlgorithmsInfo() {
  try {
    const { data } = await api.get('/algorithms/info');
    return data;
  } catch (error) {
    console.warn('Algorithms info API unavailable', error);
    return {
      available_algorithms: [
        {
          name: 'TF-IDF Cosine Similarity',
          type: 'Content-Based Filtering',
          description: 'Uses TF-IDF vectorization to find semantically similar content',
          use_case: 'When user wants similar content based on text features'
        },
        {
          name: 'NMF Collaborative Filtering',
          type: 'Latent Factor Analysis',
          description: 'Non-negative Matrix Factorization to discover latent content patterns',
          use_case: 'For discovering hidden patterns in content relationships'
        },
        {
          name: 'Hybrid Recommendation',
          type: 'Ensemble Method',
          description: 'Combines TF-IDF (60%) and NMF (40%) for balanced recommendations',
          use_case: 'General-purpose recommendations combining both approaches'
        },
        {
          name: 'Popularity Ranking',
          type: 'Heuristic Method',
          description: 'Ranks content based on popularity score (rating × recency)',
          use_case: 'When no specific title is provided or for baseline comparison'
        }
      ]
    };
  }
}

export default api;