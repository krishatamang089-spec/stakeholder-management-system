export default function BarChart({ rows }) {
  const max = Math.max(...rows.map((r) => r.count));
  return rows.map((r) => (
    <div className="bar-row" key={r.name}>
      <div className="name">{r.name}</div>
      <div className="track">
        <div className="fill" style={{ width: `${Math.round((r.count / max) * 100)}%` }} />
      </div>
      <div className="num">{r.count}</div>
    </div>
  ));
}
