import { Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./context/AppContext.jsx";
import AppLayout from "./components/AppLayout.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Stakeholders from "./pages/Stakeholders.jsx";
import StakeholderDetail from "./pages/StakeholderDetail.jsx";
import Metrics from "./pages/Metrics.jsx";
import Reports from "./pages/Reports.jsx";
import Plans from "./pages/Plans.jsx";
import AdminApprovals from "./pages/AdminApprovals.jsx";
import AdminPlans from "./pages/AdminPlans.jsx";

function Protected({ role, children }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) {
    return <Navigate to={user.role === "Admin" ? "/admin/approvals" : "/dashboard"} replace />;
  }
  return <AppLayout>{children}</AppLayout>;
}

export default function App() {
  const manager = (el) => <Protected role="Stakeholder Manager">{el}</Protected>;
  const admin = (el) => <Protected role="Admin">{el}</Protected>;

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={manager(<Dashboard />)} />
      <Route path="/stakeholders" element={manager(<Stakeholders />)} />
      <Route path="/stakeholders/:id" element={manager(<StakeholderDetail />)} />
      <Route path="/metrics" element={manager(<Metrics />)} />
      <Route path="/reports" element={manager(<Reports />)} />
      <Route path="/plans" element={manager(<Plans />)} />

      <Route path="/admin/approvals" element={admin(<AdminApprovals />)} />
      <Route path="/admin/plans" element={admin(<AdminPlans />)} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
