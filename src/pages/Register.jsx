import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PublicLayout from "../components/PublicLayout.jsx";

const EMPTY = { name: "", email: "", pass: "", pass2: "", org: "", phone: "", role: "", agree: false };

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const set = (key) => (e) =>
    setForm({ ...form, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.pass !== form.pass2) {
      setError("Passwords do not match. Enter the same password in both fields.");
      return;
    }
    setError("");
    navigate("/login");
  };

  return (
    <PublicLayout>
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="card">
          <h1>Register</h1>
          <p className="muted">Create an account and submit your profile for verification.</p>
          <ol className="steps">
            <li>1. Account details</li>
            <li>2. Profile details</li>
            <li>3. Verification document</li>
          </ol>
          <form onSubmit={handleSubmit}>
            <h3>1. Account details</h3>
            <div className="form-row">
              <div className="field"><label htmlFor="fname">Full name</label>
                <input type="text" id="fname" required value={form.name} onChange={set("name")} /></div>
              <div className="field"><label htmlFor="remail">Email address</label>
                <input type="email" id="remail" required value={form.email} onChange={set("email")} /></div>
            </div>
            <div className="form-row">
              <div className="field"><label htmlFor="rpass">Password</label>
                <input type="password" id="rpass" minLength={6} required value={form.pass} onChange={set("pass")} /></div>
              <div className="field"><label htmlFor="rpass2">Confirm password</label>
                <input type="password" id="rpass2" minLength={6} required value={form.pass2} onChange={set("pass2")} /></div>
            </div>

            <h3>2. Profile details</h3>
            <div className="form-row">
              <div className="field"><label htmlFor="org">Organisation</label>
                <input type="text" id="org" required value={form.org} onChange={set("org")} /></div>
              <div className="field"><label htmlFor="phone">Phone number</label>
                <input type="tel" id="phone" pattern="[0-9+ \-]{7,15}" placeholder="98XXXXXXXX" required
                  value={form.phone} onChange={set("phone")} /></div>
            </div>
            <div className="field">
              <label htmlFor="role">Register as</label>
              <select id="role" required value={form.role} onChange={set("role")}>
                <option value="">Select a role</option>
                <option>Stakeholder Manager</option>
                <option>Admin</option>
              </select>
            </div>

            <h3>3. Verification document</h3>
            <div className="field">
              <label htmlFor="doc">Upload document (PDF or image)</label>
              <input type="file" id="doc" accept=".pdf,image/*" required onChange={(e) => setFile(e.target.files[0])} />
              {file && <p className="small muted" style={{ margin: "6px 0 0" }}>Selected: {file.name}</p>}
            </div>
            <div className="field">
              <label style={{ fontWeight: "normal" }}>
                <input type="checkbox" style={{ width: "auto" }} required checked={form.agree} onChange={set("agree")} />{" "}
                I confirm the information above is correct.
              </label>
            </div>

            {error && <p role="alert" style={{ color: "#7a3a3a" }}>{error}</p>}

            <div className="actions">
              <button className="btn" type="submit">Create account</button>
              <Link className="btn secondary" to="/login">Back to login</Link>
            </div>
          </form>
        </div>
      </div>
    </PublicLayout>
  );
}
