import { weeklySchedule } from "../data/academic";

export default function Schedule() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Autumn Term 2026
          </div>
          <h1>Weekly class schedule</h1>
          <p>
            Meetings for the BS Computer Science cohort. Rooms can still move
            after a notice — check the board on Monday mornings.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container day-stack">
          {weeklySchedule.map((block) => (
            <div className="day-block" key={block.day}>
              <h2>{block.day}</h2>
              {block.slots.map((slot) => (
                <div className="slot" key={`${block.day}-${slot.code}-${slot.time}`}>
                  <div className="time">{slot.time}</div>
                  <div>
                    <b>
                      {slot.code} · {slot.course}
                    </b>
                  </div>
                  <div className="muted">{slot.teacher}</div>
                  <div>Room {slot.room}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
