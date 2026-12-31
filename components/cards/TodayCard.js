// Card 4: today's energy, which sizes today's steps (Milestone 4).
import { ENERGY_CHOICES } from "@/lib/choices";

export default function TodayCard({ why = "", goalCount = 0 }) {
  return (
    <section className="card" id="today">
      <div className="tag">Today</div>
      <h1>Good day</h1>
      {why && <p><b>Your why:</b> {why}</p>}
      <h2>How's your energy today?</h2>
      <div className="row">
        {ENERGY_CHOICES.map((energy) => (
          <button type="button" key={energy}>{energy}</button>
        ))}
      </div>
      <p className="note">Low energy gives you smaller steps. Every size counts.</p>
      <p><b>0/{goalCount}</b> steps done today</p>
      <div className="row">
        <button type="button">{goalCount ? "See my steps" : "Pick a goal first"}</button>
      </div>
    </section>
  );
}
