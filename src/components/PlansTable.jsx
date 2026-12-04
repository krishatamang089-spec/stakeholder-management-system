import Badge from "./Badge.jsx";
import { formatDate, approvalClass, progressClass } from "../utils.js";

export default function PlansTable({ plans }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Plan</th><th>Stakeholder group</th><th>Date</th>
            <th>Lead stakeholder</th><th>Approval</th><th>Progress</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>{p.group}</td>
              <td>{formatDate(p.date)}</td>
              <td>{p.lead}</td>
              <td><Badge kind={approvalClass[p.approval]}>{p.approval}</Badge></td>
              <td><Badge kind={progressClass[p.progress]}>{p.progress}</Badge></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
