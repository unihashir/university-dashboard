import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEMO = {
  email: "student@ivu.edu.pk",
  password: "ivu2026",
};

export default function Login() {
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate() {
    const next = {};
    if (!form.email.trim()) {
      next.email = "Enter the email you registered with.";
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = "That does not look like a valid email address.";
    }
    if (!form.password) {
      next.password = "Enter your password.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      await login({
        email: form.email.trim(),
        password: form.password,
      });
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setServerError(error.message || "Could not sign you in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <img src="/images/login-side.jpg" alt="" />
        <div className="auth-aside-copy">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Student records
          </div>
          <h2>Sign in to the portal</h2>
          <p>
            Use the email and password you created at registration. The session
            lasts seven days on this browser.
          </p>
        </div>
      </aside>
      <div className="auth-panel">
        <h1>Login</h1>
        <p className="lede">
          Returning students only. New to IVU?{" "}
          <Link to="/signup">Create an account</Link>.
        </p>

        <div className="demo-box">
          <strong>Temporary student account</strong>
          <p>
            Email: <code>{DEMO.email}</code>
            <br />
            Password: <code>{DEMO.password}</code>
          </p>
          <button
            type="button"
            className="btn btn-ghost btn-small"
            onClick={() => {
              setForm({ email: DEMO.email, password: DEMO.password });
              setErrors({});
              setServerError("");
            }}
          >
            Fill demo account
          </button>
        </div>

        {serverError ? (
          <div className="banner error" role="alert">
            {serverError}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? <span className="field-error">{errors.email}</span> : null}
            </div>
            <div className="field full">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={form.password}
                onChange={update}
                aria-invalid={Boolean(errors.password)}
              />
              {errors.password ? (
                <span className="field-error">{errors.password}</span>
              ) : null}
            </div>
          </div>
          <button className="btn btn-burgundy" type="submit" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="form-foot">
          No account yet? <Link to="/signup">Register as a student</Link>
        </p>
      </div>
    </div>
  );
}
