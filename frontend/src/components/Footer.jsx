import { Link } from "react-router-dom";
import { university } from "../data/academic";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <img src="/crest.svg" alt="" />
            <div>
              <h3>{university.name}</h3>
              <p>
                A chartered university in {university.city}. Teaching, examination
                and student records for the Autumn Term are handled through this
                portal.
              </p>
            </div>
          </div>
        </div>
        <div>
          <h3>The university</h3>
          <ul>
            <li>
              <Link to="/about">About IVU</Link>
            </li>
            <li>
              <Link to="/contact">Registry &amp; contact</Link>
            </li>
            <li>
              <Link to="/announcements">Official notices</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Students</h3>
          <ul>
            <li>
              <Link to="/dashboard">Student dashboard</Link>
            </li>
            <li>
              <Link to="/schedule">Class schedule</Link>
            </li>
            <li>
              <Link to="/gpa">GPA calculator</Link>
            </li>
            <li>
              <Link to="/courses">Enrolled courses</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Registry</h3>
          <ul>
            <li>{university.address}</li>
            <li>{university.phone}</li>
            <li>
              <a href={`mailto:${university.registrar}`}>{university.registrar}</a>
            </li>
            <li>{university.hours}</li>
          </ul>
        </div>
      </div>
      <div className="container legal">
        <span>
          © {new Date().getFullYear()} Indus Valley University. All rights reserved.
        </span>
        <span>Student Information System · Portal v1</span>
      </div>
    </footer>
  );
}
