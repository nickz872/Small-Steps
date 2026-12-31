import { ENERGY_CHOICES } from "@/lib/choices";

// Card 4: today's energy, which sizes today's steps.
export default function TodayCard() {
  return (
    <section className="card" id="today">
      <div className="tag">Today</div>
      <h1>Good day</h1>
      <p><b>Your why:</b> (shows here once you write one)</p>
      <h2>How's your energy today?</h2>
      <div className="row">
        {ENERGY_CHOICES.map((energy) => (
          <button type="button" key={energy}>{energy}</button>
        ))}
      </div>
      <p className="note">Low energy gives you smaller steps. Every size counts.</p>
      <p><b>0/0</b> steps done today</p>
      <div className="row">
        <button type="button">See my steps</button>
      </div>
    </section>
  );
}
