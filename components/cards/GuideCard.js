// The AI guide chat. Replies come from OpenAI in Milestone 6.
// If someone writes about wanting to die, the guide answers with a Call 911 button (Milestone 4).
const QUICK_MESSAGES = [
  "I'm not sure where to start",
  "I lost motivation",
  "I feel behind in life",
  "I finished a step",
  "I want a new goal",
];

export default function GuideCard() {
  return (
    <section className="card" id="guide">
      <div className="tag">Guide</div>
      <h1>Talk it through</h1>
      <p>Hi, I'm your guide. Tell me what you're working toward, or ask me anything about your goals.</p>
      <div className="row">
        {QUICK_MESSAGES.map((text) => (
          <button type="button" key={text}>{text}</button>
        ))}
      </div>
      <input placeholder="Type a message" autoComplete="off" />
      <div className="row">
        <button type="button">Send</button>
      </div>
      <p className="note">Skeleton: the guide doesn't answer yet.</p>
    </section>
  );
}
