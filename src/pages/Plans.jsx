import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import PageHead from "../components/PageHead.jsx";
import PlansTable from "../components/PlansTable.jsx";
import useHashScroll from "../components/useHashScroll.js";
import { CATEGORIES } from "../data/initialData.js";

const EMPTY = { title: "", group: "", date: "", lead: "", objective: "", activities: "" };

export default function Plans() {
  useHashScroll();
  const { plans, addPlan, stakeholders } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState("");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    addPlan(form);
    setMsg(`"${form.title}" was submitted for admin approval.`);
    setForm(EMPTY);
  };

  return (
    <>
      <PageHead title="Execution Plans">
        Create engagement plans and follow their progress. New plans go to the Admin for approval.
      </PageHead>

      <div className="card">
        <h2>All plans</h2>
        <PlansTable plans={plans} />
      </div>

      <div className="card" id="new">
        <h2>Create execution plan</h2>
        {msg && <p role="status" style={{ color: "#35604a" }}>{msg}</p>}
        <form onSubmit={handleSubmit}>
          <div className="field"><label htmlFor="pt">Plan title</label>
            <input type="text" id="pt" required value={form.title} onChange={set("title")} /></div>
          <div className="form-row">
            <div className="field"><label htmlFor="pg">Stakeholder group</label>
              <select id="pg" required value={form.group} onChange={set("group")}>
                <option value="">Select a group</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select></div>
            <div className="field"><label htmlFor="pd">Planned date</label>
              <input type="date" id="pd" required value={form.date} onChange={set("date")} /></div>
          </div>
          <div className="field"><label htmlFor="pl">Lead stakeholder</label>
            <select id="pl" value={form.lead} onChange={set("lead")}>
              <option value="">Not assigned yet</option>
              {stakeholders.map((s) => <option key={s.id}>{s.name}</option>)}
            </select></div>
          <div className="field"><label htmlFor="po">Objective</label>
            <textarea id="po" required value={form.objective} onChange={set("objective")} /></div>
          <div className="field"><label htmlFor="pa">Activities and steps</label>
            <textarea id="pa" value={form.activities} onChange={set("activities")} /></div>
          <button className="btn" type="submit">Submit for approval</button>{" "}
          <button className="btn secondary" type="button" onClick={() => setForm(EMPTY)}>Clear</button>
        </form>
      </div>
    </>
  );
}
