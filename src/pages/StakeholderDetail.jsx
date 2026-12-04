import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PageHead from "../components/PageHead.jsx";
import Badge from "../components/Badge.jsx";
import useHashScroll from "../components/useHashScroll.js";
import { formatDate } from "../utils.js";

const EMPTY_RECORD = { date: "", type: "", summary: "", followUp: "" };

export default function StakeholderDetail() {
  useHashScroll();
  const { id } = useParams();
  const { stakeholders, updateStakeholder, engagements, addEngagement } = useApp();
  const s = stakeholders.find((x) => x.id === id);

  const [edit, setEdit] = useState(s ? { name: s.name, org: s.org, email: s.email, status: s.status } : null);
  const [record, setRecord] = useState(EMPTY_RECORD);
  const [msg, setMsg] = useState("");

  if (!s) {
    return (
      <>
        <PageHead title="Stakeholder not found">No stakeholder has the ID {id}.</PageHead>
        <Link to="/stakeholders">&larr; Back to stakeholder list</Link>
      </>
    );
  }

  const history = engagements
    .filter((e) => e.stakeholderId === s.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const setE = (k) => (e) => setEdit({ ...edit, [k]: e.target.value });
  const setR = (k) => (e) => setRecord({ ...record, [k]: e.target.value });

  const handleUpdate = (e) => {
    e.preventDefault();
    updateStakeholder(s.id, edit);
    setMsg("Stakeholder information updated.");
  };

  const handleRecord = (e) => {
    e.preventDefault();
    addEngagement({
      stakeholderId: s.id,
      date: record.date,
      type: record.type,
      summary: record.summary,
      feedback: "Awaiting reply",
    });
    setRecord(EMPTY_RECORD);
    setMsg("Engagement record saved.");
  };

  return (
    <>
      <PageHead title={s.name}>Stakeholder detail view · {s.id}</PageHead>
      <p className="no-print"><Link to="/stakeholders">&larr; Back to stakeholder list</Link></p>
      {msg && <p role="status" style={{ color: "#35604a" }}>{msg}</p>}

      <div className="grid cols-2">
        <div className="card">
          <h2>Profile</h2>
          <table>
            <tbody>
              <tr><th>Organisation</th><td>{s.org}</td></tr>
              <tr><th>Category</th><td>{s.category}</td></tr>
              <tr><th>Email</th><td>{s.email}</td></tr>
              <tr><th>Phone</th><td>{s.phone}</td></tr>
              <tr><th>Status</th><td><Badge kind={s.status === "Active" ? "ok" : "no"}>{s.status}</Badge></td></tr>
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Communication and engagement history</h2>
          {history.length === 0 ? (
            <p className="muted">No engagements recorded yet. Use Record engagement to add the first one.</p>
          ) : (
            <ul className="timeline">
              {history.map((h) => (
                <li key={h.id}>
                  <div className="date">{formatDate(h.date)} · {h.type}</div>
                  {h.summary}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid cols-2">
        <div className="card" id="edit">
          <h2>Update information</h2>
          <form onSubmit={handleUpdate}>
            <div className="field"><label htmlFor="un">Full name</label>
              <input type="text" id="un" required value={edit.name} onChange={setE("name")} /></div>
            <div className="field"><label htmlFor="uo">Organisation</label>
              <input type="text" id="uo" required value={edit.org} onChange={setE("org")} /></div>
            <div className="field"><label htmlFor="ue">Email address</label>
              <input type="email" id="ue" required value={edit.email} onChange={setE("email")} /></div>
            <div className="field"><label htmlFor="us">Status</label>
              <select id="us" value={edit.status} onChange={setE("status")}>
                <option>Active</option><option>Inactive</option>
              </select></div>
            <button className="btn" type="submit">Update</button>
          </form>
        </div>

        <div className="card">
          <h2>Record engagement</h2>
          <form onSubmit={handleRecord}>
            <div className="form-row">
              <div className="field"><label htmlFor="rd">Date</label>
                <input type="date" id="rd" required value={record.date} onChange={setR("date")} /></div>
              <div className="field"><label htmlFor="rt">Type</label>
                <select id="rt" required value={record.type} onChange={setR("type")}>
                  <option value="">Select</option>
                  <option>Meeting</option><option>Email</option><option>Phone call</option><option>Event</option>
                </select></div>
            </div>
            <div className="field"><label htmlFor="rs">Summary</label>
              <textarea id="rs" required value={record.summary} onChange={setR("summary")} /></div>
            <div className="field"><label htmlFor="rf">Follow-up action</label>
              <input type="text" id="rf" value={record.followUp} onChange={setR("followUp")} /></div>
            <button className="btn" type="submit">Save record</button>
          </form>
        </div>
      </div>
    </>
  );
}
