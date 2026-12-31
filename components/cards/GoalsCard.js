import { PRESET_GOALS } from "@/lib/choices";

// Card 1: pick up to three goals, or write your own.
export default function GoalsCard() {
  return (
    <section className="card" id="goals">
      <div className="tag">Step 1 of 3</div>
      <h1>What do you want to work toward?</h1>
      <p>Your goals, your timeline. Pick up to three, or write your own.</p>
      <div className="row">
        {PRESET_GOALS.map((goal) => (
          <button type="button" key={goal}>{goal}</button>
        ))}
      </div>
      <input placeholder="Write your own goal" maxLength={60} />
      <div className="row">
        <button type="button">Add</button>
        <button type="button">Next</button>
      </div>
    </section>
  );
}
