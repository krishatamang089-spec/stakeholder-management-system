import PageHead from "../components/PageHead.jsx";
import StatCard from "../components/StatCard.jsx";
import BarChart from "../components/BarChart.jsx";
import { monthlyEngagements, typeEngagements, metricsByStakeholder } from "../data/initialData.js";
import { formatDate } from "../utils.js";

export default function Metrics() {
  return (
    <>
      <PageHead title="Track Engagement Metrics">Monitor engagement history and participation.</PageHead>

      <div className="grid cols-4">
        <StatCard label="Total engagements" value={58} />
        <StatCard label="Active stakeholders" value={5} />
        <StatCard label="Participation rate" value="83%" />
        <StatCard label="Pending follow-ups" value={3} />
      </div>

      <div className="grid cols-2">
        <div className="card">
          <h2>Engagements by month</h2>
          <BarChart rows={monthlyEngagements} />
        </div>
        <div className="card">
          <h2>Engagements by type</h2>
          <BarChart rows={typeEngagements} />
        </div>
      </div>

      <div className="card">
        <h2>Engagement by stakeholder</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Stakeholder</th><th>Category</th><th>Engagements</th><th>Last contact</th><th>Next follow-up</th></tr>
            </thead>
            <tbody>
              {metricsByStakeholder.map((m) => (
                <tr key={m.name}>
                  <td>{m.name}</td>
                  <td>{m.category}</td>
                  <td>{m.count}</td>
                  <td>{formatDate(m.last)}</td>
                  <td>{formatDate(m.next)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
