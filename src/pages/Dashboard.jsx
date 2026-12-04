import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PageHead from "../components/PageHead.jsx";
import StatCard from "../components/StatCard.jsx";
import Badge from "../components/Badge.jsx";
import { recentActivity } from "../data/initialData.js";
import { formatDate, approvalClass, progressClass } from "../utils.js";

export default function Dashboard() {
  const { stakeholders, plans } = useApp();
  const pending = plans.filter((p) => p.approval === "Pending").length;

  return (
    <>
      <PageHead title="Dashboard">Overview of stakeholders and engagement activities.</PageHead>

      <div className="grid cols-4">
        <StatCard label="Total stakeholders" value={stakeholders.length} />
        <StatCard label="Engagements this month" value={14} />
        <StatCard label="Plans pending approval" value={pending} />
        <StatCard label="Follow-ups due" value={3} />
      </div>

      <div className="grid cols-2">
        <div className="card">
          <h2>Recent engagement activity</h2>
          <ul className="timeline">
            {recentActivity.map((a) => (
              <li key={a.date + a.text}>
                <div className="date">{formatDate(a.date)}</div>
                {a.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2>Quick actions</h2>
          <p><Link className="btn" to="/stakeholders#add">Add stakeholder</Link></p>
          <p><Link className="btn secondary" to="/plans#new">Create execution plan</Link></p>
          <p><Link className="btn secondary" to="/reports">Generate report</Link></p>
          <p style={{ margin: 0 }}><Link className="btn secondary" to="/metrics">View metrics</Link></p>
        </div>
      </div>

      <div className="card">
        <h2>Execution plans</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Plan</th><th>Date</th><th>Approval</th><th>Progress</th></tr></thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.id}>
                  <td>{p.title}</td>
                  <td>{formatDate(p.date)}</td>
                  <td><Badge kind={approvalClass[p.approval]}>{p.approval}</Badge></td>
                  <td><Badge kind={progressClass[p.progress]}>{p.progress}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
