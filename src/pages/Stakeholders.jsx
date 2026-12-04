import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PageHead from "../components/PageHead.jsx";
import Badge from "../components/Badge.jsx";
import useHashScroll from "../components/useHashScroll.js";
import { CATEGORIES } from "../data/initialData.js";

const EMPTY = { name: "", org: "", email: "", phone: "", category: "", status: "Active", notes: "" };

export default function Stakeholders() {
  useHashScroll();
  const { stakeholders, addStakeholder } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [form, setForm] = useState(EMPTY);
  const [saved, setSaved] = useState("");

  const q = search.trim().toLowerCase();
  const rows = stakeholders.filter(
    (s) =>
      (!q || s.name.toLowerCase().includes(q) || s.org.toLowerCase().includes(q)) &&
      (!category || s.category === category) &&
      (!status || s.status === status)
  );

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleAdd = (e) => {
    e.preventDefault();
    addStakeholder(form);
    setSaved(`${form.name} was added to the stakeholder list.`);
    setForm(EMPTY);
  };

  return (
    <>
      <PageHead title="Stakeholder Information">Add, view, update and manage stakeholder records.</PageHead>

      <div className="card">
        <h2>Stakeholder list</h2>
        <form className="filters" onSubmit={(e) => e.preventDefault()}>
          <input type="search" placeholder="Search by name or organisation" value={search}
            onChange={(e) => setSearch(e.target.value)} aria-label="Search stakeholders" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
            <option value="">All categories</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
            <option value="">Any status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <button className="btn" type="submit">Search</button>
        </form>

        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>ID</th><th>Name</th><th>Organisation</th><th>Category</th><th>Email</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td><Link to={`/stakeholders/${s.id}`}>{s.name}</Link></td>
                  <td>{s.org}</td>
                  <td>{s.category}</td>
                  <td>{s.email}</td>
                  <td><Badge kind={s.status === "Active" ? "ok" : "no"}>{s.status}</Badge></td>
                  <td>
                    <div className="actions">
                      <Link className="btn secondary sm" to={`/stakeholders/${s.id}`}>View</Link>
                      <Link className="btn secondary sm" to={`/stakeholders/${s.id}#edit`}>Edit</Link>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={7} className="muted">No stakeholders match these filters. Clear a filter or add a new stakeholder below.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" id="add">
        <h2>Add stakeholder</h2>
        {saved && <p role="status" style={{ color: "#35604a" }}>{saved}</p>}
        <form onSubmit={handleAdd}>
          <div className="form-row">
            <div className="field"><label htmlFor="n">Full name</label>
              <input type="text" id="n" required value={form.name} onChange={set("name")} /></div>
            <div className="field"><label htmlFor="o">Organisation</label>
              <input type="text" id="o" required value={form.org} onChange={set("org")} /></div>
          </div>
          <div className="form-row">
            <div className="field"><label htmlFor="e">Email address</label>
              <input type="email" id="e" required value={form.email} onChange={set("email")} /></div>
            <div className="field"><label htmlFor="p">Phone number</label>
              <input type="tel" id="p" pattern="[0-9+ \-]{7,15}" required value={form.phone} onChange={set("phone")} /></div>
          </div>
          <div className="form-row">
            <div className="field"><label htmlFor="c">Category</label>
              <select id="c" required value={form.category} onChange={set("category")}>
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select></div>
            <div className="field"><label htmlFor="s">Status</label>
              <select id="s" value={form.status} onChange={set("status")}>
                <option>Active</option><option>Inactive</option>
              </select></div>
          </div>
          <div className="field"><label htmlFor="notes">Notes</label>
            <textarea id="notes" value={form.notes} onChange={set("notes")} /></div>
          <button className="btn" type="submit">Save stakeholder</button>{" "}
          <button className="btn secondary" type="button" onClick={() => setForm(EMPTY)}>Clear</button>
        </form>
      </div>
    </>
  );
}
