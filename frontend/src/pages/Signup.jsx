import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STUDENT_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9-]{3,19}$/;

const empty = {
  fullName: "",
  email: "",
  studentId: "",
  semester: "",
  password: "",
  confirmPassword: "",
};

export default function Signup() {
  const { signup, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate() {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      next.fullName = "Enter your full name as it appears on your records.";
    }
    if (!form.email.trim()) {
      next.email = "An email address is required.";
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!form.studentId.trim()) {
      next.studentId = "Student ID is required.";
    } else if (!STUDENT_ID_PATTERN.test(form.studentId.trim())) {
      next.studentId = "Use 4–20 letters or numbers. Hyphens are allowed.";
    }
    if (!form.semester) {
      next.semester = "Select your current semester.";
    }
    if (!form.password) {
      next.password = "Choose a password.";
    } else if (form.password.length < 8) {
      next.password = "Password must be at least 8 characters.";
    } else if (!/[A-Za-z]/.test(form.password) || !/[0-9]/.test(form.password)) {
      next.password = "Include at least one letter and one number.";
    }
    if (!form.confirmPassword) {
      next.confirmPassword = "Confirm your password.";
    } else if (form.password !== form.confirmPassword) {
      next.confirmPassword = "Passwords do not match.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");
    setSuccess("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      const result = await signup({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        studentId: form.studentId.trim(),
        semester: form.semester,
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      setSuccess(result.message || "Account created. You may now sign in.");
      setForm(empty);
      window.setTimeout(() => navigate("/login"), 1400);
    } catch (error) {
      setErrors((current) => ({ ...current, ...(error.errors || {}) }));
      setServerError(error.message || "Could not create the account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <img src="/images/courtyard.jpg" alt="" />
        <div className="auth-aside-copy">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            New students
          </div>
          <h2>Register for portal access</h2>
          <p>
            Use your official student ID. After registration you will sign in
            with email and password — we do not keep a default password.
          </p>
        </div>
      </aside>
      <div className="auth-panel">
        <h1>Create an account</h1>
        <p className="lede">All fields are required. Already registered? <Link to="/login">Sign in</Link>.</p>

        {serverError ? (
          <div className="banner error" role="alert">
            {serverError}
          </div>
        ) : null}
        {success ? (
          <div className="banner success" role="status">
            {success}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="fullName">Full name</label>
              <input
                id="fullName"
                name="fullName"
                value={form.fullName}
                onChange={update}
                autoComplete="name"
                aria-invalid={Boolean(errors.fullName)}
              />
              {errors.fullName ? <span className="field-error">{errors.fullName}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? <span className="field-error">{errors.email}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="studentId">Student ID</label>
              <input
                id="studentId"
                name="studentId"
                value={form.studentId}
                onChange={update}
                placeholder="e.g. CS-21084"
                aria-invalid={Boolean(errors.studentId)}
              />
              {errors.studentId ? <span className="field-error">{errors.studentId}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="semester">Semester</label>
              <select
                id="semester"
                name="semester"
                value={form.semester}
                onChange={update}
                aria-invalid={Boolean(errors.semester)}
              >
                <option value="">Select semester</option>
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((n) => (
                  <option key={n} value={n}>
                    Semester {n}
                  </option>
                ))}
              </select>
              {errors.semester ? <span className="field-error">{errors.semester}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={update}
                autoComplete="new-password"
                aria-invalid={Boolean(errors.password)}
              />
              {errors.password ? <span className="field-error">{errors.password}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="confirmPassword">Confirm password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={update}
                autoComplete="new-password"
                aria-invalid={Boolean(errors.confirmPassword)}
              />
              {errors.confirmPassword ? (
                <span className="field-error">{errors.confirmPassword}</span>
              ) : null}
            </div>
          </div>
          <button className="btn btn-burgundy" type="submit" disabled={submitting}>
            {submitting ? "Creating account…" : "Create account"}
          </button>
        </form>
        <p className="form-foot">
          Already have an account? <Link to="/login">Go to login</Link>
        </p>
      </div>
    </div>
  );
}
