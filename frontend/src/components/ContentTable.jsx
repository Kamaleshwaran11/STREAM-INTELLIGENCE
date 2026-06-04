import './ContentTable.css';

export default function ContentTable({ data = [], title = 'Top Performing Content', action = null }) {
  const defaultData = [
    { rank: 1, title: 'Breaking Bad', platform: 'Netflix', genre: 'Drama / Crime', year: 2008, score: 9.6, rating: 'TV-MA', platformColor: '#e50914' },
    { rank: 2, title: 'The Boys', platform: 'Prime', genre: 'Action / Satire', year: 2019, score: 8.8, rating: 'TV-MA', platformColor: '#00a8e0' },
    { rank: 3, title: 'Andor', platform: 'Disney+', genre: 'Sci-Fi / Drama', year: 2022, score: 8.4, rating: 'TV-14', platformColor: '#113ccf' },
    { rank: 4, title: 'The Bear', platform: 'Hulu', genre: 'Drama / Comedy', year: 2022, score: 8.1, rating: 'TV-MA', platformColor: '#1ce783' },
    { rank: 5, title: 'Stranger Things', platform: 'Netflix', genre: 'Sci-Fi / Horror', year: 2016, score: 7.6, rating: 'TV-14', platformColor: '#e50914' },
  ];

  const displayData = data.length > 0 ? data : defaultData;

  const getPlatformColor = (platform) => {
    const colors = {
      'Netflix': 'pill-n',
      'Prime': 'pill-p',
      'Disney+': 'pill-d',
      'Hulu': 'pill-h',
    };
    return colors[platform] || 'pill-n';
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">{title}</span>
        {action && <span className="card-action">{action}</span>}
      </div>
      <table className="content-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Platform</th>
            <th>Genre</th>
            <th>Year</th>
            <th>IMDb Score</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {displayData.map((item) => (
            <tr key={item.rank}>
              <td className="rank">{item.rank}</td>
              <td className="title-cell">{item.title}</td>
              <td>
                <span className={`platform-pill ${getPlatformColor(item.platform)}`}>
                  {item.platform}
                </span>
              </td>
              <td className="muted">{item.genre}</td>
              <td className="muted">{item.year}</td>
              <td>
                <div className="score-bar">
                  <div className="score-track">
                    <div
                      className="score-fill"
                      style={{
                        width: `${item.score * 10}%`,
                        backgroundColor: item.score >= 8.5 ? 'var(--green)' : item.score >= 7.5 ? 'var(--blue)' : 'var(--amber)',
                      }}
                    />
                  </div>
                  <span className="score-val">{item.score}</span>
                </div>
              </td>
              <td style={{ color: item.rating === 'TV-MA' ? 'var(--amber)' : 'var(--green)' }}>
                {item.rating}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
