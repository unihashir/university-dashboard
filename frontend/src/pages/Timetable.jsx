import { timetable, timetableSlots } from "../data/academic";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function Timetable() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Examination branch
          </div>
          <h1>Semester timetable</h1>
          <p>
            Printed grid for Semester 7, Faculty of Computing. Friday prayers
            break is observed after the 12:00 slot; do not book that hour.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>Time</th>
                  {days.map((day) => (
                    <th key={day}>{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timetableSlots.map((slot) => (
                  <tr key={slot}>
                    <td>
                      <b>{slot}</b>
                    </td>
                    {days.map((day) => {
                      const cell = timetable[day][slot];
                      return (
                        <td key={day}>
                          {cell ? (
                            <div className="tt-cell">
                              <b>{cell.code}</b>
                              <span>{cell.title}</span>
                              <span>{cell.room}</span>
                            </div>
                          ) : (
                            <div className="tt-cell tt-empty" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
