import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LineChart,
  Line
} from "recharts";

function ComparisonChart({ rows }) {
  if (!rows.length) return null;

  const [selectedMetrics, setSelectedMetrics] = useState({
    avgWaiting: true,
    avgTurnaround: true,
    cpuUtilization: false,
    contextSwitches: false,
    throughput: false
  });
  const [chartType, setChartType] = useState("bar");
  const [sortBy, setSortBy] = useState("avgWaiting");

  const allMetrics = [
    { key: "avgWaiting", label: "Avg Waiting Time", unit: "ms", icon: "⏱️" },
    { key: "avgTurnaround", label: "Avg Turnaround", unit: "ms", icon: "🔄" },
    { key: "cpuUtilization", label: "CPU Util", unit: "%", icon: "⚡" },
    { key: "contextSwitches", label: "Context Switches", unit: "#", icon: "🔁" },
    { key: "throughput", label: "Throughput", unit: "p/ms", icon: "📊" }
  ];

  const toggleMetric = (key) => {
    setSelectedMetrics(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Sort data
  const sortedRows = [...rows].sort((a, b) => {
    const aVal = a[sortBy] || 0;
    const bVal = b[sortBy] || 0;
    return aVal - bVal;
  });

  // Find best for each metric
  const getBestAlgorithm = (metric) => {
    if (["avgWaiting", "avgTurnaround", "contextSwitches"].includes(metric)) {
      return sortedRows[0]?.algorithm;
    }
    return sortedRows[sortedRows.length - 1]?.algorithm;
  };

  // Prepare normalized data for radar chart
  const normalizeForRadar = () => {
    const metrics = ["avgWaiting", "avgTurnaround", "cpuUtilization", "contextSwitches"];
    return sortedRows.map(row => {
      const normalized = { algorithm: row.algorithm };
      metrics.forEach(metric => {
        const values = sortedRows.map(r => r[metric] || 0);
        const max = Math.max(...values);
        const normalizedValue = max > 0 ? (row[metric] || 0) / max * 100 : 0;
        normalized[metric] = normalizedValue;
      });
      return normalized;
    });
  };

  const radarData = normalizeForRadar();
  const activeMetrics = Object.entries(selectedMetrics)
    .filter(([, selected]) => selected)
    .map(([key]) => key);

  return (
    <section className="card">
      <div className="comparison-header">
        <h3>Algorithm Comparison</h3>
        <div className="comparison-controls">
          <select value={chartType} onChange={(e) => setChartType(e.target.value)} className="control-select">
            <option value="bar">📊 Bar Chart</option>
            <option value="line">📈 Line Chart</option>
            <option value="radar">🎯 Radar Chart</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="control-select">
            <option value="avgWaiting">Sort by: Avg Waiting</option>
            <option value="avgTurnaround">Sort by: Avg Turnaround</option>
            <option value="cpuUtilization">Sort by: CPU Util</option>
            <option value="contextSwitches">Sort by: Ctx Switches</option>
          </select>
        </div>
      </div>

      {/* Metric selectors */}
      <div className="metric-selector">
        {allMetrics.map(metric => (
          <button
            key={metric.key}
            className={`metric-toggle ${selectedMetrics[metric.key] ? 'active' : ''}`}
            onClick={() => toggleMetric(metric.key)}
            title={metric.label}
          >
            <span>{metric.icon}</span>
            <span className="toggle-label">{metric.key}</span>
          </button>
        ))}
      </div>

      {/* Charts */}
      {activeMetrics.length === 0 ? (
        <p className="muted">Select at least one metric to display</p>
      ) : (
        <>
          {chartType === "bar" && (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={sortedRows}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="algorithm" />
                <YAxis />
                <Tooltip />
                <Legend />
                {activeMetrics.map((metric, idx) => {
                  const colors = ["#3b82f6", "#8b5cf6", "#ec4899", "#f43f5e", "#14b8a6"];
                  return <Bar key={metric} dataKey={metric} fill={colors[idx % colors.length]} />;
                })}
              </BarChart>
            </ResponsiveContainer>
          )}

          {chartType === "line" && (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={sortedRows}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="algorithm" />
                <YAxis />
                <Tooltip />
                <Legend />
                {activeMetrics.map((metric, idx) => {
                  const colors = ["#3b82f6", "#8b5cf6", "#ec4899", "#f43f5e", "#14b8a6"];
                  return <Line key={metric} type="monotone" dataKey={metric} stroke={colors[idx % colors.length]} />;
                })}
              </LineChart>
            </ResponsiveContainer>
          )}

          {chartType === "radar" && (
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="algorithm" />
                <PolarRadiusAxis />
                <Radar name="avgWaiting" dataKey="avgWaiting" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Radar name="avgTurnaround" dataKey="avgTurnaround" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                <Radar name="cpuUtilization" dataKey="cpuUtilization" stroke="#14b8a6" fill="#14b8a6" fillOpacity={0.3} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          )}
        </>
      )}

      {/* Rankings */}
      <div className="rankings">
        <h4>🏆 Rankings by Metric</h4>
        <div className="ranking-cards">
          {[
            { metric: "avgWaiting", label: "Best Waiting Time", icon: "🥇" },
            { metric: "avgTurnaround", label: "Best Turnaround", icon: "🥈" },
            { metric: "cpuUtilization", label: "Best CPU Util", icon: "⚡" }
          ].map(item => (
            <div key={item.metric} className="ranking-card">
              <p className="ranking-label">{item.icon} {item.label}</p>
              <p className="ranking-value">{getBestAlgorithm(item.metric)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed table */}
      <details className="comparison-details">
        <summary className="summary-toggle">📋 View Detailed Table</summary>
        <div className="table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Avg Waiting</th>
                <th>Avg Turnaround</th>
                <th>CPU Util %</th>
                <th>Throughput</th>
                <th>Ctx Switches</th>
              </tr>
            </thead>
            <tbody>
              {sortedRows.map(row => (
                <tr key={row.algorithm}>
                  <td className="algo-name">{row.algorithm}</td>
                  <td>{(row.avgWaiting ?? 0).toFixed(2)}</td>
                  <td>{(row.avgTurnaround ?? 0).toFixed(2)}</td>
                  <td>{(row.cpuUtilization ?? 0).toFixed(2)}%</td>
                  <td>{(row.throughput ?? 0).toFixed(3)}</td>
                  <td>{row.contextSwitches ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}

export default ComparisonChart;
