"use client";
// Card 1: pick up to three goals, or write your own.
import { useState } from "react";
import { PRESET_GOALS } from "@/lib/choices";
import { MAX_GOALS, MAX_GOAL_LENGTH } from "@/lib/plan";

export default function GoalsCard({ goals, onToggle, onSave }) {
  const [ownGoal, setOwnGoal] = useState("");

  // Show the presets plus any goals the person wrote themselves.
  const choices = [...PRESET_GOALS, ...goals.filter((goal) => !PRESET_GOALS.includes(goal))];

  function addOwnGoal(event) {
    event.preventDefault();
    const text = ownGoal.trim();
    if (text && !goals.includes(text)) onToggle(text);
    setOwnGoal("");
  }

  return (
    <section className="card" id="goals">
      <div className="tag">Step 1 of 3</div>
      <h1>What do you want to work toward?</h1>
      <p>Your goals, your timeline. Pick up to three, or write your own.</p>
      <div className="row">
        {choices.map((goal) => (
          <button
            type="button"
            key={goal}
            aria-pressed={goals.includes(goal)}
            onClick={() => onToggle(goal)}
          >
            {goals.includes(goal) ? "✓ " : ""}{goal}
          </button>
        ))}
      </div>
      <form onSubmit={addOwnGoal}>
        <input
          placeholder="Write your own goal"
          maxLength={MAX_GOAL_LENGTH}
          value={ownGoal}
          onChange={(event) => setOwnGoal(event.target.value)}
        />
        <div className="row">
          <button type="submit" disabled={goals.length >= MAX_GOALS}>Add</button>
          <button type="button" disabled={goals.length === 0} onClick={onSave}>Next</button>
        </div>
      </form>
      <p className="note">{goals.length} of {MAX_GOALS} picked</p>
    </section>
  );
}
