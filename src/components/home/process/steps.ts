/**
 * The five-step engagement shown on the home page. Each step carries the
 * copy; its colour block + pictures live in visuals.tsx (STEP_LOOKS).
 */
export interface ProcessStep {
  id: "discover" | "strategise" | "create" | "launch" | "scale";
  title: string;
  time: string;
  body: string;
  outputs: string[];
}

export const steps: ProcessStep[] = [
  {
    id: "discover",
    title: "Discover",
    time: "Week 1",
    body: "We audit your ad accounts, tracking, website, CRM and competitors, then hand you a written verdict on what's working, what's leaking and what's missing.",
    outputs: ["Account & tracking audit", "Competitor teardown", "Customer interviews"],
  },
  {
    id: "strategise",
    title: "Strategise",
    time: "Week 2",
    body: "One plan with targets you can hold us to: positioning, channels, budget split, KPIs and a 90-day roadmap, all agreed before a single rupee or dirham is spent.",
    outputs: ["90-day roadmap", "KPI & budget model", "Channel plan"],
  },
  {
    id: "create",
    title: "Create",
    time: "Weeks 3–6",
    body: "Brand, content, websites and CRM built in-house in Calicut by strategists, designers, filmmakers and engineers who work in one room and review with you every week.",
    outputs: ["Brand & creative", "Website or CRM build", "Shoots & edits"],
  },
  {
    id: "launch",
    title: "Launch",
    time: "Go-live",
    body: "Tracking verified, pages speed-tested, creatives approved and leads routed. Every launch clears the same checklist before anything goes live.",
    outputs: ["Tracking QA", "Launch checklist", "Go-live monitoring"],
  },
  {
    id: "scale",
    title: "Scale",
    time: "Ongoing",
    body: "Weekly numbers, monthly reviews. We cut what doesn't pay, feed what does and keep testing, so results compound instead of plateauing.",
    outputs: ["Weekly dashboard", "Monthly review", "Always-on testing"],
  },
];
