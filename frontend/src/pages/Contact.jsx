import { useState } from "react";
import { university } from "../data/academic";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim() || !EMAIL_PATTERN.test(form.email.trim())) {
      next.email = "Enter a valid email so the registry can reply.";
    }
    if (!form.subject.trim()) next.subject = "Add a short subject.";
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = "Write a little more so the desk knows how to help.";
    }
    setErrors(next);
    if (Object.keys(next).length) {
      setSent(false);
      return;
    }
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Registry
          </div>
          <h1>Contact the university</h1>
          <p>
            The student window is on the ground floor of the admin block, left
            of the clock tower. Bring your student card; the clerk will not look
            up a record from a nickname.
          </p>
        </div>
      </header>

      <div className="container contact-grid">
        <aside className="contact-card">
          <h2>Desk details</h2>
          <ul className="info-list">
            <li>
              <span>Address</span>
              <b>{university.address}</b>
            </li>
            <li>
              <span>Switchboard</span>
              <b>{university.phone}</b>
            </li>
            <li>
              <span>Registrar</span>
              <b>{university.registrar}</b>
            </li>
            <li>
              <span>Admissions</span>
              <b>{university.admissions}</b>
            </li>
            <li>
              <span>Hours</span>
              <b>{university.hours}</b>
            </li>
          </ul>
          <div className="map-note">
            Buses 5 and 15 stop on College Road. The gate closest to the
            registry is Gate 2; Gate 1 is for the engineering workshops.
          </div>
        </aside>

        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <h2>Write to the desk</h2>
          {sent ? (
            <div className="banner success" role="status">
              Message recorded. A clerk will reply to the email you gave —
              usually within two working days.
            </div>
          ) : null}
          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" value={form.name} onChange={update} aria-invalid={Boolean(errors.name)} />
              {errors.name ? <span className="field-error">{errors.name}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={update} aria-invalid={Boolean(errors.email)} />
              {errors.email ? <span className="field-error">{errors.email}</span> : null}
            </div>
            <div className="field full">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" value={form.subject} onChange={update} aria-invalid={Boolean(errors.subject)} />
              {errors.subject ? <span className="field-error">{errors.subject}</span> : null}
            </div>
            <div className="field full">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={form.message}
                onChange={update}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message ? <span className="field-error">{errors.message}</span> : null}
            </div>
          </div>
          <button className="btn btn-burgundy" type="submit">
            Send message
          </button>
        </form>
      </div>
    </>
  );
}
