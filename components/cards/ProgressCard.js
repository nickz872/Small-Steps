// Progress per goal, plus a log of everything done. No streaks to lose.
export default function ProgressCard() {
  return (
    <section className="card" id="progress">
      <div className="tag">Progress</div>
      <h1>Every step counts</h1>
      <p className="note">No streaks to lose. Everything you do is saved here.</p>
      <p>(A bar for each goal shows here.)</p>
      <input placeholder="Log something else you did" />
      <div className="row">
        <button type="button">Add</button>
      </div>
      <ul>
        <li>(Your log shows here.)</li>
      </ul>
    </section>
  );
}
