import { courses } from "../data/academic";

export default function Courses() {
  const total = courses.reduce((sum, course) => sum + course.credits, 0);

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Faculty of Computing
          </div>
          <h1>Enrolled courses</h1>
          <p>
            Official registration for Autumn 2026. Changes after 25 August need
            a chair’s signature and a trip to the registry window.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Title</th>
                  <th>Credits</th>
                  <th>Instructor</th>
                  <th>Semester</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.code}>
                    <td>
                      <b>{course.code}</b>
                    </td>
                    <td>{course.title}</td>
                    <td>{course.credits}</td>
                    <td>{course.instructor}</td>
                    <td>{course.semester}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lede" style={{ marginTop: 16 }}>
            {courses.length} courses · {total} credit hours this term.
          </p>
        </div>
      </section>
    </>
  );
}
