import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import PageHead from "../components/PageHead.jsx";
import { formatDate } from "../utils.js";

const PREVIOUS = [
  { period: "August 2026", generated: "2026-09-01", format: "PDF" },
  { period: "July 2026", generated: "2026-08-01", format: "PDF" },
];

const csvCell = (v) => `"${String(v).replace(/"/g, '""')}"`;

export default function Reports() {
  const { stakeholders, engagements } = useApp();
  const [form, setForm] = useState({ from: "2026-09-01", to: "2026-10-07", who: "all", fmt: "PDF" });
  const [applied, setApplied] = useState(form);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const nameOf = (id) => stakeholders.find((s) => s.id === id)?.name ?? id;

  const rows = engagements
    .filter(
      (e) =>
        e.date >= applied.from &&
        e.date <= applied.to &&
        (applied.who === "all" || e.stakeholderId === applied.who)
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  const handleGenerate = (e) => {
    e.preventDefault();
    setApplied(form);
    document.getElementById("preview")?.scrollIntoView({ behavior: "smooth" });
  };

  const download = () => {
    if (applied.fmt === "PDF") {
      window.print();
      return;
    }
    const header = ["Date", "Stakeholder", "Type", "Summary", "Feedback"];
    const lines = rows.map((r) =>
      [formatDate(r.date), nameOf(r.stakeholderId), r.type, r.summary, r.feedback].map(csvCell).join(",")
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `engagement-report-${applied.from}-to-${applied.to}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const whoLabel = applied.who === "all" ? "All stakeholders" : nameOf(applied.who);

  return (
    <>
      <PageHead title="Generate Engagement Report">Request a summary of engagement activities and feedback.</PageHead>

      <div className="card no-print">
        <h2>Report options</h2>
        <form onSubmit={handleGenerate}>
          <div className="form-row">
            <div className="field"><label htmlFor="from">From date</label>
              <input type="date" id="from" required value={form.from} onChange={set("from")} /></div>
            <div className="field"><label htmlFor="to">To date</label>
              <input type="date" id="to" required min={form.from} value={form.to} onChange={set("to")} /></div>
          </div>
          <div className="form-row">
            <div className="field"><label htmlFor="who">Stakeholder</label>
              <select id="who" value={form.who} onChange={set("who")}>
                <option value="all">All stakeholders</option>
                {stakeholders.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select></div>
            <div className="field"><label htmlFor="fmt">Format</label>
              <select id="fmt" value={form.fmt} onChange={set("fmt")}>
                <option>PDF</option><option>Excel</option>
              </select></div>
          </div>
          <button className="btn" type="submit">Generate report</button>
        </form>
      </div>

      <div className="card" id="preview">
        <h2>Report preview</h2>
        <p className="muted small">
          Engagement summary · {formatDate(applied.from)} to {formatDate(applied.to)} · {whoLabel}
        </p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Stakeholder</th><th>Type</th><th>Summary</th><th>Feedback</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{formatDate(r.date)}</td>
                  <td>{nameOf(r.stakeholderId)}</td>
                  <td>{r.type}</td>
                  <td>{r.summary}</td>
                  <td>{r.feedback}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={5} className="muted">No engagements fall in this period. Widen the dates or choose all stakeholders.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="actions no-print" style={{ marginTop: 14 }}>
          <button className="btn" type="button" onClick={download} disabled={rows.length === 0}>
            {applied.fmt === "PDF" ? "Save as PDF" : "Download Excel (CSV)"}
          </button>
        </div>
        {applied.fmt === "PDF" && (
          <p className="small muted no-print" style={{ margin: "10px 0 0" }}>
            In the print window, choose &ldquo;Save as PDF&rdquo; as the destination.
          </p>
        )}
      </div>

      <div className="card no-print">
        <h2>Previously generated reports</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Report</th><th>Period</th><th>Generated on</th><th>Format</th></tr></thead>
            <tbody>
              {PREVIOUS.map((p) => (
                <tr key={p.period}>
                  <td>Engagement summary</td><td>{p.period}</td><td>{formatDate(p.generated)}</td><td>{p.format}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
