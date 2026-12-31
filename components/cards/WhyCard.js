// Card 2: the person's own reason, in their words. Optional.
export default function WhyCard() {
  return (
    <section className="card" id="why">
      <div className="tag">Step 2 of 3</div>
      <h1>Why does this matter to you?</h1>
      <p>In your own words. We'll show it to you on the days you need it. You can skip this.</p>
      <textarea rows={3} placeholder="For example: I want to feel strong enough to play with my kids" />
      <div className="row">
        <button type="button">Next</button>
      </div>
    </section>
  );
}
