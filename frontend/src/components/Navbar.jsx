import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { university } from "../data/academic";

const publicLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const privateLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/schedule", label: "Schedule" },
  { to: "/timetable", label: "Timetable" },
  { to: "/gpa", label: "GPA Calculator" },
  { to: "/courses", label: "Courses" },
  { to: "/announcements", label: "Announcements" },
];

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/login");
  }

  function close() {
    setOpen(false);
  }

  const firstName = user?.fullName?.split(" ")[0];

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container">
          <span>
            Autumn Term 2026 · {university.city} Campus · Est. {university.established}
          </span>
          <div className="utility-links">
            <a href="mailto:library@ivu.edu.pk">Library</a>
            <a href="mailto:webmail@ivu.edu.pk">Webmail</a>
            <Link to="/announcements">Notices</Link>
          </div>
        </div>
      </div>

      <div className="container brand-row">
        <Link to="/" className="brand" onClick={close}>
          <img src="/crest.svg" alt="" />
          <div className="brand-text">
            <span className="brand-kicker">Chartered 1987 · Punjab</span>
            <div className="brand-name">{university.name}</div>
            <div className="brand-motto">{university.motto}</div>
          </div>
        </Link>

        <div className="header-actions">
          {!isAuthenticated ? (
            <>
              <Link className="btn btn-ghost btn-small hide-sm" to="/login">
                Sign in
              </Link>
              <Link className="btn btn-burgundy btn-small hide-sm" to="/signup">
                Register
              </Link>
            </>
          ) : (
            <span className="who hide-sm">Signed in as {firstName}</span>
          )}
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav className={`main-nav ${open ? "open" : ""}`} aria-label="Primary">
        <div className="container">
          <ul className="nav-list">
            {publicLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={close}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            {privateLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={close}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-user">
              {isAuthenticated ? (
                <>
                  <span className="who">{user.fullName}</span>
                  <button className="btn-logout" type="button" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" onClick={close}>
                    Login
                  </NavLink>
                  <NavLink to="/signup" onClick={close}>
                    Signup
                  </NavLink>
                </>
              )}
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
