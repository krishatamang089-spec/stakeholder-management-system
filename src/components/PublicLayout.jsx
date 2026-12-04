import { Link } from "react-router-dom";

export default function PublicLayout({ children }) {
  return (
    <>
      <header className="topbar">
        <Link className="brand" to="/">Stakeholder Management &amp; Engagement System</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>
      {children}
      <footer className="footer">
        Stakeholder Management &amp; Engagement System · React prototype · Sample data only
      </footer>
    </>
  );
}
