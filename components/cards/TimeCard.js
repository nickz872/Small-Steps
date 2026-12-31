import { TIME_CHOICES } from "@/lib/choices";

// Card 3: how much time most days. Sizes the daily steps.
export default function TimeCard() {
  return (
    <section className="card" id="time">
      <div className="tag">Step 3 of 3</div>
      <h1>How much time do you have most days?</h1>
      <p>We'll size your steps to fit. You can change this any time.</p>
      <div className="row">
        {TIME_CHOICES.map((time) => (
          <button type="button" key={time}>{time}</button>
        ))}
      </div>
      <div className="row">
        <button type="button">Show my steps</button>
      </div>
    </section>
  );
}
