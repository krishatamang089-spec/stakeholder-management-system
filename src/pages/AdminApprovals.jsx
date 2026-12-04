import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import PageHead from "../components/PageHead.jsx";
import StatCard from "../components/StatCard.jsx";
import Badge from "../components/Badge.jsx";
import { formatDate, approvalClass } from "../utils.js";

function PendingRow({ plan, onDecide }) {
  const { stakeholders } = useApp();
  const [comment, setComment] = useState("");
  return (
    <tr>
      <td>{plan.id}</td>
      <td>
        {plan.title}
        <div className="small muted">{plan.group} · {formatDate(plan.date)}</div>
      </td>
      <td>Stakeholder Manager</td>
      <td><Badge kind="wait">Pending</Badge></td>
      <td>
        <div className="field" style={{ marginBottom: 6 }}>
          <input type="text" placeholder="Comment (optional)" aria-label={`Comment for ${plan.id}`}
            value={comment} onChange={(e) => setComment(e.target.value)} />
        </div>
        <div className="actions">
          <button className="btn sm" type="button" onClick={() => onDecide(plan.id, "Approved", comment)}>Approve</button>
          <button className="btn secondary sm" type="button" onClick={() => onDecide(plan.id, "Rejected", comment)}>Reject</button>
        </div>
      </td>
    </tr>
  );
}

export default function AdminApprovals() {
  const { plans, audit, decidePlan } = useApp();
  const pending = plans.filter((p) => p.approval === "Pending");
  const count = (s) => plans.filter((p) => p.approval === s).length;

  return (
    <>
      <PageHead title="Approve Engagement Plans">Review submitted engagement plans and approve or reject them.</PageHead>

      <div className="grid cols-3">
        <StatCard label="Pending review" value={count("Pending")} />
        <StatCard label="Approved" value={count("Approved")} />
        <StatCard label="Rejected" value={count("Rejected")} />
      </div>

      <div className="card">
        <h2>Plans waiting for review</h2>
        {pending.length === 0 ? (
          <p className="muted">All plans have been reviewed. New submissions will appear here.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Plan</th><th>Submitted by</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                {pending.map((p) => <PendingRow key={p.id} plan={p} onDecide={decidePlan} />)}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="card">
        <h2>Audit trail</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Plan</th><th>Action</th><th>By</th><th>Comment</th></tr></thead>
            <tbody>
              {audit.map((a) => (
                <tr key={a.id}>
                  <td>{formatDate(a.date)}</td>
                  <td>{a.planId} {a.planTitle}</td>
                  <td><Badge kind={approvalClass[a.action]}>{a.action}</Badge></td>
                  <td>{a.by}</td>
                  <td>{a.comment || "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
