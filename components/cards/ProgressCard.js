// Progress per goal, plus a log of everything done. No streaks to lose.
// Counting steps comes in Milestone 4.
export default function ProgressCard({ goals = [] }) {
  return (
    <section className="card" id="progress">
      <div className="tag">Progress</div>
      <h1>Every step counts</h1>
      <p className="note">No streaks to lose. Everything you do is saved here.</p>
      {goals.length === 0 ? (
        <p>(A bar for each goal shows here.)</p>
      ) : (
        <ul>
          {goals.map((goal) => (
            <li key={goal}>{goal}: 0 steps</li>
          ))}
        </ul>
      )}
      <input placeholder="Log something else you did" />
      <div className="row">
        <button type="button">Add</button>
      </div>
    </section>
  );
}
