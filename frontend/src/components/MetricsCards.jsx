function MetricsCards({ result }) {
  if (!result) return null;

  const cards = [
    { label: "Avg Waiting", value: result.averageWaitingTime?.toFixed(2) ?? "-" },
    { label: "Avg Turnaround", value: result.averageTurnaroundTime?.toFixed(2) ?? "-" },
    { label: "CPU Utilization", value: `${(result.cpuUtilization ?? 0).toFixed(2)}%` },
    { label: "Throughput", value: (result.throughput ?? 0).toFixed(3) },
    { label: "Context Switches", value: result.contextSwitchCount ?? 0 },
    { label: "Total Time", value: result.totalTime ?? 0 }
  ];

  return (
    <section className="metrics-grid">
      {cards.map((card) => (
        <article className="metric-card" key={card.label}>
          <p>{card.label}</p>
          <h4>{card.value}</h4>
        </article>
      ))}
    </section>
  );
}

export default MetricsCards;
