// The whole app on one page, card by card, in swipe order.
// Milestone 3: Goals, Why and Time are saved for signed-in people.
import AccountBar from "@/components/AccountBar";
import CardDeck from "@/components/CardDeck";
import { currentUser } from "@/lib/auth/session";

const CARD_LINKS = [
  ["goals", "Goals"],
  ["why", "Your why"],
  ["time", "Time"],
  ["today", "Today"],
  ["goal-0", "Your goals"],
  ["guide", "Guide"],
  ["progress", "Progress"],
  ["about", "About"],
];

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await currentUser();

  return (
    <main>
      <header>
        <h1>Small Steps</h1>
        <AccountBar />
        <nav aria-label="Cards">
          <ol>
            {CARD_LINKS.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ol>
        </nav>
      </header>

      <CardDeck signedIn={Boolean(user)} />
    </main>
  );
}
