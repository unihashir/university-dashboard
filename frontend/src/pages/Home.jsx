import { Link } from "react-router-dom";
import { announcements, university } from "../data/academic";

const cards = [
  {
    to: "/schedule",
    mark: "01",
    title: "Class schedule",
    text: "Week-by-week meetings, rooms and instructors for the Autumn term.",
  },
  {
    to: "/timetable",
    mark: "02",
    title: "Timetable",
    text: "The grid the registry actually prints and pins outside A-101.",
  },
  {
    to: "/gpa",
    mark: "03",
    title: "GPA calculator",
    text: "Work out a term average before the result gazette is out.",
  },
  {
    to: "/courses",
    mark: "04",
    title: "Courses",
    text: "Codes, credit hours and the people taking the register.",
  },
];

const dates = [
  { when: "25 Aug", what: "Add / drop closes at 4 p.m." },
  { when: "1 Sep", what: "Mid-term week begins" },
  { when: "18 Sep", what: "Sports gala — old ground" },
  { when: "7 Nov", what: "Convocation, Jinnah Auditorium" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <img src="/images/hero-campus.jpg" alt="Main building of Indus Valley University" />
        <div className="hero-veil" />
        <div className="hero-copy">
          <div className="container">
            <div className="hero-kicker">Student portal · Autumn 2026</div>
            <h1>The term has started. Keep the rest in order.</h1>
            <p>
              Records, rooms and notices for students of {university.name}. This
              is the same information the registry keeps on paper — just easier
              to reach between classes.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-burgundy" to="/dashboard">
                Open dashboard
              </Link>
              <Link className="btn btn-on-dark" to="/about">
                About the university
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Quick access</div>
              <h2>What students open first</h2>
            </div>
          </div>
          <div className="card-grid">
            {cards.map((card) => (
              <Link className="access-card" key={card.to} to={card.to}>
                <div className="mark">{card.mark}</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span>Open →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container vc-grid">
          <div>
            <div className="eyebrow">From the Vice Chancellor</div>
            <h2>A working university, not a brochure</h2>
            <p className="quote">
              “If you walk the inner court at eight, someone is already arguing
              a proof on the science-block steps. That, more than any line in
              the prospectus, is this place.”
            </p>
            <p className="quote-attr">— {university.vc}, Vice Chancellor</p>
            <p className="lede">
              IVU was chartered in {university.established} and still sits on
              College Road. We teach because the city needs engineers, teachers,
              clerks of court and people who can read a balance sheet. The
              portal exists so you spend less time in queues at the window.
            </p>
          </div>
          <img src="/images/courtyard.jpg" alt="Students in the inner courtyard" />
        </div>
      </section>

      <section className="section">
        <div className="container news-layout">
          <div>
            <div className="section-head">
              <div>
                <div className="eyebrow">Notice board</div>
                <h2>Latest from the registry</h2>
              </div>
              <Link to="/announcements">All notices</Link>
            </div>
            {announcements.slice(0, 3).map((item) => (
              <article className="announce-card" key={item.id}>
                <div className="meta">
                  <span className={`tag ${item.urgent ? "urgent" : ""}`}>
                    {item.category}
                  </span>
                  <span>{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
              </article>
            ))}
          </div>
          <aside className="dates-panel">
            <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
              Term dates
            </div>
            <h2>Do not miss these</h2>
            {dates.map((row) => (
              <div className="date-row" key={row.when}>
                <strong>{row.when}</strong>
                <span>{row.what}</span>
              </div>
            ))}
          </aside>
        </div>
      </section>

      <div className="stats-bar">
        <div className="stat-tile">
          <b>{university.established}</b>
          <span>Year of charter</span>
        </div>
        <div className="stat-tile">
          <b>{university.students}</b>
          <span>Students on roll</span>
        </div>
        <div className="stat-tile">
          <b>{university.faculty}</b>
          <span>Teaching staff</span>
        </div>
        <div className="stat-tile">
          <b>{university.programmes}</b>
          <span>Degree programmes</span>
        </div>
      </div>
    </>
  );
}
