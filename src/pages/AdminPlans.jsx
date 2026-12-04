import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PageHead from "../components/PageHead.jsx";
import PlansTable from "../components/PlansTable.jsx";

export default function AdminPlans() {
  const { plans } = useApp();
  return (
    <>
      <PageHead title="Execution Plans">All engagement plans and their current progress.</PageHead>
      <div className="card">
        <h2>All plans</h2>
        <PlansTable plans={plans} />
        <p className="small muted" style={{ margin: "14px 0 0" }}>
          Pending plans can be reviewed on the <Link to="/admin/approvals">Approve Engagement Plans</Link> page.
        </p>
      </div>
    </>
  );
}
