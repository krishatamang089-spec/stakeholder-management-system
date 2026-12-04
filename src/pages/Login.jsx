import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PublicLayout from "../components/PublicLayout.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const role = e.nativeEvent.submitter?.dataset.role || "Stakeholder Manager";
    login(role);
    navigate(role === "Admin" ? "/admin/approvals" : "/dashboard");
  };

  return (
    <PublicLayout>
      <div className="container narrow">
        <div className="card">
          <h1>Login</h1>
          <p className="muted">Sign in to continue.</p>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input type="email" id="email" placeholder="you@example.com" required
                value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" minLength={6} placeholder="At least 6 characters" required
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="actions">
              <button className="btn" type="submit" data-role="Stakeholder Manager">Login as Stakeholder Manager</button>
              <button className="btn secondary" type="submit" data-role="Admin">Login as Admin</button>
            </div>
          </form>
          <p className="small muted" style={{ margin: "16px 0 0" }}>
            No account? <Link to="/register">Register here</Link>. This is a frontend demo, so any valid email and password will work.
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}
