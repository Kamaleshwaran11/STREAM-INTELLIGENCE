import './MetricStrip.css';

export default function MetricStrip({ metrics = [] }) {
  const defaultMetrics = [
    { label: 'Total Titles', value: '8,921', delta: '▲ 342 this week', deltaType: 'up', color: 'blue', sparkData: [30, 45, 35, 60, 50, 75, 100] },
    { label: 'Avg Rating', value: '7.4', delta: '▲ +0.2 vs last month', deltaType: 'up', color: 'amber', sparkData: [60, 70, 55, 80, 65, 85, 90] },
    { label: 'Active Users', value: '24.1K', delta: '▼ -3% off-peak', deltaType: 'down', color: 'green', sparkData: [90, 70, 100, 80, 60, 75, 65] },
    { label: 'Recommendations', value: '91%', delta: '▲ CTR accuracy', deltaType: 'up', color: 'purple', sparkData: [75, 80, 85, 78, 88, 92, 100] },
  ];

  const displayMetrics = metrics.length > 0 ? metrics : defaultMetrics;

  const getColorVar = (color) => {
    const colors = {
      blue: 'var(--blue)',
      amber: 'var(--amber)',
      green: 'var(--green)',
      purple: 'var(--purple)',
      red: 'var(--red)',
    };
    return colors[color] || 'var(--blue)';
  };

  return (
    <div className="metrics">
      {displayMetrics.map((metric, idx) => {
        const sparkData = metric.sparkData || [];
        return (
          <div key={idx} className="metric">
            <div className="metric-label">{metric.label}</div>
            <div className="metric-value" style={{ color: getColorVar(metric.color) }}>
              {metric.value}
            </div>
            <div className={`metric-delta delta-${metric.deltaType}`}>
              {metric.delta}
            </div>
            <div className="spark">
              {sparkData.map((height, i) => (
                <div
                  key={i}
                  className="spark-bar"
                  style={{
                    height: `${height}%`,
                    backgroundColor: getColorVar(metric.color),
                  }}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
