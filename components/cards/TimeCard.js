"use client";
// Card 3: how much time most days. Sizes the daily steps (Milestone 4).
import { TIME_CHOICES } from "@/lib/choices";

export default function TimeCard({ time, onChange, onSave }) {
  return (
    <section className="card" id="time">
      <div className="tag">Step 3 of 3</div>
      <h1>How much time do you have most days?</h1>
      <p>We'll size your steps to fit. You can change this any time.</p>
      <div className="row">
        {TIME_CHOICES.map((label, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={time === index}
            onClick={() => onChange(index)}
          >
            {time === index ? "✓ " : ""}{label}
          </button>
        ))}
      </div>
      <div className="row">
        <button type="button" onClick={onSave}>Show my steps</button>
      </div>
    </section>
  );
}
