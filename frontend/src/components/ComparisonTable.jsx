function ComparisonTable({ rows, bestAlgorithm }) {
  if (!rows.length) return null;

  return (
    <section className="card">
      <h3>Comparison Table</h3>
      <table className="comparison-table">
        <thead>
          <tr>
            <th>Algorithm</th>
            <th>Avg Waiting</th>
            <th>Avg Turnaround</th>
            <th>CPU Utilization</th>
            <th>Throughput</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.algorithm} className={bestAlgorithm === row.algorithm ? "winner" : ""}>
              <td>{row.algorithm}</td>
              <td>{row.avgWaiting.toFixed(2)}</td>
              <td>{row.avgTurnaround.toFixed(2)}</td>
              <td>{row.cpuUtilization.toFixed(2)}%</td>
              <td>{row.throughput.toFixed(3)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default ComparisonTable;
