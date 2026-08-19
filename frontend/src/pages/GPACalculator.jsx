import { useMemo, useState } from "react";
import { gradePoints } from "../data/academic";

const grades = Object.keys(gradePoints);

function emptyRow() {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    name: "",
    credits: "3",
    grade: "A",
  };
}

export default function GPACalculator() {
  const [rows, setRows] = useState([
    { ...emptyRow(), name: "Compiler Construction", credits: "3", grade: "A-" },
    { ...emptyRow(), name: "Computer Networks", credits: "3", grade: "B+" },
    { ...emptyRow(), name: "Software Engineering", credits: "3", grade: "A" },
  ]);

  function updateRow(id, field, value) {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  }

  function addRow() {
    setRows((current) => [...current, emptyRow()]);
  }

  function removeRow(id) {
    setRows((current) => (current.length === 1 ? current : current.filter((row) => row.id !== id)));
  }

  const result = useMemo(() => {
    let points = 0;
    let credits = 0;
    rows.forEach((row) => {
      const cr = Number(row.credits);
      if (!Number.isFinite(cr) || cr <= 0) return;
      const gp = gradePoints[row.grade];
      if (gp === undefined) return;
      credits += cr;
      points += cr * gp;
    });
    return {
      credits,
      gpa: credits ? points / credits : 0,
    };
  }, [rows]);

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Examination branch
          </div>
          <h1>GPA calculator</h1>
          <p>
            IVU uses a 4.0 scale. This page does not file an official result —
            it only helps you estimate a term average from the grades you enter.
          </p>
        </div>
      </header>

      <div className="container gpa-layout">
        <article className="dash-card">
          <h2>This term’s courses</h2>
          {rows.map((row) => (
            <div
              className="form-grid"
              key={row.id}
              style={{ marginBottom: 12, alignItems: "end" }}
            >
              <div className="field">
                <label>Course name</label>
                <input
                  value={row.name}
                  onChange={(event) => updateRow(row.id, "name", event.target.value)}
                  placeholder="e.g. Operating Systems"
                />
              </div>
              <div className="field">
                <label>Credit hours</label>
                <input
                  type="number"
                  min="1"
                  max="6"
                  step="1"
                  value={row.credits}
                  onChange={(event) => updateRow(row.id, "credits", event.target.value)}
                />
              </div>
              <div className="field">
                <label>Grade</label>
                <select
                  value={row.grade}
                  onChange={(event) => updateRow(row.id, "grade", event.target.value)}
                >
                  {grades.map((grade) => (
                    <option key={grade} value={grade}>
                      {grade} ({gradePoints[grade].toFixed(1)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="row-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => removeRow(row.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button type="button" className="btn" onClick={addRow}>
            Add a course
          </button>
        </article>

        <aside className="gpa-result">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Calculated
          </div>
          <h2>Term GPA</h2>
          <div className="gpa-number">{result.gpa.toFixed(2)}</div>
          <p>
            Total credit hours counted: <b>{result.credits}</b>
          </p>
          <p style={{ color: "#cfc8b8", fontSize: 14.5 }}>
            GPA = Σ (credit hours × grade points) ÷ total credit hours. A and A+
            both carry 4.0 at IVU.
          </p>
        </aside>
      </div>
    </>
  );
}
