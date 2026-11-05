function MetricsCards({ result, bestMetrics }) {
  if (!result) return null;

  const getMetricStatus = (value, metric, best) => {
    if (!best) return 'neutral';
    const diff = ((value - best[metric]) / best[metric]) * 100;
    if (diff <= 0) return 'good';
    if (diff <= 15) return 'fair';
    return 'poor';
  };

  const getIcon = (status) => {
    switch(status) {
      case 'good': return '✓';
      case 'fair': return '⚠';
      case 'poor': return '✗';
      default: return '•';
    }
  };

  const formatPercent = (num) => {
    const percent = (num * 100).toFixed(1);
    return `${percent}%`;
  };

  const cards = [
    {
      key: "avgWaiting",
      label: "Avg Waiting Time",
      value: result.averageWaitingTime?.toFixed(2) ?? "-",
      unit: "ms",
      metric: "averageWaitingTime",
      lower: true,
      icon: "⏱️"
    },
    {
      key: "avgTurnaround",
      label: "Avg Turnaround Time",
      value: result.averageTurnaroundTime?.toFixed(2) ?? "-",
      unit: "ms",
      metric: "averageTurnaroundTime",
      lower: true,
      icon: "🔄"
    },
    {
      key: "cpuUtil",
      label: "CPU Utilization",
      value: (result.cpuUtilization ?? 0).toFixed(1),
      unit: "%",
      metric: "cpuUtilization",
      lower: false,
      icon: "⚡"
    },
    {
      key: "throughput",
      label: "Throughput",
      value: (result.throughput ?? 0).toFixed(3),
      unit: "proc/ms",
      metric: "throughput",
      lower: false,
      icon: "📊"
    },
    {
      key: "contextSwitches",
      label: "Context Switches",
      value: result.contextSwitchCount ?? 0,
      unit: "",
      metric: "contextSwitchCount",
      lower: true,
      icon: "🔁"
    },
    {
      key: "totalTime",
      label: "Total Execution Time",
      value: result.totalTime ?? 0,
      unit: "ms",
      metric: "totalTime",
      lower: true,
      icon: "⏳"
    }
  ];

  return (
    <section className="metrics-grid-section">
      <h3 style={{ marginBottom: "16px" }}>Performance Metrics</h3>
      <div className="metrics-grid">
        {cards.map((card) => {
          const numValue = parseFloat(card.value);
          const status = getMetricStatus(numValue, card.key, bestMetrics);
          
          return (
            <article key={card.key} className={`metric-card metric-${status}`}>
              <div className="metric-icon">{card.icon}</div>
              <div className="metric-content">
                <p className="metric-label">{card.label}</p>
                <h4 className="metric-value">
                  {card.value}
                  <span className="metric-unit">{card.unit}</span>
                </h4>
              </div>
              <div className="metric-status">
                <span className={`status-badge status-${status}`}>
                  {getIcon(status)}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default MetricsCards;
