import { Link } from "react-router-dom";
import PublicLayout from "../components/PublicLayout.jsx";

const FEATURES = [
  ["Stakeholder Information", "Add, view, update and manage stakeholder records in an organised, searchable list."],
  ["Track Engagement Metrics", "Dashboards and timelines to monitor engagement history and participation."],
  ["Generate Engagement Report", "Request and download a summary of engagement activities and feedback."],
  ["Execution Plans", "Create and maintain engagement plans and follow their progress."],
  ["Approve Engagement Plan", "Admin review workflow with approve / reject actions and an audit trail."],
  ["Login / Register", "Secure sign in and a registration form with validation."],
];

export default function Home() {
  return (
    <PublicLayout>
      <div className="container">
        <section className="intro">
          <h1>Stakeholder Management &amp; Engagement System</h1>
          <p className="muted">
            A web-based platform that keeps stakeholder information, communication, engagement
            activities and related records in one place, instead of spreadsheets and disconnected tools.
          </p>
          <div className="actions">
            <Link className="btn" to="/login">Login</Link>
            <Link className="btn secondary" to="/register">Register</Link>
          </div>
        </section>

        <h2>What the system does</h2>
        <div className="grid cols-3">
          {FEATURES.map(([title, text]) => (
            <div className="card" key={title}>
              <h3>{title}</h3>
              <p className="muted small">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
