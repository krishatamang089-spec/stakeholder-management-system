import { Link, NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

const MANAGER_NAV = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/stakeholders", label: "Stakeholder Information" },
  { to: "/metrics", label: "Track Engagement Metrics" },
  { to: "/reports", label: "Generate Engagement Report" },
  { to: "/plans", label: "Execution Plans" },
];

const ADMIN_NAV = [
  { to: "/admin/approvals", label: "Approve Engagement Plans" },
  { to: "/admin/plans", label: "Execution Plans" },
];

export default function AppLayout({ children }) {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const items = user.role === "Admin" ? ADMIN_NAV : MANAGER_NAV;

  const itemClass = ({ isActive }) => "item" + (isActive ? " active" : "");

  return (
    <div className="layout">
      <aside className="sidebar">
        <Link className="brand" to={items[0].to}>Stakeholder System</Link>
        <div className="role">Signed in as: {user.role}</div>
        {items.map((i) => (
          <NavLink key={i.to} to={i.to} className={itemClass}>{i.label}</NavLink>
        ))}
        <hr />
        <NavLink to="/" end className="item">System Information</NavLink>
        <a
          className="item"
          href="/login"
          onClick={(e) => { e.preventDefault(); logout(); navigate("/login"); }}
        >
          Logout
        </a>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
