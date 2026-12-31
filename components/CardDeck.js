"use client";
// Holds the person's plan while they use the app, and shows every card in order.
// Milestone 3: Goals, Why and Time work and are saved when you're signed in.
import { useEffect, useState } from "react";
import { emptyPlan, MAX_GOALS } from "@/lib/plan";
import GoalsCard from "@/components/cards/GoalsCard";
import WhyCard from "@/components/cards/WhyCard";
import TimeCard from "@/components/cards/TimeCard";
import TodayCard from "@/components/cards/TodayCard";
import GoalStepCard from "@/components/cards/GoalStepCard";
import GuideCard from "@/components/cards/GuideCard";
import ProgressCard from "@/components/cards/ProgressCard";
import AboutCard from "@/components/cards/AboutCard";

export default function CardDeck({ signedIn }) {
  const [plan, setPlan] = useState(emptyPlan);
  const [message, setMessage] = useState("");

  // Load the saved plan once, if signed in.
  useEffect(() => {
    if (!signedIn) return;
    fetch("/api/plan")
      .then((response) => response.json())
      .then((result) => {
        if (result.plan) setPlan(result.plan);
      })
      .catch(() => setMessage("We couldn't load your plan."));
  }, [signedIn]);

  function toggleGoal(goal) {
    setPlan((current) => {
      if (current.goals.includes(goal)) {
        return { ...current, goals: current.goals.filter((g) => g !== goal) };
      }
      if (current.goals.length >= MAX_GOALS) return current;
      return { ...current, goals: [...current.goals, goal] };
    });
  }

  async function save() {
    if (!signedIn) {
      setMessage("Sign in to save your goals.");
      return;
    }
    setMessage("Saving...");
    const response = await fetch("/api/plan", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(plan),
    });
    const result = await response.json();
    if (result.plan) {
      setPlan(result.plan);
      setMessage("Saved.");
    } else {
      setMessage(result.error || "We couldn't save your plan.");
    }
  }

  return (
    <>
      {message && <p className="note" role="status">{message}</p>}

      <GoalsCard goals={plan.goals} onToggle={toggleGoal} onSave={save} />
      <WhyCard why={plan.why} onChange={(why) => setPlan({ ...plan, why })} onSave={save} />
      <TimeCard time={plan.time} onChange={(time) => setPlan({ ...plan, time })} onSave={save} />
      <TodayCard why={plan.why} goalCount={plan.goals.length} />

      {plan.goals.length === 0 ? (
        <GoalStepCard />
      ) : (
        plan.goals.map((goal, index) => <GoalStepCard key={goal} goal={goal} index={index} />)
      )}

      <GuideCard />
      <ProgressCard goals={plan.goals} />
      <AboutCard />
    </>
  );
}
