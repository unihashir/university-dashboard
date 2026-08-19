import { announcements } from "../data/academic";

export default function Announcements() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Official notices
          </div>
          <h1>Announcements</h1>
          <p>
            These are the same items posted on the boards outside A-101 and the
            library porch. Urgent items stay at the top.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          {announcements.map((item) => (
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
      </section>
    </>
  );
}
