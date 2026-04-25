import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function ComparisonChart({ rows }) {
  if (!rows.length) return null;

  return (
    <section className="card">
      <h3>Comparison Chart</h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={rows}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="algorithm" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="avgWaiting" fill="#4f46e5" />
          <Bar dataKey="avgTurnaround" fill="#06b6d4" />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}

export default ComparisonChart;
