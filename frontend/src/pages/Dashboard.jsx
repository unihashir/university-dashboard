import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { courses } from "../data/academic";

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function Dashboard() {
  const { user } = useAuth();
  const attendanceAvg = Math.round(
    courses.reduce((sum, course) => sum + course.attendance, 0) / courses.length
  );
  const credits = courses.reduce((sum, course) => sum + course.credits, 0);

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Student records
          </div>
          <h1>Good day, {user.fullName.split(" ")[0]}.</h1>
          <p>
            Autumn Term 2026 · Faculty of Computing. Figures below are as held
            by the examination branch on 18 August.
          </p>
        </div>
      </header>

      <div className="container">
        <div className="dash-top">
          <article className="dash-card profile-card">
            <div className="avatar" aria-hidden="true">
              {initials(user.fullName)}
            </div>
            <div>
              <h2 style={{ marginBottom: 4 }}>{user.fullName}</h2>
              <p className="lede" style={{ marginBottom: 0 }}>
                BS Computer Science
              </p>
              <div className="profile-meta">
                <div>
                  <span>Student ID</span>
                  <div>
                    <b>{user.studentId}</b>
                  </div>
                </div>
                <div>
                  <span>Email</span>
                  <div>
                    <b>{user.email}</b>
                  </div>
                </div>
                <div>
                  <span>Current semester</span>
                  <div>
                    <b>Semester {user.semester}</b>
                  </div>
                </div>
                <div>
                  <span>Status</span>
                  <div>
                    <b>Enrolled · Regular</b>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <div className="metric-row">
            <article className="dash-card metric">
              <b>3.41</b>
              <span>Cumulative GPA (CGPA)</span>
            </article>
            <article className="dash-card metric">
              <b>{attendanceAvg}%</b>
              <span>Attendance this term</span>
            </article>
            <article className="dash-card metric">
              <b>{courses.length}</b>
              <span>Enrolled courses</span>
            </article>
            <article className="dash-card metric">
              <b>{credits}</b>
              <span>Credit hours this term</span>
            </article>
          </div>
        </div>

        <div className="dash-grid">
          <article className="dash-card">
            <h2>Enrolled this term</h2>
            {courses.map((course) => (
              <div className="course-line" key={course.code}>
                <b>{course.code}</b>
                <span>
                  {course.title}
                  <div className="muted" style={{ color: "var(--muted)", fontSize: 13 }}>
                    {course.instructor} · {course.credits} cr.
                  </div>
                </span>
                <span>{course.attendance}%</span>
              </div>
            ))}
            <p style={{ marginTop: 16 }}>
              <Link className="btn btn-ghost btn-small" to="/courses">
                Full course list
              </Link>
            </p>
          </article>

          <div>
            <article className="dash-card" style={{ marginBottom: 16 }}>
              <h2>Attendance</h2>
              {courses.map((course) => (
                <div className="att-line" key={course.code}>
                  <div>
                    <div>{course.code}</div>
                    <div className="bar">
                      <i style={{ width: `${course.attendance}%` }} />
                    </div>
                  </div>
                  <b>{course.attendance}%</b>
                </div>
              ))}
            </article>
            <article className="dash-card">
              <h2>Go to</h2>
              <div className="quick-links">
                <Link to="/schedule">This week’s class schedule</Link>
                <Link to="/timetable">Semester timetable</Link>
                <Link to="/gpa">GPA calculator</Link>
                <Link to="/announcements">Registry notices</Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
