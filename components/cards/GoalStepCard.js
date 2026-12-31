// One of these cards for each goal the person picked.
// In the skeleton it shows one placeholder goal.
export default function GoalStepCard({ goal = "Your goal", index = 0 }) {
  return (
    <section className="card" id={`goal-${index}`}>
      <div className="tag">{goal}</div>
      <h2>Today's step</h2>
      <p>(Today's step for this goal shows here. Steps are added in Milestone 4.)</p>
      <p className="note">0 steps taken toward this goal</p>
      <div className="row">
        <button type="button">I did it</button>
        <button type="button">Another idea</button>
        <button type="button">Not today</button>
      </div>
    </section>
  );
}
