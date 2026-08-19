import { faculties, university } from "../data/academic";

export default function About() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            About the university
          </div>
          <h1>Built for a city that works</h1>
          <p>
            Indus Valley University is a public-chartered institution on College
            Road, Satellite Town. We are not the oldest campus in Punjab, and we
            do not pretend to be. We are the one that still takes roll at 8:30.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">A short history</div>
            <h2>From a teachers’ college to a chartered university</h2>
            <p>
              The site began as a government college in the late 1960s. The
              clock tower and the west verandah are from that building. In{" "}
              {university.established} the Punjab Assembly granted a university
              charter; the first degrees in computing and civil engineering were
              awarded four years later.
            </p>
            <p>
              Most teaching still happens in the original blocks. The new
              science wing (2014) holds the AI and networks labs. Hostel seats
              are limited and assigned by the provost, not by this portal.
            </p>
            <ul className="info-list">
              <li>
                <span>Charter</span>
                <b>Government of Punjab, {university.established}</b>
              </li>
              <li>
                <span>Recognition</span>
                <b>HEC recognised</b>
              </li>
              <li>
                <span>Vice Chancellor</span>
                <b>{university.vc}</b>
              </li>
              <li>
                <span>Campus</span>
                <b>{university.address}</b>
              </li>
            </ul>
          </div>
          <img
            src="/images/library.jpg"
            alt="University library reading room"
            style={{ width: "100%", height: 420, objectFit: "cover", border: "1px solid var(--line)" }}
          />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="eyebrow">What we say we are for</div>
          <h2>Mission and vision</h2>
          <div className="mission">
            <article>
              <h3>Mission</h3>
              <p>
                To teach undergraduate and graduate students to a standard that
                holds up in a workplace, a courtroom or a laboratory — and to
                keep the cost of that teaching within reach of families in
                northern Punjab.
              </p>
            </article>
            <article>
              <h3>Vision</h3>
              <p>
                A campus that is known, first, for graduates who show up prepared,
                and second, for research that is useful to the cities along the
                Indus rather than only to a citation index.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Academic structure</div>
              <h2>Faculties</h2>
              <p className="lede">
                Six faculties report to the Academic Council. Deans sit on
                Thursday mornings in the old senate chamber.
              </p>
            </div>
          </div>
          <div className="faculty-grid">
            {faculties.map((faculty) => (
              <article className="faculty-card" key={faculty.name}>
                <h3>{faculty.name}</h3>
                <div className="dean">Dean · {faculty.dean}</div>
                <p>{faculty.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
