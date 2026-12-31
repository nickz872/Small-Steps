// The whole app on one page, card by card, in swipe order.
// Milestone 2: sign-in added at the top. Cards are still plain structure.
import GoalsCard from "@/components/cards/GoalsCard";
import WhyCard from "@/components/cards/WhyCard";
import TimeCard from "@/components/cards/TimeCard";
import TodayCard from "@/components/cards/TodayCard";
import GoalStepCard from "@/components/cards/GoalStepCard";
import GuideCard from "@/components/cards/GuideCard";
import ProgressCard from "@/components/cards/ProgressCard";
import AboutCard from "@/components/cards/AboutCard";
import AccountBar from "@/components/AccountBar";

const CARD_LINKS = [
  ["goals", "Goals"],
  ["why", "Your why"],
  ["time", "Time"],
  ["today", "Today"],
  ["goal-0", "Your goal"],
  ["guide", "Guide"],
  ["progress", "Progress"],
  ["about", "About"],
];

export const dynamic = "force-dynamic";

export default function Home() {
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

      <GoalsCard />
      <WhyCard />
      <TimeCard />
      <TodayCard />
      <GoalStepCard />
      <GuideCard />
      <ProgressCard />
      <AboutCard />
    </main>
  );
}
